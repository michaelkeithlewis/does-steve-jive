# Platforms and inputs: audit reference

Distilled from Apple's Human Interface Guidelines (platform pages, input pages, and selected technology pages). Paraphrased for auditing; Apple's pages are the authority. Source URLs follow the pattern `https://developer.apple.com/design/human-interface-guidelines/<slug>` (slugs: designing-for-ios, designing-for-ipados, designing-for-macos, designing-for-watchos, designing-for-tvos, designing-for-visionos, designing-for-games, designing-for-iphone-duo, gestures, keyboards, pointing-devices, focus-and-selection, apple-pencil-and-scribble, game-controls, remotes, digital-crown, eyes, voiceover, web-views, mac-catalyst, sign-in-with-apple, apple-pay, apple-in-app-purchase, managing-accounts, privacy, generative-ai, machine-learning, maps, icloud, siri).

Units are Apple points (pt). For websites, read `web-translation.md` first: it maps pt to CSS px and says which rules do not apply.

Severity defaults (the auditor may raise or lower with evidence):
- [blocker] people cannot complete a core task, or the product breaks a hard platform or brand requirement.
- [major] clearly off-platform, inaccessible for a group of people, or likely to cause errors.
- [minor] polish, convention drift, or a missed opportunity.

## 1. Cross-platform numbers

| Platform | Default text | Min text | Default target | Min target | Typical viewing distance | Default input |
|---|---|---|---|---|---|---|
| iOS | 17 pt | 11 pt | 44x44 pt | 28x28 pt | 1 to 2 ft | Touch |
| iPadOS | 17 pt | 11 pt | 44x44 pt | 28x28 pt | within about 3 ft | Touch (plus keyboard, pointer, Pencil) |
| macOS | 13 pt | 10 pt | 28x28 pt | 20x20 pt | desk | Keyboard plus mouse or trackpad |
| tvOS | 29 pt | 23 pt | 66x66 pt | 56x56 pt | 8 ft or more | Siri Remote |
| visionOS | 17 pt | 12 pt | 60x60 pt | 28x28 pt | content at 1 m or more | Eyes plus hands |
| watchOS | 16 pt | 12 pt | 44x44 pt | 28x28 pt | under 1 ft | Touch plus Digital Crown |

Other fixed numbers:
- Contrast: text up to 17 pt needs 4.5:1; text 18 pt and larger, or bold text at any size, needs 3:1. Check both light and dark appearances.
- Text enlargement: support at least 200% (140% on watchOS).
- Spacing around controls: about 12 pt around bezeled elements, about 24 pt around elements with no bezel (also the iPadOS pointer hit-region guidance).
- tvOS safe area: inset primary content 60 pt top and bottom, 80 pt left and right.
- visionOS eye targeting: at least 16 pt clear margin around each interactive item, or item centers at least 60 pt apart.
- Games: initial download to first play 30 minutes or less; layouts must work at 16:10, 19.5:9, and 4:3.
- Mac Catalyst iPad idiom renders at 77% (17 pt iPad body becomes 13 pt on Mac).

## 2. Platforms

### iOS (IOS)
What people expect: a medium, high-resolution screen held in one or two hands, rotated freely, viewed from a foot or two. Input is Multi-Touch, the virtual keyboard, and voice. Sessions run from a one-minute check to an hour of reading or play, with constant app switching. System touchpoints: widgets, Home Screen quick actions, Spotlight, Shortcuts, share (activity) sheets.

- IOS-01 [major] Screen shows a small number of controls focused on the primary task; secondary actions sit one or two interactions away, not crowded onto the main view.
- IOS-02 [major] Layout adapts to orientation changes without clipping or broken layout (a game may lock orientation but must still fill the screen).
- IOS-03 [major] Dark Mode is supported and every screen stays legible and on-brand in both appearances.
- IOS-04 [major] Text follows Dynamic Type; at the largest accessibility sizes nothing clips, overlaps, or truncates essential words.
- IOS-05 [major] Frequently used controls sit in the comfortable middle and lower part of the screen, not only in top corners.
- IOS-06 [major] Hierarchical navigation offers a visible Back control and also honors the swipe-from-leading-edge back gesture.
- IOS-07 [minor] Common per-row actions in lists are available by swiping the row (with a visible alternative).
- IOS-08 [blocker] Tap targets are at least 44x44 pt; nothing interactive is smaller than 28x28 pt.
- IOS-09 [minor] No text smaller than 11 pt; body copy near the 17 pt default.
- IOS-10 [major] Content and controls stay inside the safe area: clear of the Dynamic Island or notch, rounded corners, status bar, and Home indicator.
- IOS-11 [minor] Where the device can supply data (location, payment, biometric sign-in, contacts), the app uses it with permission instead of making people type it.
- IOS-12 [major] System gestures keep their meaning: three-finger swipe left/right is undo/redo, three-finger pinch in/out is copy/paste, shake is undo/redo.

#### iPhone Duo (DUO)
What people expect: a folding iPhone with an outer and an inner display, held like a book, set flat, or stood on edge. It is still an iPhone, so every IOS rule applies. On the outer display (and the inner display in landscape) the system places toolbars, tab bars, and the status area along the side.

