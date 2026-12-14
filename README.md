# CultureConnect

A responsive, multi-page cultural-learning experience built with semantic HTML, CSS, and vanilla JavaScript. No build process, framework, backend, or package installation is required.

## Pages and assets

- `index.html` — home, CSS people illustrations, globe, and featured learning cards.
- `explore.html` — culture spotlight, selectable map, community voice, and insight cards.
- `quests.html` — active quest progress, scrollable adventure cards, challenges, and badges.
- `learn.html` — learning plan, course catalog, study groups, and interactive reflections.
- `css/style.css` and `css/pages.css` — shared visual foundation and page-specific responsive layouts.
- `js/app.js` — mobile navigation, search, map selection, quest progress, carousel controls, and reflection form.
- `assets/images/logo.svg` — the existing vector CultureConnect speech-bubble globe mark and wordmark.

Open `index.html` directly, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Google Fonts load when an internet connection is available; system font fallbacks are included.

## Interactions and privacy

Map region choices, quest progress, and an optional display name are stored in this browser using `localStorage`. They are not uploaded or backed up. Clearing browser data may remove them. The reflection panel is local to the current page view; submitted reflections are not sent to a service. If browser storage is unavailable, the pages remain usable and affected controls indicate that progress could not be saved.

All people, maps, badges, and decorative illustrations are CSS or inline vector artwork. The project uses the existing SVG logo because no `logo.png` is included in the supplied assets.
