# Naman Kumar Shetty — Portfolio

Astro site, "Flight Deck" theme. Deploys to GitHub Pages on every push to `main`.

## Run locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Where to edit

| What | File |
|---|---|
| Name, links, email, hero readouts, stats, experience, education, publications, skills | `src/data/profile.ts` |
| Project case studies (one Markdown file each) | `src/content/projects/*.md` |
| Colors / fonts | `src/styles/global.css` |

## Adding images / videos to a project

1. Put the file in `public/projects/<project-name>/`, e.g. `public/projects/six-dof/architecture.png`.
2. In that project's Markdown front matter, add `src` to the matching figure:
   ```yaml
   figures:
     - { caption: "Framework architecture …", src: "/projects/six-dof/architecture.png" }
   ```
   Figures without `src` show a "media pending" placeholder. `.mp4` / `.webm` render as video.

## Deploy (first time)

1. Create a GitHub repo named **`namanshetty29.github.io`**.
2. `git remote add origin https://github.com/namanshetty29/namanshetty29.github.io.git && git push -u origin main`
3. In the repo: **Settings → Pages → Source: GitHub Actions**.
4. Site goes live at https://namanshetty29.github.io