- DUO-01 [major] UI resizes through size classes, margins, and safe-area insets; no fixed widths or logic tied to one display.
- DUO-02 [major] Same features and state on both displays and in every pose; the inner display may add one level of hierarchy (list plus detail) but never removes controls.
- DUO-03 [major] Content and controls avoid reserved regions: the always-present outer camera, the inner camera while active, and the fold when the device is partly closed.
- DUO-04 [minor] Grids use an even number of columns so the fold splits them cleanly.
- DUO-05 [minor] Folding causes small adjustments, not wholesale rearrangement of controls.
- DUO-06 [major] Vertical bar placement is not overridden; along the vertical axis, Back or Close comes first at the top, then prominent actions like Done.
- DUO-07 [minor] Each non-text toolbar item has both a title and a symbol; text-only buttons are rare.
- DUO-08 [minor] App-specific overflow actions live in the system overflow menu; the ellipsis symbol is used only for overflow.
- DUO-09 [minor] Controls stay near the content they act on (list controls above the list pane, not moved to the side bar).
- DUO-10 [major] Games fill the screen in every pose; change aspect ratio rather than letterbox, and fill any unavoidable bars with artwork.

### iPadOS (IPAD)
What people expect: a large screen held, propped, or on a stand within about 3 ft. People mix touch, hardware keyboard, trackpad or mouse, Apple Pencil, and voice in one session. They run apps side by side, drag content between them, and work for hours.

- IPAD-01 [major] The large canvas is used: not a stretched iPhone layout; hierarchical content uses a sidebar or split view.
- IPAD-02 [major] Modal sheets and full-screen transitions are kept to a minimum.
- IPAD-03 [major] The app works at every multitasking width (Split View, Slide Over, Stage Manager windows) without lost features.
- IPAD-04 [major] A hardware keyboard drives the main commands through shortcuts, and they appear in the overlay shown when Command is held.
- IPAD-05 [major] Pointer input works everywhere touch does, with system pointer effects (see PTR).
- IPAD-06 [major] If the app supports Apple Pencil, its controls also respond to Pencil (see PENCIL).
- IPAD-07 [minor] Content can be dragged in and out of the app where that makes sense.
- IPAD-08 [minor] Content size and density suit the viewing distance and input in use; targets stay at 44 pt.
- IPAD-09 [major] Dark Mode, Dynamic Type, and both orientations supported (as IOS-02 to IOS-04).
- IPAD-10 [minor] Keyboard focus follows the focus-group model: Tab moves between groups (sidebar, list, grid), arrow keys move within a group; buttons, switches, and segmented controls are left to Full Keyboard Access rather than custom key handling.

### macOS (MAC)
What people expect: large (often multiple) displays at a desk, a keyboard and a precise pointer used together, sessions from minutes to hours, many apps open, smooth active/inactive window changes. System touchpoints: the menu bar, file management, full screen, Dock menus. Some Macs have touch displays, used for brief, deliberate taps.

- MAC-01 [blocker] Every command is reachable from the menu bar in the expected menus (app menu, File, Edit, View, Window, Help).
- MAC-02 [major] Windows can be resized, moved, minimized, hidden, and (where suitable) made full screen; layout reflows at small and large sizes.
- MAC-03 [major] Standard keyboard shortcuts behave as expected (see section 3.2).
- MAC-04 [major] The whole app is operable from the keyboard alone.
- MAC-05 [major] Large screens show more content with fewer nested levels and less modality, at a density that does not strain the eyes.
- MAC-06 [minor] Precise selection and editing are supported (pixel-level selection, nudging with arrow keys).
- MAC-07 [major] Objects offer context menus on secondary click with relevant actions.
- MAC-08 [major] Controls default to 28x28 pt and are never under 20x20 pt; UI text defaults to 13 pt and is never under 10 pt.
- MAC-09 [minor] People can personalize: customizable toolbar, configurable window panes, system accent color and font choices respected.
- MAC-10 [major] On touch-display Macs, control size and layout do not change when touch is used; tap targets extend beyond the visual bounds instead.
- MAC-11 [minor] Small or dense controls may offer a temporary touch-sized expanded variant that stays briefly after the finger lifts.
- MAC-12 [major] Touch is never the only way to reach a feature; pointer-only interactions (modifier-drag, hover-revealed menus) have touch equivalents.
- MAC-13 [major] Hover-revealed controls that matter appear when their area is tapped on touch, hide again after use or a few seconds, keep the current selection, and are also in a context menu. Do not leave them permanently visible just for touch; tooltips need no touch path.
- MAC-14 [minor] In a sidebar, tapping a header or row reveals its hidden controls without activating them on that first tap; in a tabbed window, a tap reveals the selected tab's close button until the pointer is used again.
- MAC-15 [major] Systemwide trackpad gestures (Mission Control, App Exposé, swipe between full-screen apps, Notification Center, Launchpad pinch, show desktop spread) are not redefined.

Mac Catalyst (iPad app brought to Mac):
- MAC-16 [major] The iPad layout is not simply shown in a window: a tab bar becomes a sidebar (or a segmented control for flat structures), and top-level destinations also appear in the View menu.
- MAC-17 [major] Controls move to the window toolbar at the top (top-down flow); buttons parked on side or bottom edges for thumb reach are relocated; inspectors sit beside content instead of in popovers.
- MAC-18 [minor] Paging offers Next and Previous buttons, not only swipes.
- MAC-19 [minor] Text-heavy or detailed apps use the Mac idiom (100% rendering) rather than the 77% scaled iPad idiom, with font sizes adjusted.
- MAC-20 [minor] The app has a Mac-style icon, multiple windows, and context menus on every object.

### watchOS (WATCH)
What people expect: a glance at the wrist, under a minute per interaction, often while moving. The Digital Crown is the main navigation input. Complications, notifications, and Smart Stack widgets are used more than the app itself. Always On shows info with the wrist down.

