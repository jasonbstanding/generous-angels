# Design

## Context

Static Vue app with hash routing, deployed by pushing `dist/` to `gh-pages`. The live `gh-pages` branch holds a `CNAME` file (`whisky.jasonbstanding.com`), created on GitHub, that the build does not produce.

## Goals / Non-Goals

**Goals:** count live visits and their sources with the least code.

**Non-Goals:** separate reporting per view, custom events, joining visits with the blog's Google Analytics.

## Decisions

- **GoatCounter's standard script tag in `index.html`.** It uses no cookies, and its makers say no consent banner is needed. It skips `localhost` by default, so no hostname check is needed. GA was rejected because of the consent banner it would require.
- **Put `CNAME` in `public/`.** The build then carries it, so a forced push of `dist/` keeps the custom domain.

## Risks / Trade-offs

- [Some bots run scripts and get counted] → Treat numbers as a rough guide.
- [All views are likely to be counted as `/`] → Accepted.
- [Content blockers may block the script] → Accepted.
- [`git subtree push` is likely to be rejected, because `gh-pages` has a commit made on GitHub] → Force push, only after confirming `dist/CNAME` exists.

## Migration Plan

Build, commit `dist/`, push to `gh-pages`. Rollback: revert the commit, rebuild and push again.
