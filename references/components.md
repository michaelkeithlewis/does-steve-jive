# Components: HIG audit reference

Distilled from the Components section of Apple's Human Interface Guidelines (HIG). Rules are paraphrased for auditing websites and software; the linked HIG page is the authority. Each component lists its source page, the closest web/HTML equivalent, and numbered rules.

## How to use this file

- Identify what the UI element actually is in HIG terms using the "Web equivalent" lines (a bottom nav is a tab bar, a modal form is a sheet, a pill switcher is a segmented control), then apply that component's rules.
- Rule IDs are stable. Cite them in findings, for example `TABBAR-01 [blocker]`.
- Numbers (counts, sizes, lengths) are HIG guidance, not hard platform limits. Exceeding them is a finding; the severity says how bad.
- Rules marked "Web:" are web-specific translations of the HIG intent (mostly accessibility semantics) added for auditing HTML. They are not HIG text.
- When a component is native-only (no clean web analog), the section says so; skip it for pure web audits unless the site imitates that pattern.

## Severity

- [blocker] Breaks the task, risks data loss or privacy, or blocks people using assistive tech or a given input method. Fix before shipping.
- [major] Clear HIG violation that confuses people, hides functionality, or misuses a component's meaning. Fix soon.
- [minor] Polish, consistency, or convention drift. Fix when touching the area.

Adjust severity to context: a [minor] rule violated on a primary flow (checkout, sign-in) can be raised one level; a [major] rule on a rarely seen admin screen can be lowered one level. Say so in the finding.

## Common misuse quick list

| Misuse | Rule |
| --- | --- |
| Modal alert for non-critical info ("Saved!", "Welcome back") | ALERT-02 |
| Alert on page load / app launch | ALERT-04 |
| "Error" or a bare code as an alert title | ALERT-05 |
| "OK" as the confirm button for a destructive action | ALERT-12 |
| Destructive button is the default (Enter) or styled as primary | BTN-11, ALERT-16 |
| Three or more filled/prominent buttons in one view | BTN-04 |
| Icon-only button with no accessible name or tooltip | BTN-07 |
| Hit targets under 44x44 | BTN-01 |
| Bottom nav with more than 5 items, or a More tab | TABBAR-03, TABBAR-04 |
| Bottom nav item that performs an action (Compose, Log out) | TABBAR-01 |
| Icon-only bottom nav | TABBAR-06 |
| Tabs disabled or hidden based on state | TABBAR-05 |
| Segmented control mixing selection and actions | SEG-02 |
| Segmented control with more than 5 segments on phone | SEG-03 |
| Switch used to trigger an action | TOGGLE-01 |
| Checkboxes for mutually exclusive choices, or radios for multi-select | TOGGLE-11 |
| Placeholder used as the only label | FIELD-02 |
| Wrong mobile keyboard for the field | KEYB-01 |
| Decorative icons on every menu item, or mixed icon/no-icon in a group | MENU-06, MENU-07 |
| Nested submenus 2+ levels deep | MENU-12, CTXM-05 |
| Function available only via right-click / long-press | CTXM-04 |
| Modal on top of a modal | SHEET-03 |
| Popover opened from a popover | POP-06 |
| Warning delivered in a popover or toast | POP-11 |
| Modal with Save but no Cancel | SHEET-04 |
| Modal without focus trap / Esc / focus return | SHEET-13 |
| Fake progress that jumps to 90% and stalls | PROG-03 |
| Same-direction nested scroll areas | SCROLL-03 |
| Scroll-jacking | SCROLL-01 |
| Copy/paste blocked or body text unselectable | EDITM-05, EDITM-10 |
| Chart with no text alternative, or color-only series | CHARTV-09, CHARTV-15 |
| Notification permission prompt on first load | NOTIFV-01 |
| Badge count used for non-notification numbers | NOTIFV-17 |
| More than about 10 carousel dots | PAGE-03 |
| Every link opens a new tab/window | WIN-02 |


## Content

Group source: https://developer.apple.com/design/human-interface-guidelines/content

### Charts
Source: https://developer.apple.com/design/human-interface-guidelines/charts
Web equivalent: SVG/canvas charts (Chart.js, D3, Recharts, Highcharts), dashboard graphs, sparklines.

- CHARTV-01 [minor] Pick the mark type for the message: bars for category comparison or part-to-whole and per-period sums; lines for change/trend over time; points for relationships, outliers, clusters. Combine (line plus points) only when it adds clarity.
- CHARTV-02 [major] Axis range fits meaning: fixed range when bounds are meaningful (battery 0 to 100%), dynamic when data varies widely.
- CHARTV-03 [major] Bar charts start the value axis at zero; non-bar charts may use a non-zero baseline when zero hides meaningful differences (heart rate).
- CHARTV-04 [minor] Tick labels use familiar intervals (0, 5, 10 or 0, 25, 50), not odd sequences like 1, 6, 11.
- CHARTV-05 [minor] Grid line density matches the task: enough to estimate values, not so many they overpower the data.
- CHARTV-06 [major] Each chart has a title/subtitle (or nearby text) that states its purpose and summarizes the main takeaway, so people get the point without reading marks.
- CHARTV-07 [minor] Visual hierarchy: data is most prominent; axes, labels, and grid recede.
- CHARTV-08 [minor] In narrow layouts maximize plot width: short Y-axis labels, units moved into the title.
- CHARTV-09 [blocker] Charts are accessible: an accessible name plus a text summary (type, what each axis represents, bounds), and per-mark or per-group labels where values matter. A canvas chart with no text alternative fails.
- CHARTV-10 [major] Critical information is visible without interaction; hover/scrub may reveal detail, never the only path to the key value.
- CHARTV-11 [minor] Small marks: expand the hit area to the whole plot so people can scrub instead of targeting tiny points.
- CHARTV-12 [major] Interactive charts are keyboard navigable in a logical order (along the X axis, or by groups for large datasets).
- CHARTV-13 [minor] When marks or axes change, signal it beyond animation (announce to assistive tech, visible text) so reduced-motion and screen reader users notice.
- CHARTV-14 [minor] Align chart leading edges with surrounding content; Y axis on the trailing side is fine to keep a clean edge.
- CHARTV-15 [major] Do not rely on color alone to distinguish series or convey meaning; add shapes, patterns, direct labels.
- CHARTV-16 [minor] Separate adjacent color areas (stacked bars) with visible separators.
- CHARTV-17 [minor] Accessibility labels give context plus value ("June 6: 8,200 steps"), avoid subjective words (rapidly, almost), avoid ambiguous formats (6/6, 60m), describe meaning not color, and mention axes in a consistent order.
- CHARTV-18 [minor] Hide purely visual axis/tick labels from assistive tech when per-mark labels and a summary already convey the values.

### Image views
Source: https://developer.apple.com/design/human-interface-guidelines/image-views
Web equivalent: `<img>`, `<picture>`, background images, hero images.

- IMGV-01 [major] An image view only displays. If an image must be clickable, wrap it in a real button/link with an accessible name, not a `<div onclick>` on an `<img>`.
- IMGV-02 [minor] Use symbols/icon fonts/SVG icons for interface icons, not raster photos, so they recolor with theme and accent.
- IMGV-03 [major] Text over images must stay legible: sufficient contrast via scrim, shadow, or backing layer. Misuse: white headline over a bright photo with no overlay.
- IMGV-04 [minor] Frames of an animated sequence share one size; prescale images to their display size.
- IMGV-05 [blocker] Meaningful images have alt text; decorative images use empty alt (accessibility carry-over for web audits).

### Text views
Source: https://developer.apple.com/design/human-interface-guidelines/text-views
Web equivalent: `<textarea>`, rich text editors (contenteditable), long-form read-only text blocks.

- TEXTV-01 [minor] Use for long, editable, or specially formatted text; short static text is a label, short editable text a field.
- TEXTV-02 [major] Keep text legible regardless of styling; support user text sizing (no fixed heights that clip enlarged text) and test with bold/large text settings.
- TEXTV-03 [minor] Make useful content selectable and copyable (error details, serial numbers, IP addresses).
- TEXTV-04 [minor] Editable text areas request an appropriate keyboard/input type.
- TEXTV-05 [minor] Content aligns to the leading edge by default (left in LTR, right in RTL); avoid justified or centered long-form text.

### Web views
Source: https://developer.apple.com/design/human-interface-guidelines/web-views
Web equivalent: embedded iframes, in-app browsers, hybrid app shells (WKWebView, Capacitor, Electron BrowserView).

- WEBV-01 [major] If people may visit multiple pages inside an embedded web view, provide back and forward controls.
- WEBV-02 [minor] Do not build a full browser out of a web view; for general browsing hand off to the system browser.
- WEBV-03 [major] Hybrid apps: web content inside a native shell still follows the native conventions in this file (touch targets, navigation, safe areas); a web view should not feel like a website stuffed in an app.

## Layout and organization

Group source: https://developer.apple.com/design/human-interface-guidelines/layout-and-organization

### Boxes
Source: https://developer.apple.com/design/human-interface-guidelines/boxes
Web equivalent: `<fieldset>` with `<legend>`, card or panel with border/background grouping related controls.

- BOX-01 [minor] Keep a box small relative to its container; a box nearly as large as the window stops communicating grouping and crowds other content.
- BOX-02 [minor] Do not nest boxes to show subgroups; use spacing and alignment inside one box. Misuse: card inside card inside card.
- BOX-03 [minor] Add a title only if it clarifies the relationship; brief phrase, sentence case, no ending punctuation (a settings-pane box title may end with a colon).
- BOX-04 [minor] A titled group should be exposed to assistive tech (`<fieldset>/<legend>` or `role="group"` with `aria-labelledby`) so screen readers announce it.

### Collections
Source: https://developer.apple.com/design/human-interface-guidelines/collections
Web equivalent: card grids, image galleries, carousels/horizontal scrollers, masonry layouts (CSS grid/flex of tiles).

- COLL-01 [minor] Use a standard row or grid; avoid novel layouts (rotating carousels, scattered/overlapping tiles) that draw attention to themselves or confuse.
- COLL-02 [minor] Text-heavy items belong in a list/table, not a tile grid. Misuse: grid of cards each holding a paragraph of text and no image.
- COLL-03 [major] Items are easy to pick: adequate padding between tiles so hover/focus rings are visible and tiles never overlap.
- COLL-04 [minor] Animate insert, delete, and reorder so people can follow the change.
- COLL-05 [major] Do not reflow or reshuffle the layout while someone is looking at or interacting with it unless they triggered the change (lazy-loaded content pushing tiles around, layout shift under the pointer).

