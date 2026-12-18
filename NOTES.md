# Lab Website — Project Notes

Running log of decisions, design, and to-dos. Newest decisions at the top of each section.

## Status

- **2026-12-14** — Project started. Repo: `github.com/snx7qs/lab-website`. Jekyll skeleton created.
  First `git push -u origin main` failed because the repo had no commits yet
  (`error: src refspec main does not match any`). Fixed by making the first commit.

## Decisions

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-18 | **No live emails** anywhere on the site; write addresses as plain text `name(at)virginia.edu`. No lab-wide contact email. | Ian's rule: avoid spam harvesting. |
| 2026-12-18 | Home page has a **rotating photo carousel** (3 to 5 slides) from `_data/carousel.yml` | Ian's preferred front page layout. |
| 2026-12-14 | Build with **Jekyll**, no remote theme (own layout + CSS) | GitHub Pages builds Jekyll natively, no CI needed. Own theme keeps it simple and portable. |
| 2026-12-14 | Host on **GitHub Pages first**, maybe move to **UVACreate** later | Free and easy to start with. UVACreate gives a `virginia.edu`-style presence if wanted. |
| 2026-12-14 | Content lives in Markdown pages + YAML data files (`_data/`) | Non-technical lab members can add people/papers by editing a list. |
| 2026-12-14 | All internal links use Jekyll's `relative_url` filter | The site lives at `/lab-website/` on GitHub Pages but may live at `/` on UVACreate; only `baseurl` changes. |

## Site map (v1)

- **Home** (`index.md`) — lab summary, highlights, latest news
- **Research** (`research.md`) — research areas / projects
- **People** (`people.md`) — from `_data/people.yml` (PI, members, alumni)
- **Publications** (`publications.md`) — from `_data/publications.yml`, grouped by year
- **News** (`news.md`) — from `_posts/`
- **Join / Contact** (`join.md`) — open positions, contact info, location

## Design

- **Look:** clean, academic, text-first. Single centered column (max ~60rem), sticky top nav.
- **Colors:** UVA navy `#232D4B` (header, headings) and UVA orange `#E57200` (links/accents), on white.
  Defined as CSS variables at the top of `assets/css/style.css` so they are easy to change.
- **Type:** system font stack (no web-font downloads); comfortable line length and spacing.
- **Mobile:** nav wraps on small screens; people grid collapses to one column.
- **Images:** headshots go in `assets/img/people/`, ideally square, ~400×400 px, under 200 KB.

## Hosting

### GitHub Pages (current)
1. Push to `main`.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`**.
3. Site appears at `https://snx7qs.github.io/lab-website/` after a minute or two.
   - The repo must be **public** for Pages on a free account.
   - If a custom domain is used later, set `baseurl: ""` in `_config.yml`.

### UVACreate (possible later move)
UVACreate is cPanel hosting; it serves plain files, so upload the *built* site:
1. Set `baseurl` in `_config.yml` to `""` (or to the subfolder you will use, e.g. `"/lab"`).
2. Build locally: `bundle exec jekyll build` → output in `_site/`.
3. Upload the contents of `_site/` to `public_html/` (or the subfolder) with cPanel File Manager or SFTP.

## Local preview (optional)
Needs Ruby + Bundler. Then: `bundle install` once, `bundle exec jekyll serve`, open http://localhost:4000/lab-website/.
Alternatively, just push and check the GitHub Pages URL.

## Gotchas

- **This folder is inside OneDrive.** OneDrive syncing `.git/` can lock or corrupt files. If git acts strangely,
  pause OneDrive sync or move the repo outside OneDrive (e.g. `C:\Users\steve\code\lab-website`).
- Don't commit large files (raw data, videos). Link to them instead. Keep PDFs of papers small or link to the publisher/arXiv.
- Get consent before posting photos or personal details of lab members.

## To-do

- [x] Fill in real lab name, department and room in `_config.yml`
- [ ] Add 3 to 5 carousel photos (`assets/img/carousel/`, listed in `_data/carousel.yml`)
- [ ] Turn on GitHub Pages in the repo settings
- [ ] Write Home and Research text
- [ ] Add people + headshots
- [ ] Add publications (consider generating `_data/publications.yml` from a BibTeX file later)
- [ ] Add a lab logo / favicon
- [ ] Decide: stay on GitHub Pages or move to UVACreate
