# Webpage – Project status

Last updated: 2026-12-29

## Start here (for future sessions)
Read this file before changing, restoring or publishing the portfolio. Do not assume the default branch or Vercel is the current website. Verify the current GitHub Pages source/configuration and the user's confirmed URL before any deployment.

- Repository: https://github.com/fuxy-AI/zk-portfolio
- **User-confirmed correct website:** https://fuxy-ai.github.io/zk-portfolio/?v=119
- Hosting/workflow: GitHub Pages; use the Pages URL for review. Vercel and ChatGPT Sites are legacy paths, not the current review workflow.
- Working source branch found: `development`. Last content commit before this status record: `de79563baf9a19c65ebdb76d1596c9a0a415c0a5` (2026-09-28, "Add three new Micro Rodent detail cards alongside existing gallery").
- The exact Pages deployment source configuration has not been independently verified. Do not treat the `v=119` query parameter as an immutable version or commit identifier.
- The user confirmed the Pages link is the desired version on 2026-12-29.

## Expected visual state
- Hero collage contains multiple projects (Kshatriya, Croki/Kroki, Gipsy Danger, Space Marine, Sazabi), not just Kshatriya.
- Expanded Selected Works includes Kshatriya, District 9, Croki, Gipsy Danger, Space Marine, Sazabi, Micro Rodent and Rolex.
- Preserve the existing design, hero, galleries, navigation, hover/zoom and Showreel.
- The interactive Micro Rodent 3D model was deferred.

## Recovery notes
The older Vercel production URL (https://zk-portfolio-beta.vercel.app) was visually inspected and found to show the old Kshatriya-only hero from `main`. A separate Vercel preview attempt was canceled by its ignored-build rule; do not change that project setting, restore or overwrite branches, or publish to Vercel solely to review the current portfolio. GitHub Pages was the missing link in that investigation.

## Ongoing workflow
1. Read this file and compare the current website with the user's expected state.
2. Check the actual branch/commit and Pages source before modifying anything.
3. Preserve existing assets and create a recoverable checkpoint before risky edits.
4. Verify the rendered changes, report the exact review URL, and update this file after each completed work phase with date, branch, content commit, changes, deployment/verification status and remaining tasks.
