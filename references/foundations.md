# Foundations audit checklist

Index: https://developer.apple.com/design/human-interface-guidelines/foundations

One section per HIG foundation page. Each rule: `ID` [severity] rule. Numbers are Apple's unless marked "reviewer heuristic". Rules are paraphrased; follow the source URL for Apple's wording.

**Severity**
- [blocker]: accessibility failure, or the task cannot be completed by some people.
- [major]: real cost in time, comprehension, trust, or legibility; fix before shipping.
- [minor]: polish, consistency, or best practice.

**Units and conversions (read before applying any number)**
- 1 pt (Apple) = 1 CSS px. Apple points are density-independent, like CSS px. At @2x one pt is 2 device pixels, at @3x it is 3.
- Apple pt is NOT the typographic point used in WCAG. WCAG "18pt" = 24 CSS px; WCAG "14pt bold" = about 18.66 CSS px.
- For a web page, use the iOS row of any table for phone-width viewports (under about 744 CSS px), the iPadOS row for tablet widths, and the macOS row for desktop app-style UI (dense tools, admin panels, Electron apps). For long-form desktop reading pages, treat the macOS numbers as an absolute floor, not a target (reviewer heuristic).
- Check computed values in DevTools (Computed tab), not the CSS source: inherited `font-size`, `line-height`, and element box sizes.

**Key numbers at a glance**

| Item | iOS, iPadOS | macOS | tvOS | visionOS | watchOS |
| --- | --- | --- | --- | --- | --- |
| Default text size | 17 pt | 13 pt | 29 pt | 17 pt | 16 pt |
| Minimum text size | 11 pt | 10 pt | 23 pt | 12 pt | 12 pt |
| Default control size | 44x44 pt | 28x28 pt | 66x66 pt | 60x60 pt | 44x44 pt |
| Minimum control size | 28x28 pt | 20x20 pt | 56x56 pt | 28x28 pt | 28x28 pt |
| Text enlargement to support | 200% | 200% | 200% | 200% | 140% |
| Bitmap scale factors | iOS @2x and @3x; iPadOS @2x | @1x and @2x | @1x and @2x | @2x or higher | @2x |

Contrast: 4.5:1 for text up to 17 pt; 3:1 for 18 pt and larger and for bold text; Dark Mode floor 4.5:1, aim for 7:1 on custom colors and small text. Control padding: about 12 pt around bezeled controls, about 24 pt around borderless ones. Clear glass dimming layer over bright content: 35% black.

---

## Accessibility

Source: https://developer.apple.com/design/human-interface-guidelines/accessibility

Apple's three qualities for an accessible interface: intuitive (familiar, consistent interactions), perceivable (never one channel only), adaptable (follows system settings and personalization).

### Vision

- `A11Y-01` [blocker] Text (and meaningful icons) can be enlarged to at least 200 percent; 140 percent on watchOS. How to check on the web: zoom the browser to 200 percent, and separately set the browser default font size to its largest; nothing should clip, overlap, or require two-dimensional scrolling to read a line. Font sizes in `px` that ignore the browser font setting are a finding.
- `A11Y-02` [major] Custom type sizes follow the platform default and minimum: iOS/iPadOS 17 pt default, 11 pt minimum; macOS 13 / 10; tvOS 29 / 23; visionOS 17 / 12; watchOS 16 / 12. Text below the minimum is [major]; body text below the default is [minor]. Web: compare computed `font-size` in CSS px against the matching row.
- `A11Y-03` [minor] Thin-weight custom fonts are set larger than the recommended sizes to stay legible.
- `A11Y-04` [blocker] Text contrast meets the WCAG AA values Apple uses in Accessibility Inspector:

  | Text size | Weight | Minimum ratio |
  | --- | --- | --- |
  | Up to 17 pt | Any | 4.5:1 |
  | 18 pt and up | Any | 3:1 |
  | Any size | Bold | 3:1 |

  How to check on the web: measure with a WCAG contrast checker (DevTools color picker shows the ratio). Because Apple pt equals CSS px while WCAG large text starts at 24 px regular or 18.66 px bold, apply the stricter WCAG thresholds to web text (4.5:1 below 24 px regular or 18.66 px bold). APCA is acknowledged as an alternative measure.
- `A11Y-05` [major] Icons and glyphs that carry meaning have enough contrast against their background (3:1 is the usual web floor for non-text UI, WCAG 1.4.11).
- `A11Y-06` [major] If the default palette cannot meet the minimums, a higher-contrast scheme is provided when Increase Contrast is on. Web: style `@media (prefers-contrast: more)`; emulate it in DevTools Rendering panel.
- `A11Y-07` [blocker] Contrast is checked in both light and dark appearances when both exist. Web: toggle `prefers-color-scheme` in DevTools Rendering and re-measure.
- `A11Y-08` [minor] System or semantic colors are preferred so accessible variants (Increase Contrast, dark) apply automatically. Web: design tokens with light, dark, and high-contrast values instead of hard-coded hex per component.
- `A11Y-09` [blocker] Information is never conveyed by color alone; shapes, icons, text, or patterns back it up. Red/green and blue/orange pairings are called out as hard for color-blind people. Web: check required-field markers, form errors, chart series, status pills, links inside body text (underline or other non-color cue). Use a color-blindness simulator (DevTools Rendering: emulate vision deficiencies).
- `A11Y-10` [minor] Where color carries meaning (chart colors, game characters), people can customize the scheme.
- `A11Y-11` [blocker] The interface and content are described for screen readers (VoiceOver): every control has an accessible name, images have alt text, structure is exposed. Web: run VoiceOver (Cmd+F5 on Mac) through the main flow; check the accessibility tree in DevTools.

### Hearing

