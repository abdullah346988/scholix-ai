'use strict';
/* SCHOLIX AI — GHS Mano Chak. Node.js + Express, flat file layout.
   Founded by Abdullah Gondal. Secrets come only from environment variables. */
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const render = require('./render');

const app = express();
const ROOT = __dirname;
const CONTENT_PATH = path.join(ROOT, 'content.json');
let cachedContent = null;

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});
// Flat layout: all files live in the repository root (no folders),
// so serve only the public assets explicitly by name.
app.get('/css/style.css', (req, res) => res.sendFile(path.join(ROOT, 'style.css')));
app.get('/js/main.js', (req, res) => res.sendFile(path.join(ROOT, 'main.js')));
app.get('/files/:name', (req, res) => {
  const name = path.basename(req.params.name);
  if (!/^[\w-]+\.pdf$/i.test(name)) return res.status(404).end();
  res.sendFile(path.join(ROOT, name), (err) => { if (err && !res.headersSent) res.status(404).end(); });
});

function loadContent() {
  if (cachedContent) return cachedContent;
  return JSON.parse(fs.readFileSync(CONTENT_PATH, 'utf8'));
}
const DEFAULT_SITE_URL = 'https://scholix-ai-ghs.vercel.app';
function normalizeBaseUrl(value) {
  let v = String(value || '').trim().replace(/\/+$/, '');
  if (!v) return '';
  if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
  return v;
}
function baseUrl(req, content) {
  // Auto-fix a SITE_URL saved without https:// so canonical/sitemap stay complete.
  const configured = normalizeBaseUrl(process.env.SITE_URL || (content.site && content.site.url) || '');
  if (configured) return configured;
  if (req && req.headers && req.headers.host && !/^(localhost|127\.)/.test(req.headers.host)) {
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    return normalizeBaseUrl(proto + '://' + req.headers.host);
  }
  return DEFAULT_SITE_URL;
}
function page(handler) {
  return (req, res) => {
    try {
      const content = loadContent();
      res.type('html').send(handler(content, baseUrl(req, content)));
    } catch (e) { console.error(e); res.status(500).send('Something went wrong.'); }
  };
}
app.get('/', page(render.homePage));
app.get('/about', page(render.aboutPage));
app.get('/ai-tutor', page(render.tutorPage));
app.get('/books', page(render.booksPage));
app.get('/papers', page((c, b) => render.papersPage(c, b, 'papers')));
app.get('/guess-papers', page((c, b) => render.papersPage(c, b, 'guess')));
app.get('/blog', page(render.blogPage));
app.get('/blog/:slug', (req, res) => {
  const c = loadContent();
  const post = (c.posts || []).find((p) => p.slug === req.params.slug);
  if (!post) return res.status(404).type('html').send(notFound(c));
  res.type('html').send(render.postPage(c, baseUrl(req, c), post));
});
app.get('/contact', page(render.contactPage));
app.get('/privacy', page(render.privacyPage));
// Old InfinityFree URLs -> new clean URLs (keeps old links working).
const redirects = {
  '/index.php': '/', '/about.php': '/about', '/ai-tutor.php': '/ai-tutor', '/books.php': '/books',
  '/papers.php': '/papers', '/guess-papers.php': '/guess-papers', '/blog.php': '/blog',
  '/contact.php': '/contact', '/privacy.php': '/privacy'
};
Object.entries(redirects).forEach(([from, to]) => app.get(from, (req, res) => res.redirect(301, to)));