- WATCH-01 [major] Interactions are glanceable and single-screen; the key task takes a tap or two.
- WATCH-02 [major] Navigation hierarchy is shallow; lists, vertical tab pages, and scroll views move vertically with the Digital Crown.
- WATCH-03 [major] Anything the Crown does can also be done by touch.
- WATCH-04 [major] Turning the Crown gives visible feedback, and value changes track rotation speed so precise selection is possible.
- WATCH-05 [minor] Default Crown haptic detents are kept unless they clash with the animation; tables with very uneven row heights use linear detents.
- WATCH-06 [blocker] Nothing depends on pressing the Crown (reserved by the system).
- WATCH-07 [major] The app works independently of iPhone.
- WATCH-08 [major] Complications and notifications carry timely, actionable information.
- WATCH-09 [major] Double tap: a primary action is set only in non-scrolling views and is the most-used control; views with lists, scroll views, or vertical tabs set none.
- WATCH-10 [major] No custom gestures that collide with system edge swipes.
- WATCH-11 [minor] Text 16 pt default and 12 pt minimum; targets 44 pt default and 28 pt minimum.
- WATCH-12 [minor] Always On state still conveys useful information.
- WATCH-13 [minor] Maps are static snapshots that fit the screen without scrolling and show the smallest region that includes all points of interest.

### tvOS (TV)
What people expect: a huge screen across the room (8 ft or more), a Siri Remote or game controller, long immersive sessions, picture in picture, shared household use. Navigation is by focus, not a pointer.

- TV-01 [blocker] Every interactive element can receive focus by directional swipes or arrow keys.
- TV-02 [major] Focus is always visible (lift, scale, parallax); assets are supplied at the enlarged focused size and neighbors are not crowded when an item scales.
- TV-03 [minor] Items show five distinct states: unfocused, focused, highlighted (being pressed), selected, unavailable.
- TV-04 [major] No free-moving pointer for menus and UI (allowed only inside gameplay, and then highly visible).
- TV-05 [major] Back opens the parent screen; at the top level it exits to the Home Screen. During gameplay Back opens a pause menu, and Back again resumes.
- TV-06 [major] Play/Pause plays, pauses, and resumes media.
- TV-07 [major] Press commits; tap is only for navigation or extra info; stray taps are ignored during live video.
- TV-08 [major] Swipe direction and focus movement always agree.
- TV-09 [major] Primary content stays 60 pt from top and bottom, 80 pt from sides.
- TV-10 [major] Text 29 pt default, 23 pt minimum; targets 66 pt default, 56 pt minimum.
- TV-11 [major] Sign-in is rare and easy: done on another device or with a code; shared sign-in and automatic profile switching; no profile picker every time a user changes.
- TV-12 [minor] Data entry minimized; email fields use the email keyboard with recent addresses.
- TV-13 [minor] In full-screen content, gestures act on the content, not on focus.
- TV-14 [minor] Live-TV apps with a program guide: guide/browse buttons open it, page up/down pages within it, and the same buttons change channel during playback.
- TV-15 [minor] Edge-to-edge artwork and legible type from across the room.

### visionOS (VISION)
What people expect: apps in an infinite space, starting in the Shared Space beside other apps, optionally moving to a Full Space. People look at an element and pinch to activate it (indirect), or touch it (direct). Comfort is paramount; content comes to the person, who stays at rest. The Digital Crown belongs to the system (volume, immersion, recenter, accessibility, Home).

- VISION-01 [major] Each moment uses the least immersion that serves it; routine tasks live in standard windows.
- VISION-02 [blocker] Needed content sits inside the field of view; people do not have to turn their head or move to use it.
- VISION-03 [major] Motion is gentle: nothing too fast, jarring, or lacking a stationary frame of reference; peripheral motion kept low.
- VISION-04 [major] All UI works with indirect gestures with hands resting in the lap; direct touch is optional and limited to nearby, brief interactions.
- VISION-05 [major] Targets 60x60 pt by default, 28 pt minimum, with 16 pt margins or 60 pt center spacing.
- VISION-06 [major] Interactive elements have rounded shapes; composite components (image plus label) define one hover region covering both.
- VISION-07 [major] Content meant for sustained reading sits at least 1 m away.
- VISION-08 [minor] No repeating pattern or texture filling the field of view.
- VISION-09 [major] Content is not anchored to the hands or wrists; custom gestures avoid the hand-roll motion reserved for system overlays.
- VISION-10 [major] Custom gestures need a Full Space and hand-data permission, must not require a specific hand, and have a lower-effort alternative.
- VISION-11 [major] No experience requires particular body movement or posture without an alternative.
- VISION-12 [minor] Custom hover effects are rare, use the right delay (none for subtle cues, short for expansion, long for tooltips), and keep at least one primary view unchanged.
- VISION-13 [minor] Text is 2D and faces the viewer (billboarded labels); 17 pt default, 12 pt minimum.
- VISION-14 [major] With VoiceOver on, custom gestures do not receive hand input by default, so every custom-gesture action has an accessible path.
- VISION-15 [minor] Keyboard shortcut titles stand alone (they appear in a flat list without submenu context).
- VISION-16 [major] App does not rely on the Digital Crown; it is reserved for system functions.

### Games (GAME)
What people expect: play right away, great defaults, the platform's usual input, and readable text on every screen.

