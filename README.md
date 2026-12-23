# Morning Edition

A personal morning reading and practice app for friends and colleagues. One static HTML page, with CSS and JavaScript kept together and editable JSON files for content.

## Run locally

Extract this project folder (or clone its repository), open it in VS Code, and open a terminal in the folder. On Windows with Python installed:

```powershell
python -m http.server 8000
```

Open http://localhost:8000 in a browser. Stop the server with Ctrl+C. No package installation or build step is required. Opening index.html directly from the filesystem is not supported now because browsers restrict local JSON fetches.

## Publish

The existing repository is `PeterHoupt/morning-edition`. The intended GitHub Pages project URL is `https://peterhoupt.github.io/morning-edition/`.

For public project hosting, publish the repository's `main` branch root through repository Settings → Pages. GitHub Pages requires a public repository on GitHub Free. The app uses relative paths for a project Pages URL. Its Tech Talk repository links infer the owner/repository from a typical GitHub Pages project address; for a custom domain or local testing, set `REPOSITORY_URL` in `index.html` to the real repository URL.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

## Sources and attribution

- Wisdom readings come from the repository's curated [content/wisdom.json](content/wisdom.json), with source links for Dhammapada editions on Project Gutenberg and Epictetus editions on Project Gutenberg or Standard Ebooks. The F. Max Müller Dhammapada edition and George Long/Standard Ebooks edition are source-specific references, but the repository's broader public-domain claims should be checked edition by edition. Project Gutenberg ebook 45109 is the Thomas W. Higginson *Enchiridion* edition and displays a 1948 copyright notice; it should not be represented as public domain without a separate rights determination.
- Standard Ebooks states that it dedicates the entirety of its ebook files, including markup and cover art, to the public domain and provides further policy at [Standard Ebooks and the Public Domain](https://standardebooks.org/about/standard-ebooks-and-the-public-domain). This policy applies to Standard Ebooks contributions; underlying source text status may still depend on the relevant jurisdiction.
- Mechanical movement titles are Henry T. Brown / *Five Hundred and Seven Mechanical Movements* titles stored in [content/mechanics.json](content/mechanics.json). The app attributes the material to 507 Movements and provides direct links to original pages. According to [507 Movements’ copyright information](https://507movements.com/about.html), 507 Movements states that it owns the copyright to its layout and animated illustrations and that animations may not be reproduced or embedded on other sites without permission. Morning Edition does not embed those animations; users follow direct links to 507 Movements. Static images and source text from the public-domain book are handled separately, and the app attributes 507 Movements. Reuse permission for 507 Simulations-hosted content remains to be established.
- Merriam-Webster is linked as a user-facing dictionary destination; no Merriam-Webster content is copied into the app's word definitions.
- Tech Talk references authoritative or primary sources where available, including The Turing Way, UK Government Data Quality Framework, Google ML Crash Course, OpenAI research, Microsoft Learn, Git documentation, SQLBolt, Snowflake documentation, and VS Code documentation. External sites retain their own terms.
- The repository's quotations, excerpts, translations, and third-party source editions have not been independently audited for every copyright, attribution, or permission requirement. Specific content requiring review includes quotations and editions in `content/wisdom.json`, Standard Ebooks-linked editions, mechanical titles/illustrations/animations from external 507 sites, and any externally hosted or linked material. Provenance or permission concerns should not be assumed resolved by a public-domain claim or a source link.
- Original app code and repository-authored explanatory text do not yet have a repository license; no repository license is selected here.

## Install and offline use

Visit the hosted app while connected and wait for it to load. Supported browsers may offer Add to Home Screen or Install App; the included manifest and icons supply the app identity. The service worker caches the core app and learning content. Reload once after initial installation before relying on offline access. Weather and external mechanical illustrations/animations still require connectivity; the app keeps the last successful weather forecast. A native OS widget with live content is not included.

The PWA requires HTTPS (or localhost for development). Progress stays in the browser/site storage. Changing devices or moving from a local HTML file to a hosted URL does not automatically transfer it.

## Content and learning

| File | Contents |
| --- | --- |
| content/words.json | Word, part of speech, definition, example |
| content/spanish.json | Vocabulary, unique ID, approximate level, example and translation |
| content/wisdom.json | Alternating Buddhist and Stoic readings with existing sources |
| content/mechanics.json | 507 movement titles |
| content/tech_talk_lessons.json | Ordered, published micro-lessons, questions, explanatory feedback |
| content/tech_talk_topics.json | Topic backlog (not displayed to users) |

The app starts with the original word, Spanish, wisdom and mechanical datasets. All content can grow. The date drives Word, Mechanical and Wisdom; Spanish and Tech Talk follow separate saved learning progress. The routine progresses through five sections without top section locators. Completing one Spanish quiz and one Tech Talk lesson completes the morning routine even if some answers are missed; optional additional quizzes and lessons remain available the same day. Spanish quizzes contain ten questions; previously missed terms are prioritized, then unseen vocabulary, then practice. Tech Talk offers a review button for completed lessons with missed answers. Previous lessons and completed quizzes may be revisited.

The original Spanish review indexes can migrate to stable IDs if the app retains the same browser/site storage. A move to a different origin (file URL, localhost or GitHub Pages) starts with separate storage. No central accounts or cross-device progress are implemented.

## Add content

- Append Spanish entries; use a new permanent ID such as es-0082. Keep their four text fields and level.
- Append Tech Talk lessons in the intended order; use new lesson and question IDs. The correct field is a zero-based index into choices.
- Add ideas to the topic bank with status idea; when creating a lesson, update the entry to match that published lesson's ID and status.
- Keep the wisdom alternation consistent. Word and wisdom banks cycle once their current content is exhausted; adding new entries increases the variety. The mechanical series is inherently 507 entries.
- Run the validation script before committing: `python tests/validate_content.py`.
- Bump the service worker cache version when changing its required app shell or assets. Content files are refreshed online and cached for offline use.

## Editorial purpose

Tech Talk builds technical confidence and sound professional habits: quality assurance, validation, documentation, reproducibility, responsible AI use, data management, version control and knowledge transfer. It explains practical concepts in brief, approachable lessons. Under the Hood begins with this app itself. No full courses, competitive gamification or standalone Python curriculum.

The initial set is ten lessons; further topics are a backlog, not generated claims ready for publication. Review each new lesson for accuracy, clarity and useful feedback before publishing.

## Checks before the first commit

The content validator and dependency-free JavaScript smoke test passed during preparation:
```powershell
python tests/validate_content.py
node tests/smoke_test.cjs
```
The smoke test simulates the DOM and browser storage; it does not confirm actual browser layout or service-worker behavior. Node is only required for this optional development test, not for running the app.

Before publication, open the app on a phone and desktop browser and confirm: the sequential page counter and backward navigation; one complete Spanish quiz and optional next quiz; one complete Tech Talk lesson and optional next lesson; routine completion and the final caught-up message; refresh to resume; weather visible only on Word; install icon; offline reload after a successful online visit. Check the public repository link once the real URL is known.
