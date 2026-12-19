# Design principles as audit lenses

Source: https://developer.apple.com/design/human-interface-guidelines/design-principles

Apple frames eight principles as tools for weighing tradeoffs, not as pass/fail rules. Use them as lenses: run each lens over the product, then tie every finding to a concrete rule ID in `foundations.md` where one exists. A finding that only fits a lens (no numeric rule) is still valid; cite the lens name.

Severity for lens findings follows the same scale as `foundations.md`: [blocker] stops the task or excludes people, [major] costs real time, trust, or comprehension, [minor] is polish.

---

## 1. Purpose

**Meaning:** The product exists to do something people value, and the design keeps that core job front and center.

**Reviewer questions**
- Within the first screen or first five seconds, can you state what this product is for and who it serves?
- Is the most important feature the most prominent and the easiest to reach, or is it buried under secondary features?
- Does every major section of the interface serve the stated purpose, or are there features that look bolted on?
- Does the product reproduce a common solution with nothing distinct, or is its differentiator visible in the design itself?
- Does the design still serve the purpose on every screen of the main flow, not just the landing page?

**Violations look like**
- A homepage hero that is a vague slogan ("Reimagine what's possible") with no statement of what the product does.
- The primary task (search, book, buy, create) sits below three promotional carousels and a newsletter block.
- A settings-heavy app where the core action needs four taps while rarely used features get top-level tabs.
- Feature sprawl: a notes app that also pushes a social feed, a marketplace, and a rewards program in the main nav.
- A dashboard full of vanity charts with no path to the action a person came to take.

---

## 2. Agency

**Meaning:** People stay in control: they can act freely, see what is happening, and undo mistakes cheaply.

**Reviewer questions**
- Does the product get people to their content or task directly, or does it insert interstitials, tours, or gates first?
- Can people move freely between areas, or are they locked into a linear flow or mode with no way out?
- Is every guided flow (onboarding, tour, wizard) skippable and escapable at every step?
- Can destructive or significant actions be undone or reversed, and does recovery preserve the person's work?
- Does the interface keep people informed of state (saving, loading, sent, failed) so they are not guessing?

**Violations look like**
- A forced signup or login wall before any value is shown (blocks browsing a catalog, reading an article, or trying a tool).
- An onboarding carousel with no Skip and no close control; the only exit is tapping Next five times.
- A modal or wizard that traps focus with no Cancel, Back, or Escape, or that loses entered data on Back.
- Deleting an item is instant and permanent with no undo toast and no trash or recovery path.
- Full-screen interstitial ads or "rate us" prompts that interrupt mid-task.

---

## 3. Responsibility

**Meaning:** Act in people's interest: be honest about what the product does, collect only what it needs, and protect it.

**Reviewer questions**
- Is it clear from the first interaction what the product does with people's data and why?
- Are permission requests (location, notifications, camera, contacts) made at the moment of need, with a specific reason?
- Does the product ask for more personal data than the task requires (phone number to read an article, birthday to download a PDF)?
- Are consent and privacy choices presented neutrally, without incentives, trick wording, or visually rigged buttons?
- Are there safeguards against misuse (abuse reporting, account security such as passkeys or 2FA, safe defaults for sharing)?

**Violations look like**
- Browser notification and geolocation prompts fire on page load before the person has done anything.
- A cookie or tracking consent dialog where "Accept all" is a large filled button and "Reject" is a gray text link two screens deep.
- A pre-permission screen with a button labeled "Allow" that mimics the system prompt, or one that offers a reward for accepting tracking.
- A signup form that requires gender, date of birth, and phone number for a free download with no explanation.
- A password field that blocks paste, which pushes people toward weak, memorable passwords.

---

## 4. Familiarity

**Meaning:** Build on patterns people already know, apply them consistently, and give clear feedback.

**Reviewer questions**
- Do controls look and behave like the platform conventions people expect (links look like links, buttons like buttons, back goes back)?
- Is the same element styled and behaving the same way everywhere it appears?
- Do icons use common metaphors that match their action (trash for delete, magnifying glass for search, share arrow for share)?
- Do controls clearly show their state (enabled, disabled, selected, focused, pressed, loading)?
- Do alerts, confirmations, and choices use standard system patterns rather than custom inventions?

**Violations look like**
- Custom scrolljacking or a horizontal scroll site that breaks wheel, trackpad, and keyboard expectations.
- Primary buttons are blue on one page, green on another, and a ghost outline on a third.
- A hamburger icon that opens search, or a gear icon that deletes.
- Clicking Submit gives no visible response for several seconds (no spinner, no disabled state, no confirmation).
- Text in the brand link color that is not clickable, next to links in the same color that are.

---

## 5. Flexibility

**Meaning:** Adapt to diverse people, devices, inputs, and contexts; accessibility is a priority from the start.

