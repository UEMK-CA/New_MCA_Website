# Department of Computer Applications — Website (Demo)

A modern, static, dependency-free website template for a Computer Applications department, ready to host on **GitHub Pages**. No build tools, no framework — just HTML, CSS, and vanilla JS.

## Live pages included

| Page | File |
|---|---|
| Home | `index.html` |
| Mission & Vision | `mission-vision.html` |
| PO – PEO – PSO | `po-peo-pso.html` |
| About Us | `about.html` |
| Events | `events.html` |
| Syllabus | `syllabus.html` |
| E-Contents | `econtents.html` |
| Academic Calendar | `academic-calendar.html` |
| Gallery | `gallery.html` |
| Achievements & Accolades | `achievements.html` |
| Placements & Alumni *(bonus tab)* | `placements-alumni.html` |
| Contact Us | `contact.html` |

## Folder structure

```
dca-website/
├── index.html                      # Home
├── mission-vision.html
├── po-peo-pso.html
├── about.html
├── events.html
├── syllabus.html
├── econtents.html
├── academic-calendar.html
├── gallery.html
├── achievements.html
├── placements-alumni.html
├── contact.html
├── assets/
│   ├── css/
│   │   └── style.css              # design tokens + all page styling
│   ├── js/
│   │   └── script.js              # nav toggle, scroll reveal, terminal animation, form demo
│   ├── images/
│   │   └── gallery/                # put real photos here (jpg/png/webp)
│   └── docs/
│       ├── syllabus/                # real syllabus PDFs go here (same filenames as linked)
│       └── econtents/               # subject-wise folders for notes, slides, notebooks
│           ├── dsa/  dbms/  ml/  networks/  web/  os/
├── .nojekyll                        # tells GitHub Pages to serve files as-is
└── README.md
```

Everything under `assets/docs/` currently contains placeholder `.pdf`/`.txt` files — swap them for your real documents using the same file names, and the existing links on the Syllabus and E-Contents pages will work immediately.

## Design

- **Palette:** Ink Navy `#16223B`, Paper `#F6F7F4`, Amber `#E8A33D`, Teal `#1F8A82`, Slate `#4A5568`, Charcoal `#1E2430`
- **Type:** Space Grotesk (headings), Inter (body text), IBM Plex Mono (codes like `PO1`, `PSO2`, course codes, dates)
- **Signature element:** an animated terminal on the homepage hero, nodding to the department's subject matter
- Fully responsive, keyboard-focus visible, and respects `prefers-reduced-motion`

## How to host on GitHub Pages

1. **Create a repository** on GitHub (e.g. `dca-department-website`).
2. **Upload these files** to the repository root — either via `git push` or by dragging files into GitHub's web uploader.
   ```bash
   git init
   git add .
   git commit -m "Initial department website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then **Save**.
6. Wait 1–2 minutes — your site will be live at:
   ```
   https://<your-username>.github.io/<your-repo>/
   ```

If you'd like the site at the root domain `https://<your-username>.github.io/` (no repo name in the URL), name the repository exactly `<your-username>.github.io`.

## Customising

- **Colours/fonts:** edit the `:root` variables at the top of `assets/css/style.css`.
- **Navigation items:** edit the `<nav class="nav-links">` block — it's repeated at the top of every HTML file, so update it in all files (or migrate to a static-site generator like Jekyll/Eleventy later if you want a single shared include).
- **Content:** each page's text lives directly in its HTML file — search for the section you want to change and edit in place.
- **Contact form:** the form in `contact.html` is a front-end-only demo. Wire it to a real backend using a service like Formspree, EmailJS, or your institution's own mail server.

## Browser support

Plain HTML/CSS/JS — works in all modern browsers, no build step required, no npm install needed.
