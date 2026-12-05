## Workflow & verification
- When doing visual/frontend work, open the result in a visible browser window for the user to inspect (asked to "open in the browser of vscode to check") — verify live in a headed browser, not just headless screenshots. Confidence: 0.7
- For browser automation and visual checks, use the already-installed browser-use skill/tool — do not install agent-browser or other browser automation tools. Confidence: 0.9
- Wants browser automation isolated in a dedicated browser/profile rather than driving their everyday Chrome — "can it use separate browser so even if I change tab its not gonna be a problem", while still letting them watch it and type input in that window; later explicitly approved setting this up ("yes do that"). Also dislikes stray console/python windows flashing on screen. Confidence: 0.8
- Prefers tasks to begin by activating the relevant skills (prefixed a request with "Use skills"). For UI/frontend polish work specifically, they want the design/UI skill driving the change rather than browser automation/"No need to use browser-use skill. use ui skills to make it better". Confidence: 0.7
- When a defect is found and fixed on one page, audit every other page/route for the same problem and fix it everywhere — asked to "check all other pages for same problem" after a layout fix on two pages. Confidence: 0.7
- Works in the project files concurrently with the assistant (hand-tuned CSS variables like `--soft-text`, externally changed the container rule, closed the browser tab and stopped the dev server mid-session) — re-read on-disk state before editing and preserve the user's own manual tweaks instead of overwriting them. Confidence: 0.6

# Tastes
See [tastes/taste.md](tastes/taste.md)
