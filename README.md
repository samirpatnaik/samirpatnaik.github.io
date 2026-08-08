<!-- AI assisted development -->

# Samir Kumar Patnaik — Portfolio

Lightweight static portfolio for remote and freelance outreach. No build step, no paid hosting required.

## Stack

- HTML, CSS, and vanilla JS
- Project screenshots under `portfolio/` (thumbnails in the gallery; full images open in a lightbox)
- Free hosting via [GitHub Pages](https://pages.github.com/)
- Contact via `mailto:` and LinkedIn (no backend forms)

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
# Python
python -m http.server 8080

# Node (if you have npx)
npx --yes serve .
```

Then visit `http://localhost:8080`.

## Screenshot folders

| Folder | Used for |
|--------|----------|
| `portfolio/Upshop-Screens/` | Enterprise retail case study |
| `portfolio/e-commerce/` | Storefront gallery |
| `portfolio/woo-commerce/` | WooCommerce gallery |
| `portfolio/wordpress/` (+ `big/`) | WordPress gallery |
| `portfolio/php+mysql/` | Custom PHP / MySQL gallery |
| `portfolio/responsive/` | Responsive site gallery |

Gallery metadata is generated into `js/projects-data.js` (titles, thumbs, full image paths). Re-run a local inventory script if you add many new screenshots.

## Publish on GitHub Pages (free)

Account used: **[samirpatnaik](https://github.com/samirpatnaik)**  
Expected site URL options:

- `https://samirpatnaik.github.io/` (if repo is named `samirpatnaik.github.io`)
- `https://samirpatnaik.github.io/portfolio/` (if repo is named `portfolio`)

1. Sign in to GitHub with your account (email like `samirpatnaik@gmail.com` is only for login — not the public username).
2. Create a new **public** repository named either:
   - `samirpatnaik.github.io` for a root site, or
   - `portfolio` for a project site.
3. Push this folder to the repository:

```bash
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/samirpatnaik/YOUR_REPO.git
git push -u origin main
```

4. In GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: `main` / folder `/ (root)`
5. Wait a minute, then open the Pages URL GitHub shows.

Asset paths are relative (`css/`, `js/`, `portfolio/`), so the site works under a project subpath.

**Note:** Full PNG screenshots can be large. GitHub has a soft 1 GB repo guidance and a 100 MB per-file limit. Keep using `tn_*.jpg` thumbnails in the grid; if Pages deploy is slow, consider Git LFS or compressing oversized PNGs later.

## Edit content

| What | Where |
|------|--------|
| Name, pitch, CTAs | `index.html` hero and contact sections |
| Case studies | `#work` in `index.html` |
| Project gallery data | `js/projects-data.js` |
| Colors / typography | CSS variables in `css/styles.css` |
| Headshot | `assets/samir-patnaik.png` (used in hero + about) |

## Optional next upgrades

- Add a headshot in the hero or about section
- Add live URLs where sites are still online
- Point a custom domain at GitHub Pages later (still free hosting)