### Column views
Source: https://developer.apple.com/design/human-interface-guidelines/column-views
Web equivalent: Miller columns / multi-pane cascading browser (Finder-style file browsers, category drill-down pickers).

- COLV-01 [minor] Use for deep hierarchies where people move back and forth between levels and sorting is not needed; use a sortable table otherwise.
- COLV-02 [minor] First column is always the root level.
- COLV-03 [minor] Parent rows carry a chevron/triangle marking that children exist.
- COLV-04 [minor] When a leaf item is selected, use the next column to preview it or show its details.
- COLV-05 [minor] Columns are resizable so long names are not truncated.

### Disclosure controls
Source: https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
Web equivalent: `<details>/<summary>`, accordions, "Show advanced options" toggles, tree-row chevrons, expand/collapse buttons with `aria-expanded`.

- DISC-01 [minor] Show the most-used controls up front; hide advanced or detailed options behind disclosure until relevant (progressive disclosure).
- DISC-02 [minor] Disclosure triangle/chevron points toward the trailing side (right in LTR) when collapsed and down when expanded; do not invert.
- DISC-03 [major] Each disclosure has a descriptive label naming what it reveals ("Advanced Options"), not a bare chevron.
- DISC-04 [minor] A disclosure button (reveals extra options for one control) points down when collapsed and up when expanded, and sits right next to the content it controls.
- DISC-05 [minor] At most 1 disclosure button per view (multiple triangles in a list are fine).
- DISC-06 [major] Web: expanded state exposed via `aria-expanded` and operable by keyboard (Enter/Space).

### Labels
Source: https://developer.apple.com/design/human-interface-guidelines/labels
Web equivalent: static text, `<label>`, captions, helper text, headings within components.

- LABEL-01 [minor] Labels are for small amounts of non-editable text; editable short text is a text field, long text is a text view.
- LABEL-02 [major] Prefer system fonts; custom fonts or styling must stay legible and scale with the user's text size setting (no fixed px that blocks zoom).
- LABEL-03 [minor] Express importance with the label color hierarchy (primary, secondary, tertiary for unavailable, quaternary for watermark) rather than arbitrary grays.
- LABEL-04 [major] Tertiary/disabled-style text still needs adequate contrast if it carries information.
- LABEL-05 [minor] Make useful text selectable and copyable (error messages, addresses, IDs, IP addresses, order numbers).

### Lists and tables
Source: https://developer.apple.com/design/human-interface-guidelines/lists-and-tables
Web equivalent: `<ul>/<ol>` lists, settings lists, `<table>` data grids, sortable tables, list-detail layouts.

- LIST-01 [minor] Text-centric data goes in lists/tables; image-heavy or variable-size items go in a collection/grid.
- LIST-02 [minor] Allow editing where it makes sense, at minimum reordering; mobile edit modes are explicit.
- LIST-03 [major] Selection feedback matches intent: navigation lists keep the selected row highlighted (shows the path); option lists flash then show a checkmark.
- LIST-04 [minor] Row text is short; long content goes to a detail view instead of giant rows.
- LIST-05 [minor] When narrow, preserve recognizability; middle truncation ("Report...2024.pdf") helps when beginnings and endings matter.
- LIST-06 [major] Multicolumn tables have column headers: nouns or short noun phrases, title case, no ending punctuation (`<th scope="col">` on web). Single-column lists get a header or label for context.
- LIST-07 [minor] Style matches data: grouped sections with headers/footers for settings; alternating row backgrounds for large multicolumn tables.
- LIST-08 [major] An info (i) button only reveals details about the row; drilling into a sub-level uses a chevron disclosure indicator. Do not mix the two meanings.
- LIST-09 [minor] Do not put an A to Z index scrubber on the trailing edge of a list whose rows also have trailing controls; they collide.
- LIST-10 [major] Sortable tables: clicking a column header sorts by it, clicking again reverses; show the sort direction (and `aria-sort`).
- LIST-11 [minor] Columns are resizable where content widths vary.
- LIST-12 [minor] Hierarchical data uses an outline/tree view, not a flat table.
- LIST-13 [minor] Very long lists on small screens: show the most relevant items first with a way to see more, but never hide items people expect to find.

### Lockups
Source: https://developer.apple.com/design/human-interface-guidelines/lockups
Web equivalent: media cards (poster + title), avatar chips with initials fallback, captioned image buttons, focusable tiles on TV-style web apps. HIG component is tvOS-only.

- LOCK-01 [minor] Leave room between tiles that scale up on focus/hover so they do not overlap or shove neighbors.
- LOCK-02 [minor] Tiles in a row or group share consistent width and height.
- LOCK-03 [minor] Person avatars prefer a photo; initials only as fallback.
- LOCK-04 [minor] Poster size suits its content; titles may reveal on focus, but essential info should not be hover-only on touch web.

### Outline views
Source: https://developer.apple.com/design/human-interface-guidelines/outline-views
Web equivalent: tree grids (`role="treegrid"`), file-tree tables, expandable nested rows in data tables.

- OUTL-01 [minor] Use only for hierarchical data; flat data goes in a table.
- OUTL-02 [minor] Hierarchy (disclosure triangles, indentation) only in the first column; other columns show attributes.
- OUTL-03 [major] Multi-column outlines always have column headings: nouns, title case, no punctuation, no trailing colon.
- OUTL-04 [minor] Sorting by column header sorts within each level; clicking again reverses.
- OUTL-05 [minor] Columns resizable.
- OUTL-06 [minor] Easy expand/collapse, including a modifier (Option/Alt-click) to expand all descendants.
- OUTL-07 [minor] Remember expansion state between visits.
- OUTL-08 [minor] Alternating row colors help in wide multi-column outlines.
- OUTL-09 [minor] Editable cells: single click to edit text, double click to open; reordering/adding/removing where useful.
- OUTL-10 [minor] Middle truncation rather than clipping for long names.
- OUTL-11 [minor] Long outlines get a search field (often in the toolbar).
- OUTL-12 [major] Web: implement treegrid keyboard behavior (Right expands, Left collapses, `aria-expanded`, `aria-level`).

### Split views
Source: https://developer.apple.com/design/human-interface-guidelines/split-views
Web equivalent: master-detail / list-detail layouts, two- and three-pane layouts (mail clients), resizable panes with drag handles.

- SPLIT-01 [major] Persistently highlight the selected item in every pane that leads to the detail, so the path stays clear.
- SPLIT-02 [minor] Support drag and drop between panes when moving content between levels makes sense.
- SPLIT-03 [major] Use multi-pane layouts only at wide widths; on narrow/phone widths collapse to a single pane with push navigation. Misuse: three squeezed columns on a 375 px screen.
- SPLIT-04 [major] Design for narrow, intermediate, and wide widths; navigation between panes must remain logical at each.
- SPLIT-05 [minor] Resizable panes have min/max sizes so the divider never disappears or a pane becomes unusable.
- SPLIT-06 [minor] Allow hiding secondary panes for focus, with more than one way to restore them (toolbar button, menu command, shortcut).
- SPLIT-07 [minor] Prefer a thin (1 pt) divider; thicker only when adjacent content makes a thin one invisible.
- SPLIT-08 [minor] Prefer a split pane over opening a new window for supplementary information.
- SPLIT-09 [minor] On launch, show the most relevant detail (recent, current location/time) rather than an empty detail pane when possible.
- SPLIT-10 [major] Web: resizable dividers are keyboard operable (`role="separator"` with `aria-valuenow`, arrow keys).

### Tab views
Source: https://developer.apple.com/design/human-interface-guidelines/tab-views
Web equivalent: in-page tabs (ARIA tabs pattern: `role="tablist"`, `tab`, `tabpanel`), settings pane tabs.

- TABV-01 [minor] Tabs hold closely related, mutually exclusive panes of content.
- TABV-02 [major] Controls inside a pane affect only that pane.
- TABV-03 [minor] Each tab label predicts its pane: nouns or short noun phrases, title case.
- TABV-04 [minor] Do not use a dropdown/select to switch between a small set of panes; tabs show all choices and need one click. A dropdown is acceptable only when there are too many panes for tabs.
- TABV-05 [major] No more than 6 tabs in a tab view; beyond that use another pattern (pop-up menu of views, sidebar).
- TABV-06 [minor] The tab control sits on the top edge of the content area; inset the tab view with margins from the window edge.
- TABV-07 [major] Web: implement ARIA tabs keyboard model (arrow keys between tabs, Tab into panel, `aria-selected`, `aria-controls`).
- TABV-08 [minor] On mobile, use a segmented control for this role.

## Menus and actions

Group source: https://developer.apple.com/design/human-interface-guidelines/menus-and-actions

### Activity views (share sheets)
Source: https://developer.apple.com/design/human-interface-guidelines/activity-views
Web equivalent: share button plus the Web Share API (`navigator.share`) sheet, or a custom "Share" popover/menu.

- SHARE-01 [minor] Do not re-create actions the system share sheet already offers (Print, Copy, Mail). If a custom action resembles one, give it a distinct title such as "Print Invoice".
- SHARE-02 [minor] Custom action titles are a single verb or short verb phrase, with no company or product name. Long titles wrap and truncate.
- SHARE-03 [minor] Custom action icons: use a standard symbol; custom glyph centered in roughly 70x70 px.
- SHARE-04 [minor] Exclude actions that make no sense in context (no Print in an app that cannot print).
- SHARE-05 [major] Trigger sharing from a standard Share button with the familiar share glyph; do not invent a second, differently labeled path to the same thing.
- SHARE-06 [minor] Share/action extension flows finish in a few steps and do not stack further modals on top (an error alert is the only exception).
- SHARE-07 [minor] Long-running work started from a share flow continues in the background with status visible in the main app; do not notify just because it finished.

### Buttons
Source: https://developer.apple.com/design/human-interface-guidelines/buttons
Web equivalent: `<button>`, button-styled links, icon buttons, primary/secondary/destructive button variants, loading buttons.

