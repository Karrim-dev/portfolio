# Karrim Ashraf — personal portfolio

Single-page static site, English at `/` and Arabic at `/ar/`. Black and deep gold, no build step,
no framework, no tracking, no third-party requests at runtime (fonts are self-hosted).

## Files

```
index.html            English page
ar/index.html         Arabic page (dir="rtl")
styles.css            all styling, both languages
script.js             reveal on scroll, scroll progress, cursor, magnetic buttons, parallax
cv.pdf                the CV the Download CV buttons point to
fonts/                self-hosted woff2 (Google Fonts, OFL licence)
README.md             this file
```

## Run it locally

```bash
cd portfolio
python3 -m http.server 8000
# open http://localhost:8000  (Arabic: http://localhost:8000/ar/)
```

Opening `index.html` directly from the file system also works, except the Arabic page's
`../styles.css` path needs a server. Use the command above.

## Put it online free

### Option A — Vercel (about a minute)

1. Sign in at https://vercel.com with GitHub.
2. **Add New → Project**, choose the repository that contains this folder.
3. Framework preset: **Other**. Build command: empty. Output directory: empty (or `.`).
4. **Deploy**. You get `something.vercel.app`.

If the site lives in a subfolder of the repository, set **Root Directory** to that folder.

### Option B — GitHub Pages

```bash
cd portfolio
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/Karrim-dev/portfolio.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
The site appears at `https://karrim-dev.github.io/portfolio/`.

For `https://karrim-dev.github.io/` with no subpath, name the repository `Karrim-dev.github.io`.

All paths in the site are relative, so both options work without edits.

## The CV

The Download CV button in the hero, the CV row in Contact and the CV link in the footer all point
to `cv.pdf` at the site root (the Arabic page uses `../cv.pdf`). To replace it, overwrite that file
with a new PDF and keep the name `cv.pdf`.

## Editing

- Text: `index.html` for English, `ar/index.html` for Arabic. One section per block:
  hero, projects, other builds, skills, about, contact.
- Colour and type: the variables at the top of `styles.css` (`--gold`, `--bg`, font stacks).
- Projects: each one is an `<article class="project">` with a side column (number, tags, meta)
  and a body (title, paragraphs). The side column is sticky on desktop.
- Adding a project: copy an article, change the number, tags, title and text.

## Performance

Lighthouse 12, throttled mobile (simulated slow 4G, 4x CPU slowdown), run against the local server:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| English, mobile | 97 | 100 | 100 | 100 |
| Arabic, mobile | 98 | 100 | 100 | 100 |
| English, desktop | 100 | 100 | 100 | 100 |
| Arabic, desktop | 100 | 100 | 100 | 100 |

Mobile: FCP 1.4-1.8s, LCP 2.3s, TBT 0ms, CLS 0. The only remaining mobile deductions come from the
local test server (no gzip, no cache headers) and unminified CSS. Vercel and GitHub Pages compress
and cache static files, so those go away once it is deployed.

How it stays light:

- No JavaScript libraries. `script.js` is about 5 KB and uses CSS transforms only.
- No WebGL, no 3D, no video, no images.
- Fonts self-hosted: Instrument Serif (Latin display), Inter (variable, 300-500), JetBrains Mono,
  Amiri and IBM Plex Sans Arabic for the Arabic page. Each page preloads only the two it paints first.
- All motion is transform/opacity, driven by one `requestAnimationFrame` loop on scroll.
- `prefers-reduced-motion` turns off the reveal, the marquee, the cursor and the parallax.
- The custom cursor and magnetic buttons only exist on devices with a fine pointer.

## Notes

- Contact is LinkedIn, GitHub and the CV. No email address on the page.
- Workflow links point at the public `ai-automation-portfolio` repository.
- Fonts are SIL Open Font License; they are in `fonts/` so the page never calls Google.
