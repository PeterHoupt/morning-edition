# Morning Edition

A personal morning reading and practice app for friends and colleagues. One static HTML page, with CSS and JavaScript kept together and editable JSON files for content.

## Run locally

Extract this project folder (or clone its repository), open it in VS Code, and open a terminal in the folder. On Windows with Python installed:

```powershell
python -m http.server 8000
```

Open http://localhost:8000 in a browser. Stop the server with Ctrl+C. No package installation or build step is required. Opening index.html directly from the filesystem is not supported now because browsers restrict local JSON fetches.

## Publish

Create a GitHub repository named `morning-edition`, then commit the contents of this folder at its root. For public hosting, publish from the main branch root via Settings → Pages. On GitHub Free, Pages requires a public repository; decide whether you are comfortable publishing the code and content before enabling it. A private working repository is fine during development. No repo has been created by this package.

The app uses relative paths to work at a project Pages URL. Its Tech Talk repository links infer the owner/repository from a typical GitHub Pages project address; for a custom domain or local testing, set REPOSITORY_URL in index.html to the real repository URL.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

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
