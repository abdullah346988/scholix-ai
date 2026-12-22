'use strict';
/* SCHOLIX AI — server-rendered pages (SEO friendly, no JS needed to read). */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function paras(text) {
  return String(text || '').split(/\n\s*\n/).filter(Boolean).map((p) => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
}
const NAV = [
  ['/', 'Home', 'home'], ['/books', 'Books', 'books'], ['/papers', 'Papers', 'papers'],
  ['/guess-papers', 'Guess Papers', 'guess'], ['/ai-tutor', 'AI Tutor', 'tutor'],
  ['/blog', 'Blog', 'blog'], ['/about', 'About', 'about'], ['/contact', 'Contact', 'contact']
];

function schema(c, base, pagePath, extra) {
  const graph = [
    {
      '@type': 'WebSite', '@id': base + '/#website', url: base + '/', name: c.site.name,
      alternateName: ['SCHOLIX AI GHS', 'Scholix AI Mano Chak', 'SCHOLIX AI by Abdullah Gondal', 'SCHOLIX AI GHS Mano Chak', 'GHS Mano Chak', 'Government High School Mano Chak', 'Govt High School Chak Mano'],
      sameAs: [c.founder.portfolioUrl],
      about: { '@id': base + '/#school' },
      description: c.site.description, inLanguage: 'en',
      publisher: { '@id': base + '/#school' },
      creator: { '@id': base + '/#founder' }
    },
    {
      '@type': 'EducationalOrganization', '@id': base + '/#school',
      name: c.school.name, alternateName: ['GHS Mano Chak', 'Govt High School Mano Chak', 'Government High School Chak Mano', 'Govt High School Chak Mano', 'Mano Chak School', 'SCHOLIX AI GHS Mano Chak'],
      url: base + '/', description: c.site.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Mano Chak, Phalia', addressRegion: 'Punjab', addressCountry: 'PK' },
      areaServed: ['Mano Chak', 'Phalia', 'Mandi Bahauddin', 'Punjab', 'Pakistan'],
      founder: { '@id': base + '/#founder' },
      email: c.contact.email, telephone: c.contact.phoneDisplay
    },
    {
      '@type': 'Person', '@id': base + '/#founder', name: c.founder.name,
      jobTitle: 'Founder of SCHOLIX AI, Web Developer and Student',
      description: c.founder.bio, url: c.founder.portfolioUrl, sameAs: [c.founder.portfolioUrl],
      alternateName: ['Abdullah Gondal Founder of SCHOLIX AI', 'Abdullah Gondal Web Developer Mandi Bahauddin'],
      email: c.founder.email, telephone: c.founder.phoneDisplay,
      address: { '@type': 'PostalAddress', addressLocality: 'Mandi Bahauddin', addressRegion: 'Punjab', addressCountry: 'PK' },
      knowsAbout: ['Web Development', 'Artificial Intelligence', 'SCHOLIX AI', 'GHS Mano Chak', 'Government High School Mano Chak', 'BISE Gujranwala', 'PCTB Books', 'AI Tutor for Students', 'School Learning Platform Pakistan']
    },
    {
      '@type': 'FAQPage', '@id': base + pagePath + '#faq',
      mainEntity: (c.faqs || []).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ];
  if (extra) graph.push(extra);
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') + '</script>';
}

function layout(c, base, opts) {
  const title = opts.title || c.site.title;
  const desc = opts.description || c.site.description;
  const url = base + opts.path;
  const verify = process.env.GOOGLE_SITE_VERIFICATION
    ? '<meta name="google-site-verification" content="' + esc(process.env.GOOGLE_SITE_VERIFICATION) + '">' : '';
  const nav = NAV.map(([href, label, key]) =>
    '<a href="' + href + '"' + (opts.active === key ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>').join('');
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + '</title>\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<meta name="keywords" content="' + esc(opts.keywords || c.site.keywords) + '">\n' +
    '<meta name="geo.region" content="PK-PB"><meta name="geo.placename" content="Mano Chak, Phalia, Mandi Bahauddin, Punjab, Pakistan">\n' +
    '<meta name="author" content="' + esc(c.founder.name) + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' + verify + '\n' +
    '<link rel="canonical" href="' + esc(url) + '">\n' +
    '<meta property="og:type" content="website">\n<meta property="og:site_name" content="' + esc(c.site.name) + '">\n' +
    '<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + esc(url) + '">\n<meta property="og:locale" content="en_PK">\n' +
    '<meta name="twitter:card" content="summary">\n<meta name="twitter:title" content="' + esc(title) + '">\n' +
    '<meta name="twitter:description" content="' + esc(desc) + '">\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="/css/style.css">\n' +
    '<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎓</text></svg>">\n' +
    schema(c, base, opts.path, opts.schemaExtra) + '\n</head>\n<body>\n' +
    '<div class="topbar"><div class="wrap topbar-inner"><span>' + esc(c.school.name) + ' &bull; ' + esc(c.school.board) + ' &bull; ' + esc(c.school.classes) + '</span>' +
    '<span class="topbar-right"><a href="/contact">WhatsApp Support</a></span></div></div>\n' +
    '<header class="site-header"><div class="wrap header-inner">' +
    '<a class="brand" href="/" aria-label="SCHOLIX AI home"><span class="brand-mark" aria-hidden="true">🎓</span>' +
    '<span class="brand-text"><strong>' + esc(c.site.name) + '</strong><small>' + esc(c.school.short) + ' &bull; ' + esc(c.school.classes) + '</small></span></a>' +
    '<button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">☰</button>' +
    '<nav class="main-nav" id="mainNav" aria-label="Main navigation">' + nav + '</nav>' +
    '<div class="header-actions"><a class="btn btn-navy btn-sm" href="/ai-tutor">🤖 Ask SCHOLIX AI</a></div>' +
    '</div></header>\n<main id="main">\n' + opts.body + '\n</main>\n' +
    '<footer class="site-footer"><div class="wrap footer-grid">' +
    '<div><div class="footer-brand"><span class="brand-mark" aria-hidden="true">🎓</span><strong>' + esc(c.site.name) + '</strong><span class="footer-school">' + esc(c.school.short) + '</span></div>' +
    '<p>A modern AI learning platform for Classes 6 to 10 at ' + esc(c.school.name) + ', aligned with the ' + esc(c.school.board) + ' curriculum.</p>' +
    '<p>' + esc(c.school.name) + ', ' + esc(c.school.address) + '.</p></div>' +
    '<nav aria-label="Learn"><h3>Learn</h3><a href="/books">Books Library</a><a href="/papers">Papers</a><a href="/guess-papers">Guess Papers</a><a href="/ai-tutor">SCHOLIX AI Tutor</a><a href="/blog">Blog &amp; Notices</a></nav>' +
    '<nav aria-label="School"><h3>School</h3><a href="/about">About</a><a href="/about#founder">Founder</a><a href="/privacy">Privacy Policy</a><a href="/contact">Helpdesk &amp; Support</a></nav>' +
    '<div><h3>Contact</h3><p>☎ ' + esc(c.contact.phoneDisplay) + '<br>✉ ' + esc(c.contact.email) + '<br>📍 ' + esc(c.school.address) + '</p>' +
    '<p class="footer-owner">Founder: <a href="' + esc(c.founder.portfolioUrl) + '">' + esc(c.founder.name) + '</a></p></div>' +
    '</div><div class="footer-bottom wrap"><span>&copy; ' + new Date().getFullYear() + ' ' + esc(c.site.name) + ' — ' + esc(c.school.short) + '. Founded by ' + esc(c.founder.name) + '.</span>' +
    '<span>' + esc(c.school.board) + ' &bull; ' + esc(c.school.short) + '</span></div></footer>\n' +
    '<button id="backTop" class="back-top" aria-label="Back to top">↑</button>\n' +
    '<script src="/js/main.js"></script>\n</body>\n</html>';
}

function faqSection(c) {
  return '<section class="home-section"><div class="wrap"><div class="section-head"><div>' +
    '<span class="eyebrow">Questions &amp; Answers</span><h2>About SCHOLIX AI and GHS Mano Chak</h2></div></div>' +
    '<div class="faq-list">' + (c.faqs || []).map((f) =>
      '<details class="faq-item"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>').join('') +
    '</div></div></section>';
}
function founderCard(c) {
  return '<section class="home-section alt-section" id="founder"><div class="wrap"><div class="card founder-card">' +
    '<span class="eyebrow">Founder</span><h2>' + esc(c.founder.name) + ' — ' + esc(c.founder.role) + '</h2>' +
    '<p>' + esc(c.founder.bio) + '</p>' +
    '<p><a class="btn btn-navy btn-sm" href="' + esc(c.founder.portfolioUrl) + '">Abdullah Gondal Portfolio</a> ' +
    '<a class="btn btn-outline btn-sm" href="/contact">Contact the Founder</a></p></div></div></section>';
}
function bookCard(b) {
  const read = b.pdfUrl
    ? '<a class="btn btn-navy btn-sm" href="' + esc(b.pdfUrl) + '" target="_blank" rel="noopener">👁 Read</a>'
    : '<span class="btn btn-outline btn-sm" aria-disabled="true">PDF coming soon</span>';
  return '<article class="card book-card" data-class="' + b.classLevel + '" data-search="' + esc((b.title + ' ' + b.subject + ' class ' + b.classLevel).toLowerCase()) + '">' +
    '<div class="book-cover"><span>' + esc(b.emoji || '📖') + '</span><small>' + esc(b.subject) + '</small></div>' +
    '<div class="book-card-body"><span class="badge">Class ' + b.classLevel + ' &bull; ' + esc(b.subject) + '</span>' +
    '<h3>' + esc(b.title) + '</h3><p class="meta">' + esc(b.description) + '</p><p class="meta">PCTB &bull; BISE Gujranwala</p>' +
    '<div class="book-actions">' + read + '<a class="btn btn-gold btn-sm" href="/ai-tutor">Ask AI</a></div></div></article>';
}
function paperCard(p, kind) {
  const open = p.fileUrl
    ? '<a class="btn btn-navy btn-sm" href="' + esc(p.fileUrl) + '" target="_blank" rel="noopener">⬇ Open Paper</a>'
    : '<span class="btn btn-outline btn-sm" aria-disabled="true">Coming soon</span>';
  return '<article class="card book-card" data-class="' + p.classLevel + '" data-search="' + esc((p.title + ' ' + p.subject + ' class ' + p.classLevel).toLowerCase()) + '">' +
    '<div class="book-cover"><span>' + (kind === 'guess' ? '🎯' : '📄') + '</span><small>' + esc(p.subject) + '</small></div>' +
    '<div class="book-card-body"><span class="badge">Class ' + p.classLevel + ' &bull; ' + esc(p.subject) + (p.year ? ' &bull; ' + esc(p.year) : '') + '</span>' +
    '<h3>' + esc(p.title) + '</h3><p class="meta">' + esc(p.description) + '</p>' +
    '<div class="book-actions">' + open + '<a class="btn btn-gold btn-sm" href="/ai-tutor">Ask AI</a></div></div></article>';
}
function filterPanel(items, label) {
  const counts = {};
  items.forEach((i) => { counts[i.classLevel] = (counts[i.classLevel] || 0) + 1; });
  let chips = '<button type="button" class="chip active" data-filter-class="0">All Classes (' + items.length + ')</button>';
  for (let cl = 6; cl <= 10; cl++) chips += '<button type="button" class="chip" data-filter-class="' + cl + '">Class ' + cl + ' (' + (counts[cl] || 0) + ')</button>';
  return '<div class="filter-panel"><div class="chip-row class-tabs">' + chips + '</div>' +
    '<div class="search-row"><input type="search" id="filterSearch" placeholder="Search ' + label + ' — e.g. Physics, Mathematics, Urdu..." aria-label="Search ' + label + '"></div></div>' +
    '<p class="meta" id="filterEmpty" hidden>Nothing matches your search. <button type="button" class="text-link" id="filterClear">Show all</button></p>';
}

function homePage(c, base) {
  const counts = {};
  (c.books || []).forEach((b) => { counts[b.classLevel] = (counts[b.classLevel] || 0) + 1; });
  const featured = [];
  [[10, 'Physics'], [9, 'Mathematics'], [8, 'English'], [6, 'General Science']].forEach(([cl, s]) => {
    const b = (c.books || []).find((x) => x.classLevel === cl && x.subject === s);
    if (b) featured.push(b);
  });
  const posts = (c.posts || []).slice(0, 3);
  const body =
    '<section class="hero home-hero"><div class="wrap hero-inner"><div class="hero-copy">' +
    '<span class="eyebrow"><span class="dot"></span>' + esc(c.hero.eyebrow) + '</span>' +
    '<h1>' + esc(c.hero.heading) + '</h1><p class="lead">' + esc(c.hero.lead) + '</p>' +
    '<div class="hero-cta"><a class="btn btn-navy btn-lg" href="/ai-tutor">🤖 Ask SCHOLIX AI</a>' +
    '<a class="btn btn-outline btn-lg" href="/books">📖 Browse Books</a></div>' +
    '<div class="hero-proof"><span><b>' + (c.books || []).length + '</b> PCTB books</span><span><b>6–10</b> classes</span>' +
    '<span><b>24/7</b> AI help</span><span><b>Free</b> for GHS students</span></div></div>' +
    '<div class="product-preview" aria-label="SCHOLIX AI Tutor preview"><div class="preview-topbar">' +
    '<span class="preview-dots"><i></i><i></i><i></i></span><strong>SCHOLIX AI Tutor</strong><span class="preview-status">Gemini backend</span></div>' +
    '<div class="preview-body"><span class="preview-context">📚 Asking about: Class 10 — Physics</span>' +
    '<div class="preview-user">Explain Pascal’s law with a hydraulic lift example.</div>' +
    '<div class="preview-ai"><b>SCHOLIX Tutor</b><p><strong>Pascal’s law:</strong> pressure applied to an enclosed liquid is transmitted equally in all directions.</p>' +
    '<p><strong>Hydraulic lift:</strong> a small force on the small piston creates a larger force on the large piston.</p></div>' +
    '<div class="preview-prompts"><a href="/ai-tutor">Photosynthesis</a><a href="/ai-tutor">Quadratic formula</a><a href="/ai-tutor">Exam tips</a></div></div>' +
    '<a class="preview-composer" href="/ai-tutor"><span>📎</span><span class="preview-placeholder">Ask SCHOLIX AI</span><span>🎤</span><span class="preview-send">↑</span></a></div>' +
    '</div></section>' +
    '<section class="home-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Learn your way</span>' +
    '<h2>One study companion, every way you learn</h2><p class="lead">Type, speak, read the book, or practise with papers — without leaving SCHOLIX AI.</p></div>' +
    '<a class="btn btn-outline" href="/ai-tutor">Open AI Tutor →</a></div>' +
    '<div class="bento-grid">' + (c.features || []).map((f) =>
      '<article class="bento-card"><span class="feature-icon">' + esc(f.icon) + '</span><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p>' +
      '<a class="text-link" href="' + esc(f.link) + '">' + esc(f.label) + ' →</a></article>').join('') + '</div></div></section>' +
    '<section class="home-section alt-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Books by class</span>' +
    '<h2>Find your class library</h2><p class="lead">Every class has its own PCTB book shelf for Government High School Mano Chak students.</p></div>' +
    '<a class="btn btn-outline" href="/books">View all books →</a></div><div class="class-grid">' +
    [6, 7, 8, 9, 10].map((cl) => '<a class="class-card" href="/books"><span class="class-number">' + cl + '</span><strong>Class ' + cl + '</strong><span>' + (counts[cl] || 0) + ' books</span></a>').join('') +
    '</div><div class="section-head featured-head"><div><h2>Featured books</h2></div></div>' +
    '<div class="grid grid-4 book-grid">' + featured.map(bookCard).join('') + '</div></div></section>' +
    founderCard(c) +
    (posts.length ? '<section class="home-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Blog &amp; Notices</span><h2>Latest from SCHOLIX AI</h2></div><a class="btn btn-outline" href="/blog">All posts →</a></div>' +
      '<div class="grid grid-3">' + posts.map(postCard).join('') + '</div></div></section>' : '') +
    '<section class="home-section"><div class="wrap"><div class="section-head"><div>' +
    '<span class="eyebrow">Free learning for Mano Chak students</span>' +
    '<h2>SCHOLIX AI by Abdullah Gondal — the GHS Mano Chak learning platform</h2></div></div>' +
    '<p class="lead">SCHOLIX AI is the free school learning platform of Government High School Mano Chak (GHS Mano Chak / Govt High School Chak Mano), Mano Chak, Tehsil Phalia, District Mandi Bahauddin, Punjab, Pakistan. Founded by Abdullah Gondal, it helps Classes 6 to 10 students study with a free AI tutor, free PCTB textbooks, BISE Gujranwala past papers and matric guess papers.</p>' +
    '<p>Class 9 and Class 10 students can prepare for BISE Gujranwala board exams step by step: read the Punjab Textbook Board book, ask the AI tutor about difficult topics, practise past papers, and revise with guess papers. Classes 6, 7 and 8 students get the same free books library and AI study help for every subject.</p>' +
    '<p><a class="text-link" href="/books">Free PCTB books Classes 6-10 →</a> &nbsp; <a class="text-link" href="/papers">BISE Gujranwala past papers →</a> &nbsp; <a class="text-link" href="/guess-papers">Matric guess papers →</a> &nbsp; <a class="text-link" href="/ai-tutor">Free AI tutor for students →</a></p>' +
    '</div></section>' +
    faqSection(c);
  return layout(c, base, { path: '/', active: 'home', body,
    title: c.site.title, description: c.site.description });
}
function postCard(p) {
  return '<article class="card"><span class="badge">' + esc(p.date) + '</span><h3><a href="/blog/' + esc(p.slug) + '">' + esc(p.title) + '</a></h3><p class="meta">' + esc(p.excerpt) + '</p><a class="text-link" href="/blog/' + esc(p.slug) + '">Read more →</a></article>';
}
function aboutPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap">' +
    '<span class="eyebrow"><span class="dot"></span>' + esc(c.school.board) + ' &bull; PCTB Curriculum Aligned</span>' +
    '<h1>' + esc(c.about.heading) + '</h1><p class="lead">' + esc(c.about.lead) + '</p>' +
    '<div class="stats" style="margin:1.5rem 0"><div class="stat"><b>6–10</b><span>Classes</span></div>' +
    '<div class="stat"><b>' + (c.books || []).length + '</b><span>PCTB Books</span></div>' +
    '<div class="stat"><b>24/7</b><span>AI Tutor</span></div><div class="stat"><b>Free</b><span>For Every Student</span></div></div>' +
    '<div class="card" style="max-width:900px">' + (c.about.paragraphs || []).map((p) => '<p>' + esc(p) + '</p>').join('') +
    '<p><a class="btn btn-navy" href="/ai-tutor">🤖 Launch AI Study Tutor</a> <a class="btn btn-gold" href="/books">📖 Classes 6–10 Digital Books</a></p></div>' +
    '</div></section>' + founderCard(c) + faqSection(c);
  return layout(c, base, {
    path: '/about', active: 'about',
    title: 'About GHS Mano Chak — Government High School Mano Chak | SCHOLIX AI by Abdullah Gondal',
    keywords: 'GHS Mano Chak, Government High School Mano Chak, Govt High School Chak Mano, Mano Chak school, Phalia, Mandi Bahauddin, SCHOLIX AI founder Abdullah Gondal, BISE Gujranwala',
    description: 'About Government High School Mano Chak (GHS Mano Chak) and SCHOLIX AI, the free AI learning platform founded by Abdullah Gondal for Classes 6 to 10, BISE Gujranwala.',
    body
  });
}
function tutorPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap" style="max-width:900px">' +
    '<span class="eyebrow"><span class="dot"></span>AI Tutor &bull; Classes 6–10 &bull; BISE Gujranwala</span>' +
    '<h1>SCHOLIX AI Tutor</h1><p class="lead">Ask any Class 6 to 10 question. SCHOLIX Tutor answers in clear English with step-by-step, board-style solutions.</p>' +
    '<div class="card tutor-card"><div class="tutor-controls"><label for="tutorClass">Your class</label>' +
    '<select id="tutorClass"><option value="">Select class</option>' +
    [6, 7, 8, 9, 10].map((cl) => '<option value="' + cl + '">Class ' + cl + '</option>').join('') + '</select></div>' +
    '<div id="chatBox" class="chat-box" aria-live="polite"><div class="chat-msg ai"><b>SCHOLIX Tutor</b><p>Welcome to SCHOLIX Tutor. Ask any Class 6 to 10 question by typing it below. Answers are given in clear English, step by step.</p></div></div>' +
    '<form id="tutorForm" class="tutor-form"><textarea id="tutorInput" rows="2" maxlength="1000" placeholder="Ask SCHOLIX AI — e.g. Explain photosynthesis in simple English" aria-label="Your question"></textarea>' +
    '<button class="btn btn-navy" type="submit" id="tutorSend">Send ↑</button></form>' +
    '<div class="preview-prompts" style="margin-top:1rem">' +
    ['Explain photosynthesis in simple English', 'Explain the quadratic formula', 'Give board exam preparation tips'].map((q) =>
      '<button type="button" class="chip tutor-suggest" data-q="' + esc(q) + '">' + esc(q) + '</button>').join('') +
    '</div></div></div></section>';
  return layout(c, base, {
    path: '/ai-tutor', active: 'tutor',
    title: 'Free AI Tutor for Students Classes 6-10 | SCHOLIX AI GHS Mano Chak',
    keywords: 'AI tutor for students, free AI tutor Pakistan, SCHOLIX AI Tutor, class 9 AI tutor, class 10 AI tutor, BISE Gujranwala board style answers, PCTB syllabus help, GHS Mano Chak',
    description: 'Ask the SCHOLIX AI Tutor any Class 6 to 10 question and get clear, step-by-step English answers in BISE Gujranwala board style. Free for Government High School Mano Chak students.',
    body
  });
}
function booksPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap">' +
    '<span class="eyebrow"><span class="dot"></span>BISE Gujranwala &bull; Classes 6–10</span>' +
    '<h1>Books Library — PCTB Textbooks for GHS Mano Chak</h1>' +
    '<p class="lead">Complete PCTB textbooks for Classes 6 to 10. Read the book online, or ask SCHOLIX AI about any topic.</p>' +
    '<p><span class="pill navy">' + (c.books || []).length + ' Books</span> <span class="pill">100% Free</span> <span class="pill soft">✓ PCTB Textbooks</span></p>' +
    filterPanel(c.books || [], 'books') +
    '<div class="grid grid-4 book-grid" id="filterGrid">' + (c.books || []).map(bookCard).join('') + '</div>' +
    '</div></section>';
  return layout(c, base, {
    path: '/books', active: 'books',
    title: 'Free PCTB Books Class 6-10 — Punjab Textbooks | SCHOLIX AI GHS Mano Chak',
    keywords: 'PCTB books, free PCTB books class 6, class 7 books, class 8 books, class 9 books, class 10 books, free textbooks Punjab, Punjab Textbook Board, GHS Mano Chak books library',
    description: 'Read free PCTB textbooks online for Classes 6, 7, 8, 9 and 10 — Punjab Textbook Board books organized by class and subject for Government High School Mano Chak (GHS Mano Chak) students in Mano Chak, Phalia, Mandi Bahauddin.',
    body
  });
}
function papersPage(c, base, kind) {
  const isGuess = kind === 'guess';
  const items = isGuess ? (c.guessPapers || []) : (c.papers || []);
  const name = isGuess ? 'Guess Papers' : 'Past Papers';
  const body = '<section class="page-hero-section"><div class="wrap">' +
    '<span class="eyebrow"><span class="dot"></span>BISE Gujranwala &bull; Classes 6–10</span>' +
    '<h1>' + name + ' — GHS Mano Chak</h1>' +
    '<p class="lead">' + (isGuess
      ? 'Guess papers for focused board revision for Classes 6 to 10 at Government High School Mano Chak.'
      : 'Past board and school papers for Classes 6 to 10 at Government High School Mano Chak. Practise under timed conditions, then ask SCHOLIX AI about difficult questions.') + '</p>' +
    filterPanel(items, name.toLowerCase()) +
    '<div class="grid grid-4 book-grid" id="filterGrid">' + items.map((p) => paperCard(p, kind)).join('') + '</div>' +
    (items.length ? '' : '<div class="card empty-state"><h3>' + name + ' are being added</h3><p>New ' + name.toLowerCase() + ' will appear here soon. Meanwhile, read your <a href="/books">PCTB books</a> and ask the <a href="/ai-tutor">AI Tutor</a>.</p></div>') +
    '</div></section>';
  return layout(c, base, {
    path: isGuess ? '/guess-papers' : '/papers', active: isGuess ? 'guess' : 'papers',
    title: (isGuess ? 'Matric Guess Papers Class 9-10 BISE Gujranwala' : 'BISE Gujranwala Past Papers Class 6-10') + ' | SCHOLIX AI GHS Mano Chak',
    keywords: isGuess ? 'matric guess papers, class 10 guess paper, class 9 guess paper, BISE Gujranwala guess papers, board exam revision, GHS Mano Chak' : 'past papers BISE Gujranwala, class 10 past papers, class 9 past papers, board papers, school papers Mano Chak, GHS Mano Chak papers',
    description: name + ' for Classes 6 to 10 for Government High School Mano Chak (GHS Mano Chak) students in Mano Chak, Phalia, Mandi Bahauddin preparing for BISE Gujranwala board exams. Free board exam preparation by SCHOLIX AI, founded by Abdullah Gondal.',
    body
  });
}
function blogPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap">' +
    '<span class="eyebrow"><span class="dot"></span>Blog &amp; Notices</span>' +
    '<h1>SCHOLIX AI Blog — GHS Mano Chak Notices &amp; Study Guides</h1>' +
    '<p class="lead">News, notices and study guides for Government High School Mano Chak students.</p>' +
    '<div class="grid grid-3">' + (c.posts || []).map(postCard).join('') + '</div></div></section>';
  return layout(c, base, {
    path: '/blog', active: 'blog',
    title: 'GHS Mano Chak Blog, Notices & Study Guides | SCHOLIX AI',
    keywords: 'GHS Mano Chak notices, Government High School Mano Chak blog, BISE Gujranwala study guides, class 9 notes, class 10 notes, board exam preparation, SCHOLIX AI blog',
    description: 'SCHOLIX AI blog: notices and study guides for Government High School Mano Chak (GHS Mano Chak) Classes 6 to 10 students.',
    body
  });
}
function postPage(c, base, post) {
  const body = '<section class="page-hero-section"><div class="wrap" style="max-width:860px">' +
    '<span class="badge">' + esc(post.date) + '</span><h1>' + esc(post.title) + '</h1>' +
    '<p class="lead">' + esc(post.excerpt) + '</p><div class="card">' + paras(post.body) + '</div>' +
    '<p style="margin-top:1rem"><a class="btn btn-outline" href="/blog">← All posts</a> <a class="btn btn-navy" href="/ai-tutor">🤖 Ask SCHOLIX AI</a></p>' +
    '</div></section>';
  return layout(c, base, {
    path: '/blog/' + post.slug, active: 'blog',
    title: post.title + ' | SCHOLIX AI GHS Mano Chak',
    description: post.excerpt, body,
    schemaExtra: {
      '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: post.date,
      author: { '@id': base + '/#founder' }, publisher: { '@id': base + '/#school' },
      mainEntityOfPage: base + '/blog/' + post.slug
    }
  });
}
function contactPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap">' +
    '<span class="eyebrow"><span class="dot"></span>Verified Institutional Helpdesk</span>' +
    '<h1>Contact GHS Mano Chak &amp; SCHOLIX AI Support</h1>' +
    '<p class="lead">Send an academic inquiry or feedback. Your message opens in WhatsApp, ready to send to the founder, ' + esc(c.founder.name) + '.</p>' +
    '<div class="two-col"><div class="form-card" style="margin:0;max-width:none"><h2>Direct Liaison Desk</h2>' +
    '<form id="contactForm"><label for="c-name">Full Name *</label><input id="c-name" type="text" required maxlength="150">' +
    '<label for="c-sub">Subject / Inquiry Type *</label><select id="c-sub" required><option value="">Select Inquiry Category</option>' +
    '<option>Classes 6–10 Syllabus Query (BISE Gujranwala)</option><option>AI Tutor Technical Issue or Bug</option>' +
    '<option>Textbook Download / PDF Availability</option><option>Guess Paper / Past Paper Request</option>' +
    '<option>School Administration &amp; On-Campus Inquiry</option></select>' +
    '<label for="c-msg">Message / Question Details *</label><textarea id="c-msg" required></textarea>' +
    '<button class="btn btn-navy btn-block" type="submit" style="margin-top:1rem">Send via WhatsApp →</button></form></div>' +
    '<div><div class="card" style="margin-bottom:1rem"><h3>🏫 Official Campus</h3><p>' + esc(c.school.name) + '<br>' + esc(c.school.address) + '<br>Affiliation: ' + esc(c.school.board) + ' &bull; Matriculation Science &amp; Arts</p></div>' +
    '<div class="card" style="margin-bottom:1rem"><h3>🕐 Academic Hours</h3><p>' + esc(c.contact.hours) + '</p></div>' +
    '<div class="card"><h3>📞 Direct Communications</h3><p>WhatsApp: ' + esc(c.contact.phoneDisplay) + '<br>Email: ' + esc(c.contact.email) + '<br>Founder: ' + esc(c.founder.name) + '</p></div></div>' +
    '</div></div></section>';
  return layout(c, base, {
    path: '/contact', active: 'contact',
    title: 'Contact GHS Mano Chak & SCHOLIX AI — Abdullah Gondal Support',
    keywords: 'contact GHS Mano Chak, Government High School Mano Chak contact, SCHOLIX AI support, Abdullah Gondal WhatsApp, Mano Chak school helpdesk',
    description: 'Contact Government High School Mano Chak (GHS Mano Chak) and SCHOLIX AI support. Founder Abdullah Gondal, WhatsApp ' + c.contact.phoneDisplay + '.',
    body
  });
}
function privacyPage(c, base) {
  const body = '<section class="page-hero-section"><div class="wrap" style="max-width:900px">' +
    '<span class="eyebrow"><span class="dot"></span>Institutional Trust &amp; Digital Safety</span>' +
    '<h1>Privacy Policy &amp; Student Data Protection</h1>' +
    '<p class="lead">How SCHOLIX AI handles student information at ' + esc(c.school.name) + '.</p>' +
    '<div class="card">' + (c.privacy.paragraphs || []).map((p) => '<p>' + esc(p) + '</p>').join('') + '</div>' +
    '</div></section>';
  return layout(c, base, {
    path: '/privacy', active: '',
    title: 'Privacy Policy & Student Data Protection | SCHOLIX AI GHS Mano Chak',
    description: 'Privacy policy of SCHOLIX AI, the free AI learning platform for Government High School Mano Chak Classes 6 to 10 students.',
    body
  });
}
module.exports = { esc, homePage, aboutPage, tutorPage, booksPage, papersPage, blogPage, postPage, contactPage, privacyPage };