- GAME-01 [major] Playable as soon as installation finishes; the initial download takes 30 minutes or less and the rest streams in the background.
- GAME-02 [major] Defaults come from the device: resolution, paired controllers detected automatically, system accessibility settings honored.
- GAME-03 [minor] Onboarding is taught through play; any written tutorial is an optional reference.
- GAME-04 [major] Permission requests (hand tracking, sensors) appear at the moment they are needed; rating prompts only after meaningful play.
- GAME-05 [major] Text meets the per-platform default and minimum sizes (section 1) with good contrast.
- GAME-06 [major] Buttons meet the per-platform default and minimum sizes (section 1).
- GAME-07 [major] HUD and in-game menus respect safe areas and stay legible and usable at 16:10, 19.5:9, and 4:3, and in both orientations on iPhone and iPad if supported.
- GAME-08 [minor] Resolution-independent or device-matched art; vector art in visionOS.
- GAME-09 [minor] Full-screen play supported (Full Space in visionOS).
- GAME-10 [blocker] The platform's default input works: touch on iPhone and iPad, keyboard plus mouse or trackpad on Mac, remote on Apple TV, eyes plus hands on Vision Pro. A controller is an option, not a requirement (tvOS and visionOS may require one, then must detect its absence and prompt politely).
- GAME-11 [major] Touch controls: frequent buttons at least 44x44 pt, less important ones (menus) at least 28x28 pt; clear of the Home indicator and Dynamic Island; main buttons near the thumbs; menus at the top.
- GAME-12 [major] Movement on the left side, camera on the right; movement thumbstick appears where the thumb lands; camera pans by direct touch.
- GAME-13 [major] Virtual buttons show a press state visible around the finger, ideally with sound and haptics.
- GAME-14 [minor] Virtual button art depicts the action, not controller labels like A, X, or R1; irrelevant controls hide; multi-button chords are collapsed into one control.
- GAME-15 [major] Outside gameplay, controller buttons follow the UI mapping in section 3.7.
- GAME-16 [major] On-screen glyphs match the connected controller's own labels and colors (and the active player's controller in multiplayer); symbols preferred over text.
- GAME-17 [major] Key bindings are remappable; single-key commands preferred; related commands sit near WASD; Command preferred over Control on Apple keyboards; Command-Q quits.
- GAME-18 [major] Players can adjust text size, control mapping, motion intensity, and sound balance; cutscenes have subtitles; color is never the only signal.
- GAME-19 [minor] Avatar and identity options cover a wide range of people; no stereotyped characters.
- GAME-20 [minor] Game Center, cross-device saves (GameSave or iCloud), haptics, and Spatial Audio where they fit.
- GAME-21 [minor] visionOS spatial controllers mirror hands: look plus trigger acts indirectly, reach plus trigger acts directly.

## 3. Inputs

### 3.1 Gestures (GEST)

Standard gestures (every platform supports these; their meaning must not change):

| Gesture | Expected action |
|---|---|
| Tap | Activate a control, select an item |
| Swipe | Reveal actions or controls, dismiss a view, scroll |
| Drag | Move an element |
| Touch (or pinch) and hold | Reveal extra controls or a context menu |
| Double tap | Zoom in, or out if zoomed; open an item on a touch-display Mac; primary action on recent Apple Watch models |
| Zoom (pinch) | Zoom or magnify (not watchOS) |
| Rotate | Rotate the selected item (not watchOS) |

iOS and iPadOS extras: three-finger swipe left = undo, right = redo; three-finger pinch in = copy, out = paste; four-finger swipe = switch apps (iPadOS); shake = undo/redo.

Mac, trackpad vs touch display: select = click / tap; open = double click / double tap; scroll = two-finger slide / one-finger slide; zoom = pinch / pinch; rotate = two fingers circling (both); context menu = secondary click / touch and hold; drag = click-drag / touch, hold, then drag.

visionOS direct gestures: touch = select; touch and hold = context menu; touch and drag = move; double touch = preview or select a word; swipe = reveal, dismiss, scroll; two-hand pinch and pull apart or together = zoom; two-hand pinch and circle = rotate.

- GEST-01 [blocker] Every gesture-only action has an alternative path (visible control, menu, keyboard, voice, Switch Control).
- GEST-02 [major] Familiar gestures keep their familiar meaning; no app-unique action bound to tap or swipe, and no custom gesture for a standard job like scrolling or activating a button.
- GEST-03 [major] Gestures respond immediately and show progress, so people can predict the result and see how far to go.
- GEST-04 [major] When a gesture is unavailable the UI says so (locked state shown, disabled controls visibly distinct).
- GEST-05 [major] Custom gestures exist only for frequent specialized tasks and are discoverable, easy to perform, distinct from other gestures, and never the sole way to do something important.
- GEST-06 [major] Shortcut gestures supplement visible controls rather than replace them (edge swipe back plus a Back button).
- GEST-07 [blocker] No custom gesture collides with system gestures: screen-edge swipes on iPhone and iPad, four-finger app switching, watchOS edge swipes, visionOS palm-up and hand-roll overlays, systemwide Mac trackpad gestures.
- GEST-08 [minor] Simultaneous gesture recognition only where it helps (multiple game controls at once).
- GEST-09 [major] On touch-display Macs, custom gestures work with both touch and trackpad and match gestures the app already has on iPhone, iPad, or trackpad.

### 3.2 Keyboards (KEY)

