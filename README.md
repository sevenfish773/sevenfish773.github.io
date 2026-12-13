# Sevenfish Portfolio

A small, dependency-free portfolio website for GitHub Pages.

## Content and activity data

- Project descriptions are in `index.html`.
- Commit counts, monthly totals, and recent milestones are in `app.js`.
- The statistics are a snapshot of the local Git histories through 2026-12-13: 16 MatchHub commits on the current development branch and 11 cpp-journey commits.
- Refresh `portfolioData` after future work so the public activity panel stays current. The MatchHub repository is private; the page reports its history snapshot without publishing its source.

## Local preview

From this directory, run any static HTTP server, for example:

```powershell
py -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Publish as a GitHub user site

Create a public repository named `sevenfish773.github.io`, put these files at its root, then enable GitHub Pages from the `main` branch and `/ (root)` in the repository's Settings → Pages. The user-site URL will be `https://sevenfish773.github.io/`.