- BTN-01 [major] Hit target at least 44x44 pt (CSS px on web); 60x60 on spatial/eye input. Small icon buttons need padding to reach it.
- BTN-02 [major] Leave enough space around each button so it reads as separate and can be hit without hitting neighbors.
- BTN-03 [major] Custom buttons show a pressed state (and hover/focus where applicable); a button with no press feedback feels broken.
- BTN-04 [major] One prominent (filled/accent) button for the most likely action; at most 2 prominent buttons per view. Misuse: every CTA in a card row is filled brand color.
- BTN-05 [minor] Distinguish the preferred option by style (filled vs. outlined/plain), not by size. Buttons in one choice set share a size.
- BTN-06 [minor] Do not tint button labels the same color as bright content behind them; keep labels monochrome over colorful content.
- BTN-07 [major] Every button communicates its purpose via a familiar icon, text, or both. Icon-only buttons need an accessible name and, on pointer platforms, a tooltip.
- BTN-08 [minor] Use conventional icons for conventional actions (share glyph for share, trash for delete); do not repurpose a familiar icon for a different meaning.
- BTN-09 [minor] Prefer a short text label when an icon would be ambiguous; start with a verb ("Add to Cart"). Apple uses title case for button labels in this context; be consistent across the product.
- BTN-10 [major] Primary role goes to the most likely action, and Enter/Return should trigger it in dialogs and forms so the temporary view closes.
- BTN-11 [blocker] Never make a destructive action the primary/default button, even if it is the most likely choice. Misuse: red "Delete account" is the autofocused default and Enter fires it.
- BTN-12 [minor] Destructive buttons use the system red / danger style; primary uses the accent color. Do not swap these meanings.
- BTN-13 [minor] For actions that do not complete instantly, show an in-button spinner and optionally a progressive label ("Checkout" to "Checking out..."); disable repeat presses meanwhile.
- BTN-14 [minor] Desktop: append an ellipsis ("Export...") to a button label when it opens another window, dialog, or step that requires more input before acting.
- BTN-15 [minor] Small icon "square"/gradient buttons (+ / - under a table) belong next to the view they act on, not in the toolbar, and need no introducing label.
- BTN-16 [minor] Help button (?) : at most one per window, opens help relevant to the current context, placed in a lower corner opposite the dismiss buttons; no text label introducing it.
- BTN-17 [minor] Image buttons: about 10 px padding between image and clickable edge; any label goes below the image.
- BTN-18 [minor] On spatial/large-pointer layouts keep button centers at least 60 pt apart; avoid rows or stacks of small/mini buttons.
- BTN-19 [minor] A white-filled button with black content is reserved to mean "toggled on" in visionOS; do not use it as a plain button style there.
- BTN-20 [minor] In stacked buttons (watch, mobile sheets) use equal heights; primary actions on narrow screens may span full width.

### Context menus
Source: https://developer.apple.com/design/human-interface-guidelines/context-menus
Web equivalent: right-click / long-press custom menus (`contextmenu` event), "..." overflow menus on rows and cards.

- CTXM-01 [minor] Contents are the most likely commands for the selected item, not advanced or rarely used ones.
- CTXM-02 [minor] Keep it short; long menus are hard to scan and scroll. No more than about 3 separator-delimited groups.
- CTXM-03 [major] Offer context menus consistently: if some list rows have one, all comparable items do.
- CTXM-04 [blocker] Every context menu command is also reachable from visible UI (toolbar, menu, button). A context menu is a hidden shortcut, never the only path. Misuse: Rename available only via right-click.
- CTXM-05 [minor] Submenus at most 1 level deep, with titles that predict their contents.
- CTXM-06 [minor] Hide commands that do not apply instead of dimming them (exception: Cut/Copy/Paste may appear dimmed on desktop).
- CTXM-07 [minor] Put the most frequent commands nearest the point of invocation; flip order when the menu opens upward.
- CTXM-08 [minor] Do not show keyboard shortcuts in context menus; they belong in main menus.
- CTXM-09 [major] Destructive items (Delete, Remove) go last and are styled destructive (red).
- CTXM-10 [minor] Usually no title; add one only to clarify scope (e.g. "3 Messages" when multiple items are selected). Each item has a short, clear label.
- CTXM-11 [minor] Use the same familiar icons as the system for common actions (Copy, Share, Delete) everywhere they appear.
- CTXM-12 [major] Do not attach both a custom context menu and a custom edit/selection menu to the same item; the gestures conflict.
- CTXM-13 [major] Web: overriding the browser's native right-click menu on ordinary text, links, or images (where people expect Copy, Open in New Tab, Save Image) is a misuse; scope custom menus to app objects and support keyboard access (Shift+F10 / Menu key).
- CTXM-14 [minor] Menu should not be taller than the window/viewport.

### Edit menus
Source: https://developer.apple.com/design/human-interface-guidelines/edit-menus
Web equivalent: native browser text selection menu and clipboard behavior; custom selection toolbars (floating formatting bars in editors).

- EDITM-01 [major] Use the system/browser edit menu; do not rebuild Cut/Copy/Paste/Select All in a custom menu.
- EDITM-02 [major] Reveal it with standard gestures (long-press, secondary click, keyboard shortcuts); never require a custom gesture for standard editing.
- EDITM-03 [minor] Show only commands that apply: no Copy/Cut without a selection, no Paste with an empty clipboard.
- EDITM-04 [minor] Custom commands sit near related system commands and are few; labels are short verbs.
- EDITM-05 [major] Let people select and copy non-editable content text (captions, statuses, error messages, addresses). Misuse: `user-select: none` on body text. Control labels need not be selectable.
- EDITM-06 [major] Support undo/redo for edit commands; they run without confirmation, so undo is the safety net.
- EDITM-07 [minor] Do not add redundant on-screen buttons that duplicate standard edit commands and shortcuts.
- EDITM-08 [minor] Distinguish Delete (removes) from Cut (copies then removes).
- EDITM-09 [minor] Custom floating selection bars must not cover the selected content or key UI; reposition when needed.
- EDITM-10 [blocker] Web: do not block copy/paste (e.g. `onpaste` prevention on password or email-confirm fields, disabled Ctrl+C).

### Menus
Source: https://developer.apple.com/design/human-interface-guidelines/menus
Web equivalent: dropdown menus, menu buttons (`role="menu"`), overflow "..." menus, nav dropdowns, account menus. Rules here also apply to context menus, pop-up and pull-down buttons, and the menu bar.

- MENU-01 [minor] Each item label is short and specific; actions start with a verb ("Duplicate", "Move to Folder").
- MENU-02 [minor] Menu items use title case (consistent with platform); drop articles ("View Settings", not "View the Settings").
- MENU-03 [major] Unavailable items appear dimmed and inert (in regular menus); a menu whose items are all unavailable still opens so people can see what exists.
- MENU-04 [minor] Append an ellipsis when choosing the item needs more input before it completes ("Rename...", "Export..."); no ellipsis for immediate actions.
- MENU-05 [minor] Use standard icons for standard actions (Share, Print, Search) consistently across the product.
- MENU-06 [minor] Icons are sparing and purposeful: key actions, locations, devices, visual concepts, user content. Do not add an icon that does not clearly represent the item. Misuse: decorative icon on every item of every menu, with vague glyphs.
- MENU-07 [minor] Within one group, either every item has an icon or none does.
- MENU-08 [minor] Most important / frequent items first.
- MENU-09 [minor] Group related items and separate groups with dividers; keep related commands together even if some are rarely used (Paste and Paste and Match Style).
- MENU-10 [minor] Watch length; split very long menus or use a submenu. Long scrolling menus are acceptable only for user-generated/dynamic content (history, bookmarks).
- MENU-11 [minor] Submenus sparingly: consider one when a term repeats in more than 2 items ("Sort by..."); label the parent with the shared term; marked with a trailing chevron.
- MENU-12 [major] Submenus limited to 1 level; if a submenu exceeds about 5 items, consider a separate menu instead.
- MENU-13 [minor] A submenu parent stays openable even when all its children are unavailable.
- MENU-14 [minor] Express hierarchy with submenus, not indented items.
- MENU-15 [minor] Toggled items: use a changing label (Show Map / Hide Map), add a verb if the label could be read as a state ("Turn HDR On"), or show checkmarks for attributes in effect. Offer a reset item ("Plain") when several attributes can stack.
- MENU-16 [major] Menus work with the platform's normal input: keyboard (arrow keys, Enter, Esc, type-ahead), pointer, touch; targets stay readable and hittable when scaled to small screens (44 pt minimum).
- MENU-17 [minor] Mobile compact menus: a top row of 3 (icon + short label) or 4 (icon only) is for a few closely related, high-frequency actions (e.g. Bold/Italic/Underline/Strikethrough); icons must be recognizable without labels.
- MENU-18 [minor] Show menus near the content they affect.

### Pop-up buttons
Source: https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons
Web equivalent: `<select>`, custom single-select dropdowns ("Sort: Newest"), listbox buttons.

- POPUP-01 [major] Use for a flat list of mutually exclusive options or states. For actions, multi-select, or submenus use a pull-down/menu button instead. Misuse: a select whose options are "Export", "Delete", "Share".
- POPUP-02 [minor] Show a useful default selected (the choice most people want); the button displays the current selection.
- POPUP-03 [major] Options are predictable without opening it, via an introductory label or a descriptive button label.
- POPUP-04 [minor] Good for many options in limited space.
- POPUP-05 [minor] A "Custom..." item can hold occasional extra settings instead of cluttering the view; explanatory text may sit below.
- POPUP-06 [minor] In mobile modals, a pop-up button can replace drilling into a detail view for a small, well-defined option set.

### Pull-down buttons
Source: https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons
Web equivalent: menu buttons / dropdown buttons ("Add v", "Sort v"), split buttons, "..." More buttons, kebab menus.

- PULL-01 [minor] Menu contents relate directly to the button's purpose (Add > item types, Sort > attributes). Mutually exclusive non-command choices belong in a pop-up/select.
- PULL-02 [major] Do not hide all of a view's actions, or its primary action, inside one pull-down/More menu. Misuse: a page whose only action is a "..." menu.
- PULL-03 [minor] At least 3 items to justify the extra click; for 1 to 2 items use plain buttons or toggles. Avoid overly long menus.
- PULL-04 [minor] Menu title only if it adds meaning.
- PULL-05 [major] Destructive items are styled red and require confirmation (action sheet/popover/dialog) before executing.
- PULL-06 [minor] Icons after labels only where they clarify; keep them aligned with text at all sizes.
- PULL-07 [minor] A More (ellipsis) button saves space but hurts discoverability; reserve it for secondary items.
- PULL-08 [major] Web: the trigger has `aria-haspopup="menu"` and `aria-expanded`, opens with Enter/Space/Down Arrow, and closes with Esc, returning focus.

