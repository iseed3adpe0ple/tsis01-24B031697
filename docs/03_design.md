# Design

## Sitemap and wireframes

- Sitemap: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) (Mermaid)
- Desktop wireframe (1280 px): [`diagrams/wireframe-desktop.svg`](diagrams/wireframe-desktop.svg)
- Mobile wireframe (375 px): [`diagrams/wireframe-mobile.svg`](diagrams/wireframe-mobile.svg)

The site has one main page with eight anchored sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) and a separate `404.html`.

## UML diagrams

Editable Mermaid sources (render on GitHub or at mermaid.live):

- Sequence diagram, language switching: [`diagrams/use-case-sequence.mmd`](diagrams/use-case-sequence.mmd)
- Component / class diagram of the front end: [`diagrams/class-components.mmd`](diagrams/class-components.mmd)

## Architecture and page structure

Static front end, no server code and no database:

```
src/                      (uploaded as-is to InfinityFree htdocs/)
  index.html              semantic page: header > nav, main > 8 sections, footer
  404.html                error page with language switch
  assets/css/styles.css   mobile-first CSS with CSS variables
  assets/js/app.js        I18n, Menu, ContactForm, Reveal modules (vanilla JS)
  i18n/kk.json            all Kazakh text
  i18n/ru.json            all Russian text
  i18n/en.json            all English text
  favicon.svg
  .htaccess               HTTPS redirect, security headers, ErrorDocument 404
```

`index.html` contains English text as a built-in fallback, and every translatable element carries a `data-i18n="key"` attribute. `app.js` replaces the text from the selected JSON dictionary.

## Navigation

- Desktop: horizontal navigation in a sticky header, language buttons on the right.
- Mobile (< 768 px): a menu button (`data-testid="menu"`, `aria-expanded`) opens the navigation and the language buttons; a link click closes the menu.
- A skip link ("Skip to content") is the first focusable element.
- Navigation links are in-page anchors, so the visitor never leaves the page and never loses the chosen language.

## Language switching

1. On load `pickLanguage()` chooses: `?lang=` parameter → saved value in `localStorage` → browser language (`kk`, `ru`) → `en`.
2. The dictionary `i18n/<code>.json` is fetched once and cached in memory.
3. Every `[data-i18n]` element gets its text; `[data-i18n-attr]` sets `placeholder`, `aria-label`, `alt` and `content` attributes; `<title>` and `<meta name="description">` are updated.
4. `document.documentElement.lang` is set to `kk`, `ru` or `en`; the active button gets `aria-pressed="true"`.
5. The choice is saved to `localStorage` and the URL is updated with `history.replaceState` so a link can be shared in a given language.
6. If the JSON cannot be loaded, the English text built into the HTML stays and the page keeps working (graceful failure).

Language buttons: `data-testid="lang-kk"`, `lang-ru`, `lang-en`, on every page (index and 404).

## Storage

- No server-side storage, no database, no cookies.
- `localStorage["lang"]` stores only the language code in the visitor's browser.
- Source files are stored in the public GitHub repository (backup) and deployed copy in InfinityFree `htdocs/`.

## Design decisions and trade-offs

### D-01: One JSON dictionary per language with client-side rendering, instead of three separate HTML copies

- **Chosen:** one `index.html` + `i18n/{kk,ru,en}.json`.
- **Pros:** content separated from presentation (NFR-06); structure is identical in all languages; adding a fourth language means adding one JSON file; easy to check that all keys exist.
- **Cons:** text appears after JavaScript runs (a short flash of English); search engines index mainly the English fallback; without JavaScript only English is available.
- **Alternative rejected:** `/kk/`, `/ru/`, `/en/` folders with three HTML copies — better for SEO and no-JS visitors, but every layout change must be done three times, which breaks maintainability and risks inconsistent translations.

### D-02: Contact form opens the visitor's mail client (`mailto:`) instead of a PHP mail handler

- **Chosen:** client-side validation, then `mailto:` with subject and body filled in.
- **Pros:** works on the InfinityFree free plan, where PHP `mail()` is heavily restricted and most messages are rejected (source: InfinityFree forum article "Sending email from your website (PHP mail)", https://forum.infinityfree.com/t/sending-email-from-your-website-php-mail/49242); no visitor data reaches a server; no spam handling, no CAPTCHA, no secrets.
- **Cons:** needs a configured mail client on the visitor's device; I cannot count messages.
- **Alternative rejected:** third-party form services (Formspree etc.) — they would store visitors' data at a third party and need an account key.

### D-03: Vanilla HTML/CSS/JS without a CSS framework

- **Chosen:** own CSS (~ a few KB) and vanilla JS.
- **Pros:** fast loading (NFR-05), no dependency licences, nothing unused to remove, every line can be explained during the demo.
- **Cons:** more CSS written by hand; no ready-made components.
- **Alternative rejected:** Bootstrap / Tailwind from a CDN — larger download and an extra third-party host to trust.

## Reused components

None in v1.0: no frameworks, libraries, fonts, icons or images from third parties. Diagrams use Mermaid syntax only as a text format (the Mermaid renderer is not shipped with the site). See [`../LICENSES.md`](../LICENSES.md).
