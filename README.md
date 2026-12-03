# هي طاقة — She Is Energy | website

Skeleton for the initiative's website. Status: environment prep only — no pages built, nothing published. Waiting for the user's content/details.

## Brand (from the approved logo + intro post, Dec 3 2026)

- Name: هي طاقة / She Is Energy
- Logo: women's symbol as one mark — gold sun circle, three-blade teal wind turbine inside, tower + base below (`assets/logo.svg`)
- Colors: cream `#FFF8EA` background, teal `#0B6E6E`, gold `#F2A900`, dark gold `#D99500` (English line)
- Font: Noto Kufi Arabic (Google Fonts)
- Language: Arabic first (RTL), English secondary

## Social accounts already live

- Facebook page: "She is Energy" — facebook.com/profile.php?id=61596927700761
- Instagram: set up earlier (handle to confirm)

## Structure

- `index.html` — placeholder lockup (logo, name, one-line intro from the approved post)
- `css/style.css` — brand tokens + lockup styles, planned sections listed in comments
- `assets/logo.svg` — vector logo mark

## Hosting shortlist (verified Dec 3 2026, all free, no card)

1. Cloudflare Pages — free plan: 500 builds/mo, 100 custom domains/project, free SSL, global CDN. Signup: email + password only, no card, phone only for optional 2FA.
2. Netlify — Free $0: 300 credits/mo, custom domain + SSL, global CDN, free forms (useful for a join form). Signup: email or GitHub, no card on free.
3. GitHub Pages — free on public repos with GitHub Free. Signup: email, no card.

Vercel dropped: email-only signup forces re-verification on every login without a Git provider; friction for the user.

Account creation: only at the user's request, password via vault link. Recommendation reported to main; awaiting decision.

## Product requirements (from the user's voice notes, Dec 3 2026 — his words via transcript, more details may follow)

- The platform is highly interactive: a website plus a community (small now, growing).
- Main offering: courses, each on one specific topic (example: how to save energy). Content still being prepared by his team.
- Courses are not just theory videos: they include practical application, and learners share with each other.
- Q&A: learners can ask questions and other people answer; if someone does not want to ask publicly, they can get an answer based on the course content itself (i.e. a private/content-based answer path).
- Structure: each course is split into parts; each part ends with a quiz/questions. Each course has three modules.
- Certificate: passing requires above ~70%; passing grants a course certificate.

Implications for later hosting/stack choice: quizzes, accounts, certificates and community Q&A need more than a static page (backend or a platform with auth + DB). Static hosting still works for the v1 marketing/intro site; the course platform needs a dynamic stack decision once he confirms scope.