### The menu bar
Source: https://developer.apple.com/design/human-interface-guidelines/the-menu-bar
Web equivalent: desktop-style app menubars in web apps (Google Docs-style File / Edit / View), Electron/Tauri native menus, `role="menubar"`. For native Mac/iPad apps this is mandatory structure.

- MBAR-01 [major] Standard menus in standard order: App name, File, Edit, Format, View, app-specific menus, Window, Help. Omit File only if the app handles no documents; omit Format if no formatted text.
- MBAR-02 [major] Menus show the same set of items at all times; unavailable items are disabled, not hidden.
- MBAR-03 [minor] Use the same standard icons as the system for common actions (Copy, Share, Delete).
- MBAR-04 [major] Standard items keep their standard keyboard shortcuts (Cmd/Ctrl+C, V, X, Z, Shift+Z, S, P, W, Q, comma for Settings); custom shortcuts only when needed and never reassigning a standard one.
- MBAR-05 [minor] Menu titles are short, ideally one word; title case if more.
- MBAR-06 [minor] App menu: About first, alone in its group, no version number in the item; app name in items 16 characters or fewer; Settings... for app-level settings only (document settings go in File); Hide/Quit use the same short name.
- MBAR-07 [minor] File menu: "New [Item]" names the item type; Open... has an ellipsis when it shows a chooser; Open Recent lists names (not paths) most recent first with Clear Menu; Close becomes Close Tab in tabbed windows.
- MBAR-08 [major] Autosave periodically rather than relying on manual Save; new documents prompt for name and location.
- MBAR-09 [minor] Prefer Duplicate over Save As / Copy To / Export for copying a document; Export As... only for formats the app does not normally handle.
- MBAR-10 [minor] Edit menu: Undo/Redo name their target ("Undo Typing", "Undo Paste and Match Style"); use "Delete" (not Erase/Clear) for removal without clipboard; Find items belong here unless search targets files/objects (then File).
- MBAR-11 [minor] View menu exists even if it holds only Enter/Exit Full Screen; show/hide items reflect current state (Show Toolbar vs. Hide Toolbar). View customizes appearance, not window management.
- MBAR-12 [major] Every custom command appears in an app-specific menu, even if also available elsewhere, so it is discoverable, can carry a shortcut, and works with full keyboard access.
- MBAR-13 [minor] App-specific menus mirror the app's object hierarchy and run general to specific.
- MBAR-14 [minor] Window menu exists even for single-window apps, with Minimize and Zoom; lists open windows alphabetically, not panels; Zoom does not toggle full screen.
- MBAR-15 [minor] Help menu at the trailing end with few items; extra items (release notes) separated.
- MBAR-16 [minor] Modifier-key alternate items (Minimize All) are never the only way to do something, use one modifier only, and appear primarily in menu bar menus.
- MBAR-17 [major] On iPad (menu bar hidden by default) every function also exists in the visible UI; the menu bar is not a dumping ground.
- MBAR-18 [minor] Tab-based apps may list each tab in the View menu with shortcuts.
- MBAR-19 [minor] Menu bar extras (status items): symbol-based template icon (menu bar is 24 pt tall); clicking opens a menu, not a popover, unless the function is too complex; user decides whether it is shown; the app never depends on it being present.

### Toolbars
Source: https://developer.apple.com/design/human-interface-guidelines/toolbars
Web equivalent: app headers / top bars, editor toolbars, mobile navigation bars (back + title + actions), bottom action bars, `role="toolbar"`.

- TOOLBAR-01 [major] Toolbars hold actions on the current view, navigation (back, search), and the title. Switching between top-level app sections belongs in a tab bar or sidebar, not a toolbar.
- TOOLBAR-02 [major] Do not overcrowd; each item must be distinguishable and hittable. Define which items collapse into overflow as width shrinks; do not design layouts that overflow by default.
- TOOLBAR-03 [minor] A More (...) menu only when truly needed, holding the least important actions.
- TOOLBAR-04 [minor] Long-session, tool-heavy apps let people customize toolbar items.
- TOOLBAR-05 [minor] Minimize custom toolbar backgrounds and tinted controls; keep item colors distinct from colorful content behind translucent bars.
- TOOLBAR-06 [minor] Prefer standard components; custom ones match the bar's corner radii.
- TOOLBAR-07 [minor] Hiding toolbars for focus is contextual and always reversible by a reliable method.
- TOOLBAR-08 [major] Each window/view has a useful title that confirms location; never just the app name. Title is a word or short phrase, under 15 characters.
- TOOLBAR-09 [major] Use standard Back and Close controls with their standard symbols (chevron, x); do not label them with the words "Back" or "Close"; custom versions must look and behave the same and be consistent app-wide.
- TOOLBAR-10 [minor] Prioritize actions supporting the main tasks.
- TOOLBAR-11 [major] Each item's meaning is obvious without experimentation: simple recognizable symbols; text for actions symbols do not express (Edit). Icon-only items have accessible names and tooltips.
- TOOLBAR-12 [minor] Prefer borderless symbols; do not add outlined circles around toolbar icons.
- TOOLBAR-13 [major] At most 1 prominent/primary action (Done, Submit, Save), placed at the trailing end.
- TOOLBAR-14 [minor] Placement: leading edge for back, sidebar toggle, title, and document menu; center for common customizable tools; trailing edge for persistent important items, inspectors, search, More, and the primary action.
- TOOLBAR-15 [minor] Group by function and frequency; navigation and critical actions (Done, Close, Save) in their own distinct groups; consistent placement across platforms.
- TOOLBAR-16 [minor] Max about 3 groups.
- TOOLBAR-17 [minor] Separate adjacent text-labeled buttons (and text next to symbol buttons) with fixed space so they do not read as one control.
- TOOLBAR-18 [minor] Mobile: only the most essential items; large titles that collapse on scroll help orientation.
- TOOLBAR-19 [major] Desktop apps: every toolbar command also exists in the menu bar (toolbars can be hidden or customized).
- TOOLBAR-20 [minor] Windows should not resize narrower than the essential toolbar where no menu bar exists.
- TOOLBAR-21 [minor] Do not put desktop window controls on top of leading toolbar items; inset leading items when window controls appear.

## Navigation and search

Group source: https://developer.apple.com/design/human-interface-guidelines/navigation-and-search

### Path controls
Source: https://developer.apple.com/design/human-interface-guidelines/path-controls
Web equivalent: breadcrumbs (`<nav aria-label="Breadcrumb">`), file path bars, folder path dropdowns.

- PATH-01 [minor] Show the path from root to the current item, each segment with name (and icon where helpful); when too long, collapse middle segments, keeping first and last.
- PATH-02 [minor] Place in the content area, not inside the toolbar or status bar.
- PATH-03 [minor] Segments are clickable to jump to that level; pop-up style lists ancestors in a menu.
- PATH-04 [major] Web: breadcrumb uses `<nav>` with an accessible name, an ordered list, and `aria-current="page"` on the last item.

### Search fields
Source: https://developer.apple.com/design/human-interface-guidelines/search-fields
Web equivalent: `<input type="search">` in a `role="search"` region, site search bars, filter inputs, search with filter chips (tokens) and scope tabs.

- SFIELD-01 [major] Has a search (magnifier) icon, a clear (x) button once text exists, and placeholder text describing what can be searched ("Search orders"). Placeholder does not replace the accessible label.
- SFIELD-02 [minor] Start searching as the person types (live results) when feasible.
- SFIELD-03 [minor] Offer recent searches before typing and suggestions while typing.
- SFIELD-04 [major] Most relevant results first; group/categorize results when types are mixed.
- SFIELD-05 [minor] Let people filter results (scope bar or filter chips) inside the results area.
- SFIELD-06 [minor] Scope bars cover clearly defined categories; default to the broadest scope and let people narrow.
- SFIELD-07 [minor] Tokens (chips) represent common filter terms as single editable units; pair them with suggestions so people discover them.
- SFIELD-08 [minor] Placement: mobile, as a tab, in a bottom toolbar (preferred if room), top toolbar, or inline above the list it filters; desktop/tablet, trailing end of the toolbar, top of the sidebar to filter the sidebar, or a dedicated search area for discovery-heavy apps.
- SFIELD-09 [minor] An inline field sits directly above the content it filters, signaling local scope; consider pinning it while scrolling.
- SFIELD-10 [minor] When a person navigates to a dedicated search area, focus the field immediately (except on touch-only tablets where the keyboard would cover the view).
- SFIELD-11 [minor] Keep search available at all window widths; in narrow layouts move it above the content list rather than dropping it.
- SFIELD-12 [major] Empty results state explains that nothing matched and suggests a next step; do not show a blank area.

### Sidebars
Source: https://developer.apple.com/design/human-interface-guidelines/sidebars
Web equivalent: left navigation rail/drawer, app shell sidebar, docs navigation, collapsible side nav.

- SIDE-01 [minor] A sidebar sits on the leading side and navigates top-level areas or collections. On narrow screens prefer a tab bar (or a tab bar that converts to a sidebar).
- SIDE-02 [minor] Let people customize which items appear and their order when practical.
- SIDE-03 [minor] Use disclosure groups to keep long sidebars manageable.
- SIDE-04 [minor] Items use familiar, consistent symbols (one icon set, vector).
- SIDE-05 [minor] Allow hiding the sidebar via familiar means (button, View menu command, keyboard shortcut, edge swipe) but do not hide it by default.
- SIDE-06 [major] Max 2 levels of hierarchy; deeper hierarchies use a split view with a content list column between sidebar and detail.
- SIDE-07 [minor] Group headings are short and descriptive.
- SIDE-08 [minor] Icon colors follow the accent color; fixed colors only sparingly and with meaning.
- SIDE-09 [major] Do not put critical items or actions at the bottom of a sidebar, where window placement or short viewports can hide them.
- SIDE-10 [minor] Consider auto-collapsing the sidebar when the window narrows.
- SIDE-11 [major] The current location is persistently highlighted (`aria-current="page"` on web).
- SIDE-12 [minor] A sidebar nested within a tab must not switch tabs when items are selected.

