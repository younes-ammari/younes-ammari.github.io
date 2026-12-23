# ynsamr.com

Personal website of Younes AMMARI. A static Next.js site served by GitHub Pages from the `docs/` folder on `main`: no server, database or custom GitHub Actions.

## Develop

```bash
pnpm install
pnpm dev
```

## Update the site

1. Edit the Markdown files in `content/`:

   | File | What it holds |
   | --- | --- |
   | `profile.md` | Name, contact details, links; the text is the "About Me" section |
   | `experiences/`, `educations/`, `projects/`, `products/`, `posts/` | One file per entry: details at the top, description below |
   | `skills.md`, `certificates.md`, `awards.md` | One table row per item |
   | `tools.md` | One bullet per tool |

   To add an entry, copy a file and give it the next number. The highest number is shown first. Dates are `YYYY-MM`; leave out `endDate` for a current job.

2. Build and push:

```bash
pnpm build
git add -A
git commit -m "Update site"
git push
```

`pnpm build` regenerates `docs/`. Without it, a push does not change the live site. Don't edit `docs/` by hand.

The custom domain is set in `public/CNAME`.