- KEY-01 [major] Everything is reachable and operable with the keyboard alone (Full Keyboard Access on iOS, iPadOS, macOS, visionOS).
- KEY-02 [major] Standard shortcuts (table below) do what people expect; one is reassigned only when its standard action cannot exist in the app (Command-I as Get Info in an app with no text styling).
- KEY-03 [minor] Custom shortcuts cover only the most frequent app-specific commands.
- KEY-04 [minor] Modifier choice: Command is the main modifier, Shift a secondary that relates to a sibling shortcut, Option rare and for power features, Control avoided (the system uses it heavily).
- KEY-05 [minor] Multiple modifiers are listed in the order Control, Option, Shift, Command (symbols ⌃ ⌥ ⇧ ⌘).
- KEY-06 [minor] For a key's upper character, show that character (Command-?) instead of Shift plus the lower one (Shift-Command-/).
- KEY-07 [major] A modifier is never added to an existing shortcut to create an unrelated command (Shift-Command-Z must relate to undo and redo).
- KEY-08 [minor] Extra modifiers are used only with letters, since punctuation positions and Option combinations vary by layout (French Option-5 types "{").
- KEY-09 [minor] Modifier conventions hold: Command-drag moves items as a group, Shift-resize keeps aspect ratio, Option-drag duplicates (same result by touch or pointer), held arrow keys nudge by the smallest unit.
- KEY-10 [minor] Shortcuts are left to the system to localize and to mirror in right-to-left layouts.
- KEY-11 [minor] On iPad, custom key navigation is not added for buttons, switches, or segmented controls; focus support targets text fields, lists, sidebars, and collections.
- KEY-12 [major] Esc and Command-Period cancel the current operation or dismiss the current transient UI.

Standard app shortcuts (people expect these; do not repurpose):

| Shortcut | Expected action |
|---|---|
| Command-A / Shift-Command-A | Select all / deselect all |
| Command-B, Command-I, Command-U | Bold, italic, underline (toggle) |
| Command-C, Command-X, Command-V | Copy, cut, paste |
| Shift-Command-V | Paste as (for example, Paste as Quotation) |
| Option-Shift-Command-V | Paste and match surrounding style |
| Option-Command-C / Option-Command-V | Copy style / apply style |
| Control-Command-C / Control-Command-V | Copy formatting / apply formatting |
| Command-Z / Shift-Command-Z | Undo / redo |
| Command-F | Find |
| Option-Command-F | Jump to the search field |
| Command-G / Shift-Command-G | Find next / previous |
| Command-E | Use selection for find |
| Command-J | Scroll to selection |
| Command-N | New document |
| Command-O | Open |
| Command-S / Shift-Command-S | Save / Save As or Duplicate |
| Command-P / Shift-Command-P | Print / Page Setup |
| Command-W / Shift-Command-W / Option-Command-W | Close window / close file and its windows / close all windows |
| Command-Q | Quit |
| Command-Comma | App settings |
| Command-Question mark | Help menu |
| Command-Period | Cancel an operation |
| Esc | Cancel the current action |
| Command-T | Fonts window |
| Shift-Command-C | Colors window |
| Option-Command-T | Show or hide toolbar |
| Option-Command-I | Inspector |
| Command-M / Option-Command-M | Minimize window / minimize all |
| Command-H / Option-Command-H | Hide app / hide others |
| Command-Grave accent / Shift-Command-Grave accent | Next / previous window of the app |
| Control-Command-F | Enter full screen |
| Command-Hyphen / Shift-Command-Equal sign | Shrink / enlarge selection |
| Command-Left bracket / Command-Right bracket / Command-Pipe | Align left / right / center |
| Command-Colon / Command-Semicolon | Spelling window / find misspelled words |
| Control-Command-D | Look up selected word in Dictionary |
| Shift-Tab | Move focus backward |
| Control-Tab / Control-Shift-Tab | Next / previous control group (or next table when Tab moves between cells) |
| Shift-Arrow | Extend selection by one character or line |
| Option-Shift-Left/Right | Extend selection by word |
| Option-Shift-Up/Down | Extend selection by paragraph |
| Shift-Command-Left/Right | Extend selection to line start / end |
| Shift-Command-Up/Down | Extend selection to document start / end |
| Control-Arrow | Move focus between values or cells in a table-like view |

System-reserved (an app must never intercept): Command-Space and its variants (Spotlight, Special Characters), Control-Space and Control-Option-Space (input source), Command-Tab and Shift-Command-Tab, Option-Command-Esc (Force Quit), Control-F1 through Control-F7 and Control-Shift-F4/F6 (keyboard access and focus moves), Command-F5 (VoiceOver), Shift-Command-3 and -4 with or without Control (screenshots), Option-Command-8 and Option-Command-Hyphen/Equal (zoom), Control-Option-Command-8 (invert), Control-Option-Command-Comma/Period (contrast), Option-Command-D (Dock), Shift-Command-Q and Option-Shift-Command-Q (log out), Control-Command-Eject variants (restart, shut down), Command-Left/Right arrow when used to switch keyboard script.

### 3.3 Pointer and hover (PTR)