### Tab bars
Source: https://developer.apple.com/design/human-interface-guidelines/tab-bars
Web equivalent: mobile bottom navigation bar; top-level section tabs in an app header; on tablet/desktop, a tab bar that expands into a sidebar.

- TABBAR-01 [blocker] Tabs navigate between top-level sections; they never perform actions. Misuse: a "+" Compose or "Log out" item in the bottom nav that opens a modal or performs an action. Actions go in a toolbar.
- TABBAR-02 [major] The tab bar stays visible throughout the app's sections; only temporary modals may cover it. Misuse: bottom nav disappears on detail pages, leaving people unsure where they are.
- TABBAR-03 [major] Keep the count small: about 3 to 5 tabs on phones (beyond 5 the platform pushes extras into a More tab). Fewer tabs are easier to navigate.
- TABBAR-04 [major] Avoid overflow "More" tabs that hide sections; restructure or use a sidebar for complex hierarchies.
- TABBAR-05 [major] Never disable or hide individual tabs based on state; if a section is empty, open it and explain why.
- TABBAR-06 [major] Every tab has a text label (single word when possible) in addition to its icon. Icon-only bottom nav is a misuse.
- TABBAR-07 [minor] Use familiar, scalable symbols; filled style is the platform convention. Icon above label in compact widths, side by side in regular widths.
- TABBAR-08 [minor] Badges (red, number or "!") only for critical new information in that section; overuse dilutes them.
- TABBAR-09 [minor] Do not tint tab labels the same color as colorful content behind a translucent bar; keep sufficient differentiation.
- TABBAR-10 [major] Preserve each tab's navigation state when switching tabs (returning to a tab shows where the person left off).
- TABBAR-11 [major] The selected tab is clearly indicated by more than color alone and exposed to assistive tech (`aria-current="page"`).
- TABBAR-12 [minor] Customizable tab bars ship with a default of 5 or fewer.
- TABBAR-13 [minor] A search tab, if present, sits at the trailing end.
- TABBAR-14 [minor] A sidebar inside a tab must not switch the active tab.

### Token fields
Source: https://developer.apple.com/design/human-interface-guidelines/token-fields
Web equivalent: tag inputs, chip inputs, multi-recipient email fields, multi-select comboboxes with chips.

- TOKEN-01 [minor] Tokens can offer a context menu with details and edit options (edit name, view details).
- TOKEN-02 [minor] Text converts to a token on comma by default; consider Return/Enter as an extra trigger.
- TOKEN-03 [minor] Tune the suggestion delay so suggestions do not distract while typing.
- TOKEN-04 [major] Web: each chip is keyboard reachable and removable (Backspace/Delete or a labeled remove button), and screen readers announce the token list and its count.
- TOKEN-05 [minor] Tokens can be selected, dragged to reorder, or moved between fields where it makes sense.

## Presentation

Group source: https://developer.apple.com/design/human-interface-guidelines/presentation

### Action sheets
Source: https://developer.apple.com/design/human-interface-guidelines/action-sheets
Web equivalent: confirmation dialog or bottom sheet listing choices after a user action (mobile "action sheet", a menu-like modal anchored to the bottom on phones, popover on wide screens).

- ASHEET-01 [major] Use an action sheet, not an alert, when offering choices that follow an action the person deliberately started (e.g. discard vs. save draft on cancel). Misuse: a centered "Are you sure?" alert offering Save / Delete / Keep editing.
- ASHEET-02 [minor] Reserve for occasions that need it; frequent action sheets interrupt work and train people to dismiss them.
- ASHEET-03 [minor] Title fits on one line; omit the message unless the title plus context is not enough.
- ASHEET-04 [major] Include a Cancel choice whenever an option can destroy data; Cancel sits at the bottom of the sheet.
- ASHEET-05 [major] Style destructive options as destructive (red) and place them at the top of the list.
- ASHEET-06 [minor] Choices tied to an action belong in an action sheet; a menu is for options the person explicitly asked to reveal.
- ASHEET-07 [major] The sheet must not need scrolling; too many options means the design is wrong. Small screens (watch): 4 buttons max including Cancel.

### Alerts
Source: https://developer.apple.com/design/human-interface-guidelines/alerts
Web equivalent: `window.alert/confirm`, `<dialog role="alertdialog">`, blocking confirmation modals. Not toasts or banners (those are the preferred alternative for informational messages).

- ALERT-01 [major] Alerts are for critical information needed right now: a problem, a data-destroying risk, a purchase or other important confirmation. Use them rarely.
- ALERT-02 [major] Do not use an alert purely to inform when there is nothing to decide. Misuse: "Settings saved" modal with only OK; "Welcome back!" modal. Show the message inline, as a status indicator, or as a toast.
- ALERT-03 [major] Do not confirm common, undoable actions, even destructive ones (deleting an email that can be undone). Do confirm rare destructive actions that cannot be undone.
- ALERT-04 [major] No alert on launch / page load (cookie walls aside, do not open with a modal about news, offline state, or ratings). Show cached content plus a quiet inline status instead.
- ALERT-05 [major] Title states specifically what happened and why. Never a bare "Error", "Something went wrong", or an error code alone. Title wraps to 2 lines max.
- ALERT-06 [minor] Title capitalization: full sentence gets sentence case and ending punctuation; fragment gets title case and no ending punctuation.
- ALERT-07 [minor] Tone is direct, neutral, and non-blaming; do not downplay severity or accuse the user.
- ALERT-08 [minor] Body text only when it adds something; keep it short, in complete sentences. Do not explain what each button does.
- ALERT-09 [minor] Include a text field only when the input is required to resolve the situation (e.g. password).
- ALERT-10 [major] Max 3 buttons.
- ALERT-11 [major] Button titles are 1 to 2 words describing the result, usually a verb tied to the alert text ("Delete", "Reply", "View All"). Avoid Yes/No.
- ALERT-12 [major] "OK" only on purely informational alerts. Misuse: "Delete 12 files? [Cancel] [OK]"; use "Delete".
- ALERT-13 [major] The dismiss-without-acting button is always titled "Cancel". A single default button that just closes is "Done" or "OK", never "Cancel".
- ALERT-14 [major] Placement: the most likely / default button on the trailing side of a row (right in LTR) or top of a stack; Cancel on the leading side or bottom.
- ALERT-15 [major] Destructive styling (red) goes on a destructive button the person did not explicitly ask for. When the alert confirms an action they did choose (Empty Trash), the confirm button may stay default style.
- ALERT-16 [blocker] Any alert offering a destructive action also offers Cancel, and Cancel is never the default (Enter) button. To force reading, make no button the default.
- ALERT-17 [major] Esc (and Cmd-. on Mac) dismisses the alert as Cancel; on the web also support Esc on `<dialog>` and return focus to the trigger.
- ALERT-18 [minor] Avoid alerts that scroll; keep title short and body brief so large text sizes still fit.
- ALERT-19 [minor] Warning/caution icon only for real risk of unexpected data loss, not for routine save/overwrite or "Empty Trash" style confirmations.
- ALERT-20 [major] For choices following a deliberate action (3 options like Delete Draft / Save Draft / Keep Editing), use an action sheet, not an alert (see ASHEET-01).

### Page controls
Source: https://developer.apple.com/design/human-interface-guidelines/page-controls
Web equivalent: carousel / slider pagination dots, onboarding step dots, swipeable gallery indicators.

- PAGE-01 [major] Use only for movement through an ordered, flat sequence of peer pages; not for hierarchy or random-access navigation (use sidebar, tabs, grid).
- PAGE-02 [minor] Center horizontally near the bottom of the view.
- PAGE-03 [major] No more than about 10 dots; beyond that use a grid or another layout people can navigate in any order.
- PAGE-04 [minor] Custom indicator images must be simple (no text, inner lines, negative space).
- PAGE-05 [minor] Customize the default dot only when it adds meaning; at most 2 different indicator images in one control.
- PAGE-06 [minor] Do not recolor indicators in ways that reduce the current-page contrast.
- PAGE-07 [minor] Tapping a side advances one page with animation; fast scrubbing should not animate every intermediate page.
- PAGE-08 [minor] If scrubbing is supported, give visual feedback (background shown on interaction); persistent background only when the dots are the primary navigation.
- PAGE-09 [major] Web: dots are buttons with accessible names ("Slide 3 of 7"), current one marked (`aria-current`), keyboard operable, and sized/padded to at least 44 px hit areas even if the dot is drawn smaller.

### Panels
Source: https://developer.apple.com/design/human-interface-guidelines/panels
Web equivalent: floating inspector windows, non-modal tool palettes, side inspectors in editors (Figma-style properties panel), dark HUD overlays in media apps.

- PANEL-01 [minor] Use a panel for quick access to controls or info about the current selection; an inspector updates live as selection changes. Fixed-content "Info" views are regular windows.
- PANEL-02 [minor] Prefer direct adjustment controls (sliders, steppers, toggles) over text entry or multi-step selection in panels.
- PANEL-03 [minor] Floating panels have a title bar with a short noun title in title case ("Inspector", "Colors").
- PANEL-04 [minor] Panels come forward when the app is active and hide when it is inactive; no minimize button.
- PANEL-05 [minor] Refer to panels by title in menus/help ("Show Inspector"), never call them "panel".
- PANEL-06 [minor] HUD (dark translucent) style only for media-centric apps or when a standard panel would hide key content; keep HUDs small, low on color, and do not let them cover what they adjust.
- PANEL-07 [minor] Keep one panel style across modes (do not switch HUD to standard when leaving full screen).
- PANEL-08 [minor] On non-desktop platforms present this supplementary content as a sheet/modal instead of a floating window.

### Popovers
Source: https://developer.apple.com/design/human-interface-guidelines/popovers
Web equivalent: popovers (HTML `popover` attribute), dropdown panels, anchored flyouts, rich tooltips with controls.

