# [Lab Name] website

Source for the lab website, built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages
at https://snx7qs.github.io/lab-website/.

## Editing content

| To change… | Edit |
|---|---|
| Lab name, email, address, menu | `_config.yml` |
| Home page text | `index.md` |
| Research | `research.md` |
| People | `_data/people.yml` (photos in `assets/img/people/`) |
| Publications | `_data/publications.yml` |
| News | add a file to `_posts/` named `YYYY-MM-DD-title.md` |
| Openings / contact | `join.md` |
| Colors and styling | `assets/css/style.css` |

## Adding a headshot

1. Crop the photo **square** (photos are shown square, center-cropped), about 400×400 px for members
   and up to 600×600 px for the PI, and under 200 KB. JPG is best for photos.
2. Name it in lowercase with no spaces, e.g. `meng-gu.jpg`.
3. Put it in `assets/img/people/`. Either copy it into that folder locally and commit, or on GitHub open
   that folder → **Add file → Upload files**.
4. In `_data/people.yml`, set that person's `photo:` to the file name: `photo: "meng-gu.jpg"`.

Commit and push to `main`; GitHub Pages rebuilds the site in a minute or two.

See [NOTES.md](NOTES.md) for design decisions, hosting steps (GitHub Pages and UVACreate) and the to-do list.