- PTR-01 [major] Results are the same whether people use touch, pointer, keyboard, or eyes, including modifier-key behavior.
- PTR-02 [major] Hit regions are padded: about 12 pt beyond the edge of bezeled controls, about 24 pt beyond the visible edge of unbezeled ones; not so large that the pointer feels sticky.
- PTR-03 [minor] Adjacent bar buttons have contiguous hit regions with no dead gaps.
- PTR-04 [major] Pointer shape matches meaning (macOS set): arrow = default; I-beam = selectable or insertable text; pointing hand = a link to a page, document, or item; open hand = draggable content; closed hand = dragging; crosshair = precise rectangular selection; directional resize arrows = what can be resized and which way; operation not allowed = invalid drop; drag copy (Option) and drag link (Option-Command) during drags; zoom in and zoom out for magnification; context-menu pointer only while Control is held.
- PTR-05 [minor] Custom pointer shapes are simple and instantly understood; the pointer never carries instructional text.
- PTR-06 [minor] Hover effects are purposeful: scale only when there is room, shadow only together with scale, tint alone for tight items like table rows; no decorative effects.
- PTR-07 [minor] iPadOS effects used as intended: highlight for grouped bar controls, lift for small standalone controls, hover (custom scale, tint, shadow) for large elements; system pointer shapes for standard buttons and text areas.
- PTR-08 [major] Controls that auto-hide (video playback controls, minimized toolbars) reappear when the pointer moves over them.
- PTR-09 [major] Systemwide trackpad and mouse gestures are not redefined, and "swipe between pages" behaves consistently.
- PTR-10 [minor] Custom multi-item views support drag-to-select (band selection); pointer and finger behave differently only when that adds value (precise seeking).
- PTR-11 [minor] Secondary click opens a context menu on any object that has actions.
- PTR-12 [minor] Useful pointer annotations (coordinates, dimensions while resizing) are welcome.

macOS click and gesture expectations: primary click selects or activates; secondary click opens context menus; scroll in any direction; smart zoom; swipe between pages; swipe between full-screen apps; Mission Control (two-finger double tap on mouse, three or four finger swipe up on trackpad); look up (force click or three-finger tap); tap to click; force click for Quick Look and pressure-sensitive controls; pinch zoom; two-finger rotate; edge swipe for Notification Center; three or four finger swipe down for App Exposé; thumb-and-three-finger pinch for apps and spread for desktop.

### 3.4 Focus and selection (FOCUS)

- FOCUS-01 [major] The focused item is always visibly indicated in a platform-consistent way: a ring for text and search fields, a full-row highlight in lists and collections (accent-color background with white text when focused, gray when not).
- FOCUS-02 [major] Focus never moves on its own. Exception: when someone is moving focus with discrete directional input (keyboard, remote, controller) and the focused item disappears, move focus to a nearby item; otherwise hide the indicator.
- FOCUS-03 [major] Focus order follows reading order (leading to trailing, top to bottom); custom stacks are grouped so Tab order makes sense.
- FOCUS-04 [blocker] On tvOS every element is focusable; on iPadOS and macOS, content elements (list items, text and search fields) take focus and controls are reached through Full Keyboard Access.
- FOCUS-05 [minor] Entering a focus group lands on its most likely item (primary priority).
- FOCUS-06 [minor] The focus ring follows the element's shape (rounded corners) and is never clipped or hidden under badges or parent bounds.
- FOCUS-07 [minor] Focusing an item selects it only when selection does not cause a disruptive context change such as opening a new view.
- FOCUS-08 [minor] System focus effects are used; custom effects only when unavoidable.
- FOCUS-09 [minor] visionOS gaze highlighting is a hover effect, separate from keyboard or controller focus; both must work.

### 3.5 VoiceOver (VO)

- VO-01 [blocker] Every interactive element, including custom ones, has an accessibility label that states its purpose (not a generic "button" or a file name), and labels update when content or state changes.
- VO-02 [major] Meaningful images are described, conveying only what the image adds beyond nearby captions.
- VO-03 [major] Purely decorative images are hidden from VoiceOver.
- VO-04 [major] Charts and infographics have a concise summary, and any interactive detail is reachable with VoiceOver.
- VO-05 [major] Each screen has a unique, descriptive title; section headings are accurate and form a real hierarchy.
- VO-06 [major] Visual relationships are expressed in grouping and order (an image read with its caption); reading order follows the locale.
- VO-07 [major] Visible content or layout changes are announced.
- VO-08 [minor] Headings, links, and other landmarks are exposed to the rotor; custom rotors where content has its own structure.
- VO-09 [major] Custom gestures in visionOS have VoiceOver-usable alternatives (custom gestures get no hand input while VoiceOver is on).

### 3.6 Apple Pencil and Scribble (PENCIL, iPadOS only)