- POP-01 [minor] Popovers hold a small amount of information or a few related tasks.
- POP-02 [minor] Use one to show temporary content without permanently dedicating space (instead of a sidebar or panel).
- POP-03 [major] The arrow points directly at the trigger; the popover does not cover its trigger or content needed while it is open.
- POP-04 [minor] Close/Cancel/Done buttons only when they add clarity (e.g. save vs. discard). Otherwise dismiss on outside click or selection; stay open for multi-select until explicitly dismissed.
- POP-05 [blocker] Outside-click dismissal of a non-modal popover saves the person's work; only an explicit Cancel discards it.
- POP-06 [major] One popover at a time; never open a popover from a popover (no cascades).
- POP-07 [major] Nothing displays on top of a popover except an alert.
- POP-08 [minor] One click/tap should close the current popover and open another (e.g. switching between toolbar popovers).
- POP-09 [minor] Size to content; animate size changes so it does not look like a replacement.
- POP-10 [minor] Help text refers to the task, not "the popover".
- POP-11 [major] Do not deliver warnings in a popover; they are easy to miss or dismiss. Use an alert.
- POP-12 [major] On compact/phone widths, present this content as a sheet or full-screen view, not a tiny popover.
- POP-13 [major] Web: Esc closes it, focus moves into it when it contains controls and returns to the trigger on close; trigger has `aria-expanded`/`aria-controls`.

### Scroll views
Source: https://developer.apple.com/design/human-interface-guidelines/scroll-views
Web equivalent: page scrolling, `overflow: auto` containers, scroll-snap carousels, infinite scroll, custom scroll libraries.

- SCROLL-01 [major] Standard scrolling input works everywhere: wheel/trackpad, touch, keyboard (Space, Page Up/Down, arrows, Home/End). Custom scroll implementations keep native momentum and elastic behavior. Misuse: scroll-jacking that remaps wheel input to slide transitions.
- SCROLL-02 [minor] Make overflow apparent, e.g. partially visible items at the edge of a horizontal row, since scroll bars may be hidden.
- SCROLL-03 [major] Do not nest scroll areas with the same orientation (a vertical scroll box inside a vertically scrolling page traps the wheel). Perpendicular nesting is fine.
- SCROLL-04 [minor] Page-by-page scrolling (scroll-snap) where content is naturally paged; keep a small overlap to preserve context.
- SCROLL-05 [minor] Auto-scroll only to keep relevant things visible: search hits, the insertion point when typing resumes, drag selection past an edge, the target of an action. Scroll only as far as needed.
- SCROLL-06 [minor] If zoom is supported, set sensible min/max scale limits. (Web: never disable pinch-zoom via `user-scalable=no`; that is an accessibility blocker.)
- SCROLL-07 [minor] Use an edge effect/blur only where content scrolls beneath floating bars, one per pane, so the bar's controls stay legible. Not as decoration.
- SCROLL-08 [minor] When a paged scroller shows page dots, hide the scroll bar on that same axis.
- SCROLL-09 [minor] Leave margin so scroll indicators do not overlap content.
- SCROLL-10 [minor] Scroll-linked effects (parallax, scroll-triggered animation) must not break predictable scrolling and must respect reduced-motion.

### Sheets
Source: https://developer.apple.com/design/human-interface-guidelines/sheets
Web equivalent: modal dialogs (`<dialog>` with `showModal()`), bottom sheets / drawers on mobile, slide-over panels used for a scoped task.

- SHEET-01 [minor] Use a sheet for a scoped task closely tied to the current context (supply info, pick a location, short form), after which people return to the parent.
- SHEET-02 [major] Complex or long multi-step flows (editing a document, media, camera) go full screen or in a separate page/window, not crammed into a modal sheet.
- SHEET-03 [major] One sheet at a time. Never stack a sheet on a sheet; close the first before opening the next. Misuse: modal opens a second modal on top.
- SHEET-04 [major] A Done/Save button is always paired with Cancel (or Back in multi-step flows) so people can leave without committing.
- SHEET-05 [minor] Do not show Cancel, Done, and Back all at once.
- SHEET-06 [minor] Back moves between steps; it does not dismiss the sheet.
- SHEET-07 [minor] Mobile header layout: Cancel on the leading edge of the top bar, Done on the trailing edge.
- SHEET-08 [minor] Resizable bottom sheets have a visible grabber (also operable by assistive tech) and rest at defined heights (medium about half, large full). Offer the half height for progressive disclosure; composition sheets use full height.
- SHEET-09 [major] Swipe-down (mobile), Esc (desktop) dismiss the sheet; if there are unsaved changes, confirm with an action sheet instead of silently discarding.
- SHEET-10 [minor] Desktop sheets open at a sensible default size for their content; allow resizing when content benefits.
- SHEET-11 [minor] Repeated input-and-observe tasks (find and replace) use a non-modal panel, not a sheet.
- SHEET-12 [minor] On large or spatial displays, center the sheet rather than sliding from the bottom edge, and do not cover nearly the whole parent.
- SHEET-13 [blocker] Web modal semantics: focus moves into the sheet, is trapped while modal, background is inert (`inert` or `aria-modal="true"`), and focus returns to the trigger on close. The sheet has an accessible name.
- SHEET-14 [minor] Non-modal sheets are appropriate only for supplementary tools that act on the parent while it stays usable (formatting palettes).

### Windows
Source: https://developer.apple.com/design/human-interface-guidelines/windows
Web equivalent: browser windows/tabs opened by `target="_blank"` or `window.open`, PWA windows, desktop app windows (Electron), in-page faux windows.

- WIN-01 [major] Layout adapts fluidly to any window size (multitasking, split screen, resizing); no broken layouts at narrow or wide widths.
- WIN-02 [major] Open new windows (or tabs) only when it helps multitasking or preserves context (compose beside inbox). Do not open new windows/tabs by default for ordinary navigation. Misuse: every internal link uses `target="_blank"`.
- WIN-03 [minor] Offer "Open in New Window" as an option (context menu, File menu, middle-click on web links) rather than forcing it.
- WIN-04 [major] Do not build custom window chrome (title bars, traffic lights, close buttons) that imitates system chrome; imperfect copies feel broken.
- WIN-05 [minor] Call windows "windows" in UI copy, not "scenes" or other internal terms.
- WIN-06 [minor] Custom windows reflect active vs. inactive state like system windows do.
- WIN-07 [major] Do not put critical info or actions in a bottom bar of a window; bottoms get hidden off-screen. Keep bottom bars to small status info (item counts, free space).
- WIN-08 [minor] Leading toolbar items must not collide with window controls when windowed on tablets.
- WIN-09 [minor] Choose an initial size that fits the content with little empty space and a shape that suits it (wide for slides, tall for documents); set min and max sizes so the layout never overlaps or becomes unusable.
- WIN-10 [minor] Auxiliary windows are dedicated to one task, do not navigate elsewhere, and have a clear close/done button.

## Selection and input

Group source: https://developer.apple.com/design/human-interface-guidelines/selection-and-input

### Color wells
Source: https://developer.apple.com/design/human-interface-guidelines/color-wells
Web equivalent: `<input type="color">`, swatch button that opens a color picker.

- CWELL-01 [minor] Prefer the platform color picker (`<input type="color">`) over a custom one for familiarity and saved swatches; a custom picker needs a strong reason.
- CWELL-02 [minor] The well shows the currently selected color, highlights while its picker is open, and updates immediately after a choice.
- CWELL-03 [minor] Desktop: support dragging colors between wells and from the picker where practical.
- CWELL-04 [major] The well has a text label and an accessible name that includes the current color value (not just a colored square).

### Combo boxes
Source: https://developer.apple.com/design/human-interface-guidelines/combo-boxes
Web equivalent: `<input list>` + `<datalist>`, ARIA combobox (editable autocomplete with a dropdown of suggestions).

- COMBO-01 [minor] Prefill with a sensible default drawn from the list (not necessarily the first item) rather than leaving it empty.
- COMBO-02 [major] Has a visible introductory label; desktop convention is title case ending in a colon.
- COMBO-03 [minor] The list offers the most likely values; typed custom values are accepted but not silently added to the list.
- COMBO-04 [minor] List items are no wider than the field so they are not truncated.
- COMBO-05 [major] Web: implement the ARIA combobox pattern (arrow keys move through options, Enter selects, Esc closes, `aria-expanded`, `aria-activedescendant`).

### Digit entry views
Source: https://developer.apple.com/design/human-interface-guidelines/digit-entry-views
Web equivalent: PIN / one-time-code inputs (segmented OTP boxes, `inputmode="numeric"`, `autocomplete="one-time-code"`). HIG component is tvOS-only; the principles transfer.

- DIGIT-01 [blocker] Sensitive digits (PINs, passcodes) are masked.
- DIGIT-02 [major] A title and prompt explain why the digits are being requested.
- DIGIT-03 [major] Web extension: numeric keypad via `inputmode="numeric"`, one-time codes autofillable (`autocomplete="one-time-code"`), paste of the whole code works across segmented boxes.

### Image wells
Source: https://developer.apple.com/design/human-interface-guidelines/image-wells
Web equivalent: avatar / logo upload drop zones with preview (file input plus drag-and-drop target).

- IWELL-01 [minor] If an image is required, restore the default/placeholder image when the person clears it.
- IWELL-02 [minor] Support standard copy, paste, delete, and drag-in; standard shortcuts work (Ctrl/Cmd+V pastes an image).
- IWELL-03 [major] Web: the drop zone is also reachable by keyboard via a real file input with a label; drag-and-drop is never the only way.

### Pickers
Source: https://developer.apple.com/design/human-interface-guidelines/pickers
Web equivalent: `<select>`, `<input type="date|time|datetime-local">`, date-picker calendars, scroll-wheel pickers on mobile.

- PICK-01 [minor] Pickers suit medium-to-long lists. Short lists (a handful) use a pop-up/pull-down or segmented control; very long lists use a searchable list or table.
- PICK-02 [major] Values are ordered predictably (alphabetical, numeric, chronological) so hidden values can be anticipated.
- PICK-03 [major] Show the picker in context, near the field being edited (inline, bottom of window, or popover); do not navigate to a separate screen just to pick a value.
- PICK-04 [minor] Minute selection may use coarser intervals that divide 60 evenly (5, 15, 30) when precision is not needed.
- PICK-05 [minor] Use a compact date picker (button that opens a calendar) when space is tight; inline calendar when browsing dates or ranges matters.
- PICK-06 [major] Date and time formats and order follow the user's locale; do not hard-code MM/DD.
- PICK-07 [major] Date entry also accepts typed input (keyboard) where possible; a calendar-only picker for a birth date decades back is a misuse.

