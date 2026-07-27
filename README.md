# Usayd Lakhani — Portfolio (editorial v2)

Warm paper, Helvetica, hairline rules, big editorial type, handwritten flower flourish overlapping the footer. Plain HTML + Bootstrap 5 from CDN. Single page.

## Deploy (GitHub Pages)
1. Public repo → `index.html` at root.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. For `usaydlakhani.com`: add a `CNAME` file with the domain, set it under Settings → Pages, point DNS (A → 185.199.108–111.153), enable HTTPS.

## Edit — search `REPLACE`
- **Portrait** — swap `.portrait .ph` for `<img src="images/portrait.jpg" alt="">` (auto B&W).
- **About** — locked first-person copy; edit freely.
- **Projects (arrow reel)** — big "PROJECTS" heading with prev/next arrows. Slides swap in place (banner, title, details all hold position, only content changes) via arrows, keyboard ←/→ when on screen, or swipe on touch. Add a project by copying a `<article class="slide">` block, updating its `data-i` and the `(n/total)` counters.
- **Legacy note** — two projects. Project 1 has three image slots (swap `.ph` → `<img>`). Project 2 is a **clickable YouTube thumbnail** linking to your drone video — it uses YouTube's auto thumbnail (`img.youtube.com/vi/VIDEO_ID/hqdefault.jpg`); change the `href` and the image `VIDEO_ID` to point elsewhere, or swap the `<img>` for your own poster still. Add a project by copying an `<article class="work up">` block.
- **Contact** — three links; hover indents + turns red.
- **Footer** — the two big words ("Usayd" / "2026"); the flower SVG sits absolutely between/over them. Nudge overlap via `.bigfoot .flower` (`width`, `transform`).

## Type & colour
`:root`: `--paper`, `--ink`, `--soft`, `--line`, `--accent` (red). Title uses a **Helvetica** system stack (real Helvetica on Mac, Arial on Windows).

## Notes
- Smooth fade-up reveals; nav underline wipe; project images de-saturate → colour on hover; contact indents on hover.
- Fully responsive; single column on mobile.
- Respects `prefers-reduced-motion`.
