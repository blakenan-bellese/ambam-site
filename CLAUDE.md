# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A dependency-free static rebuild of https://www.ambam.us/ (American Bamboo Solutions, originally
Squarespace), intended for GitHub Pages. No build step, no package manager, no tests, no framework.
Edit the HTML/CSS/JS directly; what is in the working tree is what ships.

The directory is **not yet a git repository** — `git init` is part of the publish flow described in
`README.md`.

## Running it

Any static server from the repo root, e.g.:

```bash
python3 -m http.server 8000     # then open http://localhost:8000/
```

Opening `index.html` via `file://` mostly works but the video and relative paths behave more like
production under a server.

## Architecture

### Page structure is copy-pasted, not templated

`index.html`, `404.html`, `privacy.html`, and `terms.html` each inline their own `<header>` and
`<footer>`. There is no include mechanism. **Any change to the nav, logo, or footer must be applied
to all four files.** The subpages use a stripped header (`grid-template-columns:1fr auto 1fr` inline,
logo only, no nav/burger) — keep that shape when adding pages.

`index.html` is the whole site; everything else is a stub. Nav links are in-page anchors
(`#globalchallenge`, `#naturesneedle`, `#innovations`, `#faqs`, `#collab`), so section `id`s are the
navigation contract — renaming one means updating both nav lists in `index.html`.

### The section pattern

Every full-bleed band on the home page follows the same shape:

```html
<section class="section" id="...">
  <div class="section-bg">
    <img src="assets/images/bg-*.webp" alt="" loading="lazy">
    <div class="overlay" style="--ov: rgba(r,g,b,a)"></div>
  </div>
  <div class="section-content"> ... </div>
</section>
```

`.section` sets `isolation: isolate` and `.section-bg` sits at `z-index: -1`, which is what keeps the
background behind content without stacking bugs — don't replace it with `position: fixed`/`background-image`.
The per-section tint is the **only** intentional inline style: `--ov` is read by `.overlay` and differs
per section (it was lifted from the original Squarespace tokens). Set it inline, not in the stylesheet.

Section modifiers: `--short` (less height/padding), `--light` (dark text on a pale overlay; overrides
heading/paragraph colors), `--inset` (the "How it works" band — a flat olive background with a rounded
`.inset-wrap` card inside, rather than a full-bleed image).

### Styling

`css/style.css` is the single stylesheet for every page. All color and type values come from CSS custom
properties in `:root` at the top — change the palette there, never with hard-coded hex values further
down. Headings default to `--white` because most sections sit on dark imagery; `.section--light` is what
flips them back to `--dark-accent`.

Responsive logic is split across two breakpoints that must stay in sync: a `@media (min-width: 900px)`
block that reorders the hero (headline → subhead → button via flex `order`), and a
`@media (max-width: 899px)` block that swaps the desktop nav for the burger and compresses spacing.
Editing one without the other produces a gap at exactly 899/900px.

### JavaScript

`js/main.js` is one IIFE handling the mobile menu and the FAQ accordion (`<details>` elements, with JS
enforcing one-open-at-a-time). It is loaded by `index.html` only. Note the early
`if (!header || !burger) return;` guard: the accordion code lives *after* it, so the accordion will not
work on any page that lacks a `.burger`. Move the guard if a subpage ever needs an accordion.

Menu open/close state is a single `.is-open` class on `#header`, mirrored to `aria-expanded` and
`aria-label` on the burger. There is no third state.

### Paths

All `href`/`src` values are relative (`./`, `assets/...`, `css/style.css`). This is deliberate so the
site works when served from a repo subpath (`https://user.github.io/ambam-site/`) as well as from a
custom domain. **Never introduce root-relative `/assets/...` paths** — they break the subpath deploy.

`.nojekyll` must stay at the root so GitHub Pages serves files verbatim.

## Assets

`assets/images/` is WebP except `bg-desert.jpg`. `assets/video/how-it-works.mp4` is ~40 MB and
`assets/docs/American-Bamboo-Solutions-Overview.pdf` is ~3.3 MB — both are committed directly (no LFS),
so be deliberate about re-encoding or replacing them. The video uses `preload="metadata"` with a WebP
poster so the page doesn't pull 40 MB on load; keep that if you touch the `<video>` tag.

## Known gaps (from README.md)

- **Contact form:** the Squarespace form was dropped. The "Contact Us" / "Get in touch" buttons just
  scroll to `#collab`. Search `index.html` for `TODO` — hook up Formspree or a `mailto:` link.
- **Cart:** the Squarespace cart was intentionally removed (no store on a static site).
- `privacy.html` and `terms.html` are placeholders with no real policy text.
- Moving to the `ambam.us` domain needs a `CNAME` file plus DNS changes; see `README.md`.
