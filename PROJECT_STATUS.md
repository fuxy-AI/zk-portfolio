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

## 2026-12-29 – Responsive layout (V120)
- Content commit: `608bdba60682c9a4ae6058b9f52b3a82989f4a1d`. Previous recoverable baseline: `fcabf8684e04032b3f320b57b3dd5478e476bf98`.
- Preview: https://fuxy-ai.github.io/zk-portfolio/?v=120 (GitHub Pages workflow completed successfully: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52543027950).
- Added `responsive-layout.css`, loaded last; removed fixed body zoom and constrained hero geometry at CSS viewport widths up to 2000px; tablet/phone hero uses all seven cards; smaller galleries use non-overlapping grids; narrow navigation uses two rows. Updated `selected-work.js` to avoid inline hero transforms at those widths and support resizing. The established layout above 2000 CSS px is preserved by design.
- GitHub files and deployment verified. Direct visual QA at 4K, 1440p, 1080p, tablet and phone sizes is still pending; V119 remains the last user-confirmed visual checkpoint, not an immutable rollback URL. Legacy apply-vXX workflows continue to report failures; the Pages deployment itself succeeded.

## 2026-12-29 – Unified fluid responsive design (V121)
- The user clarified that responsive design must work continuously at all viewport widths, browser zoom levels and window sizes—not just add a mobile version.
- Content commit: `123d5c7613c37f613777049967b2a002c5eec89e`. V120 rollback checkpoint: `e8192ca230fd98a8a77849490412665269010790`.
- Preview: https://fuxy-ai.github.io/zk-portfolio/?v=121 (GitHub Pages workflow succeeded: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52544783630).
- Shared `fluid-layout.css` governs all viewport sizes: maximum content width, fluid spacing and typography, wrapping flex/grid, container-driven hero/gallery composition, proportional images, sticky navigation, and reduced-motion behavior. Kept the original asset lists and lightbox functionality. The old layout-only CSS files remain in Git but are no longer loaded. The old fixed-pixel hero positioning script and thumbnail-stack calculations were removed; keyboard activation remains.
- Static verification: all three scripts passed Node syntax checks, CSS delimiters balanced, generated HTML contains seven hero cards and the Showreel, and loads the new stylesheet. Live deployment successful. Multi-viewport visual checks remain pending because the local Chromium executable was missing. Do not claim full visual verification until checked; V119 is still the last user-confirmed visual checkpoint.

## 2026-12-29 – Automatic performance optimization (V122)
- Rollback checkpoint: `fcd6d87df4adb677e2076a84102b23d126353c8b` (V121).
- Pages workflow now generates separate, content-hashed WebP variants at widths 320/640/1280/1920/2560 (no upscaling, quality 88), preserving original files and original lightbox URLs. Skips already smaller, animated or CMYK source images. Gallery images lazy-load; primary hero image high priority. Builds the existing composed homepage into static HTML, removing its runtime base.html fetch.
- Optimized variants exist only in the deployment artifact; Git history does not store generated WebP binaries. GitHub Actions run summary and `image-optimization-report.json` report counts and a 640px-candidate transfer comparison, not actual Lighthouse results. Future development pushes rebuild automatically.
- Fixture tests: seven optimized hero images, one high priority, original URLs preserved; JavaScript syntax checked. Actual deployment and visual/Lighthouse verification pending.
- Review: https://fuxy-ai.github.io/zk-portfolio/?v=122 (cache key, not immutable version).
- First CI run detected pre-existing truncated image `development/assets/kshatriya-08.jpg`; now logs unreadable files as skipped and preserves originals without halting the rest of the build. Main asset uploads dispatch development Pages workflow (main integration commit `fc65f23a9f5daeb48a6edf9ec178700b10d2216c`); main portfolio content unchanged. ChatGPT hourly condition monitor configured for future completed runs.
- Real CI optimization run 52550081860 succeeded in generating 341 unique derivatives for 89 of 95 originals (85.38 MB original total, 55.71 MB generated variants; 94.4% transfer reduction in 640px-candidate comparison, six skipped). Static HTML and JS checks passed. Artifact upload succeeded; Pages deployment initially failed because artifact metadata was not yet visible to the deploy action (artifact subsequently confirmed via API). Added a bounded metadata readiness check before deploying. No live speed claim yet.