### Segmented controls
Source: https://developer.apple.com/design/human-interface-guidelines/segmented-controls
Web equivalent: button groups, toggle button groups, segmented tabs/switchers (List | Grid), radio groups styled as pills.

- SEG-01 [minor] Use for closely related choices affecting one object, state, or view (view mode, alignment, unit).
- SEG-02 [major] Do not mix behaviors: a control is either all selection segments or all momentary action segments. Misuse: [Day] [Week] [Month] [Export].
- SEG-03 [major] Segment count: about 5 to 7 max on wide layouts, about 5 max on phones.
- SEG-04 [minor] Segments are equal width; content similar in size across segments.
- SEG-05 [minor] Use all text or all icons in a control, not a mix.
- SEG-06 [minor] Text labels are nouns or noun phrases in title case; no introductory label needed when segments have text.
- SEG-07 [major] Icon-only segments need a label below, a tooltip, or at least an accessible name per segment.
- SEG-08 [major] Switching between entirely separate app sections uses a tab bar/sidebar, not a segmented control; segmented controls switch closely related subviews. Main-window view switching on desktop uses a tab view.
- SEG-09 [major] The selected segment is obvious through more than color alone and exposed to assistive tech (`aria-pressed`, `aria-checked`, or `aria-selected`).
- SEG-10 [minor] On focus-driven UIs (TV) keep other focusable elements away so focus does not slip off the control.

### Sliders
Source: https://developer.apple.com/design/human-interface-guidelines/sliders
Web equivalent: `<input type="range">`, range sliders, scrubbers, opacity/size controls.

- SLIDER-01 [minor] Custom track/thumb colors and min/max end icons are fine when they communicate meaning (small image icon left, large right).
- SLIDER-02 [major] Minimum on the leading side (left in LTR) and maximum trailing; for vertical sliders minimum at the bottom. Never reverse.
- SLIDER-03 [major] For wide ranges or when exact values matter, pair the slider with a numeric text field (and optionally a stepper). Misuse: slider is the only way to enter a price of 1 to 10,000.
- SLIDER-04 [minor] Give live feedback as the value changes.
- SLIDER-05 [minor] Linear slider for bounded ranges; circular for values that wrap (rotation 0 to 360).
- SLIDER-06 [minor] Introduce with a label (desktop convention: sentence case ending in a colon).
- SLIDER-07 [minor] Tick marks help precision; label only min and max unless the scale is nonlinear; show the current value on hover/drag.
- SLIDER-08 [minor] Do not build a custom slider for system audio volume on mobile; use the platform volume view.
- SLIDER-09 [major] Web: keyboard operable (arrows, Page Up/Down, Home/End) with accessible name and value text (`aria-valuetext` when the number alone is unclear); thumb hit target at least 44 px.
- SLIDER-10 [minor] Prefer horizontal sliders.

### Steppers
Source: https://developer.apple.com/design/human-interface-guidelines/steppers
Web equivalent: quantity inputs with +/- buttons, `<input type="number">` spin buttons.

- STEP-01 [major] Make clear which value a stepper changes; it shows no value itself, so the value is displayed right beside it and labeled.
- STEP-02 [minor] Pair with an editable text field when large jumps are likely (copies to print, quantity of 250).
- STEP-03 [minor] For large ranges, offer accelerated steps (Shift-click = 10x).
- STEP-04 [major] Web: +/- buttons have accessible names ("Increase quantity"), at least 44 px targets, and disable or announce at min/max.

### Text fields
Source: https://developer.apple.com/design/human-interface-guidelines/text-fields
Web equivalent: `<input type="text|email|tel|url|number|password">`, single-line form fields.

- FIELD-01 [minor] Text fields are for short, specific values (name, email). Multi-line or long input uses a text view (`<textarea>`).
- FIELD-02 [blocker] Placeholder text is a hint, not the label. Because it disappears on typing, every field also has a persistent visible label (and programmatic `<label>`). Misuse: login form with only "Email" and "Password" placeholders.
- FIELD-03 [minor] Placeholder content describes the expected input or format ("name@example.com"), not instructions that must be remembered.
- FIELD-04 [blocker] Passwords and other sensitive values use a secure (masked) field (`type="password"`), ideally with a show/hide option.
- FIELD-05 [minor] Field width roughly matches the expected input length (ZIP short, street address long).
- FIELD-06 [minor] Multiple fields: stack vertically, space evenly so labels clearly pair with fields, and use consistent widths for related groups.
- FIELD-07 [major] Tab/focus order follows the logical visual order. Misuse: positive `tabindex` values that jump around the form.
- FIELD-08 [major] Validate at the right moment: format fields (email) when focus leaves; constraints for new usernames/passwords before moving on. Errors say what is wrong and how to fix it, next to the field.
- FIELD-09 [minor] Use number formatting for numeric fields (decimals, currency, percent) and never assume a locale's separators or currency position.
- FIELD-10 [minor] Choose wrap vs. truncation deliberately; show the full value on hover (tooltip) when truncated.
- FIELD-11 [major] Request the right virtual keyboard and autofill: `type`, `inputmode`, and `autocomplete` match the content (email, tel, one-time-code, postal-code). See KEYB-01.
- FIELD-12 [minor] Offer a Clear (x) button at the trailing end of mobile text fields.
- FIELD-13 [minor] Leading end of a field may show an icon indicating purpose; trailing end holds extra functions (clear, reveal password, bookmarks).
- FIELD-14 [minor] On TV, watch, and other low-input contexts, minimize typing; offer choices instead of free text.
- FIELD-15 [minor] Pair free text with predefined choices via a combo box when appropriate.

### Toggles (switches, checkboxes, radio buttons)
Source: https://developer.apple.com/design/human-interface-guidelines/toggles
Web equivalent: switch components (`role="switch"`), `<input type="checkbox">`, `<input type="radio">` groups, toggle buttons (`aria-pressed`).

- TOGGLE-01 [blocker] A toggle sets a state between two opposing values; it never triggers a one-off action. Misuse: a switch labeled "Send report" or "Delete cache" that performs an action and springs back. Use a button.
- TOGGLE-02 [major] For choosing among a list of items, use a pop-up/select or radio group, not a toggle.
- TOGGLE-03 [major] Make clear what the toggle controls (row label or adjacent label); the label names the setting, not the action ("Wi-Fi", not "Turn on Wi-Fi").
- TOGGLE-04 [major] On/off states differ by more than color (fill, knob position, checkmark, dot). Do not rely on color alone; ensure the on color contrasts with off.
- TOGGLE-05 [minor] Mobile: switches belong in list rows (settings-style). Outside lists, use a toggle button with an icon and a highlighted background for the on state.
- TOGGLE-06 [minor] Do not recolor the switch unless needed; any custom color must contrast with the off appearance.
- TOGGLE-07 [minor] Desktop: switches, checkboxes, radios go in the content body, not in toolbars or status bars.
- TOGGLE-08 [minor] Use a switch for emphasized settings that control a lot (a whole feature group); checkboxes for ordinary settings. Do not swap existing checkboxes for switches.
- TOGGLE-09 [minor] Hierarchical settings use checkboxes aligned on the leading edge with indentation for dependents.
- TOGGLE-10 [major] A parent checkbox controlling children shows a mixed (dash) state when children differ (`indeterminate` on web).
- TOGGLE-11 [major] More than 2 mutually exclusive options use radio buttons (one label each), not multiple checkboxes. Multiple selection uses checkboxes, not radios.
- TOGGLE-12 [minor] Radio groups: about 2 to 5 options; beyond about 5 use a pop-up/select.
- TOGGLE-13 [minor] A single on/off option is a checkbox, not a lone radio button. Use a labeled radio pair only when a checkbox cannot express the opposing states.
- TOGGLE-14 [minor] Horizontal radio buttons use consistent spacing based on the longest label.
- TOGGLE-15 [minor] Introduce a checkbox group with a label when their relationship is unclear, aligned to the first item's baseline.
- TOGGLE-16 [major] Toggle changes apply immediately in settings contexts (no separate Save for a switch); if a Save step is required, a checkbox is the better control.
- TOGGLE-17 [major] Web: custom switches expose `role="switch"` with `aria-checked`, are focusable and operable with Space, and the label is clickable.

### Virtual keyboards
Source: https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards
Web equivalent: mobile on-screen keyboards driven by `type`, `inputmode`, `autocomplete`, and `enterkeyhint`; custom input UIs (numeric keypads, emoji pickers).

- KEYB-01 [major] The keyboard matches the content: email gets `type="email"`, phone `type="tel"`, URL `type="url"`, integers `inputmode="numeric"`, decimals `inputmode="decimal"`, search `type="search"`. Misuse: a quantity field that opens the full alphabetic keyboard.
- KEYB-02 [minor] Set semantic content type (`autocomplete` tokens) so the system can autofill and refine suggestions.
- KEYB-03 [minor] Customize the Return key label when it clarifies the action (`enterkeyhint="search|send|next|done"`).
- KEYB-04 [minor] Custom input views only when clearly better than the system keyboard and the benefit is obvious; play standard key click feedback.
- KEYB-05 [minor] Custom keyboards offer an obvious way to switch keyboards and do not duplicate system keys (globe, dictation); put tutorials in the app, not in the keyboard.
- KEYB-06 [major] Layout accommodates the keyboard: the focused field and its submit button remain visible when the keyboard appears (use visual viewport / keyboard insets; no fixed footers covering inputs).
- KEYB-07 [minor] Accessory bars above the keyboard hold only controls relevant to the current task.

## Status

Group source: https://developer.apple.com/design/human-interface-guidelines/status

### Gauges
Source: https://developer.apple.com/design/human-interface-guidelines/gauges
Web equivalent: `<meter>`, radial/linear gauges, capacity bars (storage used), level indicators.

- GAUGE-01 [major] A gauge shows a value within a known range; use `<meter>` semantics, not `<progress>` (progress is task completion).
- GAUGE-02 [major] Provide concise labels for the current value and both range endpoints; these are what assistive tech reads.
- GAUGE-03 [minor] A gradient fill can reinforce meaning (hot to cold), but must not be the only indicator (see CHARTV-15).
- GAUGE-04 [minor] Discrete segmented capacity indicators fill whole segments only; for large ranges use a continuous bar since segments get too small.
- GAUGE-05 [minor] Changing fill color at thresholds (low, critical) is fine; keep the default calm color for normal ranges and pair color with text.

