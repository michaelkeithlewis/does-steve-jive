# Applying the HIG to websites and web apps

The HIG is written for native apps. A website still runs on Apple devices, inside Safari or a Home Screen web app, so most of the HIG's intent carries over, but many specific rules do not. This file tells the auditor how to translate each HIG rule into a web check and how to measure it in a browser. Rule IDs from other reference files (IOS-08, KEY-02, VO-01, and so on) are cited where a web check derives from them.

Format of each mapping: `ID [severity] HIG rule -> web check -> how to measure`.

## 0. Before auditing: pick the context

Decide which Apple context the page is being judged in, then emulate it. A responsive site is audited in at least the first two.

| Context | Emulate | Applicable platform rules |
|---|---|---|
| iPhone Safari | viewport 393x852 (also 375x667 small, 440x956 large), DPR 3, touch, `pointer: coarse`, `hover: none` | IOS, GEST, VO, touch targets |
| iPad Safari | 820x1180 portrait and 1180x820 landscape, DPR 2, touch plus `pointer: fine` (trackpad), keyboard | IPAD, PTR, KEY |
| Mac Safari or Chrome | 1440x900 window, DPR 2, `pointer: fine`, `hover: hover` | MAC (minus menu bar), KEY, PTR, FOCUS |
| Home Screen web app | iPhone or iPad viewport, `display-mode: standalone`, no browser chrome | as above plus WEB-PWA |
| visionOS Safari | desktop-class layout, gaze highlights interactive elements | WEB-VISION |

tvOS and watchOS have no web browser; skip TV and WATCH rules for websites entirely.

## 1. Units and pixel density (WEB-UNIT)

- **1 pt = 1 CSS px.** Apple points and CSS pixels are both logical units. On iOS Safari with a correct viewport tag, and on a Mac at 100% browser zoom, 1 CSS px renders as 1 pt. So 44 pt is 44 CSS px.
- **@1x/@2x/@3x = devicePixelRatio 1/2/3.** iPhones are DPR 3 (some DPR 2), iPads and Macs DPR 2. A 44 CSS px icon needs 88 px (@2x) or 132 px (@3x) of source pixels to stay sharp.
- **The mapping only holds with a viewport tag.** Without `width=device-width`, mobile Safari lays the page out at 980 CSS px and shrinks it, so every size is roughly 2.5x smaller than declared.

