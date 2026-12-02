# Abhimanyu Bundela — Game Developer Portfolio

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. It is designed to be uploaded directly to Hostinger shared hosting or any standard web host.

## Included

- Responsive landing page and mobile navigation
- Professional game projects, independent games and concepts
- Unreal Engine plugin and framework portfolio
- Skills, workflow and contact sections
- Project filtering and detail pop-up interactions
- Search/social preview metadata and SVG favicon
- No build process, server runtime, database or package installation required

## Before publishing — important edits

1. Open `assets/config.js` in a text editor.
2. Replace `YOUR_EMAIL_HERE` with the email address you want clients to use.
3. Add your confirmed public profile URLs in the `links` object if you want them included in a future revision. The current design does not display unprovided social accounts.
4. Review project descriptions and status labels. Some projects are private, prototypes or in development; keep those labels accurate before making the site public.
5. Add your own screenshots, gameplay footage, downloadable demos or store links when you have shareable assets. The current visuals are original CSS artwork/placeholders, not screenshots from the games.

## Hostinger deployment

### Option A — Hostinger File Manager

1. Sign in to Hostinger and open **Websites**.
2. Choose your domain and open **Manage**.
3. Open **Files → File Manager**.
4. Open the website document root, usually `public_html`.
5. If this is a new site, remove or back up the default placeholder `index.php` / `index.html` so it does not take precedence.
6. Upload `abhimanyu_game_dev_portfolio.zip` (or the extracted contents) into `public_html`.
7. Extract the ZIP. Ensure that `index.html` is directly inside `public_html`, not nested one folder deeper.
8. Visit your domain over HTTPS and test the navigation, filters and contact button. Use Ctrl+Shift+R (hard refresh) after replacing files so the browser loads the updated JavaScript.

### Contact button behavior

- For a Gmail address (`@gmail.com`), **Get in touch** opens a pre-addressed Gmail compose window in a new browser tab. This avoids relying on a configured Windows desktop mail app.
- For another valid email address, it uses a `mailto:` link and therefore depends on a default mail application or browser mail handler being configured.
- The email address in `assets/config.js` must be plain text, for example `name@gmail.com` — do not add `mailto:` and do not URL-encode the `@` symbol.

### Option B — FTP

1. In Hostinger, open the FTP account details for the domain.
2. Connect with an FTP client such as FileZilla.
3. Upload the **contents** of this folder into `public_html`.
4. Confirm `index.html` and the `assets` folder are at the same level.

## Local preview

Double-click `index.html` to preview the site in a modern browser. For the best experience, test at desktop and mobile widths. Google Fonts are loaded from Google Fonts; the site uses system fallbacks if that service is unavailable.

## File structure

```text
abhimanyu_game_dev_portfolio/
├── index.html
├── README.md
└── assets/
    ├── config.js
    ├── favicon.svg
    ├── main.js
    └── style.css
```

## Accuracy notes

The portfolio content is based on project details shared in conversation. It distinguishes professional projects from independent frameworks, active development and concepts. It does not claim that every listed plugin is commercially released or publicly available. Bounty Hunter, ROAR, Hangry Petz, Air Events and Project Hydro / Keresverse are listed as professional project experience; private project specifics are kept high-level. The page intentionally leaves public links, contact details, screenshots and store URLs for you to supply rather than inventing them.
