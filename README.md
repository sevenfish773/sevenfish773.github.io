# Sevenfish Portfolio

A small, dependency-free portfolio website for GitHub Pages.

## Content and activity data

- Project descriptions are in `index.html`.
- Commit counts, monthly totals, and recent milestones are in `app.js`.
- The statistics are a snapshot of local Git histories through 2026-12-13: 16 MatchHub commits on the current development branch, 11 cpp-journey commits, and 2 commits in the local two-player-game repository (29 total).
- Refresh `portfolioData` after future work so the activity panel stays current. MatchHub is private, and the two-player-game repository has no GitHub remote yet; their cards disclose those limits instead of linking to unavailable source code.

## Local preview

From this directory, run any static HTTP server, for example:

```powershell
py -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Publish as a GitHub user site

Create a public repository named `sevenfish773.github.io`, put these files at its root, then enable GitHub Pages from the `main` branch and `/ (root)` in the repository's Settings → Pages. The user-site URL will be `https://sevenfish773.github.io/`.