### Progress indicators
Source: https://developer.apple.com/design/human-interface-guidelines/progress-indicators
Web equivalent: `<progress>`, progress bars, spinners/loaders, skeleton screens, pull-to-refresh.

- PROG-01 [major] Show an indicator for any operation that is not instant so the app never looks frozen; remove it when done.
- PROG-02 [major] Prefer determinate (percentage/bar) when duration is knowable; switch an indeterminate indicator to determinate as soon as it becomes knowable.
- PROG-03 [major] Report advancement honestly and at an even pace. Misuse: jumping to 90% instantly and sitting there for minutes.
- PROG-04 [major] Keep it moving; a static indicator reads as a hang. If the process stalls, say so and what to do.
- PROG-05 [minor] Do not morph a spinner into a bar (or vice versa); different shapes and sizes jar.
- PROG-06 [minor] Optional description is specific and short; avoid vague words like "Loading..." or "Authenticating..." that add nothing.
- PROG-07 [minor] Keep indicators in a consistent location.
- PROG-08 [major] Long operations offer Cancel when stopping has no side effects; add Pause when canceling would lose partial progress.
- PROG-09 [minor] If canceling loses work, confirm with an alert offering to continue or cancel.
- PROG-10 [minor] Pull-to-refresh supplements automatic periodic refresh; never make people refresh manually to see fresh data.
- PROG-11 [minor] A refresh control title, if any, gives useful info (last updated time), not instructions on how to pull.
- PROG-12 [minor] Spinners suit background tasks and small spaces (in a field, next to a button) and usually need no label.
- PROG-13 [major] Web: progress exposed to assistive tech (`<progress>` or `role="progressbar"` with `aria-valuenow`; `aria-busy` on loading regions); spinners have an accessible name.

### Rating indicators
Source: https://developer.apple.com/design/human-interface-guidelines/rating-indicators
Web equivalent: star ratings (display and input), review score widgets.

- RATEV-01 [minor] Ratings display whole symbols only (round the value) and use fixed spacing that does not stretch to fill width. (Displaying averages with half stars is common on web; keep the numeric value visible alongside.)
- RATEV-02 [minor] Let people change a rating inline in the list, without going to a separate edit screen.
- RATEV-03 [minor] Stars are the recognized symbol; a custom symbol must clearly read as a rating scale.
- RATEV-04 [major] Web: rating inputs are keyboard operable (radio group pattern) with an accessible name like "4 of 5 stars"; display-only ratings expose the value as text.

## System experiences

Group source: https://developer.apple.com/design/human-interface-guidelines/system-experiences

### Controls (system controls: Control Center, Lock Screen, Action button)
Source: https://developer.apple.com/design/human-interface-guidelines/controls
Web equivalent: none directly. Closest analogs: PWA app shortcuts, quick-action tiles in a dashboard, browser extension toolbar toggles. Audit only for native iOS/macOS apps.

- SYSCTL-01 [minor] Offer controls only for actions that are valuable without opening the app.
- SYSCTL-02 [major] Control state stays accurate: update on interaction, on completion, and remotely; show when an action is still in progress.
- SYSCTL-03 [major] The symbol alone must convey the action (title/value may be hidden); toggles provide distinct on and off symbols.
- SYSCTL-04 [minor] Animate symbol between states; animate continuously during a timed action and stop when done.
- SYSCTL-05 [minor] Tint fits the brand; it colors the on state.
- SYSCTL-06 [minor] If configuration is needed (which light), prompt on first add.
- SYSCTL-07 [minor] Action button hint text starts with a verb.
- SYSCTL-08 [minor] Provide placeholder title/value when the real ones are situational.
- SYSCTL-09 [blocker] Redact sensitive title/value on a locked device; require authentication for security-affecting actions (unlock door, start car).
- SYSCTL-10 [minor] Locked-device camera capture uses the same camera UI as the app.

### Notifications
Source: https://developer.apple.com/design/human-interface-guidelines/notifications
Web equivalent: Web Push / Notifications API, email and push messages, in-app notification centers, badge counts (favicon/app badge, `navigator.setAppBadge`).

- NOTIFV-01 [major] Ask permission in context, after the value is clear; never request notification permission on first page load (consent is required before sending).
- NOTIFV-02 [minor] Notifications are concise, timely, high-value, glanceable.
- NOTIFV-03 [major] Do not send repeats about the same thing, even if unanswered.
- NOTIFV-04 [minor] Do not use notifications to instruct people to go do a task in the app; offer an inline action or nothing.
- NOTIFV-05 [major] Errors from the current task are shown in the app (alert/inline), not as a notification.
- NOTIFV-06 [minor] While the app is in the foreground, update the view or badge quietly instead of firing a system notification.
- NOTIFV-07 [blocker] No sensitive or confidential data in notification text (codes in full, medical, financial details), since others may see the screen.
- NOTIFV-08 [minor] Title: short, informative (headline, event name, subject), title case, no ending punctuation; if only a generic title is possible ("New Document"), omit it and let the app name show.
- NOTIFV-09 [minor] Body: complete sentences, sentence case, proper punctuation; do not pre-truncate.
- NOTIFV-10 [minor] Provide a generic preview-hidden body ("New comment", "Shipment") that hints without revealing content.
- NOTIFV-11 [minor] Do not repeat the app name or icon in the content; the system shows it.
- NOTIFV-12 [minor] Sound is optional, short, distinctive; never the only carrier of important information.
- NOTIFV-13 [minor] Up to 4 action buttons; each a short title-case result ("Snooze", "Mark as Read"); no app names; plan for localization length.
- NOTIFV-14 [minor] No action that merely opens the app (tapping the notification already does).
- NOTIFV-15 [major] Prefer nondestructive actions; any destructive one is marked destructive and has enough context to avoid accidents.
- NOTIFV-16 [minor] Order actions with the most common nondestructive one first (double-tap / default response picks the first nondestructive action).
- NOTIFV-17 [major] Badges show only the count of unread notifications, never scores, dates, prices, or other numbers.
- NOTIFV-18 [major] Badges are not the only route to essential info; make it findable on open. Clear/update the badge as soon as items are read.
- NOTIFV-19 [minor] Do not fake a badge with a custom red dot/number that mimics the system badge (people who disabled badges will be annoyed).

### Status bars
Source: https://developer.apple.com/design/human-interface-guidelines/status-bars
Web equivalent: the OS status bar over a full-bleed mobile web app/PWA (safe-area insets, `theme-color`, `viewport-fit=cover`).

- STATBAR-01 [major] Keep status bar text legible over content (blur/scrim behind it); do not place controls beneath it that look tappable. Web: respect `env(safe-area-inset-top)` so headers and buttons are not drawn under the status bar or notch.
- STATBAR-02 [minor] Hide the status bar only temporarily for immersive full-screen media.
- STATBAR-03 [minor] Never hide it permanently; a simple, discoverable gesture (single tap) brings it back.

## Platform-only components

Native Apple system surfaces with no web equivalent. Audit only when reviewing a native Apple app (or a web page that imitates one of these). One-line essentials each.

- Activity rings (https://developer.apple.com/design/human-interface-guidelines/activity-rings): only for Move/Exercise/Stand data of one identified person; never recolor, restyle, reuse for other metrics, decorate, or use in branding/icons; always on black with a clear margin. Misuse on web: a fitness site copying the three-ring visual for unrelated stats. [major]
- App Shortcuts (https://developer.apple.com/design/human-interface-guidelines/app-shortcuts): expose the most common tasks; short, natural, memorable phrases with at most one optional parameter; ask for missing info; full info in spoken dialog for audio-only devices; surface them with in-app tips; write "App Shortcuts" and "Shortcuts" in title case, individual "shortcuts" lowercase. [minor]
- Complications (https://developer.apple.com/design/human-interface-guidelines/complications): glanceable, always-current data; support many families; distinct deep link per complication; hide sensitive data (always-on display); must read correctly in tinted mode (no color-only meaning); line widths 2 pt or more; provide placeholder images. [minor]
- Dock menus (https://developer.apple.com/design/human-interface-guidelines/dock-menus): few high-value items (open windows, top actions); every item also available elsewhere (menu bar or UI). [minor]
- Home Screen quick actions (https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions): at least one useful action; short titles stating the result ("New Message"); standard monochrome symbol icons, never emoji; dynamic actions must not change unpredictably. Web analog: PWA manifest `shortcuts`. [minor]
- Live Activities (https://developer.apple.com/design/human-interface-guidelines/live-activities): only for tasks with a clear start and end, up to 8 hours; glanceable essentials; no ads or promotions; no sensitive data on the Lock Screen; medium-or-heavier legible text; logo without container, not the full app icon; support light and dark. [major for ads/sensitive data, else minor]
- Ornaments (https://developer.apple.com/design/human-interface-guidelines/ornaments, visionOS): frequently needed controls in a consistent spot attached to a window; usually keep visible; no wider than the window; limit the count; borderless buttons; use system toolbars/tab bars instead of custom ornaments when possible. [minor]
- Snippets (https://developer.apple.com/design/human-interface-guidelines/snippets): Siri/Shortcuts result or confirmation views; concise, max 400 pt tall; legible in light and dark; confirmation button label names the action (not "OK"); convey purpose visually without relying on dialog text. [minor]
- Top Shelf (https://developer.apple.com/design/human-interface-guidelines/top-shelf, tvOS): feature new and personalized content, not ads or prices or already-watched items; static fallback image must not look interactive; scrolling banners use 3 to 8 images with text baked into the image. [minor]
- Watch faces (https://developer.apple.com/design/human-interface-guidelines/watch-faces): share curated faces that showcase your complications, show a preview, cover all devices, and offer a compatible alternative when a face is unsupported. [minor]
- Widgets (https://developer.apple.com/design/human-interface-guidelines/widgets): one simple, timely idea tied to the app's main purpose; meaningful content and deep links, not a copy of the app icon; must work in full-color, tinted, and clear/vibrant rendering modes (no color-only meaning); adapt to every supported size and context. Web analog: dashboard cards / OS widgets via PWA. [minor]
- Controls (system Control Center/Lock Screen/Action button) are covered above under System experiences (SYSCTL-*).
