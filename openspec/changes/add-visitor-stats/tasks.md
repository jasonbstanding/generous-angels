# Tasks

## 1. Prepare

- [x] 1.1 Owner creates a free account at goatcounter.com and supplies the site code; verify the dashboard at `https://<code>.goatcounter.com` opens
- [x] 1.2 Set aside the uncommitted work on `feature/imagegen` (for example with `git stash`) and branch from `main`; verify `git status` shows no changes under `src/`

## 2. Implement

- [x] 2.1 Add `<script data-goatcounter="https://<code>.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` to `index.html`; verify with `npm run preview` that no request goes to `<code>.goatcounter.com`
- [x] 2.2 Add `public/CNAME` containing `whisky.jasonbstanding.com`; verify `npm run build` succeeds and `dist/CNAME` has that content

## 3. Release

- [ ] 3.1 Commit the source and rebuilt `dist/`, and merge to `main`; verify `git show main:dist/CNAME` and that `main:dist/index.html` contains the script
- [ ] 3.2 Deploy with `git subtree push --prefix dist origin gh-pages`, or if rejected the forced split push in the README; verify `origin/gh-pages` contains `CNAME` and `https://whisky.jasonbstanding.com/` loads
- [ ] 3.3 Visit the live app and verify the visit appears in GoatCounter and no analytics cookie is set
- [ ] 3.4 Restore the work set aside in 1.2; verify the four modified files are back on `feature/imagegen`