**Reviewer questions**
- Does the product work with keyboard only, screen reader, voice control, switch access, touch, mouse, and trackpad?
- Does the layout hold up at narrow and wide widths, portrait and landscape, 200 percent zoom, and large text settings?
- Does it respect system preferences: dark mode, reduced motion, increased contrast, reduced transparency, language and region?
- When the layout changes between sizes, do content and controls stay in predictable positions and keep the same functionality?
- Does it feel native on each platform it ships to, or is one platform clearly an afterthought?

**Violations look like**
- A mobile layout that hides features the desktop layout offers (no way to edit, filter, or export on a phone).
- Text that overflows, clips, or overlaps at 200 percent zoom, or a fixed-height card that cuts off enlarged text.
- A site that ignores `prefers-color-scheme` and `prefers-reduced-motion` entirely.
- Hover-only menus or tooltips that touch and keyboard users cannot open.
- Drag-and-drop as the only way to reorder or upload, with no button or keyboard alternative.

---

## 6. Simplicity

**Meaning:** Be clear and direct: keep what matters close, drop what does not, and make the structure obvious.

**Reviewer questions**
- Does every element on the screen earn its place, or are there decorative or redundant elements competing for attention?
- Is there a clear visual hierarchy (one primary action, clear headings, grouped related items)?
- Are labels the fewest words that fully convey the meaning?
- Can people tell where they are, how they got there, and what comes next?
- Is secondary content behind progressive disclosure rather than all shown at once?

**Violations look like**
- A form with 20 fields on one screen when 6 are required and the rest are optional or could come later.
- Three or more equally weighted primary buttons side by side ("Get started", "Book demo", "Try free", "Learn more").
- No indication of current location: nav item not highlighted, no page title, no breadcrumb in a deep hierarchy.
- Wordy button labels ("Click here to proceed to the next step of the process") or vague ones ("Submit", "OK").
- Pricing pages with feature matrices of 40 rows where the plan differences are 3 items.

Note: Apple explicitly separates simplicity from minimalism. Stripping labels from icon buttons or hiding navigation to look clean is a Simplicity violation, not compliance.

---

## 7. Craft

**Meaning:** Care shows in every detail: visuals, motion, wording, audio, reliability, and keeping the product current.

**Reviewer questions**
- Are spacing, alignment, type sizes, and colors consistent and intentional across screens?
- Are images and icons sharp on high-density displays and free of stretching or compression artifacts?
- Are animations smooth (no jank, no layout shift) and is copy free of typos, placeholder text, and inconsistent capitalization?
- Does the product perform reliably under real conditions (slow network, offline, empty data, long names, errors)?
- Does it look maintained: current platform conventions, no broken links, no stale dates or dead features?

**Violations look like**
- Blurry 1x raster icons and logos on a Retina screen; a stretched hero image with distorted proportions.
- Content jumps as fonts and images load (cumulative layout shift), or buttons resize on hover.
- Lorem ipsum, "TODO", or a copyright year three years old in the footer.
- Misaligned form fields, mixed icon styles (outline next to filled next to emoji), five different border radii.
- Error states that were never designed: raw JSON, stack traces, or "undefined" shown to people.

---

## 8. Delight

**Meaning:** Make it feel human: choose the right emotion for the product and express it without getting in the way of the task.

**Reviewer questions**
- Is there an intended emotional tone (calm, energetic, trustworthy, playful) and is it consistent across visuals, motion, and copy?
- Do key moments (first success, completion, empty state, error) carry some character appropriate to the product?
- Does any delightful flourish slow down or obstruct the task (long intro animations, unskippable effects)?
- Does the personality fit the context (a banking error is not the place for jokes)?
- Does delight emerge from the whole (freedom, safety, familiarity, flexibility) rather than from isolated decoration?

**Violations look like**
- A three-second animated splash or logo reveal on every visit before content appears.
- Cute copy in a serious moment: "Oopsie! Your payment failed" or confetti on a loan rejection.
- Parallax, particle backgrounds, and cursor trails that distract from reading and cost performance.
- A completely flat, generic experience where the success state is just a gray "Done" and the empty state is blank (missed moments).
- Easter eggs or mascots that block controls or repeat until they grate.

---

## Mapping lenses to foundation rules

| Lens | Most related rule prefixes in `foundations.md` |
| --- | --- |
| Purpose | LAYOUT (hierarchy), WRITE (screen purpose), BRAND (branding defers to content) |
| Agency | A11Y (time limits, gesture alternatives), MOTION (cancelable), PRIV (permission timing), IMM (exit control) |
| Responsibility | PRIV, INCL |
| Familiarity | ICON, SYM, BRAND (standard patterns), COLOR (consistent meaning), WRITE (language patterns) |
| Flexibility | A11Y, TYPE (scaling), LAYOUT (adaptability), DARK, RTL, INCL |
| Simplicity | LAYOUT (progressive disclosure), WRITE (concise, action labels), TYPE (few typefaces) |
| Craft | IMG, ICON, TYPE (tracking, leading), COLOR (management), MAT, APPICON |
| Delight | MOTION, SYM (animations), WRITE (tone), BRAND (voice) |