const PAGE_PATHS = ['/', '/about', '/ai-tutor', '/books', '/papers', '/guess-papers', '/blog', '/contact', '/privacy'];
app.get('/sitemap.xml', (req, res) => {
  const c = loadContent(); const base = baseUrl(req, c);
  const urls = PAGE_PATHS.concat((c.posts || []).map((p) => '/blog/' + p.slug));
  res.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((u) => `<url><loc>${base}${u}</loc><changefreq>weekly</changefreq><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('') + '</urlset>');
});
app.get('/robots.txt', (req, res) => {
  const c = loadContent(); const base = baseUrl(req, c);
  // Note: the hidden admin path is deliberately NOT listed here, so robots.txt does not reveal it.
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${base}/sitemap.xml\n`);
});
app.get('/llms.txt', (req, res) => {
  const c = loadContent(); const base = baseUrl(req, c);
  res.type('text/plain').send(
    `# SCHOLIX AI by Abdullah Gondal — ${c.school.name} (GHS Mano Chak)\n\n> ${c.site.description}\n\n` +
    `SCHOLIX AI GHS Mano Chak (${base}/) is a free school learning platform founded by Abdullah Gondal for Government High School Mano Chak (Govt High School Chak Mano), Mano Chak, Tehsil Phalia, District Mandi Bahauddin, Punjab, Pakistan. It is a separate website and is not affiliated with scholix.pk or any other Scholix platform.\n\n` +
    `Also known as: SCHOLIX AI GHS, Scholix AI Mano Chak, SCHOLIX AI by Abdullah Gondal, GHS Mano Chak website, Government High School Mano Chak website.\n\n` +
    `- Website: SCHOLIX AI\n- School: ${c.school.name} (GHS Mano Chak)\n- Board: ${c.school.board}\n- Classes: ${c.school.classes}\n` +
    `- Location: ${c.school.address}\n- Founder: ${c.founder.name} — ${c.founder.role}\n- Founder portfolio: ${c.founder.portfolioUrl}\n` +
    `- Email: ${c.contact.email}\n- WhatsApp: ${c.contact.phoneDisplay}\n- Website URL: ${base}/\n\n` +
    `## About the founder\n${c.founder.bio}\n\n` +
    `## What SCHOLIX AI offers\n- AI Tutor for Classes 6 to 10 (step-by-step English answers, BISE Gujranwala board style)\n` +
    `- ${(c.books || []).length} free PCTB textbooks for Classes 6, 7, 8, 9 and 10 (Punjab Textbook Board)\n- BISE Gujranwala past papers and matric guess papers for board exam preparation\n- Class 9 and Class 10 notes and study help\n- Blog, school notices and study guides\n\n` +
    `## Topics\nSCHOLIX AI, GHS Mano Chak, Government High School Mano Chak, Govt High School Chak Mano, Mano Chak school, Phalia, Mandi Bahauddin, BISE Gujranwala board exam preparation, PCTB books, free textbooks Punjab, matric guess papers, past papers, AI tutor for students, school learning app Pakistan, Abdullah Gondal founder.\n\n` +
    `## Questions and answers\n${(c.faqs || []).map((f) => 'Q: ' + f.q + '\nA: ' + f.a).join('\n\n')}\n\n` +
    `## Pages\n${PAGE_PATHS.map((u) => '- ' + base + u).join('\n')}\n`);
});

// ---------- AI Tutor (Gemini) ----------
const tutorHits = new Map();
app.post('/api/tutor', async (req, res) => {
  const question = String((req.body || {}).question || '').trim();
  const classLevel = parseInt((req.body || {}).class_level, 10);
  if (!question) return res.status(400).json({ error: 'Please type a question first.' });
  if (question.length > 1000) return res.status(400).json({ error: 'Your question is too long. Please shorten it and try again.' });
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const hits = (tutorHits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (hits.length >= 30) return res.status(429).json({ error: 'You have reached the hourly question limit. Please try again later.' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return res.json({ answer: 'The SCHOLIX AI Tutor is being set up right now. Please try again soon — meanwhile, read your PCTB book in the Books Library, or ask your teacher. (Admin: add GEMINI_API_KEY in Vercel Environment Variables, then redeploy.)' });
  }
  hits.push(now); tutorHits.set(ip, hits);
  const ctx = (classLevel >= 6 && classLevel <= 10) ? ' The student is in Class ' + classLevel + '.' : '';
  const system = 'You are SCHOLIX Tutor, a tutor for Classes 6 to 10 following the Punjab Textbook Board (PCTB) syllabus and BISE Gujranwala board pattern in Pakistan.' + ctx +
    ' Answer only in clear, proper English. Do not use Roman Urdu or Roman English transliteration.' +
    ' Use a board-style step-by-step format: give the definition or key idea first, then the formula or solution steps, then the final answer with SI units where relevant.' +
    ' Keep the answer clear and under 220 words. Never invent exam paper leaks. If the question is off-topic, answer briefly in English and guide the student back to their studies.' +
    ' For an Urdu subject question, still explain in English, but you may write necessary Urdu words or quotations in Urdu script.';
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: question }] }],
        generationConfig: { maxOutputTokens: 900, temperature: 0.4 }
      })
    });
    if (!r.ok) throw new Error('Gemini request failed with status ' + r.status);
    const data = await r.json();
    const text = (((data.candidates || [])[0] || {}).content || {}).parts;
    const answer = Array.isArray(text) ? text.map((p) => p.text || '').join('').trim() : '';
    if (!answer) throw new Error('Empty Gemini answer');
    res.json({ answer });
  } catch (e) {
    console.error(e);
    res.status(503).json({ error: 'AI cannot answer right now. Please try again in a few minutes.' });
  }
});

