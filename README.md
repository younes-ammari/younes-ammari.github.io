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
   | `profile.md` | Contact details and titles at the top, then the Doctor and Developer texts |
   | `projects/` | One file per project, shown in number order |
   | `services.md` | One table row per service |
   | `background.md` | Two lists: jobs and awards |
   | `archive/` | Old content, not shown on the site |

   In a project, `## Clinic` is the problem (left) and `## Code` is the solution (right). Projects with an `image` get a picture; the others show as one line. Put pictures in `public/assets/images/`.

2. Build and push:

```bash
pnpm build
git add -A
git commit -m "Update site"
git push
```

`pnpm build` regenerates `docs/`. Without it, a push does not change the live site. Don't edit `docs/` by hand.

The custom domain is set in `public/CNAME`.