Checks:
- WEB-UNIT-01 [blocker] HIG: content sized for the device (IOS-08, IOS-09) -> page declares `<meta name="viewport" content="width=device-width, initial-scale=1">` -> read `document.querySelector('meta[name=viewport]')?.content`; at a 393 px viewport confirm `document.documentElement.clientWidth === 393` and no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`).
- WEB-UNIT-02 [minor] HIG: resolution-independent art (GAME-08, image guidance) -> icons and logos are SVG, or raster images provide 2x and 3x via `srcset`/`image-set()` -> for each visible `img`, flag when `naturalWidth < getBoundingClientRect().width * devicePixelRatio * 0.95`.
- WEB-UNIT-03 [minor] HIG: avoid fixed widths (DUO-01, IPAD-03) -> layout uses flexible units and breakpoints, no fixed-pixel page widths -> resize from 320 to 1440 px; flag horizontal scrollbars or clipped content at any width.

## 2. Zoom and the viewport tag (WEB-ZOOM)

- WEB-ZOOM-01 [blocker] HIG: let people enlarge content to at least 200% -> viewport tag must not contain `user-scalable=no`, `user-scalable=0`, or `maximum-scale` below 2 (best: omit `maximum-scale`) -> parse the viewport content string. Note: iOS Safari overrides these since iOS 10, but other browsers and in-app web views honor them, and the usual motive (stopping input zoom) has a correct fix in WEB-MSAF-02.
- WEB-ZOOM-02 [major] HIG: text enlargement to 200% without loss -> at 200% browser zoom (equivalently a 720 px wide window for a 1440 desktop) nothing overlaps, clips, or disappears -> Playwright: set viewport to half width, or CDP `Emulation.setPageScaleFactor`; check `el.scrollWidth > el.clientWidth` on elements with `overflow: hidden` that contain text.
- WEB-ZOOM-03 [major] HIG: adapt to any size (IPAD-03, DUO-01) -> content reflows to a single column at 320 CSS px width (400% zoom equivalent) without two-dimensional scrolling, except maps, tables, and canvases -> viewport 320x640, check `scrollWidth <= 320`.
- WEB-ZOOM-04 [minor] HIG: respect text-size settings -> `-webkit-text-size-adjust: none` (or `text-size-adjust: none`) is not set on body text -> `getComputedStyle(document.body).webkitTextSizeAdjust`; `100%` is fine, `none` is a finding.

## 3. Text size and Dynamic Type equivalents (WEB-TYPE)

The web has no direct Dynamic Type API across browsers. The equivalent is respecting the browser's default font size and zoom. Safari additionally offers `font: -apple-system-body` (and `-apple-system-headline`, `-apple-system-subheadline`, `-apple-system-footnote`, `-apple-system-caption1`, `-apple-system-caption2`, `-apple-system-short-body`, and others) which follows the iOS Dynamic Type setting; treat its use as a plus, never as a requirement.

- WEB-TYPE-01 [major] HIG: Dynamic Type (IOS-04) -> root font size is not fixed in px (`html { font-size: 16px }` or `62.5%` tricks that then size text in px override the user's choice); font sizes, line heights, and text containers use `rem`/`em` -> `getComputedStyle(document.documentElement).fontSize` with browser default changed: CDP `Page.setFontSizes({fontSizes:{standard:32}})` (or Chrome settings font size "Very large"); text should roughly double. If it does not, sizes are hard-coded in px.
- WEB-TYPE-02 [major] HIG: layouts survive the largest sizes -> at a 32 px default font, no text clipped by fixed-height containers, no overlapping buttons, critical labels not ellipsized -> after the step above, scan elements where `scrollHeight > clientHeight + 1` and computed `overflow` is `hidden`, plus `text-overflow: ellipsis` on buttons and nav items.
- WEB-TYPE-03 [major] HIG: minimum text 11 pt iOS/iPadOS, 10 pt macOS (section 1 of platforms file) -> no readable text under 11 px on touch viewports or under 10 px on desktop -> walk text nodes, read `getComputedStyle(parent).fontSize`; ignore visually hidden text.
- WEB-TYPE-04 [minor] HIG: body defaults 17 pt iOS, 13 pt macOS UI -> body copy at least 16 px on phones (browser default, and avoids input zoom), at least 13 px for dense desktop app UI, 15 to 18 px for reading content -> computed `font-size` of `main p`.
- WEB-TYPE-05 [major] HIG: contrast 4.5:1 for text up to 17 pt, 3:1 for 18 pt and up or bold -> apply the same thresholds with px = pt; also check placeholder text, disabled-looking-but-active text, and text over images -> compute contrast from computed `color` and the resolved background (walk ancestors; sample screenshots for images and gradients). Run in both color schemes.

## 4. Hit targets (WEB-TGT)

- WEB-TGT-01 [blocker under 28 px, major from 28 to 43 px] HIG: touch targets 44x44 pt on iOS and iPadOS (IOS-08) -> under `(pointer: coarse)`, every primary interactive element (links in nav, buttons, form controls, icon buttons, close buttons) has a hit area at least 44x44 CSS px; nothing interactive under 28x28 CSS px (also the floor in WCAG 2.5.8 is 24x24 CSS px, so anything under 24 fails both) -> for `a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=tab], [role=checkbox], [role=switch], [tabindex]:not([tabindex="-1"])` read `getBoundingClientRect()`. Hit area may be enlarged by padding or an absolutely positioned `::before`/`::after`; verify with `document.elementFromPoint` at points 22 px from the center.
- WEB-TGT-02 [minor] Exception: inline links inside running text are exempt from the 44 px size but need line-height that keeps adjacent links apart -> check that inline links on separate lines do not overlap vertically.
- WEB-TGT-03 [major] HIG: spacing as important as size (about 12 pt around bezeled controls, 24 pt around unbezeled ones) -> adjacent tap targets on touch layouts do not touch or overlap; icon-only buttons without a visible shape keep clear space -> compute gaps between neighboring target rects; flag gaps under 8 px between targets smaller than 44 px.
- WEB-TGT-04 [major] HIG: macOS controls 28x28 pt default, 20x20 pt minimum (MAC-08) -> under `(pointer: fine)`, toolbar and icon buttons at least 24x24 CSS px, ideally 28; nothing under 20 -> same measurement at desktop viewport.
- WEB-TGT-05 [major] HIG: touch Macs and hybrid iPads enlarge targets, not controls (MAC-10) -> sites that shrink controls under `pointer: fine` still honor 44 px under `any-pointer: coarse` -> emulate `any-pointer: coarse` with a desktop viewport and recheck.
- WEB-TGT-06 [minor] HIG: contiguous hit regions in bars (PTR-03) -> tab bars and segmented button groups have no dead pixels between items -> `elementFromPoint` sweep across the bar.

## 5. Color, appearance, and dark mode (WEB-COLOR)

- WEB-COLOR-01 [major] HIG: support Dark Mode (IOS-03) -> site with a light theme also responds to `@media (prefers-color-scheme: dark)` with a full dark theme, or deliberately opts out with `color-scheme: light` only. Apps and dashboards should support both; marketing pages may choose one, but must not be half-themed -> Playwright `page.emulateMedia({ colorScheme: 'dark' })`, screenshot, look for white flashes, unreadable text, invisible logos, light-only images.
- WEB-COLOR-02 [major] HIG: system colors adapt automatically -> `:root { color-scheme: light dark; }` or `<meta name="color-scheme" content="light dark">` is declared so native form controls, scrollbars, and default canvas follow the theme -> `getComputedStyle(document.documentElement).colorScheme` and the meta tag.
- WEB-COLOR-03 [minor] HIG: system colors and accent color -> native controls tinted with `accent-color`; CSS system colors (`Canvas`, `CanvasText`, `LinkText`, `ButtonFace`, `ButtonText`, `Field`, `FieldText`, `GrayText`, `Highlight`, `HighlightText`, `AccentColor`, `AccentColorText`, support varies) used where native-feeling chrome is wanted -> inspect computed styles; informational only, never a finding on its own.
- WEB-COLOR-04 [major] HIG: contrast checked in both appearances -> run WEB-TYPE-05 under both `prefers-color-scheme` values.
- WEB-COLOR-05 [minor] HIG: theme the system chrome sensibly -> `<meta name="theme-color">` has separate values per scheme via `media="(prefers-color-scheme: dark)"` when the site supports both -> query `meta[name=theme-color]`.
- WEB-COLOR-06 [major] HIG: never rely on color alone -> errors, required fields, status, links in text, and chart series have a non-color cue (icon, text, underline, pattern) -> screenshot in grayscale (`filter: grayscale(1)` on `html`) and check meaning survives.

## 6. Motion, transparency, and contrast preferences (WEB-PREF)

| HIG setting | Media query | Typical web response |
|---|---|---|
| Reduce Motion | `prefers-reduced-motion: reduce` | Replace slides, zooms, parallax, and scroll-linked effects with fades or nothing; stop auto-advancing carousels and autoplaying background video; `scroll-behavior: auto` |
| Reduce Transparency | `prefers-reduced-transparency: reduce` | Swap `backdrop-filter` glass and translucent overlays for solid surfaces |
| Increase Contrast | `prefers-contrast: more` | Stronger borders and separators, darker secondary text, no low-contrast tints |
| (Windows High Contrast, also respected by the HIG's intent) | `forced-colors: active` | Use system colors; keep focus rings and icons visible (box-shadow focus rings vanish, outlines survive) |
| Smart Invert | `inverted-colors: inverted` (Safari) | Re-invert photos and video (`filter: invert(1)`) so they look normal |

- WEB-PREF-01 [major] HIG: honor Reduce Motion; avoid fast or blinking animation -> with reduced motion emulated, no large movement remains and nothing flashes more than 3 times per second -> `page.emulateMedia({ reducedMotion: 'reduce' })`; record a screen capture of load, scroll, and open/close of menus; also scan stylesheets for `@media (prefers-reduced-motion` and check `document.getAnimations()` after interactions.
- WEB-PREF-02 [major] HIG: let people control audio and video playback -> no autoplaying audio; autoplaying video is muted, short or pausable, and has a visible pause control -> inspect `video[autoplay]`, `muted`, and the presence of a pause control.
- WEB-PREF-03 [minor] HIG: Reduce Transparency -> translucent navigation and modals become solid under the query -> CDP `Emulation.setEmulatedMedia({features:[{name:'prefers-reduced-transparency', value:'reduce'}]})`; check `backdrop-filter` on fixed headers and sheets. Browser support varies; absence of support is not a finding, but text that is illegible over a busy translucent background is [major] regardless.
- WEB-PREF-04 [major] HIG: provide a higher-contrast scheme if defaults miss the minimum -> if any WEB-TYPE-05 failure exists, check whether `prefers-contrast: more` fixes it (partial credit) -> `page.emulateMedia({ contrast: 'more' })` or CDP feature `prefers-contrast`.
- WEB-PREF-05 [major] HIG: focus and icons stay visible in all accessibility modes -> under `forced-colors: active`, focus indicators, checkboxes, icon buttons, and SVG icons remain visible (SVGs use `currentColor`) -> `page.emulateMedia({ forcedColors: 'active' })`, screenshot, tab through.
- WEB-PREF-06 [minor] HIG: Smart Invert support -> media and photos are protected under `inverted-colors: inverted` -> CSS rules check; Safari only.

## 7. Safe areas (WEB-SAFE)

Mobile Safari letterboxes the page inside the safe area by default. Only when a page sets `viewport-fit=cover` does content extend under the notch, Dynamic Island, rounded corners, and Home indicator, and then the page must pad itself with `env(safe-area-inset-top|right|bottom|left)`.

- WEB-SAFE-01 [major] HIG: keep content inside the safe area (IOS-10) -> if the viewport tag contains `viewport-fit=cover`, fixed or sticky headers, footers, tab-style bottom bars, and full-bleed layouts use `env(safe-area-inset-*)` padding (for example `padding-bottom: max(12px, env(safe-area-inset-bottom))`) -> search stylesheets for `safe-area-inset`; emulate an iPhone with notch in landscape and check left/right insets too.
- WEB-SAFE-02 [major] HIG: no controls in the Home indicator zone -> bottom-fixed buttons are not within the bottom inset (about 34 pt on Face ID iPhones) -> with insets applied, measure the gap from the lowest tap target to the viewport bottom.
- WEB-SAFE-03 [minor] HIG: system bars remain legible -> Home Screen web apps using `apple-mobile-web-app-status-bar-style` `black-translucent` pad content below the status bar -> launch in standalone emulation and inspect the top inset.
- WEB-SAFE-04 [major] HIG: virtual keyboard does not hide the focused field -> bottom-fixed bars and chat inputs remain visible above the iOS keyboard -> real device or iOS Simulator; in code, look for `visualViewport` resize handling or `interactive-widget` in the viewport tag.

## 8. Keyboard shortcuts in web apps (WEB-KEY)

On the web, the browser owns the menu bar and many shortcuts. A web app inherits the HIG rule "respect standard shortcuts" (KEY-02) in two layers: browser shortcuts and text-editing shortcuts.

Browser-owned shortcuts on Mac (never intercept; most cannot be intercepted, trying is still a finding): Command-L (address field), Command-T (new tab), Command-W (close tab), Command-N (new window), Command-Q (quit), Command-R (reload), Command-Left bracket / Right bracket (back / forward), Shift-Command-T and Command-Z after closing a tab (reopen), Command-D (bookmark), Command-1 to Command-9 (tabs or favorites), Command-Plus / Minus / 0 (zoom), Control-Tab and Shift-Command-Left/Right bracket (switch tabs), Command-Comma (browser settings), Command-H, Command-M, Option-Command-I (Web Inspector), Space and Shift-Space (page scroll), Command-Up/Down (top / bottom).

Conditionally overridable (only when the app offers a better, scoped equivalent and the native behavior stays reachable): Command-F (in-app find in a virtualized document or editor that native find cannot see), Command-S (save the document in an editor; never to save the HTML page as a trick), Command-P (print the document, not the app chrome), Command-K (link insertion in editors, command palettes).

Text-editing shortcuts must stay native inside every editable field: Command-A/C/X/V/Z, Shift-Command-Z, Option-Arrow and Command-Arrow navigation with and without Shift, and the Mac Emacs-style Control-A, Control-E, Control-K, Control-D, Control-F, Control-B in text inputs.

- WEB-KEY-01 [blocker] HIG: never repurpose standard shortcuts (KEY-02) -> the page does not `preventDefault()` browser-owned or text-editing shortcuts -> with focus in body and then in a text input, dispatch `new KeyboardEvent('keydown', {key:'l', metaKey:true, bubbles:true, cancelable:true})` (repeat for f, r, t, w, z, c, v, a, left bracket) on `document.activeElement` and read `event.defaultPrevented`; in Playwright also press the real chord and confirm the browser action happened.
- WEB-KEY-02 [major] HIG: overrides only when the standard action makes no sense -> any override of Command-F, Command-S, Command-P is justified by the app type and offers the same or better outcome; pressing the chord a second time or Escape returns to native find -> manual check.
- WEB-KEY-03 [major] HIG: modifier conventions (KEY-04) -> Mac shortcuts use Command (`metaKey`), not Control; Windows and Linux use Ctrl; the app detects the platform rather than hard-coding Ctrl everywhere -> trigger the documented shortcut with `metaKey` on a Mac user agent; check `navigator.userAgentData?.platform` or `navigator.platform` usage in code.
- WEB-KEY-04 [minor] HIG: display order and symbols (KEY-05, KEY-06) -> shortcut hints on Mac show ⌃ ⌥ ⇧ ⌘ in that order, and the upper character instead of Shift plus lower (⌘? not ⇧⌘/) -> read tooltips, menus, and help overlays.
- WEB-KEY-05 [major] HIG: custom shortcuts sparing and discoverable (KEY-03) -> single-character shortcuts do not fire while typing in inputs, and can be turned off or remapped (WCAG 2.1.4); a shortcut list is discoverable (menu hints, tooltips, or a "?" overlay) -> type letters into a text field and confirm no app command fires.
- WEB-KEY-06 [major] HIG: Esc cancels (KEY-12) -> Escape closes menus, popovers, dialogs, and cancels drag operations, returning focus to the trigger -> open each overlay, press Escape.
- WEB-KEY-07 [minor] HIG: shortcuts work across layouts (KEY-08) -> letter shortcuts use `event.key`; positional game bindings (WASD) use `event.code`; non-letter shortcuts avoid extra modifiers -> code review.

## 9. Focus (WEB-FOCUS)

Note on Safari: by default, Safari on macOS does not Tab to links and buttons unless "Press Tab to highlight each item on a webpage" is on (Option-Tab does it otherwise). Do not report "Tab skips links" from Safari alone; test focus order in Chromium or with that setting on.

- WEB-FOCUS-01 [blocker] HIG: visible focus indicator (FOCUS-01) -> every focusable element shows a visible indicator for keyboard users; `outline: none` or `outline: 0` without a replacement on `:focus-visible` is a finding -> Tab through the page in Chromium, screenshot each stop, and compare against the unfocused state (pixel diff); scan stylesheets for `outline:\s*(none|0)` in `:focus` rules.
- WEB-FOCUS-02 [major] HIG: ring for fields, highlight for list rows (FOCUS-01) -> focus ring at least 2 CSS px, contrast at least 3:1 against adjacent colors, follows border radius (`outline` follows radius in current browsers), and uses `:focus-visible` so mouse clicks do not leave rings on buttons -> computed `outline-width`, `outline-color`, `outline-offset` on focus.
- WEB-FOCUS-03 [major] HIG: ring not clipped or hidden (FOCUS-06) -> not cut off by `overflow: hidden` parents and not hidden under sticky headers or cookie bars (WCAG 2.4.11) -> after each Tab, check the focused rect is inside the viewport and `elementFromPoint` at its center returns it or a descendant.
- WEB-FOCUS-04 [major] HIG: reading-order focus (FOCUS-03) -> Tab order matches visual order; no positive `tabindex`; CSS `order`, `flex-direction: row-reverse`, and absolute positioning do not scramble it -> `document.querySelectorAll('[tabindex]')` with value > 0; record Tab sequence coordinates and look for backward jumps.
- WEB-FOCUS-05 [major] HIG: focus never moves on its own (FOCUS-02) -> no `autofocus` that scrolls past content on load (search-only pages excepted), no focus stealing by chat widgets or carousels; when a focused element is removed, focus goes to a sensible neighbor, not `body` -> watch `document.activeElement` across timers and after deleting a list item.
- WEB-FOCUS-06 [major] HIG: modality handled cleanly -> opening a dialog moves focus into it, Tab stays inside, closing returns focus to the trigger; prefer native `<dialog>` with `showModal()` -> open each dialog and tab around.
- WEB-FOCUS-07 [major] HIG: everything operable by keyboard (KEY-01, MAC-04) -> all actions reachable with Tab, Shift-Tab, Enter, Space, Escape, and arrow keys within composite widgets (tabs, menus, listboxes, grids) -> complete the primary task without a mouse.
- WEB-FOCUS-08 [minor] HIG: focus groups (IPAD-10) -> composite widgets use roving `tabindex` so Tab moves between groups and arrows move within -> inspect tablists, toolbars, menus, grids.
- WEB-FOCUS-09 [minor] HIG: titles orient people (VO-05) -> single-page apps move focus to the new view's heading or main region on route change and update `document.title` -> navigate and read `document.activeElement` and the title.

## 10. Native controls versus custom ones (WEB-FORM)

The HIG's standing advice is to prefer system components. On the web, the system components are the native HTML elements, which Safari renders with platform behavior (iOS pickers for `select` and date inputs, AutoFill, Scribble, VoiceOver semantics, Full Keyboard Access).

- WEB-FORM-01 [major] HIG: prefer system components -> actions are `<button>`, navigation is `<a href>`, choices use `<select>`, `<input type=checkbox|radio|range|date|time>`, disclosure uses `<details>`, dialogs use `<dialog>`; `div`/`span` with click handlers are findings -> query elements with click listeners (CDP `DOMDebugger.getEventListeners`) or `[onclick]`, `[role=button]` that are not buttons.
- WEB-FORM-02 [blocker] HIG: custom controls fully accessible (VO-01) -> any custom control has the right role, accessible name, state (`aria-checked`, `aria-expanded`, `aria-selected`, `aria-pressed`), keyboard support, and focusability -> accessibility tree via Playwright `page.accessibility.snapshot()` or axe-core.
- WEB-FORM-03 [major] HIG: match the keyboard to the content (virtual keyboard guidance) -> correct `type` (`email`, `tel`, `url`, `number`, `search`), `inputmode` (`numeric`, `decimal`), and `enterkeyhint` (`search`, `send`, `next`, `done`) -> read attributes on every input.
- WEB-FORM-04 [major] HIG: AutoFill and Password AutoFill, passkeys preferred (SIGNIN-04) -> `autocomplete` tokens present (`name`, `email`, `username`, `current-password`, `new-password`, `one-time-code`, `street-address`, `postal-code`, `cc-number`, and so on); passkey sign-in exposes `autocomplete="username webauthn"` -> read attributes.
- WEB-FORM-05 [minor] HIG: no autocorrect on identifiers -> email, username, code fields set `autocapitalize="none"`, `autocorrect="off"`, `spellcheck="false"` -> read attributes.
- WEB-FORM-06 [major] HIG: Scribble works in every text field (PENCIL-10) -> text entry uses real `input`/`textarea`/`contenteditable`; canvas-drawn or key-listener-only fields break Scribble, dictation, and AutoFill -> inspect custom editors.
- WEB-FORM-07 [major] HIG: specific, forgiving validation (PAY-19) -> errors name the field and the fix, are linked with `aria-describedby`, appear next to the field, and formats like phone numbers with or without dashes are accepted -> submit invalid data and read the messages.
- WEB-FORM-08 [minor] HIG: labels -> every input has a persistent visible label (placeholder alone is not a label) -> `input.labels.length` or `aria-labelledby`.

## 11. Fonts (WEB-FONT)

- WEB-FONT-01 [minor] HIG: system font for native feel -> UI text that wants an Apple feel uses `font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`; `ui-serif`, `ui-monospace`, `ui-rounded` give New York, SF Mono, and SF Pro Rounded in Safari -> computed `font-family`. A brand typeface is acceptable; this is never a finding alone.
- WEB-FONT-02 [major] Apple's licenses limit SF Pro, New York, and SF Symbols to building apps for Apple platforms -> a website must not self-host or embed SF font files or SF Symbols artwork; use the `system-ui` stack instead -> scan `@font-face` sources and SVG assets for "SF Pro", "SFNS", "SF-Pro", "SF Symbols".
- WEB-FONT-03 [minor] HIG: custom fonts must support accessibility features like the system font does -> custom fonts scale with rem and have real bold weights (no faux bold), with `font-display: swap` so text is visible while loading -> network panel and computed style.

## 12. Mobile Safari specifics (WEB-MSAF)

- WEB-MSAF-01 [major] HIG: content fits the visible screen -> full-height sections use `100dvh` (or `100svh`) rather than `100vh`, which on iOS includes the area behind the collapsing toolbars and pushes bottom content offscreen -> scan CSS for `100vh` on hero sections, fixed overlays, and bottom-anchored buttons; verify in iPhone emulation that the bottom CTA is visible.
- WEB-MSAF-02 [major] HIG: avoid jarring view changes -> text inputs, selects, and textareas use at least 16 px font, because iOS Safari zooms the page when a field under 16 px gets focus -> computed `font-size` of every form field at phone viewport.
- WEB-MSAF-03 [major] HIG: no hover-only affordances on touch (MAC-13, PTR-08) -> menus, tooltips with essential info, and row actions revealed only on `:hover` are also reachable by tap and by focus; hover styles are wrapped in `@media (hover: hover) and (pointer: fine)` to avoid sticky hover and the first-tap-shows-hover-second-tap-clicks problem -> emulate `hover: none`, tap each such element once and confirm it activates.
- WEB-MSAF-04 [minor] HIG: immediate response to touch (GEST-03) -> buttons have a visible pressed state (`:active` styles; note iOS needs a touch listener or `-webkit-tap-highlight-color` choice for `:active` to show); `touch-action: manipulation` on controls that should not double-tap-zoom -> tap and observe.
- WEB-MSAF-05 [major] HIG: do not block selection and copy of content -> `user-select: none` and `-webkit-touch-callout: none` are limited to controls, never body text or prices, addresses, codes -> computed style on `main` text.
- WEB-MSAF-06 [minor] HIG: native integration over custom interstitials -> app promotion uses the Smart App Banner (`<meta name="apple-itunes-app" content="app-id=...">`) rather than a full-screen "open in app" wall -> look for the meta tag and for blocking overlays on first load.

## 13. Pointer and hover on the web (WEB-PTR)

CSS `cursor` values map to the macOS pointer set (PTR-04):

| macOS pointer | CSS `cursor` | Use for |
|---|---|---|
| Arrow | `default` | Most UI, including buttons in app-like interfaces |
| Pointing hand | `pointer` | Links (web convention also allows buttons) |
| I-beam / vertical I-beam | `text` / `vertical-text` | Selectable or editable text |
| Open hand / closed hand | `grab` / `grabbing` | Draggable canvas or item, and while dragging |
| Crosshair | `crosshair` | Precise rectangular selection |
| Operation not allowed | `not-allowed` / `no-drop` | Invalid drop or disabled drag target |
| Drag copy / drag link | `copy` / `alias` | During drag with Option / Option-Command |
| Resize | `col-resize`, `row-resize`, `ew-resize`, `ns-resize`, `nesw-resize`, `nwse-resize`, `e-resize` and other single directions | Splitters and resizable frames, single direction at a limit |
| Zoom in / out | `zoom-in` / `zoom-out` | Magnification |
| Context menu | `context-menu` | Rare; only when a context menu is the main affordance |

- WEB-PTR-01 [minor] HIG: pointer shape conveys meaning (PTR-04) -> text areas show the I-beam, drag handles show grab, splitters show resize, disabled drop zones show not-allowed; `cursor: pointer` on non-interactive elements is a finding -> computed `cursor` on hover targets; list elements with `cursor: pointer` that are not focusable or interactive.
- WEB-PTR-02 [major] HIG: same result with every input (PTR-01) -> drag and drop, reordering, and sliders work with touch (Pointer Events, not mouse-only events) and with keyboard -> try each with emulated touch and with keys.
- WEB-PTR-03 [minor] HIG: purposeful hover effects (PTR-06) -> hover feedback is subtle, does not shift layout, and scale is used only where it does not overlap neighbors -> hover each item and watch for layout shift (`PerformanceObserver` for `layout-shift`).
- WEB-PTR-04 [minor] HIG: context menus on objects (MAC-07, PTR-11) -> if the app replaces the browser context menu (`contextmenu` preventDefault), its menu covers relevant actions and also opens via keyboard (Shift-F10 or the Menu key) and touch-and-hold; text fields keep the native menu -> right-click text inputs and objects.
- WEB-PTR-05 [minor] HIG: auto-hiding controls return on pointer movement (PTR-08) -> video players and immersive viewers reveal controls on `pointermove` and on focus -> move the pointer and Tab into the player.

## 14. Gestures on the web (WEB-GEST)

- WEB-GEST-01 [blocker] HIG: every gesture has an alternative (GEST-01) -> swipe carousels have previous/next buttons, swipe-to-delete has a visible delete, pinch-only map zoom has +/- buttons -> enumerate touch handlers (`touchstart`, `pointerdown` with movement logic) and look for matching visible controls.
- WEB-GEST-02 [major] HIG: no custom gesture for scrolling (GEST-02) -> no scroll-jacking: wheel and touch scrolling are not intercepted to snap between full-page sections or to drive animations at a non-native speed (`scroll-snap` is fine) -> look for `wheel` listeners calling `preventDefault`; scroll with a trackpad and compare distance traveled to input.
- WEB-GEST-03 [blocker] HIG: do not collide with system gestures (GEST-07) -> no `preventDefault` on touches that begin at the screen's left or right edge (Safari's back and forward swipe) or the bottom edge (Home); horizontal carousels leave edge swipes alone -> inspect touch handlers for edge-zone handling; test edge swipes on a device or Simulator.
- WEB-GEST-04 [major] HIG: pinch to zoom is a standard gesture -> `touch-action: none` or `pinch-zoom` blocking is limited to canvases and maps that implement their own zoom, never the whole document -> computed `touch-action` on `html`, `body`, and large containers.
- WEB-GEST-05 [minor] HIG: avoid conflicting overscroll behaviors -> `overscroll-behavior: none` on the document only in app-like views that provide their own refresh; content pages keep native bounce and pull to refresh -> computed style on `html` and `body`.

## 15. Screen readers (WEB-SR)

VoiceOver on Mac and iOS reads the accessibility tree that Safari builds from HTML and ARIA.

- WEB-SR-01 [blocker] HIG: labels on every control (VO-01) -> every interactive element has a non-empty accessible name that states its purpose (icon buttons need `aria-label` or visually hidden text; `alt` on image links) -> axe-core `button-name`, `link-name`, `label`; or `page.accessibility.snapshot()` and look for empty names.
- WEB-SR-02 [major] HIG: describe meaningful images, hide decorative ones (VO-02, VO-03) -> informative `img` has descriptive `alt`, decorative has `alt=""` or is a CSS background; inline SVG icons get `aria-hidden="true"` when a text label exists, or `role="img"` plus a name when they stand alone -> list `img` without `alt`, `alt` equal to a file name, and visible SVGs with no name and no `aria-hidden`.
- WEB-SR-03 [major] HIG: charts accessible (VO-04) -> charts have a text summary and a data table or accessible data points -> inspect `canvas`/`svg` charts for `aria-label`, `figcaption`, or adjacent tables.
- WEB-SR-04 [major] HIG: unique titles and real headings (VO-05) -> every route has a unique `document.title`; one `h1`; heading levels do not skip for styling; landmarks (`header`, `nav`, `main`, `footer`) exist for rotor navigation (VO-08) -> list `h1` to `h6` with levels; count `main`.
- WEB-SR-05 [major] HIG: grouping and order match the visual (VO-06) -> DOM order equals reading order; image and caption grouped with `figure`/`figcaption`; card links do not split one card into many stops -> compare DOM order with visual order of positioned elements.
- WEB-SR-06 [major] HIG: announce changes (VO-07) -> toasts, validation summaries, cart counts, and live results use `aria-live` regions or `role="status"`/`role="alert"` -> trigger changes and confirm a live region updated.
- WEB-SR-07 [minor] Safari quirk -> lists styled with `list-style: none` lose list semantics in Safari and VoiceOver unless they also have `role="list"`; flag navigation and feature lists that depend on being announced as lists -> query `ul, ol` with computed `list-style-type: none` and no `role`.

## 16. Home Screen web apps, icons, and manifest (WEB-PWA)

- WEB-PWA-01 [minor] HIG: a recognizable app icon -> `<link rel="apple-touch-icon" href="...">` to a 180x180 px PNG (60 pt @3x; 120 px @2x also acceptable), opaque square with no pre-rounded corners or baked-in shadow (iOS masks the corners and fills transparency with black) -> fetch the file, read dimensions and alpha channel.
- WEB-PWA-02 [minor] HIG: concise app names -> `apple-mobile-web-app-title` or manifest `short_name` fits under a Home Screen icon (about 12 characters) -> read the values.
- WEB-PWA-03 [minor] Manifest basics -> `manifest.json` with `name`, `short_name`, `start_url`, `scope`, `display` (`standalone` for app-like sites), `theme_color`, `background_color`, icons at 192 and 512 px (plus a maskable variant) -> fetch `link[rel=manifest]`.
- WEB-PWA-04 [major] HIG: support back navigation in web views (WV-01) and a visible Back control (IOS-06) -> in `display-mode: standalone` there is no browser back button, so the app must provide in-app back or close navigation on every non-root view -> emulate standalone (`@media (display-mode: standalone)`), navigate two levels deep, look for a back control.
- WEB-PWA-05 [major] HIG: history works like the platform -> single-page apps push history entries on navigation, so the browser Back button and swipe-back return to the previous view, and do not add entries for every filter tweak -> navigate, call `history.back()`, confirm the expected view.
- WEB-PWA-06 [minor] HIG: launch quickly into content -> standalone launch shows content or a lightweight skeleton, not a long branded splash -> time to first contentful paint in standalone.

## 17. Apple services on the web (WEB-SVC)

- WEB-SVC-01 [blocker] Sign in with Apple on the web follows SIWA-01 to SIWA-11; use Apple's JS button (`appleid.auth` with `data-type`, `data-color`, `data-border`, `data-border-radius`) or a custom button meeting the logo and color rules -> measure button rect against other provider buttons (no smaller, visible without scroll), minimum 140x30 CSS px, check title text and colors.
- WEB-SVC-02 [blocker] Apple Pay on the web follows PAY-01 to PAY-21; the button must be the `<apple-pay-button>` element or Apple Pay JS CSS button (`-webkit-appearance: -apple-pay-button`), shown only when `window.ApplePaySession?.canMakePayments()` is true, sized at least 100x30 or 140x30 CSS px by type, placed right of or above Add to Cart, and the site has a privacy policy -> query those elements and their rects; confirm hidden in non-Safari browsers without support.
- WEB-SVC-03 [major] Apple Maps embeds (MapKit JS) keep the Apple logo and legal link uncovered (MAPS-02) -> screenshot the map corners with overlays open.
- WEB-SVC-04 [major] AI features on websites follow AI-01 to AI-09 (disclosure that a chat is an AI, confirmations before consequential actions, edit/retry controls) -> inspect chat widgets and generated content.

## 18. Platform rules adjusted for visionOS Safari (WEB-VISION)

- WEB-VISION-01 [major] HIG: eye targeting needs real interactive elements and a clear region (VISION-06) -> clickable things are `a`, `button`, or form controls (Safari highlights those on gaze); a clickable `div` gets no gaze highlight -> same as WEB-FORM-01.
- WEB-VISION-02 [minor] HIG: rounded targets and spacing (VISION-05, VISION-06) -> interactive elements have some `border-radius` so the gaze highlight follows the shape, and dense icon rows keep at least 16 px gaps -> computed `border-radius` and gaps.

## 19. What does not transfer (do not report these on a website)

| HIG rule or concept | Why it does not apply | What to check instead |
|---|---|---|
| Tab bar, navigation bar, toolbar components (IOS, DUO-06, IPAD-01) | Websites are not built from UIKit bars; site navigation is not required to look like a tab bar | Navigation is consistent, reachable, labeled, and the current location is indicated |
| Menu bar with every command (MAC-01) | The browser owns the Mac menu bar | Commands are discoverable in visible UI or in-page menus; shortcut hints shown |
| Window management, full screen, Dock menus (MAC-02, MAC-15) | The browser manages windows | Layout reflows at any window width (WEB-UNIT-03, WEB-ZOOM-03) |
| Full Keyboard Access as a system feature (KEY-01) | Web keyboard access is the page's responsibility | WEB-FOCUS-07 |
| Widgets, complications, Live Activities, Home Screen quick actions, Spotlight, Siri intents, Shortcuts | Native-only extension points | Nothing; do not suggest them unless the product also ships a native app |
| Digital Crown, Siri Remote, Action button, Apple Pencil squeeze, barrel roll, double tap | Not exposed to web pages | Pointer Events with `pointerType: 'pen'` (pressure, tilt) for drawing apps only |
| tvOS and watchOS rules (TV, WATCH) | No browser on those platforms | Skip |
| SF Symbols and SF Pro usage | Licensed only for apps on Apple platforms | Do not recommend them; see WEB-FONT-02 |
| In-App Purchase rules (IAP) | Websites take payment with their own processors or Apple Pay | PAY rules if Apple Pay is offered; general pricing clarity and easy cancellation (IAP-01 to IAP-03 still read well as best practice, report as [minor]) |
| System permission alerts and purpose strings (PERM-01, PERM-02) | Browsers show their own prompts | The intent transfers: request camera, location, notifications only after a user action that needs them, never on page load (check `Notification.requestPermission` and `getCurrentPosition` calls at load) |
| Haptics | Vibration API is not available in iOS Safari | Use visual pressed states instead |
| App icon grid, App Store screenshots, launch screens | Native packaging | WEB-PWA icon checks only |
| Dynamic Type API itself (IOS-04) | Not available across browsers | WEB-TYPE-01 and WEB-TYPE-02 |
| Mac Catalyst idiom choices (MAC-16 to MAC-20) | Native porting concerns | Skip |
| Game controller UI mapping (GAME-15) | Only relevant to web games using the Gamepad API | Apply to browser games only |
| Pointer shape effects (highlight, lift) on iPadOS (PTR-07) | Safari applies its own pointer treatment | WEB-PTR-01 cursor mapping |

Partial transfers worth reporting with web wording:
- Modality (IPAD-02, MAC-05): fewer modal dialogs; never stack modals; content pages avoid interstitial popups on load.
- Back navigation (IOS-06, TV-05): the browser Back button must always do the expected thing (WEB-PWA-05).
- Sign-in timing (SIWA-02, SIGNIN-02): let people browse before requiring an account; account deletion reachable in settings (SIGNIN-01) applies to web apps too.
- Reach zones (IOS-05): on phone layouts, the primary action of a long form or checkout is reachable near the bottom (sticky footer button) rather than only at the top.

## 20. Measurement toolkit

Common setup (Playwright, Chromium unless noted):

```js
// Emulation presets
await page.setViewportSize({ width: 393, height: 852 });          // iPhone
await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce', forcedColors: 'active' });
const cdp = await page.context().newCDPSession(page);
await cdp.send('Emulation.setEmulatedMedia', { features: [
  { name: 'prefers-contrast', value: 'more' },
  { name: 'prefers-reduced-transparency', value: 'reduce' },
  { name: 'pointer', value: 'coarse' }, { name: 'hover', value: 'none' } ]});
await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32 } }); // larger default text
```

Use a mobile context (`devices['iPhone 15']` in Playwright, which sets DPR 3, touch, and a Safari user agent) for touch checks; WebKit engine (`playwright.webkit`) for Safari-specific behavior such as `-apple-system` fonts and `list-style` semantics.

```js
// Undersized targets on touch layouts (WEB-TGT-01)
[...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],[tabindex]:not([tabindex="-1"])')]
  .filter(el => el.offsetParent !== null)
  .map(el => ({ el, r: el.getBoundingClientRect() }))
  .filter(({ r }) => r.width < 44 || r.height < 44)
  .map(({ el, r }) => [el.outerHTML.slice(0, 80), Math.round(r.width), Math.round(r.height)]);
```

```js
// Shortcut hijack probe (WEB-KEY-01); run with focus on body, then in an input
const probe = k => { const e = new KeyboardEvent('keydown', { key: k, metaKey: true, bubbles: true, cancelable: true });
  (document.activeElement || document.body).dispatchEvent(e); return [k, e.defaultPrevented]; };
['l','f','r','t','w','z','c','v','a','['].map(probe);
```

```js
// Viewport tag and zoom blockers (WEB-UNIT-01, WEB-ZOOM-01)
const vp = document.querySelector('meta[name=viewport]')?.content || '(missing)';
({ vp, blocksZoom: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp), cover: /viewport-fit\s*=\s*cover/.test(vp) });
```

```js
// Inputs that trigger iOS focus zoom (WEB-MSAF-02)
[...document.querySelectorAll('input,select,textarea')].filter(el => parseFloat(getComputedStyle(el).fontSize) < 16)
  .map(el => [el.name || el.id || el.type, getComputedStyle(el).fontSize]);
```

Report each web finding with: the web ID, the HIG rule ID it derives from, the measured value, the expected value, and the fix (CSS property, attribute, or element to use).
