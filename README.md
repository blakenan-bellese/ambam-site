# American Bamboo Solutions — static site

A dependency-free static rebuild of https://www.ambam.us/ (originally Squarespace), ready for GitHub Pages.

## Layout

```
index.html            main single-page site
privacy.html          placeholder — add your policy text
terms.html            placeholder — add your terms text
404.html              GitHub Pages serves this for unknown URLs
css/style.css         all styling (palette & type match the original)
js/main.js            mobile menu + FAQ accordion behaviour
assets/images/        logo, section backgrounds, innovation photos, favicon
assets/video/         how-it-works.mp4 (1080p, 118 s, ~40 MB)
assets/docs/          American-Bamboo-Solutions-Overview.pdf
.nojekyll             tells GitHub Pages to serve files as-is
```

Fonts (Oswald, Work Sans) load from Google Fonts; body text is Arial, as on the original.

## Publish on GitHub Pages

1. On GitHub, create a **new, empty** repository (no README / .gitignore).
   - For `https://YOURNAME.github.io/REPO/` name it anything, e.g. `ambam-site`.
   - For `https://YOURNAME.github.io/` (no path) name it exactly `YOURNAME.github.io`.
2. In a terminal, inside this folder:

   ```bash
   git init -b main
   git add -A
   git commit -m "Static rebuild of ambam.us"
   git remote add origin https://github.com/YOURNAME/REPO.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   then Branch `main`, folder `/ (root)`, and **Save**.
4. Wait a minute, then open the URL shown on the Pages settings screen.

## Later: moving to ambam.us

Add a file named `CNAME` containing `www.ambam.us`, enter the same domain under
Settings → Pages → Custom domain, and point DNS at GitHub (a CNAME record for `www`
to `YOURNAME.github.io`, plus GitHub's four A records for the apex). Then cancel Squarespace.

## Known gaps / TODO

- **Contact form:** the original used a Squarespace form. It's replaced by a `mailto:` link:
  "Contact Us" scrolls to the contact section, whose "Get in touch" button opens an email to
  wes@ambam.us. Swap in Formspree or similar if a real form is wanted.
- **Cart:** the Squarespace cart icon was dropped (no store on a static site).
- **Privacy / Terms:** placeholder pages.
- **Video size:** `how-it-works.mp4` is ~40 MB. Fine for GitHub, but if you want a lighter
  page, re-encode to 720p: `ffmpeg -i how-it-works.mp4 -vf scale=1280:-2 -crf 26 -c:a copy out.mp4`.
