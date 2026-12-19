---
name: does-steve-jive
description: Audit a website, web app, native app, design mockup, or UI code against Apple's Human Interface Guidelines and report what doesn't jive, ranked by severity, with the HIG rule and a fix for each finding. Use when asked to "review this against the HIG", "does this jive", "design audit", "UX audit", "is this Apple-quality", "check accessibility/contrast/tap targets", "critique this UI", "what would Apple say about this page/app/screen", or given a URL, screenshots, a Figma export, or SwiftUI/React/HTML to evaluate for design quality. Covers the eight HIG design principles, foundations (accessibility, color, typography, layout, motion, writing, privacy), patterns (onboarding, loading, modality, accounts, settings, search, feedback), components, platform conventions, and how each applies to the web.
---

# Does Steve Jive

Evaluate software against Apple's Human Interface Guidelines (HIG) and report the problems, each one tied to a rule and a fix.

The HIG targets Apple platforms, but most of it is general interface craft. Apply it to anything with a UI: a marketing site, a web app, an iOS or macOS app, an Electron app, a mockup. Translate native rules to the target with `references/web-translation.md` before you flag anything on the web.

## Files

| File | Use it for |
| --- | --- |
| `references/principles.md` | The eight design principles as review lenses. Read first, every audit. |
| `references/foundations.md` | Accessibility, color, typography, layout, motion, materials, writing, icons, images, branding, privacy, inclusion, RTL. Most of the numbers live here. |
| `references/patterns.md` | Flows: onboarding, loading, feedback, modality, accounts, settings, search, entering data, undo, notifications, help, generative AI, and more. Each section says when it applies. |
| `references/components.md` | Buttons, menus, alerts, sheets, popovers, tabs, toolbars, sidebars, lists, fields, toggles, pickers, progress. Each has a web equivalent. |
| `references/platforms-and-inputs.md` | Per-platform expectations (iOS, iPadOS, macOS, watchOS, tvOS, visionOS, games), input methods, keyboard shortcuts, VoiceOver, and technology rules (Sign in with Apple, Apple Pay, AI). |
| `references/web-translation.md` | How each HIG rule maps to HTML and CSS, how to measure it, and which rules do not transfer to the web. |
| `references/report-template.md` | The report format. |
| `scripts/audit_web.mjs` | Headless browser pass over a URL: hit targets, contrast, text sizes, text scaling, zoom blocking, focus rings, labels, alt text, reduced motion, dark mode, reflow at 320 px, screenshots. |
| `scripts/sync_hig.py` | Downloads the live HIG as markdown into `.hig-cache/md/` (local only, gitignored). Use it to check Apple's exact wording or a page this repo does not distill. |

## Procedure

### 1. Scope the audit

Decide these before you look for problems, and write them at the top of the report:

- **Target type:** marketing site, web app, native app (which platforms), mockup, or code.
- **Platforms and inputs:** touch, pointer, keyboard, screen reader, TV remote, and so on. This picks the hit target minimum and the platform section.
- **Primary tasks:** the two or three things people come to do. Purpose and Simplicity findings are judged against these.
- **Depth:** a quick pass (one screen, top findings) or a full audit (key flows end to end). Default to a full audit of the URL or screens given, plus the main flows reachable in a few clicks.

### 2. Collect evidence

**Website or web app (URL):**

```bash
cd <skill dir> && npm install && npx playwright install chromium   # first run only
node scripts/audit_web.mjs https://example.com https://example.com/pricing --out /tmp/sj-example
node scripts/audit_web.mjs https://example.com --crawl 6 --out /tmp/sj-example   # home plus 6 linked pages
```

Each page runs in about a minute and starts several headless browser contexts, so on a shared or memory-limited machine run it under whatever resource limiter the host uses.

Output: `index.json` (one summary line per page) and one folder per page with `findings.json` plus screenshots: mobile (390 px, touch) and desktop (1440 px), each in light and dark, as `-fold.png` (first screen, before any scrolling) and `-full.png` (whole page after a scroll pass, capped at 8000 px), plus `narrow-320.png`. Look at the screenshots, then read `findings.json`. The script measures; you judge. Treat its output as leads:

- `text.lowContrast.byColorPair` groups failures by the actual foreground and background colors. A brand color failing on every page shows up as one pair with a high count; report it as one finding. Entries marked `suspect` (ratio under 1.3) usually have a background painted by a sibling, pseudo-element or overlay: confirm on the screenshot before reporting. `unparsedColors` lists colors the script could not read; if it is not empty, contrast results are incomplete.
- `hitTargets.groups` groups small controls by region, class and size. Inline links inside running text are already excluded. `under28px` counts the ones that fail outright on touch.
- `focus.noRing` and `focus.weakRing` (under 2 px, under 60% opacity, or under 3:1 against the background) come from tabbing through the page. Iframes in `noRing` are usually embeds whose ring is drawn inside them; check the screenshot.
- `textScaling` raises the browser's default font size to 32 px the way a reader would. `share` under about 0.8 means text ignores the reader's setting (the web equivalent of Dynamic Type). `horizontalOverflowAt2x` above 0 means the layout breaks at large text.
- `reducedMotion.playingMedia` lists videos still playing with reduced motion requested. A looping video with no controls there is a finding.
- `blocksZoom: true` is always a blocker.
- Not measured: hover-only affordances, screen reader output, content inside iframes, and anything behind a login. Check those by hand when they matter.

Then walk the primary flows by hand in a browser (Playwright or the user's browser tools): sign up, onboarding, the core task, settings, account deletion, error states, empty states, loading. Screenshot each state you cite.

**Native app or mockup (screenshots, video, Figma export):** read every image. Note the device, platform, and the state each image shows. Without a live build you cannot measure contrast or targets exactly; estimate from pixels and say so in the finding.

**Code (SwiftUI, UIKit, AppKit, React, HTML/CSS):** grep for the measurable signals: fixed font sizes instead of text styles or rem, `user-scalable=no`, `outline: none` without a `:focus-visible` replacement, missing `accessibilityLabel`/`aria-label` on icon buttons, hard-coded colors that ignore dark mode, animations without a reduced-motion check, custom controls that replace native ones.

### 3. Review

Do two passes.

1. **Principles pass.** For each of the eight principles in `references/principles.md`, answer its reviewer questions against the evidence. This catches the problems that no single rule names: a signup wall before any value (Agency), a dark pattern on cancel (Responsibility), a feature nobody can find (Simplicity).
2. **Rules pass.**
   - **Websites and web apps:** read `web-translation.md` in full first; it is the web checklist and points back to the source rules. Then read these `foundations.md` sections in full: Accessibility, Color, Dark Mode, Typography, Layout, Motion, Writing, Privacy, Inclusion. Skim Images, Icons, Branding and Right to left. Skip SF Symbols, App icons, Spatial layout and Immersive experiences unless the site uses them.
   - **Native apps:** read all of `foundations.md`, plus the matching platform section and the input sections of `platforms-and-inputs.md`.
   - **Everyone:** for `patterns.md` and `components.md`, first list the patterns and components the product actually has, then check only those sections.
   - When two rules give different severities for the same problem, use the one in `web-translation.md` for web targets and the platform rule for native targets.

Rules for findings:

- **Evidence or it doesn't ship.** Every finding names where it is (URL and selector, screen name, or screenshot file and region) and what you saw. No finding from a rule alone.
- **Cite the rule.** Rule ID from the reference files plus the HIG page URL. Quote Apple only in short phrases; paraphrase otherwise.
- **Severity:** `blocker` (an accessibility failure, a broken or trapped task, data loss, a privacy or honesty problem), `major` (real friction or repeated error, the task still completes), `minor` (polish, consistency, convention drift). Adjust the reference file's default severity with evidence.
- **Give the fix.** Concrete and small: the CSS value, the copy rewrite, the component swap.
- **Don't nag the web for native idioms.** A website does not need a tab bar, SF Symbols, or Liquid Glass. `web-translation.md` lists what doesn't transfer.
- **Brand is not a violation.** Custom typefaces, colors and styles are fine unless they hurt legibility, contrast, familiarity, or consistency. Say which one.
- **Group repeats.** One finding per root cause, with the count and two or three examples.

### 4. Report

Use `references/report-template.md`. Save it as a markdown file next to the evidence when you can write files; otherwise return it in your reply. Lead with the verdict and the top three fixes, then findings by severity, then what already jives, then what you did not check. Keep each finding to a few lines.

Verdict scale:

- **Jives:** no blockers, at most a few majors. Ship it.
- **Almost jives:** no blockers, several majors. Fix the majors first.
- **Doesn't jive:** one or more blockers.

### 5. Re-audit after fixes

When asked to check fixes, rerun the same evidence steps, mark each prior finding fixed, partly fixed, or open, and list new findings separately.

## Keeping the references current

Apple revises the HIG often. To refresh:

1. Run `python3 scripts/sync_hig.py` to pull the current pages into `.hig-cache/md/`.
2. Diff the pages you care about against the rules in `references/`, and edit the rules. Paraphrase; never paste Apple's text into the repo.
3. Keep rule IDs stable. Add new IDs at the end of a section and mark retired ones `(retired YYYY-MM)` instead of renumbering.