### V122 — Completed deployment
- Content commit: `858c39805a139fc07c14ec1c829203cb9dfd6ad9` (main asset dispatcher: `fc65f23a9f5daeb48a6edf9ec178700b10d2216c`); rollback checkpoint remains `fcd6d87df4adb677e2076a84102b23d126353c8b`.
- GitHub Pages workflow **success**, 2026-12-29: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52550659486. Actual Pages environment URL: https://fuxy-ai.github.io/zk-portfolio/ . Review cache key: https://fuxy-ai.github.io/zk-portfolio/?v=122 .
- Verified from successful run logs: 95 images, 85.38 MB source; 89 optimized; 341 unique WebP variants, 55.71 MB aggregate; 94.4% transfer reduction in 640px-candidate comparison; six skipped (four decode failures including two old Kshatriya placeholder JPGs and both old logo PNGs). Unreadable originals preserved. Static HTML composition and JS syntax checks passed. Artifact visibility wait solved transient deployment failure.
- Automatic processing on development pushes and main asset uploads configured; main-trigger dispatch not yet exercised by a new asset upload. Future ChatGPT conditional notifications check hourly, report new completed workflow runs, no alert if no changes. Reports are generated at `image-optimization-report.json` in the published site and in Actions job summary. Direct live visual/Lighthouse verification remains pending; public web-fetch tool could not access Pages, so do not equate deployment success and synthetic image tests with measured live performance. No Vercel edits.

## 2026-12-29 – Adaptive performance (V123)
- Rollback checkpoint: `73c761e67194270fcdb2cd6b1e741b41b86612ef` (V122 verified deployment).
- Added `adaptive-performance.js/css`: automatic full/balanced/light effect modes. Starts conservatively with coarse browser CPU/memory hints (when exposed), then samples real requestAnimationFrame cadence in four 2.4s windows at startup and on subsequent activity. Two consecutive overloaded windows downgrade one tier; no automatic upgrade within a session. Reduced-motion preference overrides forced settings. No telemetry or hardware identification.
- Full: 14/8 ambient particles (desktop/mobile), up to 60 FPS, max 2.5 million ambient canvas pixels. Balanced: 6/4, up to 30 FPS, max 0.8 million canvas pixels, static hero float, reduced blur/compositing. Light: zero ambient particles/draw loop, static collage and reduced shadows/transitions. Canvas uses two cached glow sprites rather than regenerating gradients every frame. Ambient rendering and decorative hero animations pause when the hero is offscreen/the tab is hidden. Original images, responsive markup, all seven hero cards, galleries, lightboxes, YouTube showreel remain intact.
- Removed redundant nav marker measuring/observers; coalesced scroll progress and language marker layout work to one frame. CI runs deterministic adaptive policy/lifecycle tests on each publish.
- Manual test URLs (same website, effects only): `?v=123&perf=full`, `?v=123&perf=balanced`, `?v=123&perf=light`; auto mode `?v=123`. Respect reduced-motion regardless of override. Diagnostic state `window.portfolioPerformance` (mode, reason, sampled FPS, ambient settings); no data sent or stored.
- Local VM verification passed: 60/30/15 FPS simulated, weak CPU hint, manual override, reduced motion, pixel budgets, hidden/offscreen lifecycle. All changed JavaScript and inline scripts passed Node syntax checks; fixture composed HTML contains seven optimized hero images and one adaptive script/stylesheet, unchanged showreel. Actual Pages deployment and live Core 2/visual/Lighthouse checks pending.

