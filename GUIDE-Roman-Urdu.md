# SCHOLIX AI Website — Vercel par lagane ki Guide (Roman Urdu)

Gondal, ye tumhari SCHOLIX AI website ka naya HTML / Node.js version hai.
Purani PHP wali website InfinityFree par thi, ye wali Vercel par chalegi —
bilkul tumhari portfolio website ki tarah. Folder banane ki zaroorat nahi,
saari files seedhi GitHub par upload hongi.

Har hissa ek ek karke karna. Ek hissa ho jaye, phir agla.

---

## Hissa 1 — ZIP extract karo

1. `scholix-ai-website.zip` download karo.
2. ZIP par right click karke **Extract All** dabao.
3. Andar ye files hongi: `server.js`, `render.js`, `content.json`,
   `admin.html`, `style.css`, `main.js`, `vercel.json`, `package.json`,
   `class-7-maths-sba-paper.pdf`, `README.md`, `GUIDE-Roman-Urdu.md`.
4. `node_modules` naam ka koi folder nahi hoga, aur upload bhi nahi karna.

## Hissa 2 — GitHub par nayi repository banao

1. GitHub kholo aur **New repository** dabao.
2. Naam likho: `scholix-ai`
3. **Public** select karo.
4. **Create repository** dabao.

## Hissa 3 — Files upload karo

1. Repository mein **uploading an existing file** ya **Add file → Upload files** dabao.
2. **choose your files** dabao aur extract ki hui saari files select karo.
3. Neeche **Commit changes** dabao.
4. Check karo ke saari files seedhi list mein aa gayi hain, koi folder nahi bana.

## Hissa 4 — Vercel par deploy karo

1. Vercel kholo (Google se login rehne do, logout mat karna).
2. **Add New → Project** dabao.
3. `scholix-ai` repository ke saamne **Import** dabao.
4. Kuch change mat karo, seedha **Deploy** dabao.
5. Thoda wait karo. Website ka link milega, maslan
   `https://scholix-ai.vercel.app` — ye link copy par likh lo.

## Hissa 5 — Admin password aur settings lagao

Vercel mein project kholo, phir **Settings → Environment Variables**.
Ek ek karke ye lagao. Har ek ke liye **Add Environment Variable** dabao,
**Key** aur **Value** likho, **Save** dabao. **Dismiss** nahi dabana.

1. Key: `ADMIN_PASSWORD` — Value: apna mazboot password (kisi ko mat bhejna).
2. Key: `ADMIN_SECRET` — Value: lambi si random line, maslan
   `sx-9f3ka82mzq-77pld-2026` (apni marzi ki likhna).
3. Key: `ADMIN_PATH` — Value: apna secret admin address, maslan
   `sx-panel-4821` (number apna rakhna, copy par likh lena).
4. Key: `SITE_URL` — Value: tumhari website ka link,
   maslan `https://scholix-ai.vercel.app`
5. Key: `GEMINI_API_KEY` — Value: tumhari Gemini API key.
   (Key na ho to AI Tutor "being set up" ka message dega, baaki website chalegi.)

Saari lag jayen to neelay box mein **Redeploy** dabao. **Dismiss** bilkul nahi.
Agar box na aye to **Deployments** mein ja kar sab se upar wali line ke
**⋯** button se **Redeploy** dabao.

## Hissa 6 — Admin panel test karo

1. Browser mein website ka link likho, aakhir mein `/` laga kar apna secret
   admin address likho. Maslan:
   `scholix-ai.vercel.app/sx-panel-4821`
2. Apna password lagao. Panel khul jayega.
3. Yahan se tum sab kuch change kar sakte ho: books, papers, guess papers,
   blog posts, FAQ, founder aur school ki maloomat, SEO wali cheezein.
4. Change karke upar **Save all changes** dabana hai.

**Zaroori baat:** Vercel par admin changes hamesha ke liye save karne ke liye
GitHub saving lagana hoga, warna redeploy par purana content wapas aa sakta hai:

1. GitHub par **Settings → Developer settings → Personal access tokens**
   se ek token banao jo sirf `scholix-ai` repository ko likh sake.
2. Vercel mein do aur variables lagao:
   - Key: `GITHUB_TOKEN` — Value: wo token (kisi ko mat bhejna).
   - Key: `GITHUB_REPO` — Value: `tumhara-github-naam/scholix-ai`
3. Phir **Redeploy** dabao.

Is ke baad admin panel se Save karne par content GitHub mein save hoga aur
website khud update ho jayegi.

## Hissa 7 — Google ko batao (Search Console)

1. `search.google.com/search-console` kholo, wahi Google account use karo.
2. **Add property** mein **URL prefix** select karke website ka poora link likho.
3. **HTML tag** wala tareeqa select karo, code copy karo.
4. Code mein `content="..."` ke andar wala hissa Vercel mein lagao:
   Key: `GOOGLE_SITE_VERIFICATION`, Value: wo hissa. Phir **Redeploy**.
5. Search Console mein wapas aa kar **Verify** dabao.
6. Left menu mein **Sitemaps** kholo, khane mein `sitemap.xml` likh kar
   **Submit** dabao.
7. Upar **Inspect any URL** mein website ka link likh kar Enter dabao,
   phir **REQUEST INDEXING** dabao. Agar "Oops! Something went wrong" aye to
   ghabrana nahi — sitemap ja chuka hai, Google khud aa jayega. Kal phir try karna.

## Hissa 8 — Google par top par ane ke liye

- Website ka link apne GitHub profile aur portfolio website par lagao.
- Blog mein school ki notices aur study guides likhte raho (admin panel se).
- Books, papers aur guess papers admin panel se add karte raho.
- Yaad rakho: Google par top par ana kuch din se kuch haftay le sakta hai.
  "GHS Mano Chak" aur "SCHOLIX AI" search par chances bohat achay hain,
  lekin guarantee koi nahi de sakta — faisla Google karta hai.

## Masla ho to

- **Admin password kaam nahi kar raha:** Vercel mein `ADMIN_PASSWORD` check
  karo aur Redeploy karo.
- **AI Tutor jawab nahi de raha:** `GEMINI_API_KEY` check karo aur Redeploy karo.
- **Changes save nahi ho rahe:** Hissa 6 wala GitHub saving lagao.
- Password, secret address aur token kabhi kisi ko mat bhejna, screenshot mein bhi nahi.
