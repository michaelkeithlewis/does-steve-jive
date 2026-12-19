# Does Steve Jive

An agent skill that audits websites, web apps, native apps, mockups, and UI code against Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) (HIG) and reports what doesn't jive. Each finding gets a severity, the HIG rule it breaks, where it is, and a fix.

It works with Claude Code and any agent that reads a `SKILL.md`.

## What it checks

- **The eight design principles** (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight) as review lenses.
- **Foundations:** accessibility, color and contrast, typography, layout, motion, materials, writing, icons, images, branding, privacy, inclusion, right to left.
- **Patterns:** onboarding, loading, feedback, modality, accounts, settings, search, data entry, undo, notifications, help, generative AI, and more.
- **Components:** buttons, menus, alerts, sheets, popovers, tab bars, toolbars, sidebars, lists, fields, toggles, pickers, progress indicators, and their web equivalents.
- **Platforms and inputs:** iOS, iPadOS, macOS, watchOS, tvOS, visionOS, games; touch, pointer, keyboard, VoiceOver, game controllers.
- **The web:** how each native rule maps to HTML and CSS, and which ones do not apply to a website.

For a URL, `scripts/audit_web.mjs` measures what a browser can prove: hit target sizes, text contrast (any CSS color space, grouped by color pair), text sizes, whether text scales with the reader's font setting, zoom blocking, focus rings, unlabeled controls, placeholder-only fields, missing alt text, reduced-motion support, dark mode, and reflow at 320 px. It saves mobile and desktop screenshots in light and dark mode. The agent reviews those with the reference files and writes the report.

## Install

Claude Code:

```bash
git clone https://github.com/michaelkeithlewis/does-steve-jive ~/.claude/skills/does-steve-jive
cd ~/.claude/skills/does-steve-jive
npm install
npx playwright install chromium
```

Other agents: clone the repo anywhere and point the agent at `SKILL.md`.

## Use

Ask the agent:

- "Does Steve jive with https://example.com?"
- "Audit these screenshots of our iOS app against the HIG."
- "Review this SwiftUI view for HIG problems."
- "Re-audit after the fixes."

Run the browser pass on its own:

```bash
node scripts/audit_web.mjs https://example.com --out ./sj-example
node scripts/audit_web.mjs https://example.com --crawl 6 --out ./sj-example   # plus 6 linked pages
```

Output is `sj-example/index.json` plus a folder per page with `findings.json` and screenshots.

## Layout

```
SKILL.md                         procedure the agent follows
references/principles.md         the eight principles as review questions
references/foundations.md        foundation rules and numbers
references/patterns.md           flow and pattern rules
references/components.md         component rules with web equivalents
references/platforms-and-inputs.md
references/web-translation.md    HIG to HTML/CSS mapping
references/report-template.md    report format
scripts/audit_web.mjs            headless browser measurements
scripts/sync_hig.py              pulls the live HIG into .hig-cache/ (local only)
```

## Keeping it current

Apple updates the HIG often. `python3 scripts/sync_hig.py` downloads the current pages to `.hig-cache/md/` on your machine. Compare them with the rules in `references/`, update the rules, and open a pull request. Rule IDs stay stable: add new ones at the end of a section.

## Contributing

Pull requests are welcome, especially:

- rules this repo missed or got wrong, with the HIG page that backs them,
- false positives from `audit_web.mjs`, with the URL that triggers them,
- new automated checks.

Write rules in your own words. Do not paste text from the HIG.

## Legal

Not affiliated with, endorsed by, or sponsored by Apple Inc. Apple, the Human Interface Guidelines, and related marks belong to Apple Inc. The reference files paraphrase and summarize the HIG for review purposes and link to the original pages; read Apple's pages for the authoritative text. The `.hig-cache/` folder that `sync_hig.py` creates holds Apple's text and is excluded from the repo.

Code and reference files: MIT license, see `LICENSE`.
