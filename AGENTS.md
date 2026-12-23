# Morning Edition project instructions

- Keep this a lightweight static HTML/CSS/JavaScript app. No framework, server database, accounts, or new dependencies without explicit approval.
- Preserve the existing newspaper-inspired appearance and mobile-first experience. Weather appears only on Word of the Day.
- Tech Talk helps working professionals gain confidence with technology and learn sound data practices. Explain why tools and practices matter. General coding concepts, not a standalone Python curriculum.
- Tech Talk lessons are short, purposeful, sequential, and can be completed at any pace. Each has a substantive explanation, 2–3 quiz questions with clear feedback, and a practical activity only where it adds value. A practical exercise may be the subject of a subsequent lesson.
- Spanish and Tech Talk follow independent learner progress, not calendar dates. Wrong answers should be offered for review; advancing on the same day must remain possible.
- Keep shared content in JSON. IDs are permanent. Never reuse, renumber, or silently delete IDs already published. Retain old data when possible; append new content and preserve the lesson sequence unless requested otherwise.
- Use original wording and credible primary sources where appropriate. Do not copy proprietary lesson text or include sensitive work data.
- Before committing, validate content and exercise the changed interaction locally. Explain changes, assumptions, and limitations concisely.
- Do not add a native widget, authentication, certificates, analytics or formal course infrastructure unless requested.

## Morning Edition editorial and design principles
- Use a guided, sequential morning routine: Word of the Day, Spanish, Mechanical Movements, Daily Wisdom, and Tech Talk. No top section locators; the page counter and bottom primary actions advance the routine and backward navigation remains available.
- Completing one Spanish quiz and one Tech Talk lesson satisfies the morning routine regardless of quiz/lesson score. Optional additional quizzes and lessons remain independent and available on the same day.
- Keep the daily routine distinct from optional continuing learning. Ending copy should be concise and should not add timers, streaks, medals, confetti, or other gamification.
- Preserve the newspaper-inspired, mobile-first editorial style. Use sky blue #C2DBFA, pastel pink #F5BFDB, deep indigo #222448, cobalt #263D9C and warm cream #EDE8D8. Word, Mechanical and Tech Talk sections use sky; Spanish and Wisdom use pink; reading panels are warm cream. Render the light theme regardless of operating-system preference.
- Tech Talk lessons should be short, sequential and phone-usable. Practical exercises stay in their lesson sequence; when a computer is recommended, say so and explain how to open project files in VS Code or another text editor. Desktop completion must not block routine continuation.
- Preserve the existing "Under the Hood" sequence. Future AI topics may cover learning, inference, natural-language-to-code translation, training versus conversational context, external tools, hallucinations, uncertainty, human oversight and agentic workflows, but do not expand the lesson library into a comprehensive AI curriculum.
- Teach AI benefits and risks without presenting AI as infallible or distrusting it wholesale. Plausible generated answers are not necessarily verified facts and inference can be wrong. Reinforce source checking, output validation, relevant context and responsible handling of sensitive information.

## Tech Talk lesson standards
- Preserve the 10 published Under the Hood lessons and their sequence. Append new lessons only, with permanent unique lesson and question IDs and saved-progress-compatible IDs.
- Match each published lesson to one topic-backlog entry and update that entry to published rather than creating duplicate published topics. Preserve unrelated unpublished ideas.
- Each lesson should define one concept, explain why it matters, include a concise practical example where appropriate, and remain suitable for a brief morning session. Assume no programming expertise unless the subject requires it.
- New lessons should have approximately 100–150 words of substantive explanation, 2–3 meaningful questions with plausible alternatives and explanatory feedback for every option, plus credible references using the existing `references` structure.
- Teach AI benefits and limitations accurately: explain inference and uncertainty, hallucinations and sycophancy, and that plausible output is not verified fact. Discuss training/evaluation incentives where relevant without claiming they are the sole cause.
- Emphasize source checking, reproducibility, validation, relevant context, sensitive-data protection and human responsibility. Prefer primary or authoritative documentation and never invent citations.

## Spanish vocabulary content standards
- Preserve published entries and permanent IDs. Append new entries; never reuse, renumber, or silently delete published IDs.
- Target natural everyday Mexican Spanish at approximately A1-A2 difficulty. Include individual words, useful phrases, common verbs and conversational expressions from practical domains.
- Each entry requires a stable unique ID, `level`, `spanish`, `english`, `example`, and `translation`; values must be non-empty and levels must be A1 or A2.
- Prefer natural, unambiguous English meanings and Spanish examples. Translations should preserve the example's meaning without unnatural literal phrasing.
- Preserve Spanish accents and punctuation. Avoid duplicate or near-duplicate Spanish terms and entries whose English answers could reasonably include multiple meanings.
- Validate exact library counts for planned expansions, sequential permanent IDs for appended entries, unique IDs, unique normalized Spanish terms, required fields and valid levels.
## Development Principles and Approval Boundaries

- Prefer the simplest solution that meets the objective.
- Investigate existing solutions before building new ones.
- Prefer authorized external resources, URLs, APIs,
  and embeds over unnecessary duplication of content.
- Use conventional programming for deterministic tasks.
- Preserve existing working functionality.

### Require approval before

- Downloading or generating assets in bulk.
- Generating large amounts of content.
- Introducing dependencies or infrastructure.
- Changing unrelated functionality.
- Expanding the agreed scope.

For unfamiliar approaches, demonstrate one to three
examples before scaling up.

### Change Control

- Make one focused, testable change at a time.
- Identify expected changes before implementation.
- Review Git diffs and run relevant tests.
- Stop and report unexpected regressions.
- Do not weaken tests to obtain passing results.
- Do not commit or push without approval.