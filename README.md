# Kaelyn Wen

A bilingual portfolio for computational biology, machine learning and biomedical research. The site uses static HTML, CSS and JavaScript with no build step.

## Preview

Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` and visit [the local preview](http://127.0.0.1:8000).

## Editing

- `index.html` contains the English content and the five views. Keep the public anchors `#home`, `#research`, `#github`, `#journal` and `#cv` stable.
- `script.js` switches views using native fragment links and translates text, accessible labels and image descriptions. Update the matching translation keys when changing English text.
- `styles.css` controls typography and layout. `extras.css` contains Chinese typography, responsive rules and motion preferences.
- `assets/fonts/` contains the self-hosted Latin variable fonts Newsreader and DM Sans and their open font licenses. Chinese text uses fonts available on the reader’s device.
- `assets/images/` contains the portrait, project previews, journal photos and figures. The gdTProfiler illustration on the Research page links to Figure 5a–c from page 19 of [Wen, Huang and Park, bioRxiv (2026)](https://doi.org/10.64898/2026.11.24.769075), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The homepage and Research page share four AI-generated concept illustrations.
- `assets/projects/` contains downloadable work.

After editing, check the navigation, direct links to projects and journal entries, language switching and wrapping at narrow widths. Update the CSS and JavaScript query strings when deploying a new version.