- `A11Y-12` [blocker] Dialogue and critical information are never audio-only. Offer text alternatives as fits the media: captions (synced text of audio), subtitles (dialogue in the viewer's language), audio descriptions (narration of visual-only information in pauses), transcripts (full text of audio and visual content, suited to long-form media). Web: `<track kind="captions">` on `<video>`; transcript link for podcasts.
- `A11Y-13` [minor] People can adjust how captions and subtitles look (size, color, background). Web: native `<track>` captions respect OS caption styling; burned-in captions do not.
- `A11Y-14` [minor] Audio cues (success chime, error sound) are paired with haptics where the device supports them.
- `A11Y-15` [major] Audio cues are paired with visual cues, especially when the event is off screen; when sound guides people to an action, a visual indicator shows where.

### Mobility

- `A11Y-16` [blocker] Hit targets meet the platform minimum; [major] if below the default.

  | Platform | Default control size | Minimum control size |
  | --- | --- | --- |
  | iOS, iPadOS | 44x44 pt | 28x28 pt |
  | macOS | 28x28 pt | 20x20 pt |
  | tvOS | 66x66 pt | 56x56 pt |
  | visionOS | 60x60 pt | 28x28 pt |
  | watchOS | 44x44 pt | 28x28 pt |

  How to check on the web: inspect the clickable element's box (including padding, not just the glyph) at a phone-width viewport; 44x44 CSS px is the touch target to expect. WCAG 2.2 AA floor is 24x24 CSS px; anything under 24 is a blocker on the web regardless of platform row.
- `A11Y-17` [major] Spacing between controls is treated as seriously as size: about 12 pt of padding around controls that have a visible bezel or background, about 24 pt around the visible edges of borderless controls (icon-only buttons, text links in a row). Web: measure gaps between adjacent tap targets in a toolbar, pagination, or footer link list.
- `A11Y-18` [major] Frequent actions use the simplest gesture; no custom multi-finger or multi-hand gestures for common tasks.
- `A11Y-19` [blocker] Every gesture has an onscreen alternative (swipe to dismiss also has a close button; swipe-to-delete also has a visible delete; pinch zoom also has zoom buttons). Web: drag-and-drop, swipe carousels, and drawing interactions each need a button or keyboard path.
- `A11Y-20` [major] Elements are labeled so Voice Control users can say their names. Web: the accessible name contains the visible label text (WCAG 2.5.3 label in name); icon buttons have names.
- `A11Y-21` [minor] Important repeated tasks are exposed to voice and automation (Siri, Shortcuts, Action button). Platform-only for native apps.
- `A11Y-22` [blocker] The product works with mobility assistive tech: VoiceOver, AssistiveTouch, Full Keyboard Access, Pointer Control, Switch Control.

### Speech and keyboard

- `A11Y-23` [blocker] Everything can be done with a keyboard alone. Web: Tab through the whole page; every interactive element is reachable in a logical order, has a visible focus indicator, and activates with Enter or Space; no keyboard traps; Escape closes overlays.
- `A11Y-24` [major] The product does not override system or accessibility keyboard shortcuts. Web: no single-key shortcuts that hijack browser or screen reader keys without a way to turn them off or remap (WCAG 2.1.4).
- `A11Y-25` [major] Switch Control works: all actions are reachable by sequential navigation.

### Cognitive

- `A11Y-26` [major] Interactions are simple, consistent, and easy to remember; familiar system gestures beat custom ones.
- `A11Y-27` [major] Views and controls do not auto-dismiss on a timer; dismissal is an explicit action. Web: toasts that contain an action (Undo) must not vanish before someone using a screen reader or switch can reach them; carousels must not auto-advance without a pause control.
- `A11Y-28` [minor] Games offer difficulty accommodations (looser success criteria, slower reaction windows, control assistance).
- `A11Y-29` [major] Audio and video do not autoplay without discoverable start and stop controls; ideally a global opt-out exists. [blocker] if audio plays automatically with no way to stop it. Web: check `autoplay` attributes and background video; muted decorative video still needs a pause control if it runs longer than 5 seconds (WCAG 2.2.2).
- `A11Y-30` [blocker] Video playback honors a dim-flashing-lights preference; avoid bright, frequent flashes. Web: no content flashes more than 3 times per second (WCAG 2.3.1).
- `A11Y-31` [major] Fast-moving and blinking animation is used sparingly, and Reduce Motion is honored by cutting automatic and repeating animation, including zooms, scaling, and peripheral motion. Apple's techniques: stiffer springs with less bounce, animation that tracks the person's gesture directly, no animated z-depth changes, fades instead of x/y/z slides, no animating into or out of blur. How to check on the web: emulate `prefers-reduced-motion: reduce` in DevTools Rendering and reload; parallax, auto-playing hero motion, scroll-triggered slide-ins, and zoom transitions should stop or become fades.

**Platform-only notes**
- Accessibility Inspector (Xcode) is Apple's audit tool; Accessibility Nutrition Labels declare supported features on the App Store.
- Music Haptics and Audio Graphs (iOS, iPadOS) let people feel music and charts.
- Assistive Access (iOS, iPadOS): when on, keep only core functions, one interaction per screen, and ask for confirmation twice before hard-to-reverse actions such as deleting a file.
- visionOS comfort: keep UI inside the field of view, prefer horizontal over vertical layouts (neck strain), avoid demanding attention in different places in quick succession, slow and soften animation especially in the periphery, keep camera motion gentle, never anchor content to the head (it also breaks Pointer Control), avoid large repetitive gestures. visionOS offers head and hand Pointer Control and Zoom.

---

## Color

Source: https://developer.apple.com/design/human-interface-guidelines/color

### Best practices

- `COLOR-01` [major] One color means one thing. If a color marks interactivity (links, borderless buttons), it is not also used on non-interactive text. Same for status colors. Web: find text in the link or brand color that is not clickable.
- `COLOR-02` [major] Every color works in light, dark, and increased-contrast contexts. Custom colors ship a light and a dark variant, each with a high-contrast option that is clearly more differentiated. Apple asks for both light and dark values even in single-appearance apps. Web: check tokens under `prefers-color-scheme` and `prefers-contrast: more`.
- `COLOR-03` [minor] The palette holds up in bright sun (colors look darker and duller) and dim rooms (colors look brighter and more saturated). Reviewer check: view at low and full screen brightness.
- `COLOR-04` [minor] Colors are checked on different displays and profiles (True Tone, Display P3 vs sRGB, varied TVs).
- `COLOR-05` [minor] Nearby UI colors adapt to the artwork they sit on, and colors behind or on translucent bars are checked, since translucency shifts them.
- `COLOR-06` [minor] When people pick colors, a system color picker is used. Web: `<input type="color">` rather than a custom picker unless the custom one adds real capability.

### Inclusive color

- `COLOR-07` [blocker] Color is never the only way to tell objects apart, show interactivity, or carry essential information; pair it with labels or glyph shapes. (Same test as A11Y-09.)
- `COLOR-08` [blocker] No color combinations that hide content: low contrast that makes text or icons blend into the background, or pairs color-blind people cannot separate. (Measure per A11Y-04.)
- `COLOR-09` [minor] Color meanings are checked per culture and locale (red can mean danger or good fortune; white can mean mourning or purity).

### System and semantic colors

- `COLOR-10` [minor] System color values are not hard-coded; they shift between releases and contexts. Use the semantic API or tokens.
- `COLOR-11` [minor] Semantic colors keep their meaning: the separator color is not used for text, the secondary label color is not used as a background.
- `COLOR-12` [minor] Background hierarchy uses three levels: primary for the whole view, secondary for groups inside it, tertiary for groups inside those. iOS has two sets: system (plain) and grouped (for grouped tables). Web: cards on a page and nested panels should step through distinct, consistent surface tokens.
- `COLOR-13` [minor] Foreground text uses a label hierarchy: label (primary content), secondary label, tertiary label, quaternary label, placeholder text, separator (lets content show through), opaque separator, link. Web: a small, fixed set of text color tokens mapped to these roles; placeholder text never doubles as body text.

### Liquid Glass color (floating controls layer)

- `COLOR-14` [minor] Color on the floating control layer (toolbars, tab bars, floating buttons) is rare and reserved for emphasis: status indicators or the primary action. For a primary action, tint the control's background, not its label. Do not tint the backgrounds of several controls. Web analog: a sticky or floating toolbar has at most one filled accent button.
- `COLOR-15` [major] Over colorful backgrounds or rich content, control labels are monochrome, or the accent color is clearly distinct from the content. Over mostly monochrome content, the brand color works well as the accent.
- `COLOR-16` [major] Content colors do not collide with control colors in the resting state (top of the scroll position); colorful content may pass under controls while scrolling, but the default state stays legible.

### Color management

- `COLOR-17` [minor] Images carry an embedded color profile; sRGB is the safe default for most displays.
- `COLOR-18` [minor] Wide color (Display P3) is used where it adds value (photos, video, data and status colors). Apple's asset recommendation: Display P3 at 16 bits per channel, exported as PNG. Web: `color(display-p3 ...)` inside `@media (color-gamut: p3)` with an sRGB fallback.
- `COLOR-19` [minor] Separate sRGB variants exist when two P3 colors would be indistinguishable in sRGB or a P3 gradient would clip.

### tvOS lessons that apply to the web

- `COLOR-20` [major] Focus is not shown by color alone. tvOS uses scaling and motion; on the web a focus ring or outline change, not just a background tint shift. Check `:focus-visible` styles.
- `COLOR-21` [minor] TV interfaces use a limited palette that coordinates with the logo and defers to content.

**Platform-only notes**
- iOS foreground color API names: `label`, `secondaryLabel`, `tertiaryLabel`, `quaternaryLabel`, `placeholderText`, `separator`, `opaqueSeparator`, `link`. Backgrounds: `systemBackground`, `secondarySystemBackground`, `tertiarySystemBackground`, and the `...GroupedBackground` trio.
- macOS defines about 35 semantic colors (control, selected, unemphasized selection, find highlight, grid, header text, keyboard focus indicator, window background, under-page background, and more). Use them by role in AppKit.
- macOS accent color (macOS 11+): the app's accent applies only when the person's system accent setting is multicolor; otherwise the person's choice replaces it, except for fixed-color sidebar icons.
- System colors (red, orange, yellow, green, mint, teal, cyan, blue, indigo, purple, pink, brown) and iOS grays (`systemGray` through `systemGray6`) each have default light, default dark, and increased-contrast light and dark values. visionOS uses the dark values. The exact values are not in this cache; see the source page, and do not hard-code them.
- visionOS: use color sparingly on glass windows because the surroundings show through; prefer color in bold text and large areas over thin text and small areas; in full immersion, balance brightness (no bright flashing objects on near-black backgrounds).
- watchOS: background color should communicate something, not decorate; avoid full-screen background color in views that stay on screen for a long time (workouts, audio playback); people may prefer tinted graphic complications.

---

## Dark Mode

Source: https://developer.apple.com/design/human-interface-guidelines/dark-mode

- `DARK-01` [major] The product follows the system appearance. Apple advises against an app-only appearance setting because people then have to change two settings and may think the app is broken. How to check on the web: switch the OS (or DevTools `prefers-color-scheme`) to dark and reload; a site that stays light has no dark support. A site toggle is acceptable only if its default is "match system" (reviewer interpretation); a toggle that defaults to a fixed theme and ignores the OS is [minor].
- `DARK-02` [major] Both appearances look finished, and the product switches live when the system flips (Auto appearance can change while the app is open). Web: with the page open, change OS appearance; it should update without a reload (CSS media query or a `matchMedia` listener).
- `DARK-03` [major] Legibility is tested in dark with Increase Contrast and Reduce Transparency, each on its own and together; dark-on-dark text is the common failure. Web: emulate `prefers-contrast: more` and `prefers-reduced-transparency: reduce` alongside dark.
- `DARK-04` [minor] A permanently dark UI is acceptable only for immersive media viewing where the UI should recede. Anything else that is dark-only fails DARK-01.
- `DARK-05` [minor] The dark palette uses dimmer backgrounds and brighter foregrounds, and is not a mechanical inversion; some colors invert and some do not. Web: `filter: invert(1)` dark modes (which also invert photos and logos) are a finding.
- `DARK-06` [major] Colors adapt to the appearance through semantic colors or paired light/dark values; no hard-coded colors that stay fixed. Web: look for inline styles, SVGs with fixed `fill="#000"` that vanish on dark backgrounds, and third-party widgets stuck in light mode.
- `DARK-07` [blocker] Contrast in every appearance is at least 4.5:1; custom color pairs should target 7:1, especially for small text. Measure in the dark theme separately.
- `DARK-08` [minor] Content images with white backgrounds are slightly dimmed in dark so they do not glow. Web: `@media (prefers-color-scheme: dark) { img.has-white-bg { filter: brightness(.9) } }` or dark-specific assets.
- `DARK-09` [minor] Interface icons work in both appearances; separate light and dark versions exist when needed (a dark shape may need a thin outline on dark backgrounds, a light one on light). Web: SVG icons using `currentColor`, or `<picture><source media="(prefers-color-scheme: dark)">`.
- `DARK-10` [minor] Full-color images and illustrations look right in both appearances; if not, they have separate assets.
- `DARK-11` [minor] Text uses the label color hierarchy (primary, secondary, tertiary, quaternary) so it adapts automatically.
- `DARK-12` [minor] Text fields and text views are system-drawn so they adapt. Web: declare `color-scheme: light dark` (meta tag or CSS) so native inputs, selects, scrollbars, and form controls switch with the theme; unstyled white inputs on a dark page are a finding.
- `DARK-13` [minor] Layered dark surfaces read as layered: iOS uses darker base colors for background layers and lighter elevated colors for foreground layers (popovers, sheets, split windows). Web: in dark mode, a modal or popover should be lighter than the page behind it, not the same color or darker; drop shadows alone do not separate dark surfaces.

**Platform-only notes**
- Dark Mode does not exist on visionOS or watchOS.
- macOS desktop tinting (graphite accent): window backgrounds pick up desktop picture color. Custom components with a visible background or bezel can include some transparency in neutral states only, never in colored states, so their color does not drift.

---

## Typography

Source: https://developer.apple.com/design/human-interface-guidelines/typography

### Legibility

- `TYPE-01` [major] Text sizes meet platform default and minimum for both system and custom fonts:

  | Platform | Default size | Minimum size |
  | --- | --- | --- |
  | iOS, iPadOS | 17 pt | 11 pt |
  | macOS | 13 pt | 10 pt |
  | tvOS | 29 pt | 23 pt |
  | visionOS | 17 pt | 12 pt |
  | watchOS | 16 pt | 12 pt |

  Web: body copy on a phone viewport under 17 px is [minor]; any text under 11 px (phone) or 10 px (desktop) is [major]. Legal fine print, captions, and badges are included.
- `TYPE-02` [minor] Thin custom fonts are set larger than the recommended sizes.
- `TYPE-03` [minor] Legibility is tested in each real context (each platform, each viewing distance); fixes are bigger size, more contrast, or a more legible typeface.
- `TYPE-04` [major] Light weights are avoided, especially at small sizes: prefer Regular, Medium, Semibold, Bold; avoid Ultralight, Thin, Light. Web: `font-weight` below 400 on text smaller than about 20 px is a finding (reviewer threshold).

### Hierarchy

- `TYPE-05` [major] Weight, size, and color create a clear hierarchy, and the hierarchy survives text-size changes (headings stay visually above body when scaled).
- `TYPE-06` [minor] Few typefaces, even in a custom design; too many muddle hierarchy and look inconsistent. Reviewer heuristic: more than two families (plus a monospace for code) needs a reason.
- `TYPE-07` [minor] When text grows, content grows first; chrome such as tab titles need not grow. People enlarge text to read the content they care about.

### System fonts and text styles

- `TYPE-08` [minor] A defined set of text styles (a type scale tied to roles: large title, title 1 to 3, headline, body, callout, subhead, footnote, caption 1 and 2) is used consistently instead of ad hoc sizes. Web: count distinct computed font sizes on a page; a dozen near-duplicates (15, 15.5, 16, 16.25 px) signals no scale.
- `TYPE-09` [major] Leading fits the text: looser leading for wide columns and long passages; tight leading only where height is constrained (list rows); never tight leading for three or more lines. Reference: iOS Body is 17 pt on 22 pt leading (ratio about 1.29); Apple's default ratios run about 1.18 to 1.4 (see tables). Web: computed `line-height` under about 1.2 on multi-line paragraphs is a finding (reviewer threshold derived from the tables).
- `TYPE-10` [minor] System fonts are reached through the system font API, not bundled into the app. Web: use `font-family: system-ui, -apple-system, ...` rather than self-hosting SF Pro or New York files; Apple's font license also restricts redistribution, so self-hosted SF files are worth flagging.
- `TYPE-11` [minor] Tracking varies with size. The system font tracks itself automatically; mockups and any manual use of SF need the tracking tables below. Web: a single fixed `letter-spacing` applied to all sizes of SF is wrong; with `system-ui` on Apple devices, leave `letter-spacing` at normal.
- `TYPE-12` [minor] SF (sans serif: SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew, SF Mono, plus Rounded variants) and New York (serif) are the system families, with weights Ultralight to Black and SF widths including Condensed and Expanded. Variable fonts with dynamic optical sizes mean no manual Text/Display switching.

### Custom fonts

- `TYPE-13` [major] Custom fonts are legible at every size and distance and respect the minimum sizes for each style and weight.
- `TYPE-14` [major] Custom fonts support the same accessibility behavior as system fonts: Dynamic Type scaling and Bold Text. Web: sizes in `rem` or `em` so the browser font-size setting applies; check that a custom font has real bold and medium weights rather than faux bold.

### Dynamic Type and text scaling

- `TYPE-15` [blocker] Layout adapts to every text size up to the largest accessibility size, with text and glyphs still legible. Web: set the browser default font size to its maximum and zoom to 200 percent; check every main screen.
- `TYPE-16` [major] Meaningful interface icons grow with text. Web: size icons in `em` so they track font size.
- `TYPE-17` [major] Truncation is minimal at large sizes: aim to show as much useful text at the largest accessibility size as at the largest standard size; no truncation inside scrolling regions unless a full view is available. Web: look for `text-overflow: ellipsis` and `-webkit-line-clamp` on content (not chrome) without a "show more" or detail view.
- `TYPE-18` [major] At large sizes, horizontally crowded rows switch to stacked layouts (text above secondary items such as timestamps and glyphs) and multi-column text drops columns.
- `TYPE-19` [minor] The information hierarchy stays the same at every size; primary elements stay near the top.

### Specifications

Emphasized variants come from the bold trait; emphasized weights are medium, semibold, bold, or heavy as listed.

**iOS, iPadOS Dynamic Type sizes (size / leading, in pt)**

Weights: Headline is Semibold, all others Regular. Emphasized: Large Title, Title 1, Title 2 go Bold; all others Semibold. Default setting is Large.

| Style | xSmall | Small | Medium | Large (default) | xLarge | xxLarge | xxxLarge |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Large Title | 31/38 | 32/39 | 33/40 | 34/41 | 36/43 | 38/46 | 40/48 |
| Title 1 | 25/31 | 26/32 | 27/33 | 28/34 | 30/37 | 32/39 | 34/41 |
| Title 2 | 19/24 | 20/25 | 21/26 | 22/28 | 24/30 | 26/32 | 28/34 |
| Title 3 | 17/22 | 18/23 | 19/24 | 20/25 | 22/28 | 24/30 | 26/32 |
| Headline | 14/19 | 15/20 | 16/21 | 17/22 | 19/24 | 21/26 | 23/29 |
| Body | 14/19 | 15/20 | 16/21 | 17/22 | 19/24 | 21/26 | 23/29 |
| Callout | 13/18 | 14/19 | 15/20 | 16/21 | 18/23 | 20/25 | 22/28 |
| Subhead | 12/16 | 13/18 | 14/19 | 15/20 | 17/22 | 19/24 | 21/28 |
| Footnote | 12/16 | 12/16 | 12/16 | 13/18 | 15/20 | 17/22 | 19/24 |
| Caption 1 | 11/13 | 11/13 | 11/13 | 12/16 | 14/19 | 16/21 | 18/23 |
| Caption 2 | 11/13 | 11/13 | 11/13 | 11/13 | 13/18 | 15/20 | 17/22 |

**iOS, iPadOS larger accessibility sizes (size / leading, in pt)**

| Style | AX1 | AX2 | AX3 | AX4 | AX5 |
| --- | --- | --- | --- | --- | --- |
| Large Title | 44/52 | 48/57 | 52/61 | 56/66 | 60/70 |
| Title 1 | 38/46 | 43/51 | 48/57 | 53/62 | 58/68 |
| Title 2 | 34/41 | 39/47 | 44/52 | 50/59 | 56/66 |
| Title 3 | 31/38 | 37/44 | 43/51 | 49/58 | 55/65 |
| Headline | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 |
| Body | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 |
| Callout | 26/32 | 32/39 | 38/46 | 44/52 | 51/60 |
| Subhead | 25/31 | 30/37 | 36/43 | 42/50 | 49/58 |
| Footnote | 23/29 | 27/33 | 33/40 | 38/46 | 44/52 |
| Caption 1 | 22/28 | 26/32 | 32/39 | 37/44 | 43/51 |
| Caption 2 | 20/25 | 24/30 | 29/35 | 34/41 | 40/48 |

Web use: Body at AX5 is 53 px, about 3.1x the 17 px default; a layout that survives 200 percent zoom plus the largest browser font setting is the closest web stress test.

**macOS built-in text styles (no Dynamic Type on macOS)**

| Style | Weight | Size / line height (pt) | Emphasized weight |
| --- | --- | --- | --- |
| Large Title | Regular | 26/32 | Bold |
| Title 1 | Regular | 22/26 | Bold |
| Title 2 | Regular | 17/22 | Bold |
| Title 3 | Regular | 15/20 | Semibold |
| Headline | Bold | 13/16 | Heavy |
| Body | Regular | 13/16 | Semibold |
| Callout | Regular | 12/15 | Semibold |
| Subheadline | Regular | 11/14 | Semibold |
| Footnote | Regular | 10/13 | Semibold |
| Caption 1 | Regular | 10/13 | Medium |
| Caption 2 | Medium | 10/13 | Semibold |

**tvOS built-in text styles**

| Style | Weight | Size / leading (pt) | Emphasized weight |
| --- | --- | --- | --- |
| Title 1 | Medium | 76/96 | Bold |
| Title 2 | Medium | 57/66 | Bold |
| Title 3 | Medium | 48/56 | Bold |
| Headline | Medium | 38/46 | Bold |
| Subtitle 1 | Regular | 38/46 | Medium |
| Callout | Medium | 31/38 | Bold |
| Body | Medium | 29/36 | Bold |
| Caption 1 | Medium | 25/32 | Bold |
| Caption 2 | Medium | 23/30 | Bold |

**watchOS Dynamic Type sizes (size / leading, in pt)**

Weights: Headline Semibold, others Regular. Emphasized: Large Title Bold, all others Semibold. Defaults: Small on 38 mm, Large on 40/41/42 mm, xLarge on 44/45/49 mm.

| Style | xSmall | Small | Large | xLarge | xxLarge | xxxLarge | AX1 | AX2 | AX3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Large Title | 30/32.5 | 32/34.5 | 36/38.5 | 40/42.5 | 41/43.5 | 42/44.5 | 44/46.5 | 45/47.5 | 46/48.5 |
| Title 1 | 28/30.5 | 30/32.5 | 34/36.5 | 38/40.5 | 39/41.5 | 40/42.5 | 42/44.5 | 43/46 | 44/47 |
| Title 2 | 24/26.5 | 26/28.5 | 28/30.5 | 30/32.5 | 31/33.5 | 32/34.5 | 34/41 | 35/37.5 | 36/38.5 |
| Title 3 | 17/19.5 | 18/20.5 | 19/21.5 | 20/22.5 | 21/23.5 | 22/24.5 | 24/26.5 | 25/27.5 | 26/28.5 |
| Headline | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | 19/21.5 | 21/23.5 | 22/24.5 | 23/25.5 |
| Body | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | 19/21.5 | 21/23.5 | 22/24.5 | 23/25.5 |
| Caption 1 | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 18/20.5 | 18/20.5 | 19/21.5 | 20/22.5 |
| Caption 2 | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | 17/19.5 | 17/19.5 | 18/20.5 | 19/21.5 |
| Footnote 1 | 11/13.5 | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | 16/18.5 | 16/18.5 | 17/19.5 | 18/20.5 |
| Footnote 2 | 10/12.5 | 11/13.5 | 12/14.5 | 13/15.5 | 14/16.5 | 15/17.5 | 15/17.5 | 16/17.5 | 17/19.5 |

**Tracking tables (size in pt : tracking in 1/1000 em)**

Web: 1/1000 em maps directly to CSS, so +12 is `letter-spacing: 0.012em` and -26 is `-0.026em`. Ranges like "28-30: +14" mean every listed size in that span uses that value.

- SF Pro (identical for iOS, iPadOS, visionOS, macOS, tvOS): 6: +41, 7: +34, 8: +26, 9: +19, 10: +12, 11: +6, 12: 0, 13: -6, 14: -11, 15: -16, 16: -20, 17: -26, 18: -25, 19: -24, 20: -23, 21: -18, 22: -12, 23: -4, 24: +3, 25: +6, 26: +8, 27: +11, 28-30: +14, 31-32: +13, 33-34: +12, 35: +11, 36-40: +10, 41-43: +9, 44-48: +8, 49-51: +7, 52-56: +6, 58: +5, 60-64: +4, 66: +3, 68-72: +2, 76: +1, 80-96: 0.
- SF Pro Rounded: 6: +87, 7: +80, 8: +72, 9: +65, 10: +58, 11: +52, 12: +46, 13: +40, 14: +35, 15: +30, 16: +26, 17: +22, 18: +21, 19: +20, 20: +18, 21: +17, 22-23: +16, 24: +15, 25-27: +14, 28-29: +13, 30-34: +12, 35-36: +11, 37-42: +10, 43: +9, 44-49: +8, 50: +7, 51-56: +6, 58-62: +4, 64: +3, 66-72: +2, 76: +1, 80-96: 0.
- New York: 6: +40, 7: +32, 8: +25, 9: +20, 10: +16, 11: +11, 12: +6, 13: +4, 14: +2, 15: 0, 16: -2, 17: -4, 18: -6, 19: -8, 20-22: -10, 23-25: -11, 26-30: -12, 31-33: -13, 34-52: -14, 54-66: -15, 70-160: -16, 180-200: -17, 220-260: -18.
- SF Compact (watchOS): 6: +50, 7-10: +30, 11: +24, 12: +20, 13: +16, 14: +14, 15: +4, 16: 0, 17: -4, 18: -8, 19: -12, 20: 0, 21: -2, 22: -4, 23: -6, 24: -8, 25: -10, 26: -11, 27-28: -12, 29-30: -14, 31: -15, 32: -16, 33: -17, 34-35: -18, 36-48: -20, 49-52: -21, 53-62: -22, 64: -23, 66-72: -24, 76: -25, 80-88: -26, 92-96: -28.
- SF Compact Rounded (watchOS): 6: +28, 7: +26, 8: +24, 9: +22, 10: +20, 11: +18, 12: +16, 13: +14, 14: +12, 15: +10, 16: +8, 17: +6, 18: +4, 19: +2, 20: 0, 21: -2, 22: -4, 23: -6, 24: -8, 25: -10, 26: -11, 27-28: -12, 29-30: -14, 31: -15, 32: -16, 33: -17, 34-35: -18, 36-48: -20, 49-52: -21, 53-62: -22, 64: -23, 66-72: -24, 76: -25, 80-88: -26, 92-96: -28.

**Platform-only notes**
- System font: SF Pro on iOS, iPadOS, macOS, tvOS, visionOS; SF Compact on watchOS (SF Compact Rounded in complications). New York is available on iOS, iPadOS, tvOS, watchOS, Mac Catalyst, and visionOS (styles must be specified there).
- macOS dynamic system font variants for matching standard controls: control content, label, menu, menu bar, message, palette, title bar, tool tips, user document text, user fixed-pitch text, bold system, system.
- visionOS uses bolder Body and Title styles and adds Extra Large Title 1 and 2. Prefer flat 2D text (depth hurts reading); test text at different window scales; white text on system glass is the default for contrast; text with no background behind it should be bold rather than shadowed; labels anchored in space should billboard (rotate to face the wearer).
- Unity games: Apple's Unity plug-ins add Dynamic Type; otherwise provide an in-game text size control.

---

## Layout

Source: https://developer.apple.com/design/human-interface-guidelines/layout

### Visual hierarchy

- `LAYOUT-01` [major] The most important content sits near the top and the leading edge (left in LTR, right in RTL), following reading order.
- `LAYOUT-02` [minor] Elements align to shared edges for scanning, and indentation signals subordination. Reviewer check: overlay a grid or use DevTools to find near-miss alignments (off by 1 to 4 px).
- `LAYOUT-03` [minor] Related items are grouped with whitespace, containers, or separators; unrelated items are visibly separate.
- `LAYOUT-04` [minor] Progressive disclosure (disclosure controls, menus, nested views, horizontally scrolling shelves) keeps the initial view uncluttered.
- `LAYOUT-05` [minor] Controls are visually distinct from content. Apple's current pattern is a floating control layer with a scroll edge effect instead of a solid or semi-opaque bar fill; full-bleed background content extends under sidebars, toolbars, and tab bars to fill the window. When a sidebar or inspector would cover key parts of a full-bleed image, the image is mirrored and blurred under it (background extension effect).

### Adaptability

- `LAYOUT-06` [blocker] The layout adapts to display sizes, orientations, window sizes, multitasking, external displays, display zoom, text size, and locale (layout direction, date/number formats, text length). No content or control becomes unreachable at any supported size. Web: test at 320, 375, 768, 1024, 1440 CSS px widths and in landscape on a phone.
- `LAYOUT-07` [major] Safe areas, system margins, and layout guides are respected so hardware (notch, Dynamic Island, rounded corners, home indicator) and system bars never cover content or controls. Web: with `viewport-fit=cover`, pad with `env(safe-area-inset-*)`; check fixed bottom bars on iPhone in landscape.
- `LAYOUT-08` [major] Orientation-locked experiences still resize well across devices and window sizes.
- `LAYOUT-09` [blocker] Text-size increases are absorbed by the layout: side-by-side views stack, rows and containers grow in height, single-line rows wrap to multiple lines; nothing is clipped or overlapping. Web: fixed `height` on text containers is the usual cause.
- `LAYOUT-10` [minor] The extremes are tested first: smallest and largest layouts, longest localizations, largest text sizes.
- `LAYOUT-11` [minor] Background artwork scales to fill when the aspect ratio changes; it is never stretched or squashed, and it extends beyond the usual visible area for very wide or very tall windows. Web: `object-fit: cover` or `background-size: cover`; distorted images are [major].
- `LAYOUT-12` [major] Layout decisions use available space (size classes), not device type or orientation. Web: media or container queries on width and height, not user-agent sniffing or `orientation` alone.
- `LAYOUT-13` [minor] Every combination of compact and regular width and height is considered (for example, iPad landscape resized to regular height, or compact portrait resized to regular width).
- `LAYOUT-14` [major] Functionality does not change with size; only how much is visible at once. Larger spaces can turn a tab bar into a sidebar or surface items from an overflow menu. Web: any feature present on desktop but missing on mobile (or the reverse) is a finding.
- `LAYOUT-15` [minor] Layout changes during resizing stay recognizable and true to the platform; the device idiom does not change when the window does.
- `LAYOUT-16` [minor] Standard margins and readable-width guides are used so long text lines do not run the full width of large windows. Reviewer heuristic for the web: body text measure of roughly 45 to 90 characters per line (Apple gives no number).

### macOS lessons that apply to desktop web apps

- `LAYOUT-17` [major] No controls or critical information pinned to the bottom edge of a window, because people often drag windows partly off the bottom of the screen. Web analog: desktop web apps in resizable windows should not put the only Save or Submit in a fixed footer that is the first thing to go off screen.
- `LAYOUT-18` [minor] Nothing important sits under the Mac notch area at the window's top edge.

**Platform-only notes**
- iOS and iPadOS size classes: horizontal compact (narrow) or regular (wide), vertical compact (short) or regular (tall); any combination can occur, including iPhone Mirroring and resizable iPad windows. Test in Device Hub.
- tvOS safe area: inset primary content 60 pt from top and bottom and 80 pt from the sides (overscan).
- tvOS focus: focused items grow, so leave room so they do not cover nearby information.
- tvOS grids (unfocused content width, all with 40 pt horizontal spacing and at least 100 pt vertical spacing): 2 columns 860 pt, 3 columns 560 pt, 4 columns 410 pt, 5 columns 320 pt, 6 columns 260 pt, 7 columns 217 pt, 8 columns 184 pt, 9 columns 160 pt. Titled rows need extra vertical space above and below the title; spacing must be consistent; partially visible off-screen items should be equal width on both sides.
- visionOS: support window and volume resizing (min and max sizes may prevent overlap but not resizing); keep content horizontally centered at very large sizes; use inline 3D sparingly and inset it; put supplemental content in an adjacent window, not an ornament; space button centers at least 60 pt apart.
- watchOS: no more than three glyph buttons or two text buttons in a row (two short-label side-by-side buttons only on non-scrolling screens; full-width text buttons are usually better); support autorotation for content people show to others (images, QR codes).

---

## Motion

Source: https://developer.apple.com/design/human-interface-guidelines/motion

- `MOTION-01` [minor] Motion has a purpose (status, feedback, instruction) and does not overshadow the experience; no animation for its own sake. [major] if motion makes reading or use uncomfortable.
- `MOTION-02` [major] Motion is optional and never the only carrier of important information; pair it with text, haptics, or sound. Web: with `prefers-reduced-motion: reduce`, every state change must still be perceivable.
- `MOTION-03` [minor] Feedback motion is realistic and matches the gesture: a view revealed by sliding down is dismissed by sliding up, not sideways.
- `MOTION-04` [minor] Feedback animations are short and precise, tied tightly to the action. Reviewer heuristic for the web: UI transitions over about 400 ms feel slow; looped attention-seeking animations are a finding.
- `MOTION-05` [minor] Frequent interactions in apps get little or no custom motion; people should not pay an animation tax each time.
- `MOTION-06` [major] Motion can be interrupted; people are not made to wait for an animation to finish before acting, especially for repeated animations. Web: buttons disabled during a transition, unskippable intro animations, and page transitions that block input are findings.
- `MOTION-07` [major] Reduce Motion is honored (see A11Y-31 for the techniques).
- `MOTION-08` [minor] Animated symbols are used where they clarify (see SYM-07).
- `MOTION-09` [major] Games hold a steady 30 to 60 fps with good defaults on each platform, without requiring settings changes first. Web: Performance panel; dropped frames during scroll or animation in any UI is a Craft finding.
- `MOTION-10` [minor] Games let people trade visual quality for performance or battery (for example, switch power modes when plugged in).

**Platform-only notes**
- System components adjust their own motion for accessibility settings and input method (Liquid Glass reacts more strongly to touch than to trackpad).
- visionOS: avoid motion at the edges of the field of view; if something must move in the periphery during immersion, keep its brightness close to the rest of the scene. Large moving objects get more translucency or less contrast so people do not feel they are moving; keep windows fairly small since moving a large window can cause discomfort. Fade out, relocate, and fade in when movement carries no meaning. Do not rotate the virtual world; use instant direction changes during a quick fade. Give a stationary frame of reference. Avoid sustained oscillation, especially near 0.2 Hz; if needed, keep amplitude low and content translucent.
- watchOS: SwiftUI for motion; WatchKit layout and appearance animations always include fixed easing at start and end.

---

## Materials

Source: https://developer.apple.com/design/human-interface-guidelines/materials

Two kinds: Liquid Glass (the floating functional layer for controls and navigation) and standard materials (blur and vibrancy inside the content layer). Web analog: `backdrop-filter: blur()` surfaces.

- `MAT-01` [minor] Controls and navigation (tab bars, toolbars, sidebars) live on a distinct floating layer above content; the glass control material is not used inside the content layer (app backgrounds, cards). Exception: transient states of content controls such as an active slider or toggle.
- `MAT-02` [minor] Glass effects on custom controls are used sparingly, only on the most important functional elements; overuse distracts from content. Web: many translucent blurred panels stacked on one screen is a finding.
- `MAT-03` [major] The clear (highly translucent) variant is used only over visually rich media (photos, video); the regular variant (blurs and adjusts luminosity) is used wherever legibility is at risk or the component holds a lot of text (alerts, sidebars, popovers).
- `MAT-04` [major] Over bright content, components using clear glass get a dark dimming layer at 35% opacity; no dimming needed over dark content or when standard media controls already dim. Web: `background: rgba(0,0,0,.35)` behind controls floating on bright imagery; then re-measure text contrast per A11Y-04.
- `MAT-05` [minor] Materials are chosen by semantic role, not by the tint they happen to produce, since system settings change their look.
- `MAT-06` [major] Foreground content on materials uses vibrant or semantic colors designed for that material so it does not end up too dark, bright, saturated, or low contrast.
- `MAT-07` [minor] Thicker (more opaque) materials go behind text and fine detail; thinner (more translucent) materials are for keeping context visible.
- `MAT-08` [major] The lowest-contrast text level is not placed on the most translucent materials. iOS rule: quaternary label vibrancy is not used on thin or ultraThin materials. Web: faint gray text on a light, weakly blurred panel is the same failure; measure contrast against the worst-case content behind it.
- `MAT-09` [major] Translucent surfaces degrade to solid when Reduce Transparency or Increase Contrast is on (the system does this for its own materials). Web: provide an opaque fallback under `@media (prefers-reduced-transparency: reduce)` and `(prefers-contrast: more)`, and for browsers without `backdrop-filter`.
- `MAT-10` [major] Text on a translucent control layer stays legible in the resting state and while content scrolls beneath; scroll edge effects (blur and fade of content under bars) are the system aid. Web: scroll busy imagery under a sticky header and check the header text.

**Platform-only notes**
- iOS and iPadOS standard materials: ultraThin, thin, regular (default), thick. Vibrancy levels: labels (label default and highest contrast, secondaryLabel, tertiaryLabel, quaternaryLabel lowest), fills (fill default, secondaryFill, tertiaryFill), separator (one level, fine on all materials).
- macOS: purpose-specific materials with vibrant versions; decide per custom view when to allow vibrancy; blending modes are behind-window and within-window.
- tvOS: Liquid Glass on navigation, Top Shelf, Control Center, and focused image views and buttons. Standard materials: ultraThin for full-screen views needing a light scheme; thin for partial overlays needing a light scheme; regular for partial overlays; thick for partial overlays needing a dark scheme.
- visionOS: windows use a fixed system glass that adapts to surroundings (no separate Dark Mode); prefer translucency to opaque fills; thin material marks interactive elements and selection, regular separates sections (sidebar, grouped table), thick makes a dark element distinct on a regular background. Vibrancy: label for standard text, secondaryLabel for footnotes and subtitles, tertiaryLabel only for inactive elements where high legibility is not needed.
- watchOS: material backgrounds give context in full-screen modals; do not remove or replace default modal sheet materials.

---

## Writing

Source: https://developer.apple.com/design/human-interface-guidelines/writing

- `WRITE-01` [minor] The product has a defined voice and a term list, and uses the same words for the same things everywhere. Web: the same action named "Remove", "Delete", and "Trash" on different screens is a finding.
- `WRITE-02` [minor] Tone matches the moment: direct and serious for errors, money, health, and safety; lighter for achievements.
- `WRITE-03` [minor] Copy is clear and as short as it can be; every word earns its place.
- `WRITE-04` [major] Plain language for everyone: no unexplained jargon, no gendered terms, written with accessibility and localization in mind.
- `WRITE-05` [minor] Each screen has a purpose, the most important information comes first, text is formatted for scanning, and multiple ideas are split across screens.
- `WRITE-06` [major] Buttons and links are labeled with verbs and favor clarity over cleverness ("Send", not "Let's do it!").
- `WRITE-07` [major] Link text describes the destination; no "Click here" or bare "Learn more" repeated across a page. Screen reader users navigate by link lists. Web: list all links with the screen reader rotor or an accessibility tree dump and read them out of context.
- `WRITE-08` [minor] Recurring situations use recurring language patterns.
- `WRITE-09` [minor] A capitalization style (title case or sentence case) is chosen per element type and applied consistently (for example, all alert titles title case, all headlines sentence case). Web: compare button, heading, and menu item casing across pages.
- `WRITE-10` [minor] Multistep flows use consistent step language: a clear start ("Get Started"), one consistent forward label ("Continue" or "Next", or labels naming the next step), and a clear end ("Done").
- `WRITE-11` [minor] Possessive pronouns ("my", "your") are rare and consistent, without switching perspective between "my" and "your". "We" is avoided, especially in errors ("Unable to load content" rather than "We're having trouble...").
- `WRITE-12` [minor] Verbs fit the device: "tap" on touch devices, "click" with a pointer. Web: responsive sites that say "click" on a phone layout, or "tap" on desktop.
- `WRITE-13` [minor] Copy length fits the device: brief on watch and phone; brief and large on TV, where several people may be reading.
- `WRITE-14` [major] Empty states explain what to do next and offer a button or link to do it; they do not hold critical information, since they disappear.
- `WRITE-15` [major] Error messages appear next to the problem, do not blame, and state the fix ("Choose a password with at least 8 characters" beats "That password is too short"). No "Oops" or "Uh-oh". Errors that wording cannot fix point to an interaction that needs redesign.
- `WRITE-16` [minor] The delivery method matches urgency and importance (inline text, alert, action sheet, notification), with tone to match.
- `WRITE-17` [minor] Setting labels are plain; when a label is not enough, a description says what happens when the setting is on.
- `WRITE-18` [minor] When pointing someone to a setting, link to it directly rather than describing its path.
- `WRITE-19` [major] Every text field has a clear label and a hint or placeholder showing the expected format ("name@example.com"). Errors sit beside the field and say how to fix it ("Use only letters for your name", not "Don't use numbers or symbols"); no bare "Invalid name". Web: placeholder text is not a substitute for a persistent `<label>` (it vanishes on input and often fails contrast) [major].

---

## Icons

Source: https://developer.apple.com/design/human-interface-guidelines/icons

Interface icons (glyphs) are simple, mostly single-color shapes, distinct from richly detailed app icons.

- `ICON-01` [minor] Icons are highly simplified and use familiar metaphors directly tied to their action or content.
- `ICON-02` [minor] All interface icons share size, level of detail, stroke weight, and perspective, whether custom, system, or mixed; dimensions are tuned so visual weight matches. Web: mixed icon libraries (outline Feather next to filled Material next to emoji) are a finding.
- `ICON-03` [minor] Icon weight matches adjacent text weight unless one is deliberately emphasized.
- `ICON-04` [minor] Asymmetric icons are optically centered (padding built into the asset), not just geometrically centered. Example: a download arrow with a heavy base looks low when geometrically centered.
- `ICON-05` [minor] Separate selected-state icons are provided only when needed; standard bars and buttons handle selected appearance themselves.
- `ICON-06` [minor] Icons are inclusive: gender-neutral figures, no culture- or language-specific imagery that others cannot read.
- `ICON-07` [minor] Text appears inside an icon only when essential (for example, text formatting); characters are localized, and icons that suggest lines of text have a mirrored RTL version.
- `ICON-08` [minor] Custom interface icons are vector (PDF or SVG) so they stay sharp at every density; PNG icons need a version per scale factor. Web: blurry raster icons on a 2x or 3x screen are a finding.
- `ICON-09` [blocker] Custom icons that convey meaning have accessibility labels, and icon-only buttons have accessible names. Decorative icons are hidden from assistive tech. Web: `aria-label` or visually hidden text on icon buttons; `aria-hidden="true"` on decorative SVGs.
- `ICON-10` [minor] No drawings of Apple hardware; use Apple Design Resources images or the SF Symbols product symbols. Hardware art dates quickly.
- `ICON-11` [major] Common actions use the standard metaphors people recognize (SF Symbol names in parentheses for reference). A conflicting metaphor for a standard action is the finding.

  | Group | Action: symbol |
  | --- | --- |
  | Editing | Cut: `scissors`; Copy: `document.on.document`; Paste: `document.on.clipboard`; Done: `checkmark`; Cancel: `xmark`; Delete: `trash`; Undo: `arrow.uturn.backward`; Redo: `arrow.uturn.forward`; Compose: `square.and.pencil`; Duplicate: `plus.square.on.square`; Rename: `pencil`; Move to: `folder`; Attach: `paperclip`; Add: `plus`; More: `ellipsis` |
  | Selection | Select: `checkmark.circle`; Deselect: `xmark`; Delete: `trash` |
  | Text formatting | Superscript: `textformat.superscript`; Subscript: `textformat.subscript`; Bold: `bold`; Italic: `italic`; Underline: `underline`; Align left: `text.alignleft`; Center: `text.aligncenter`; Justified: `text.justify`; Align right: `text.alignright` |
  | Search | Search: `magnifyingglass`; Find: `text.page.badge.magnifyingglass`; Filter: `line.3.horizontal.decrease` |
  | Sharing | Share: `square.and.arrow.up`; Print: `printer` |
  | Accounts | Account: `person.crop.circle` |
  | Ratings | Like: `hand.thumbsup`; Dislike: `hand.thumbsdown` |
  | Layer order | Bring to front: `square.3.layers.3d.top.filled`; Send to back: `square.3.layers.3d.bottom.filled`; Bring forward: `square.2.layers.3d.top.filled`; Send backward: `square.2.layers.3d.bottom.filled` |
  | Other | Alarm: `alarm`; Archive: `archivebox`; Calendar: `calendar` |

  Save, Close, Folder, Find and Replace, Find Next and Previous, Use Selection for Find, Export, User, and Profile also have standard symbols listed on the source page.

**Platform-only notes**
- macOS document icons: folded top-right corner shape composed by the system from a background fill, a center image, and text. Can render as small as 16x16 px; simplify small sizes; keep important content out of the top-right corner.
- Background fill sizes: 512x512 @1x and 1024x1024 @2x; 256x256 and 512x512; 128x128 and 256x256; 32x32 and 64x64; 16x16 and 32x32 px.
- Center image is half the canvas (16x16 for a 32x32 icon); sizes 256x256 and 512x512; 128x128 and 256x256; 32x32 and 64x64; 16x16 and 32x32 px. Keep a margin of about 10 percent so the image fills about 80 percent (about 205x205 px in a 256x256 canvas).
- The extension label at the bottom is auto-scaled and uppercased; supply a short descriptive term when the extension is obscure.

---

## Images

Source: https://developer.apple.com/design/human-interface-guidelines/images

- `IMG-01` [major] Bitmap images ship at every scale factor the target devices use:

  | Platform | Scale factors |
  | --- | --- |
  | iOS | @2x and @3x |
  | iPadOS, watchOS | @2x |
  | macOS, tvOS | @1x and @2x |
  | visionOS | @2x or higher |

  How to check on the web: view on a 2x or 3x screen (or DevTools device emulation with DPR 2 and 3); raster images and logos should have `srcset` or `image-set()` candidates at least matching DPR, or be SVG. Soft or pixelated logos are the most visible failure.
- `IMG-02` [minor] Art is designed at the lowest resolution and scaled up; vector control points sit on whole values at 1x so they stay crisp at 2x and 3x.
- `IMG-03` [minor] Formats fit the content:

  | Image type | Format |
  | --- | --- |
  | Bitmap or raster work | De-interlaced PNG |
  | PNG that does not need full 24-bit color | 8-bit palette PNG |
  | Photos | JPEG (optimized) or HEIC |
  | Stereo or spatial photos | Stereo HEIC |
  | Flat icons, interface icons, flat art needing scaling | PDF or SVG |

  Web: modern equivalents (WebP, AVIF) are fine for photos; the findings are photos served as PNG, icons and logos served as JPEG, and progressive or interlaced PNGs.
- `IMG-04` [minor] Every image includes a color profile.
- `IMG-05` [major] Images are tested on real devices for pixelation, stretching, and compression artifacts. Web: compare rendered size to intrinsic size; check `aspect-ratio` distortion.

**Platform-only notes**
- tvOS layered images (2 to 5 layers) drive the parallax focus effect and are required for app icons, encouraged for other focusable images. Foreground layer holds prominent elements and text, middle layer secondary content and shadows, background layer must be opaque. Keep depth subtle, keep a safe zone because focused images crop, preview in Parallax Previewer and on a real TV. Runtime-downloaded layered images use `.lcr` files made with `layerutil`.
- visionOS: points are angular and images can be viewed at any size; prefer vector art; for raster art, higher resolutions cost file size and runtime performance, notably above @6x; above @2x apply high-quality filtering. App icons have 2 to 3 layers. Spatial photos use stereo HEIC with spatial metadata; text over spatial photos uses the feathered glass background; show spatial photos and scenes in their own view (sheet or window), not inline, with generous spacing if inline is unavoidable; spatial scenes take seconds to generate, so trigger them explicitly and show few at once; immersive viewing wants minimal UI and larger centered scenes.
- watchOS: avoid transparency to keep files small, except for template images (complications, menu icons) where alpha defines tint areas. Autoscaling PDFs designed for 40 mm and 42 mm at 2x scale as: 38 mm 90%, 40 mm 100%, 41 mm 106%, 42 mm 100%, 44 mm 110%, 45 mm 119%, 49 mm 119%.

---

## Branding

Source: https://developer.apple.com/design/human-interface-guidelines/branding

- `BRAND-01` [minor] The brand's voice and tone carry through all written text.
- `BRAND-02` [minor] The accent color is used with restraint: on primary actions and status indicators (unread badges, the selected tab icon), not on every control. Brand color can also live in the content layer, where it scrolls beneath floating controls.
- `BRAND-03` [major] A custom brand font is legible at every size and supports Bold Text and Dynamic Type. A common good split: custom font for headlines and subheadings, system font for body and captions.
- `BRAND-04` [major] Branding is expressed through familiar components; customization keeps standard sizing, placement, and behavior. Web: custom-styled selects, checkboxes, and scrollbars that lose keyboard behavior or hit size are findings.
- `BRAND-05` [minor] Branding defers to content; screen space is not spent on elements that only display a brand asset. Web: a persistent tall branded header that pushes content below the fold on a phone.
- `BRAND-06` [major] Standard patterns hold even in a stylized design: UI in expected places, standard symbols for common actions, conventional navigation and modality.
- `BRAND-07` [minor] The logo is not repeated across screens unless it provides needed context.
- `BRAND-08` [major] The launch experience is not a branding moment. A launch screen should make startup feel fast, not show a logo; branded welcome or onboarding is the place for brand content. Web: splash screens, logo intro animations, or full-page brand loaders that delay content on every visit.
- `BRAND-09` [major] Apple trademarks do not appear in the product name or images (follow Apple's trademark guidelines). Web: Apple logos, "iPhone" in a product name, or Apple device renderings used as branding.

---

## Privacy

Source: https://developer.apple.com/design/human-interface-guidelines/privacy

### Best practices

- `PRIV-01` [major] Only data the feature needs is requested, requests are as narrow as possible, and nothing is asked before the person shows interest in the feature.
- `PRIV-02` [major] The product is transparent about what it collects and how it uses it.
- `PRIV-03` [major] Privacy features are respected: Hide My Email relay addresses, Mail Privacy Protection, and tracking choices. Web: signup that rejects `privaterelay.appleid.com` addresses, or analytics that depend on email open pixels as the only signal.
- `PRIV-04` [minor] Data is processed on device where possible instead of round-tripping to a server.
- `PRIV-05` [major] Platform privacy protections and standard security practices are used.

### Requesting permission

Covers personal data (location, health, financial, contacts, identifying info), user content (email, messages, calendar, photos, audio, video), protected resources (Bluetooth, local network, Wi-Fi, home devices), device capabilities (camera, microphone), and the advertising identifier.

- `PRIV-06` [major] Permission is requested only when clearly needed, ideally at the moment the person uses the feature. Launch-time requests are acceptable only when the product cannot function without the resource and the reason is obvious (navigation needs location). How to check on the web: load the page fresh with permissions reset; any `Notification.requestPermission()`, geolocation, camera, or microphone prompt before a user action is a finding.
- `PRIV-07` [minor] The purpose string (the reason shown in the permission prompt) is one short, complete, active-voice sentence that says specifically how the data is used, in sentence case with a final period. Good: an app explaining it records overnight to detect snoring. Bad: vague passive justification ("access is needed for a better experience") or a bare command ("Turn on microphone access").
- `PRIV-08` [major] A custom pre-permission screen, if used, has exactly one button, labeled "Continue" or "Next" (never "Allow" or similar), which opens the real system prompt. It offers no other actions, including no close or cancel, unless required for legal consent.
- `PRIV-09` [blocker] Tracking consent is never manipulated: the system tracking prompt appears before any tracking data is collected, and no pre-screen offers incentives, imitates a system request, shows a picture of the alert, or annotates the screen behind the alert. Consent screens required by local law are allowed. Web analog: consent banners with rewards for accepting, fake browser-style prompts, or arrows pointing at "Accept".

### Location button

- `PRIV-10` [minor] For one-off location needs (tag a post, find a store, identify a plant), a location button grants one-time access at the moment of the task. Its customization is limited to a system-provided title (such as "Current Location" or "Share My Current Location"), a filled or outlined glyph, background and title/glyph colors, and corner radius; it must stay legible (no low contrast or heavy translucency) and its text must fit without truncation at all accessibility sizes and in every language, or the system will withhold location. Web analog: a "Use my current location" control that calls geolocation only on click.

### Protecting data

- `PRIV-11` [major] Authentication does not rely on passwords alone: passkeys preferred; otherwise two-factor authentication; biometrics to protect apps that stay signed in. Web: WebAuthn passkeys, TOTP or security key 2FA.
- `PRIV-12` [blocker] Sensitive data is kept in secure storage (keychain), never in plain-text files, even with restricted permissions. Web analog (reviewer interpretation): no passwords, tokens, or personal data in URLs, plain `localStorage`, or client-visible logs.
- `PRIV-13` [major] No home-made authentication schemes; use system features such as passkeys, Sign in with Apple, and Password AutoFill. Web: correct `autocomplete` values (`username`, `current-password`, `new-password`, `one-time-code`) so password managers work; never block paste in password or code fields.

**Platform-only notes**
- App Store requires privacy details (privacy "nutrition label") for every submission.
- macOS: sign apps distributed outside the store with Developer ID; Mac App Store apps must be sandboxed; never assume who is signed in (fast user switching).
- visionOS: ARKit data (plane estimation, scene reconstruction, image anchoring, hand tracking) requires a Full Space and permission; gaze is private and only hover effects reveal it; the back camera returns blank input, the front camera needs permission, so iPad apps should replace camera features with import.

---

## Inclusion

Source: https://developer.apple.com/design/human-interface-guidelines/inclusion

Perspectives to test against: age, gender and gender identity, race and ethnicity, sexuality, physical and cognitive attributes, permanent, temporary, and situational disabilities, language and culture, religion, education, political or philosophical views, social and economic context. Apple stresses that inoffensive is not the same as inclusive.

### Language

- `INCL-01` [minor] Tone is checked from different perspectives; for example, an academic tone signals the product is only for the highly educated.
- `INCL-02` [minor] People are addressed directly as "you" and "your", not as "the user" or "the player"; "we" and "our" are reserved for the company or software.
- `INCL-03` [minor] Specialized and technical terms are avoided or defined first, with definitions easy to find.
- `INCL-04` [minor] Colloquialisms and idioms are replaced with plain language; some idioms have exclusionary origins ("grandfathered in", "peanut gallery"). [major] for phrases with exclusionary meaning.
- `INCL-05` [minor] Humor is used cautiously; it translates poorly and wears thin on repetition.

### Approachability

- `INCL-06` [major] The product needs no prior skills to start, offers a path to deeper understanding, and any onboarding lets experienced people skip straight to content.

### Gender identity

- `INCL-07` [minor] Copy avoids unnecessary gender references ("his or her"); use plural or role nouns ("Subscribers can post recipes").
- `INCL-08` [minor] Avatars, emoji, glyphs, and characters avoid assigned gender or are customizable; generic people are depicted with nongendered figures.
- `INCL-09` [major] Gender is not asked unless required (for example, health or legal reasons); when required, options include nonbinary, self-identify, and decline to state, and pronouns can be specified.

### Representation

- `INCL-10` [minor] Images and copy that show people represent a range of races, body types, ages, and abilities, and avoid occupational or role stereotypes (only male doctors, only female nurses).
- `INCL-11` [minor] Settings and objects are relatable; displays of affluence are deliberate, not default.
- `INCL-12` [major] Content does not assume one life pattern: family structures, or security questions that presume shared experiences (college, a first car). Prefer universal prompts.

### Accessibility and disability

- `INCL-13` [blocker] Accessibility features (VoiceOver, display accommodations, captions, Switch Control, Speak Screen) are supported, and no disability is assumed to mean disinterest in the product. Disabilities are a spectrum and can be temporary or situational.
- `INCL-14` [minor] Imagery includes people with disabilities; disability is never used as a metaphor for something bad; writing is people-first and follows how individuals or communities self-identify.

### Languages and locale

- `INCL-15` [major] The product is internationalized: language and region settings drive text, dates, times, numbers, and currency. Web: `lang` attribute set correctly; `Intl.DateTimeFormat` and `Intl.NumberFormat` rather than hard-coded formats.
- `INCL-16` [minor] Color meanings are verified in each locale (white can signal mourning or purity).

---

## Right to left

Source: https://developer.apple.com/design/human-interface-guidelines/right-to-left

Applies whenever the product supports Arabic, Hebrew, or other RTL languages. How to check on the web: set `<html dir="rtl" lang="ar">` (or switch locale) and walk the main flows. CSS logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`) mirror automatically; physical `left` and `right` do not.

### Text

- `RTL-01` [blocker] The interface mirrors in RTL: layout, navigation order, and alignment follow the reading direction. Unmirrored layouts in an RTL locale are a blocker.
- `RTL-02` [major] Text alignment follows the interface direction when the system does not handle it.
- `RTL-03` [minor] Paragraphs (three or more lines) align to their own language, not the UI direction; one- and two-line blocks follow the UI direction. Web: `dir="auto"` on user-generated content.
- `RTL-04` [minor] All items in a list share one alignment, including items in another script.

### Numbers

- `RTL-05` [minor] Number-centric products pick the right numeral system per locale (Hebrew uses Western Arabic digits; Arabic may use Western or Eastern Arabic digits, varying by region). Others can rely on system formatting.
- `RTL-06` [blocker] Digits inside a single number never reverse (prices, phone numbers, card numbers). Web: wrap such values in `<bdi>` or `dir="ltr"` with `unicode-bidi: isolate`, and test mixed strings.
- `RTL-07` [major] Numerals that label progress or counting direction (slider scales, ratings, ordered steps) reverse their order to match the flipped control; the numeral glyphs themselves are never mirrored.

### Controls

- `RTL-08` [major] Controls showing progress from one value to another (sliders, progress bars) flip, along with their start and end glyphs.
- `RTL-09` [major] Navigation controls flip: Back points right, and next and previous controls follow reading order.
- `RTL-10` [major] Controls that mean a physical or on-screen direction (for example, "move right") keep their real direction.
- `RTL-11` [minor] Arabic or Hebrew next to all-caps Latin text is enlarged by about 2 pt to balance visually (these scripts have no capitals).

### Images

- `RTL-12` [major] Photos, illustrations, and artwork are not mirrored (meaning changes, and mirroring copyrighted images may infringe); direction-dependent art gets a new version.
- `RTL-13` [minor] Image sequences with meaningful order (chronological, alphabetical, ranked) reverse position.

### Interface icons

- `RTL-14` [minor] Icons that depict text or reading direction flip (left-aligned text lines become right-aligned).
- `RTL-15` [minor] Icons that contain actual letters get localized versions; icons that use letters for a non-text concept get a letter-free alternative.
- `RTL-16` [minor] Icons showing forward or backward motion flip (for example, a speaker's sound waves).
- `RTL-17` [major] Logos, checkmarks, and other universal marks never flip; logos stay in original form even if they contain text.
- `RTL-18` [minor] Icons of real-world objects generally do not flip (clocks, right-handed tools), unless the object signals direction.
- `RTL-19` [minor] Complex icons are mirrored component by component: negation slashes keep one direction in both versions; a badge that depicts UI flips with the UI; a badge that modifies meaning moves only if balance and meaning hold; a tool keeps its handedness while the base image flips.

---

## SF Symbols

Source: https://developer.apple.com/design/human-interface-guidelines/sf-symbols

- `SYM-01` [major] SF Symbols are used within their license terms: never in app icons, logos, or any trademark use, and no look-alikes for those uses. Web: SF Symbols exported as SVG for a website or non-Apple app is worth flagging for a license review (the terms tie them to Apple-platform software).
- `SYM-02` [minor] The rendering mode chosen (monochrome: one color everywhere; hierarchical: one color at varying opacity by layer; palette: one color per layer, with secondary and tertiary sharing if only two are given; multicolor: intrinsic meaningful colors such as green leaf, red for data loss) is checked for legibility at the size and background used.
- `SYM-03` [minor] Symbols use system colors so they adapt to Dark Mode, vibrancy, and accessibility settings.
- `SYM-04` [minor] Variable color (layers fill as a value crosses thresholds from 0 to 100 percent) shows change over time such as signal strength or volume; it is not used to show depth (use hierarchical for that). Layers that do not change (the speaker body) opt out.
- `SYM-05` [minor] Symbol weight matches adjacent text (nine weights, ultralight to black, matching SF font weights); scale (small, medium default, large, defined against the font's cap height) adjusts emphasis without breaking weight matching.
- `SYM-06` [minor] Variants fit context: outline beside text and in toolbars and lists; fill for selection, iOS tab bars, and swipe actions; enclosed (circle, square) for legibility at small sizes; slash for unavailable. Language-specific variants (Latin, Arabic, Hebrew, Hindi, Thai, Chinese, Japanese, Korean, Cyrillic, Devanagari, Indic numerals) switch with the device language.
- `SYM-07` [minor] Symbol animations are sparing, each one communicates something, and the set fits the product's tone. Meanings: appear and disappear (enter, leave); bounce (an action happened or is needed, plays once); scale (persistent emphasis on selection); pulse (opacity only, ongoing activity); variable color (progress or activity: playback, connecting, broadcasting; cumulative or iterative; open-loop or closed-loop layers); replace (state change: down-up, up-up for forward progress, off-up to stress the next state); Magic Replace (smart transition between related shapes, default where shapes relate); wiggle (draw attention to something easily missed); breathe (opacity and size, ongoing activity such as recording); rotate (work in progress, whole or by layer); draw on and draw off (progress or reinforcing direction, SF Symbols 7+). Web analog: icon animations should map to these meanings; a spinner on a finished task or a bouncing icon with no event is a finding.
- `SYM-08` [minor] Custom symbols start from an exported template and match system symbols in detail, optical weight, alignment, position, and perspective; they are simple, recognizable, inclusive, and directly tied to their meaning.
- `SYM-09` [blocker] Custom symbols that convey meaning have accessibility labels.
- `SYM-10` [major] Apple product and feature symbols are not customized, and Apple products are not replicated in custom symbols.
- `SYM-11` [minor] Badges and enclosures on custom symbols come from the SF Symbols component library rather than being drawn into the symbol.
- `SYM-12` [minor] Symbol and feature availability is checked against the minimum OS supported (newer symbols do not exist on older systems).

**Platform-only notes**
- Gradient rendering (SF Symbols 7+): a smooth linear gradient from one source color, any rendering mode, best at large sizes.
- Custom symbol production: annotate layers with colors or hierarchy levels; use negative side margins for optical alignment with names like `left-margin-Regular-M`; annotate layer Z-order and groups for animation; draw whole shapes and use erase layers instead of cutouts; test every animation preset.

---

## App icons

Source: https://developer.apple.com/design/human-interface-guidelines/app-icons

Web relevance: favicons, `apple-touch-icon`, PWA manifest icons, and store listings follow the same design rules.

- `APPICON-01` [minor] The icon is simple: one core idea in a minimal number of shapes on a simple background (solid or gradient); the canvas need not be filled. Fine detail turns busy under system shadows and at small sizes.
- `APPICON-02` [minor] The icon is visually consistent everywhere the product appears (every platform, favicon, touch icon, store), so it is not mistaken for several products.
- `APPICON-03` [minor] Text appears only when essential to the brand; a single-letter mnemonic is acceptable, but not instructions ("Play", "Watch") or context labels ("New").
- `APPICON-04` [minor] Illustration beats photography; no screenshots or copies of standard UI components; no very thin lines or sharp corners that break down at small sizes.
- `APPICON-05` [major] No replicas of Apple hardware.
- `APPICON-06` [minor] Art is supplied square and unmasked; the system applies corner rounding or circular masks. Pre-masked art makes jagged edges and breaks highlights. Web: an `apple-touch-icon` should be a full-bleed, opaque square with no pre-rounded corners or transparent margins.
- `APPICON-07` [minor] No baked-in specular highlights, drop shadows between layers, bevels, blurs, or glows; the system adds dynamic effects. Custom effects must be deliberate and tested.
- `APPICON-08` [minor] Primary content is centered so masking does not clip it (especially for circular masks).
- `APPICON-09` [minor] Appearance variants (default, dark, clear, tinted) keep the same core features; dark variants derive from the light design with complementary colors, avoid overly bright imagery, and favor colored backgrounds for contrast.
- `APPICON-10` [minor] Alternate icons, if offered, stay clearly tied to the product and cannot be confused with another app.
- `APPICON-11` [minor] An imported background layer is full-bleed and opaque; foreground layers have crisp (not feathered) edges; layers are vector (SVG or PDF) with text outlined, PNG only for mesh gradients and raster art.

**Specifications**

| Platform | Layout shape | Shape after masking | Layout size | Style | Appearances |
| --- | --- | --- | --- | --- | --- |
| iOS, iPadOS, macOS | Square | Rounded rectangle | 1024x1024 px | Layered | Default, dark, clear light, clear dark, tinted light, tinted dark |
| tvOS | Landscape rectangle | Rounded rectangle | 800x480 px | Layered (parallax) | N/A |
| visionOS | Square | Circle | 1024x1024 px | Layered (3D) | N/A |
| watchOS | Square | Circle | 1088x1088 px | Layered | N/A |

Color spaces: sRGB, Gray Gamma 2.2 (grayscale), Display P3 (not on visionOS). The system scales down for small placements (Settings, notifications).

**Platform-only notes**
- Icon Composer (Xcode) builds layered icons for iOS, iPadOS, macOS, watchOS: background plus one or more foreground layers, Liquid Glass effects (specular highlights, refraction, translucency), layer groups, appearance annotations. A flat bitmap is auto-segmented into two layers, and only large simple shapes get glass effects.
- tvOS: 2 to 5 layers; keep a safe zone because focus scaling crops edges (foreground layers more than background); text must sit above other layers.
- visionOS: background plus one or two layers; no concave or hole shapes in the background layer.
- watchOS: do not use a black background; lighten it so the icon does not merge with the display.
- Alternate icons on iOS and iPadOS need their own dark, clear, and tinted variants and pass App Review.

---

## Spatial layout

Source: https://developer.apple.com/design/human-interface-guidelines/spatial-layout

visionOS only. Use these checks for visionOS apps and for WebXR or immersive 3D web experiences; skip for ordinary pages.

- `SPATIAL-01` [major] Important content is centered in the field of view, and the periphery stays free of attention-grabbing movement or glaring, high-contrast objects.
- `SPATIAL-02` [major] Content is anchored in the world, not locked to the viewer's head.
- `SPATIAL-03` [major] Depth cues are accurate and consistent with real-world expectations; conflicting cues cause discomfort.
- `SPATIAL-04` [major] Text has no added depth (floating text is hard to read and tiring).
- `SPATIAL-05` [minor] Depth is used for hierarchy and only where it adds value, mostly on large important elements; frequent depth changes fatigue the eyes.
- `SPATIAL-06` [major] Interactive targets have room for gaze: centers at least 60 pt apart with at least 16 pt between them, and no overlapping interactive elements.
- `SPATIAL-07` [major] The experience works with little or no physical movement.

**Platform-only notes**
- The system does not report a person's field of view; it varies with Light Seal fit and peripheral acuity.
- A point in visionOS is an angle. Dynamic scale keeps windows the same apparent size at any distance; fixed scale makes objects shrink with distance and suits non-interactive, life-size objects only.
- Avoid too many windows; prefer indirect gestures (look and pinch) over direct touch, reserving direct touch for close, brief manipulation; the Digital Crown recenters content with no app work; place large floor-based content on a horizontal plane aligned to the floor; volumes show 3D content without a frame.

---

## Immersive experiences

Source: https://developer.apple.com/design/human-interface-guidelines/immersive-experiences

The core rules are visionOS-specific, but several transfer to any immersive web mode (fullscreen video, fullscreen games, presentation modes, WebXR). Prefix `IMM`.

- `IMM-01` [major] People choose when to enter and leave immersion; nothing jumps into fullscreen or immersive mode unexpectedly. Web: `requestFullscreen()` only from a user gesture the person intended for that purpose.
- `IMM-02` [major] A clear, prominent exit control exists inside the immersive mode; people are not forced to rely on system controls (only Escape, only the Digital Crown) to get out.
- `IMM-03` [minor] The exit control says what it does (return to the previous view or quit entirely); if exiting quits, pause or save is offered first.
- `IMM-04` [minor] Transitions into and out of immersion are smooth and trackable, never abrupt.
- `IMM-05` [minor] Immersion is reserved for moments that benefit from it; browsing and routine tasks stay in a normal window.
- `IMM-06` [minor] Attention is guided with subtle cues first (dimming, tinting, motion, scale), strengthened only when needed.
- `IMM-07` [minor] Backgrounds behind a primary task (such as video) avoid busy motion and high-contrast detail; animation is gentle and away from the periphery.
- `IMM-08` [minor] Ambient soundscapes avoid obvious looping and duck or stop when the person plays other audio.
- `IMM-09` [blocker] Accessibility features keep working in immersive modes, and the experience never requires physical movement some people cannot make (bring objects to the person instead).

**Platform-only notes**
- Spaces: Shared Space (alongside other apps) or Full Space (alone). Prefer launching in the Shared Space or `mixed` style and let people raise immersion.
- Styles: `mixed` blends content with passthrough (no boundary; nearby content turns semi-opaque near physical objects); `progressive` partially replaces passthrough, adjustable with the Digital Crown across a default 120 to 360 degree range or a custom range; `full` is a 360 degree environment. `progressive` and `full` set a boundary of about 1.5 m from the starting head position; approaching it fades the scene to passthrough, and leaving it replaces the scene with the app icon. Do not use these styles if people may need to move beyond 1.5 m.
- In `mixed`, do not block too much passthrough; switch to `progressive` or `full` if content would.
- Passthrough can be dimmed or tinted (black by default, custom tints in visionOS 2+); keep tints subtle.
- ARKit is required to blend content with surroundings and needs permission for sensitive data.
- Virtual hands should match real hand pose and size; oversized hands block content and feel too close; if hand tracking drops, fade virtual hands out and show real hands, then fade back in.
- Environments: expansive (not claustrophobic), a ground plane mesh always, meshes with lighting and shader animation instead of flat 360 degree images, Spatial Audio for atmosphere, minimal asset repetition, higher-quality assets where attention should go, proximity signals interactivity.