- PENCIL-01 [major] Marking starts the moment the tip touches; no button or mode switch first.
- PENCIL-02 [major] All controls respond to Pencil, so people never have to switch to a finger.
- PENCIL-03 [minor] Pressure, tilt, azimuth, and barrel roll drive continuous properties (width, opacity) in simple, predictable ways.
- PENCIL-04 [major] Pencil appears to act directly and instantly on what it touches, never on distant content.
- PENCIL-05 [minor] Controls are not placed where either a left or right hand covers them, or can be repositioned.
- PENCIL-06 [major] Hover only previews (the mark's size and color, shown at a mid-range value, not varying with height) and never triggers an action; previews are shown for Pencil, not for a mouse.
- PENCIL-07 [major] Double tap follows the person's system setting; custom double-tap behavior is opt-in with a visible mode; double tap never modifies content or destroys data.
- PENCIL-08 [major] Squeeze (Pencil Pro) is one quick discrete action, nondestructive and undoable, with any UI shown near the tip.
- PENCIL-09 [minor] Barrel roll changes the mark only, never navigation or UI.
- PENCIL-10 [major] Scribble works in every text input except password fields without tapping first; while writing, no autocomplete overlays, placeholder hides at the first stroke, the field neither moves nor resizes nor autoscrolls, and it offers enough room to write.
- PENCIL-11 [minor] Undo and redo stay reachable in compact widths (toolbar buttons, three-finger swipe).
- PENCIL-12 [minor] Markup drawn over PDFs or photos keeps its colors instead of shifting with Dark Mode.

### 3.7 Game controllers, remotes, and the Digital Crown

Controller UI mapping (outside gameplay, all Apple platforms):

| Button | UI behavior |
|---|---|
| A | Activate |
| B | Cancel or go back |
| Left / right shoulder | Previous / next screen or section |
| Thumbsticks, D-pad | Move selection |
| Menu | Game settings or pause |
| Home / logo | Reserved for the system |
| X, Y, triggers | No standard UI role |

Siri Remote expectations: touch-surface swipe moves focus in apps and acts as a D-pad in games; press activates or goes deeper (primary button in games); Back returns to the parent or Home (pause menu in games); Play/Pause controls playback (secondary button or skip intro in games); press and hold Back goes Home from anywhere. Rules live in TV-04 to TV-08 and TV-14.

Controller rules live in GAME-10 and GAME-15 to GAME-17 and GAME-21. Digital Crown rules live in WATCH-02 to WATCH-06 and VISION-16. Eye input rules live in VISION-05 to VISION-08 and VISION-12.

## 4. Technologies (reviewer-checkable only)

### Sign in with Apple (SIWA)
- SIWA-01 [major] The Sign in with Apple button is no smaller than any other sign-in button and is visible without scrolling.
- SIWA-02 [major] Sign-in is requested only for clear value, as late as possible, with a short explanation of what it unlocks; commerce flows allow guest checkout and offer account creation after purchase.
- SIWA-03 [blocker] People who used Sign in with Apple are never asked to create or enter a password.
- SIWA-04 [major] When someone shares a private relay email, the product does not ask for their real address; the relay address is shown in the account area.
- SIWA-05 [major] Any extra fields are clearly marked required (legal or contractual) or optional; declining optional data never blocks features.
- SIWA-06 [minor] After sign-in, people go straight into the product without unnecessary questions; the account screen shows the sign-in method ("Using Sign in with Apple").
- SIWA-07 [major] Button titles are only "Sign in with Apple", "Sign up with Apple", or "Continue with Apple" ("Sign in" on watchOS), in title capitalization or all caps.
- SIWA-08 [major] Button color is black, white, or white with outline: white on dark backgrounds, black or outlined on light ones (outline never on dark or saturated backgrounds); logo and title share one color, black or white only.
- SIWA-09 [major] Minimum 140x30 pt (280x60 px at @2x) with clear space of at least one tenth of the button height on all sides; custom buttons keep at least 8% of the width between title and trailing edge.
- SIWA-10 [major] The Apple logo comes only from Apple's artwork: never drawn, cropped, padded vertically, or used as a button by itself; its height matches the button height; logo-only buttons are 1:1 and may be masked to a circle or rounded rectangle.
- SIWA-11 [minor] Custom title size is about 43% of button height; corner radius may match other buttons; PNG logo art only at 44 pt height (vector art otherwise).

### Accounts and privacy (SIGNIN, PERM)
- SIGNIN-01 [blocker] If an account can be created in the product, it can also be deleted (not merely deactivated) from within it, or via a direct, easy-to-find link to the web page that does it; both paths take the same effort.
- SIGNIN-02 [major] An account is required only when core features need it, with a brief explanation of why.
- SIGNIN-03 [minor] Sign-in buttons name the method ("Sign In with Face ID"), mention only methods available on the current device, avoid the word "passcode", and add no in-app biometric opt-in toggle.
- SIGNIN-04 [minor] Passkeys preferred over passwords; no home-grown authentication schemes.
- SIGNIN-05 [major] Deletion explains timing, confirms completion, and explains what happens to subscriptions and billing.
- PERM-01 [major] Permissions are requested in context when a feature needs them, not at launch unless the app cannot work without them, with a purpose string that says specifically why.
- PERM-02 [blocker] A pre-permission screen has a single button that leads to the system prompt; no way to skip the prompt, no incentives, no fake alert imagery, no annotations pointing at the Allow button.
- PERM-03 [major] Only data the feature needs is requested; people get fine-grained control.

### Apple Pay (PAY)
- PAY-01 [blocker] Apple Pay buttons are produced by Apple's APIs (PassKit, Apple Pay JS, or the Apple Pay web button); no hand-drawn or replicated Apple Pay buttons.
- PAY-02 [major] Apple Pay buttons only start payment or Apple Pay setup; nothing else.
- PAY-03 [major] Apple Pay is offered on every device and browser that supports it and hidden where unsupported; when an active card is detected, Apple Pay is the primary (for example preselected or first) option, not a separate step.
- PAY-04 [major] The button is never hidden or made to look disabled; missing choices (size, color) are flagged after the tap, with the page moving to the field.
- PAY-05 [major] The button is no smaller than other payment buttons, visible without scrolling, to the right of Add to Cart side by side, and above it when stacked.
- PAY-06 [major] Minimum sizes: plain Apple Pay 100x30 pt (200x60 px at @2x); titled types such as Buy, Book, Check Out, Donate, Subscribe, and Set Up 140x30 pt (280x60 px at @2x); clear space at least one tenth of the button height.
- PAY-07 [major] Button style suits the background: black on light, white-outline on light backgrounds lacking contrast, white on dark, or automatic.
- PAY-08 [major] A custom payment button never says "Apple Pay" or shows the logo; the page then shows the Apple Pay mark or names Apple Pay in text.
- PAY-09 [major] The Apple Pay mark is not used as a button; it is unaltered except height, at least as tall as other payment marks, with clear space of one tenth its height and no shared border.
- PAY-10 [minor] In text: "Apple Pay", two words, capital A and P, never plural, possessive, translated, or written with the Apple logo; in the US, ® on first body-text use but not in a payment-option label; text-only only when every option is text-only.
- PAY-11 [major] Checkout stays in the same page or window; on the web no new windows open mid-checkout.
- PAY-12 [major] No account creation before purchase; registration is offered on the confirmation page, prefilled.
- PAY-13 [major] Required choices are collected before the button; optional info (gift notes) before or after checkout; per-item shipping methods before the sheet; pickup location chosen first.
- PAY-14 [minor] The pay line names the business as it appears on statements ("Pay Business"); marketplaces show "Pay Seller (via Platform)".
- PAY-15 [minor] Line items explain extra charges, discounts, pending amounts, donations, and recurring terms, not a product list, each fitting one line; coupons can be entered on the sheet.
- PAY-16 [major] Subscriptions show billing frequency, trial amount (including $0), regular price, and start date before and on the sheet; the total shows what is charged now.
- PAY-17 [minor] No extra spinners over the payment sheet; an order confirmation page follows.
- PAY-18 [blocker] Any website offering Apple Pay has a privacy statement.
- PAY-19 [minor] Validation is forgiving (ZIP+4, phone numbers in any format) and error messages are field-specific ("Zip code doesn't match city").
- PAY-20 [minor] Websites supply a 60 pt icon (120x120 px and 180x180 px) for payment authorization and list Apple Pay as an accepted method in product structured data.
- PAY-21 [minor] A buy-now button on a product page buys that item only (not the cart); donations offer preset amounts plus Other.

### In-app purchase and subscriptions (IAP, native apps only)
- IAP-01 [major] Every purchasable item shows its total billing price.
- IAP-02 [major] Subscription options have distinct short names with price and duration; intro pricing and post-trial auto-renewal are stated plainly; the sign-up screen links Terms of Service and Privacy Policy.
- IAP-03 [blocker] Cancelling an auto-renewing subscription is easy to find, not buried or disguised.
- IAP-04 [major] The system purchase confirmation sheet is neither modified nor imitated.
- IAP-05 [minor] Existing subscribers are not urged to subscribe; the store is hidden or explained when payments are restricted.
- IAP-06 [minor] Purchase help offers a plainly labeled "Request a Refund" without obstacles and makes no claims about Apple's refund decisions.
- IAP-07 [minor] Custom offer codes use alphanumeric ASCII and say where to redeem them.

### Generative AI and machine learning (AI, ML)
- AI-01 [major] The product says where AI is used and never lets people believe AI output or an AI agent is human.
- AI-02 [major] Capabilities and limits are stated up front; open prompts offer example inputs.
- AI-03 [major] Factual outputs carry a reminder that they may be wrong, with ways to verify.
- AI-04 [blocker] Irreversible or consequential actions (deleting, purchasing, sending) require explicit confirmation; destructive steps are not automated.
- AI-05 [major] Generated content has nearby controls to edit, undo, retry, or dismiss, and corrections visibly take effect.
- AI-06 [major] Personal data is used only with permission, minimally, with an opt-out; the product discloses how data is used and stored and whether processing is on-device or on a server.
- AI-07 [minor] Waiting states describe what is happening ("Summarizing your notes") rather than a vague "Processing".
- AI-08 [minor] Blocked requests explain what to try instead; people can give feedback on outputs; alternate results offered where useful.
- AI-09 [major] The core experience still works when AI features are unavailable or declined.
- ML-01 [minor] Explicit feedback is voluntary, worded by consequence ("Suggest less like this", not "Dislike"), takes effect immediately, and persists.
- ML-02 [minor] Mistakes are easy to correct, preferably by picking a suggested alternative; corrections show instantly.
- ML-03 [minor] Confidence is expressed in plain, actionable terms, not raw percentages; attributions are factual ("Because you watched X").
- ML-04 [major] Private or sensitive suggestions are withheld where devices may be shared.
- ML-05 [minor] Calibration flows show progress, can be cancelled at any time, and their data can be edited or removed later.

### Maps (MAPS)
- MAPS-01 [major] Maps can be panned and zoomed unless deliberately static; non-interactive overlays do not cover them.
- MAPS-02 [major] The Apple Maps logo and legal link are not permanently covered: about 7 pt padding at the sides, 10 pt above and below, fixed to the map, and 10 pt above the lowest resting position of any bottom card. (They are omitted on maps under 200x100 px.)
- MAPS-03 [minor] Overlapping pins cluster; selected features get distinct styling; custom controls contrast with the map.
- MAPS-04 [minor] Annotation text glyphs are 2 to 3 characters; place cards keep the location visible; indoor maps use a numeric floor picker and the app's own style, not an Apple Maps imitation.

### iCloud, Siri, web views (ICLOUD, SIRI, WV)
- ICLOUD-01 [minor] No alert when iCloud is off; no per-document "keep in iCloud" questions; regenerable data not stored in iCloud.
- ICLOUD-02 [major] Deleting a synced document warns that it disappears from every device and asks to confirm.
- ICLOUD-03 [minor] Sync conflicts resolve automatically or through an unobtrusive choice.
- SIRI-01 [major] Siri content contains no ads or upsells; responses never impersonate Siri or Apple.
- SIRI-02 [minor] Siri is referred to by name, not "she" or "he"; responses omit the app name and avoid device-specific wording.
- WV-01 [major] An in-app web view that can visit several pages has back and forward controls.
- WV-02 [major] A web view is not used to build a general web browser.