### V123 – deployed and checked
- Content commit: `5967ace3ed8c8d8b04f191c04ccc5b632e4e9665`. GitHub Pages run SUCCESS: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52553729682. Review https://fuxy-ai.github.io/zk-portfolio/?v=123 . CI adaptive tests and compiled static markup checks succeeded.
- Live Chrome visual QA (1363×936 CSS px): forced light rendered seven optimized hero images, eight project galleries, no horizontal overflow, 1×1 inactive ambient canvas. Auto started full and switched to balanced on sustained frame drops during live loading, then all seven hero images loaded; balanced canvas 1079×741, no horizontal overflow. Verified hero Sazabi lightbox opens original full-resolution URL, not WebP thumbnail. Scrolling past hero showed data-hero-offscreen=true. Visual screenshots showed the established layout and work collage maintained. Core 2 physical machine, other viewport sizes and measured speed benchmarks still pending. No change to email settings, Vercel, originals or main content.

## 2026-12-29 – Deferred media and accurate image sizing (V124)
- Rollback checkpoint: `544a2700fccd649e3961d1a7ccc0c0547af91f3b` (V123 verified deployment).
- Showreel: replaced eager/lazy third-party iframe with an accessible click-to-load link and existing YouTube video thumbnail. The identical user-provided video URL is instantiated only upon intentional click; normal modified clicks and no-JS link use YouTube directly. Player retains controls/fullscreen. No added audio/music or video edit.
- Browser-native `sizes="auto, ..."` for lazy gallery images (responsive fallback on older browsers), intrinsic width/height metadata for optimized images, immediate original aspect ratio for project feature cards; hero sizing and original lightbox URLs unchanged. Individual offscreen gallery tiles use `content-visibility:auto` where supported, not entire sections (layout/anchors retained).
- GitHub Actions restores cached content-hashed derivatives keyed by optimizer code and original assets; changed source images regenerate, previously optimized files may be reused. Cache not part of repository; published artifact still contains all needed derivatives.
- Local delivery/JS tests and synthetic site build passed: all seven hero cards; no eager YouTube iframe; original URLs retained; optimized gallery metadata and showreel link/keyboard click path verified without playing the video. V123 live baseline at 1363×936 CSS px, forced light: iframe existed before click; first gallery feature 419 px wide used 1280w, first five visible 132px thumbnails used 640w. V124 live compare and deployment pending. No timing claims without instrumented measurement.

### V124 – deployed and checked
- Content commit: `5e5dd123f13df156b6a707f011714350cba59808`. GitHub Pages deployment SUCCESS: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52555840083. Review https://fuxy-ai.github.io/zk-portfolio/?v=124 . Delivery and adaptive CI tests passed. First WebP cache saved for future builds.
- Live Chrome visual QA at same 1363×936 CSS px and forced light as V123: seven optimized hero images loaded; eight Selected Works galleries; no horizontal overflow. Actual first gallery feature still 419 CSS px wide but downloaded 640w instead of 1280w; first five 132px thumbnails downloaded 320w instead of 640w. Width halved and decoded pixel count approx quarter for those images; not measured byte or overall speed savings. Hero and original artistic content preserved.
- Actual gallery lightbox opened original KshatriyaG.jpg instead of 640w derivative. Showreel navigation reached the poster (loaded successfully), zero iframes before play; playback activation tested with mock only to avoid playing external video during QA. Auto URL also opened successfully with all seven hero cards/eight galleries, no player preloaded. Physical Core 2 test, other viewport sizes and repeatable browser timings/Lighthouse remain pending.

## 2026-12-29 – Browser performance/functional release audit (V125)
- Rollback checkpoint: `2058d97f103c2d1fa116a91bb14401d1d467b956` (V124 verified deployment).
- Added pre-deployment Playwright/Chromium audit of the actual generated Pages artifact, testing 320/390 px phones, tablet, 1366/1920/2560/3840 px desktop, and 4x CPU / 4 Mbit/s / 80ms latency simulated mobile and weak desktop. Cold browser contexts, local HTTP, third-party network blocked (including player/audio; font fallback may differ). This is a local lab measurement, not live field Core Web Vitals or a physical Core 2 measurement. Reports LCP/FCP, navigation time, CLS, local transfer, long-task blocking observation, adaptive mode and canvas pixels. Functional gates include all seven hero images, minimum eight galleries, no horizontal overflow/hidden hero/nav, correct original lightbox and Escape, click-only existing showreel (no external video played), zero JS errors. Screenshots stored in short-lived Actions diagnostics artifact; JSON `performance-report.json` in deployed site. Every future content build runs the gate, so failures block replacement of the last successful deployment. Lab LCP/CLS thresholds warn rather than hard-block because runner and simulated conditions vary.
- Audit code syntax checked locally; actual browser/metrics run pending. V125 identical creative content to V124 until measurement-driven fixes are confirmed.