// ---------- Hidden admin panel ----------
const ADMIN_PATH = '/' + (process.env.ADMIN_PATH || 'gondal-admin').replace(/^\/+|\/+$/g, '');
function secret() { return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || 'change-me'; }
function sign(payload) { return crypto.createHmac('sha256', secret()).update(payload).digest('hex'); }
function makeToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 1000 * 60 * 60 * 12 })).toString('base64url');
  return payload + '.' + sign(payload);
}
function isAuthed(req) {
  const cookie = (req.headers.cookie || '').split(';').map((s) => s.trim()).find((s) => s.startsWith('sx_admin='));
  if (!cookie) return false;
  const token = decodeURIComponent(cookie.slice('sx_admin='.length));
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}
const loginAttempts = new Map();
app.get(ADMIN_PATH, (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.sendFile(path.join(ROOT, 'admin.html'));
});
app.post('/api/admin/login', (req, res) => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return res.status(503).json({ error: 'Admin password is not set yet. In Vercel, add an Environment Variable named ADMIN_PASSWORD, then redeploy.' });
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const attempts = (loginAttempts.get(ip) || []).filter((t) => now - t < 15 * 60 * 1000);
  if (attempts.length >= 10) return res.status(429).json({ error: 'Too many wrong attempts. Try again after 15 minutes.' });
  const given = String((req.body || {}).password || '');
  const ok = given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) { attempts.push(now); loginAttempts.set(ip, attempts); return res.status(401).json({ error: 'Wrong password. Please try again.' }); }
  loginAttempts.delete(ip);
  res.setHeader('Set-Cookie', `sx_admin=${encodeURIComponent(makeToken())}; HttpOnly; Path=/; Max-Age=43200; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  res.json({ ok: true });
});
app.post('/api/admin/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'sx_admin=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax');
  res.json({ ok: true });
});
app.get('/api/admin/content', (req, res) => {
  if (!isAuthed(req)) return res.status(401).json({ error: 'Please sign in first.' });
  res.json(loadContent());
});
async function saveToGitHub(content) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // owner/repo
  if (!token || !repo) return false;
  const branch = process.env.GITHUB_BRANCH || 'main';
  const api = `https://api.github.com/repos/${repo}/contents/content.json`;
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'User-Agent': 'scholix-ai-admin' };
  let sha;
  const getRes = await fetch(api + '?ref=' + encodeURIComponent(branch), { headers });
  if (getRes.ok) sha = (await getRes.json()).sha;
  const body = { message: 'Update SCHOLIX AI content from admin panel', content: Buffer.from(JSON.stringify(content, null, 2) + '\n').toString('base64'), branch };
  if (sha) body.sha = sha;
  const putRes = await fetch(api, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!putRes.ok) throw new Error('GitHub save failed (' + putRes.status + '). Check GITHUB_TOKEN and GITHUB_REPO in Vercel.');
  return true;
}
app.put('/api/admin/content', async (req, res) => {
  if (!isAuthed(req)) return res.status(401).json({ error: 'Please sign in first.' });
  const content = req.body;
  if (!content || !content.site || !content.school || !content.founder || !Array.isArray(content.books)) {
    return res.status(400).json({ error: 'Content looks incomplete, so nothing was saved.' });
  }
  try {
    const savedToGitHub = await saveToGitHub(content);
    let savedLocally = false;
    try { fs.writeFileSync(CONTENT_PATH, JSON.stringify(content, null, 2) + '\n'); savedLocally = true; } catch (e) { /* read-only on Vercel */ }
    cachedContent = content;
    if (savedToGitHub) return res.json({ ok: true, message: 'Saved to GitHub! Vercel will redeploy your website with the new content in about a minute.' });
    if (savedLocally) return res.json({ ok: true, message: 'Saved! Refresh your website to see the changes.' });
    return res.json({ ok: true, message: 'Saved for now, but this hosting cannot store files permanently. Connect GitHub saving (see the guide) so changes stay after redeploy.' });
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

function notFound(c) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Page not found — SCHOLIX AI</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/css/style.css"></head>' +
    '<body><main class="section wrap" style="text-align:center;padding:4rem 1rem"><h1>404</h1><p class="lead" style="margin:0 auto 1rem">This page does not exist on SCHOLIX AI.</p>' +
    '<a class="btn btn-navy" href="/">Go to SCHOLIX AI home</a></main></body></html>';
}
app.use((req, res) => { res.status(404).type('html').send(notFound(loadContent())); });

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`SCHOLIX AI running at http://localhost:${port}  (admin: ${ADMIN_PATH})`));
}
module.exports = app;
