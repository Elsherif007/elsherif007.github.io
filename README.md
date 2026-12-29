# Mohamed Elsherif — Portfolio Website

A dark, terminal-inspired portfolio for a Lead DevSecOps Engineer, with **DevSecOps as a
Service** as the flagship offering. **No build step, no dependencies** — plain HTML/CSS/JS,
ready for GitHub Pages.

```
Web-Site/
├── index.html                  # Home: hero, stats, services, DevSecOps deep-dive, process, about, skills, certifications, experience, case studies, FAQ, articles, contact
├── articles.html               # Articles listing page
├── 404.html                    # GitHub Pages custom 404
├── articles/
│   ├── devsecops-gitlab-pipeline.html   # featured article
│   ├── zero-downtime-kubernetes.html
│   └── mysql-to-postgresql.html
├── assets/
│   ├── css/style.css           # Entire design system
│   └── js/main.js              # Terminal typing, scroll reveals, smooth nav, mobile nav
├── .nojekyll                   # Tells GitHub Pages to skip Jekyll
├── .gitignore
├── robots.txt
└── README.md
```

## Run it locally

```bash
python -m http.server 8080      # then open http://localhost:8080
```

## ⚠️ Before you publish — checklist

| # | Item | Where | Status |
|---|---|---|---|
| 1 | **GitHub profile URL** | `https://github.com/Elsherif007` on every page | ✔ done |
| 2 | **Experience dates** — five roles from your resume (Vlens, SafaSoft, Eye Egypt ×3) + education | `index.html` → `#experience` | ✔ from your resume — double-check |
| 3 | **Stats & case studies** — confirm you're comfortable publishing: 12 yrs, >40% GCP cost cut, 35 TB NFS, 2 DCs / 150–200 GB/day, and naming SafaSoft as a client | `index.html` → `.stats-bar`, `#work` | ✔ real numbers — confirm they're OK to be public |
| 4 | **Certifications** — confirm statuses | `index.html` → `#certifications` | ✔ ISO 27001 LI active · RHCSA/RHCE in progress · CKA / PCNSE / AZ-400 / AWS / GCP / Cisco listed as previously certified |
| 5 | **Email** | `melsherif695@gmail.com` everywhere | ✔ done |
| 6 | **LinkedIn** | `linkedin.com/in/mhmd-elsherif` | ✔ done |

### Certifications — keep them honest

The section lists **ISO 27001 Lead Implementer** (active) and **RHCSA → RHCE** (in progress)
as cards, and CKA / PCNSE / AZ-400 / AWS Cloud Practitioner / Google Cloud Associate / Cisco
CCNA under "previously certified" — because your own profile audit marks the dated ones
expired and the others' current validity is unconfirmed. If any is still active (AZ-400 is
the likely candidate), move it into an active card. When you renew CKA, do the same.

### Client names

Vlens, SafaSoft and Eye Egypt are named on the site. Make sure SafaSoft is comfortable being
referenced as a client; otherwise change the SafaSoft entry to "a software house (consulting)".

## Publish to GitHub Pages

```bash
cd D:\Web-Site
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/Elsherif007/elsherif007.github.io.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save**.

**Live domain:** `https://elsherif007.github.io/` (user-site repo `elsherif007.github.io`).

All links in the site are relative, so both work with zero configuration. A custom domain
can be added later in the same Pages settings (add a `CNAME` file).

## Customize

| What | Where |
|---|---|
| Name / logo | `.logo` and `<h1 class="hero-name">` in every HTML file |
| Hero tagline & facts | `index.html` → `.hero-tagline`, `.hero-facts` |
| Stats bar | `index.html` → `.stats-bar` |
| Core stack cards | `index.html` → `.core-grid` (6 highlight cards) |
| Services | `index.html` → `#services` (flagship DevSecOps card, 6 cards, Fractional Head card) |
| DevSecOps deep-dive | `index.html` → `#devsecops` (pipeline diagram, 3 cards, outcomes) |
| Certifications | `index.html` → `#certifications` |
| Skills (11 categories) | `index.html` → `#skills`; chips with class `featured` are highlighted green |
| Experience | `index.html` → `#experience` |
| Case studies | `index.html` → `#work` — Challenge / Approach / Result rows |
| FAQ | `index.html` → `#faq` |
| Terminal demo script | `assets/js/main.js` → the `SCRIPT` array |

### Adding a new article

1. Copy any file in `articles/` — it's a ready template.
2. Change the `<title>`, `<meta description>`, `.page-title`, date, read time, and the body inside `<article class="prose">`.
3. Add a new `.article-card` in `articles.html` and in the "Articles" section of `index.html`.
4. Fix the prev/next links in the `.article-nav` at the bottom.

Code blocks use this wrapper:

```html
<div class="code-block">
  <div class="code-head"><span>filename.ext</span><span class="lang">yaml</span></div>
  <pre>... <span class="cm">comment</span> <span class="kw">keyword</span>
      <span class="st">string</span> <span class="fn">function</span> <span class="nm">number</span></pre>
</div>
```

## Design notes

- **Editing `style.css` or `main.js`?** Bump `?v=N` on the `<link>` / `<script>` tags in all HTML files (currently `?v=4`) so browsers fetch the new version instead of a cached one.
- Palette, spacing, and fonts are all CSS variables at the top of `assets/css/style.css` — change `--accent` and the whole site re-themes.
- Content stays visible without JavaScript (reveal animations are opt-in via `html.js`), so link-preview crawlers never see an empty page.
- Deep links (`#services`, `#devsecops`, …) land instantly on load; nav clicks scroll smoothly.
- Fully responsive (mobile nav at 820px), respects `prefers-reduced-motion`.
- Structured data (`Person` JSON-LD) is in `index.html` for search engines.