### V125 – audit results
- Commit `c8672977455eb3abb7f759a94f13a04583b3efe8`, Pages deployment success: https://github.com/fuxy-AI/zk-portfolio/actions/runs/52557282503 . All nine functional profiles passed; WebP cache hit verified. Lab LCP: 612/184 ms phones, 212 ms tablet, 292/328/400/836 ms desktops, 1612 ms throttled mobile and 1780 ms throttled desktop. CLS 0 in seven profiles, 0.017 at 2560, 0.176 at 4K. Mobile and weak desktop auto switched to balanced on sustained frame drops. All lab LCP under 2500 ms; 4K CLS above 0.1 target, so follow-up needed.

## 2026-12-29 – Stable pre-rendered galleries (V126)
- Rollback checkpoint: `c8672977455eb3abb7f759a94f13a04583b3efe8` (V125 verified deployment).
- Moved exact existing Selected Works project data (8 projects, 65 cards, same order, descriptions, labels, original image URLs) from dynamic DOM generation to pure `gallery-content.js`, now authoritative source for gallery additions. Pages build composes them into the published HTML before first paint, with intrinsic feature ratio set from image metadata. The published page no longer loads gallery-content.js, and selected-work.js only binds interactivity; original local preview fallback remains functional. New gallery IDs can use the shared portfolio-project layout class. This targets 4K CLS caused by late gallery DOM construction and reduces startup DOM work. Hero/poster/originals and performance modes unchanged.
- Added gallery render tests and CLS source diagnostics to browser audit. Local static verification: eight galleries, 65 cards, seven hero cards; no runtime gallery generator loaded; syntax/tests passed. Repeat live CI lab audit pending; do not claim a CLS improvement until remeasured.

### V126 — verified release / optimization milestone complete
- Current canonical site: https://fuxy-ai.github.io/zk-portfolio/ (cache-busting review https://fuxy-ai.github.io/zk-portfolio/?v=126 ; forced light https://fuxy-ai.github.io/zk-portfolio/?v=126&perf=light ). GitHub Pages from development, not Vercel. Published content commit `4109a58194cf9500b0a545f1124badcb640b17cb`; successful deployment https://github.com/fuxy-AI/zk-portfolio/actions/runs/52558338686 . Keep this as verified rollback baseline for future edits.
- All nine Chromium functional profiles passed. Every profile registered CLS 0 (previous 4K CLS 0.176). Lab results (LCP ms / CLS / local transfer KiB):
  - phone-320: 412 / 0 / 903
  - phone-390: 136 / 0 / 1397
  - tablet: 160 / 0 / 1005
  - desktop-1366: 216 / 0 / 1497
  - desktop-1920: 208 / 0 / 1497
  - desktop-2560: 264 / 0 / 2715
  - desktop-4k: 568 / 0 / 3211
  - mobile-throttled: 1656 / 0 / 1397
  - weak-desktop: 1652 / 0 / 1323
- Physical-device-independent lab test conditions as described in V125 (external requests blocked, cold local HTTP, 4x CPU/4 Mbit/s/80 ms on throttled profiles). Weak desktop selected balanced. One observed run; not a Lighthouse score, field metric or physical Core 2 benchmark. Live desktop Chrome visually verified main multi-project collage (all seven cards) and eight Selected Works sections with original content preserved. The defined release optimization and test scope is complete; physical legacy devices and changing real network conditions remain outside the guarantee.
- Future additions automatically pass image delivery, caching and Chromium checks; report at https://fuxy-ai.github.io/zk-portfolio/performance-report.json and Actions job summary. Functional failures prevent replacing the successful publication. Existing notification preferences left unchanged. Gallery changes belong in gallery-content.js; preserve main source assets and do not confuse old Vercel URLs with canonical Pages. Read this file before resuming after a break; update after substantial changes.
