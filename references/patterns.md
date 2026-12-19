# HIG Patterns: audit reference

Distilled from the Patterns section of Apple's Human Interface Guidelines
(index: https://developer.apple.com/design/human-interface-guidelines/patterns).
Every rule below is a paraphrase written for auditing; read the linked page for Apple's own wording.

How to use this file:

- Check the "Applies when" line first. Skip a section whose pattern the product does not have.
- Each rule is one line: `ID [severity] rule`. Severity is a default; raise or lower it with evidence from the actual product.
- `[blocker]` breaks the task, traps the user, loses data, or misleads about data or privacy.
- `[major]` causes real friction, confusion, or repeated errors, but the user can still finish.
- `[minor]` polish, consistency, or convention drift.
- "Violations look like" lists concrete web, desktop, and mobile examples to match against.
- "Platform-only notes" cover Apple-specific APIs or devices. Cite them only when auditing a native Apple app.
- Numbers quoted from the HIG are marked with the unit Apple uses (pt, px, seconds, characters, kbps).

Rule ID prefixes in this file:
CHART, COLLAB, DND, INPUT, FDBK, FILE, FULL, LAUNCH, LIVE, LOAD, ACCT, NOTIF, MODAL, MULTI, HELP, ONBOARD, AUDIO, HAPT, VIDEO, PRINT, RATE, SEARCH, SET, UNDO, WORK, GENAI.

---

## Charting data (CHART)

Source: https://developer.apple.com/design/human-interface-guidelines/charting-data

Applies when: the product shows data as a chart, graph, sparkline, ring, gauge, or dashboard tile.

- CHART-01 [minor] Use a chart only when it highlights something about the data; plain data that people only need to look up belongs in a sortable, searchable list or table.
- CHART-02 [major] Keep each chart simple; reveal extra detail or subsets on demand (drill-down, filters, detail levels) instead of packing every series into one view.
- CHART-03 [blocker] Every chart must be accessible: values and components carry accessibility labels, and assistive-technology users can step through data points. A chart that is only an image with no text equivalent fails.
- CHART-04 [major] A descriptive headline or summary does not replace per-value accessibility labels; both are needed.
- CHART-05 [minor] Prefer familiar chart types (bar, line) over novel ones.
- CHART-06 [major] If a chart uses a novel encoding, teach how to read it (animated introduction, legend walkthrough, first-use explanation).
- CHART-07 [minor] Add titles, subtitles, and annotations that state the key takeaway; a short summary line above the chart helps people get the point at a glance.
- CHART-08 [minor] Surface useful derived values at several levels: totals or averages (macro), meaningful subsets (mid), and callouts on notable individual points (micro).
- CHART-09 [major] Size the chart for its job: labels and annotations must stay readable, and interactive charts need room to change scope; tiny charts are for glanceable previews that open a larger version.
- CHART-10 [minor] Charts with similar purposes share type and style across the product; vary style only to signal a real difference.
- CHART-11 [major] When several charts show the same dataset (summary tile and expanded view), keep the same chart type, colors, marks, annotations, and layout so people recognize it as the same data.

Violations look like:
- Dashboard tile is a canvas or PNG with no alt text, no data table, and no keyboard or screen reader access to values.
- Eight overlapping line series in one small card with no way to toggle series or zoom.
- Summary sparkline is green bars; clicking it opens a red line chart of the same metric with different axis labels.
- Custom radial chart with no legend or explanation of what the rings mean.

Platform-only notes:
- Native Apple apps are expected to build charts with Swift Charts and follow its accessibility guidance (audio graphs, accessibility elements).

---

## Collaboration and sharing (COLLAB)

Source: https://developer.apple.com/design/human-interface-guidelines/collaboration-and-sharing

Applies when: the product lets people share content, invite collaborators, or edit shared documents together.

- COLLAB-01 [major] Put the Share action in an easy, predictable spot such as the toolbar or top bar of the item being shared.
- COLLAB-02 [major] Describe sharing permissions with a short plain summary (for example, "only invited people can edit") that people can open to change.
- COLLAB-03 [blocker] Sharing permissions must be accurate and visible before sending; a share that grants wider access than the summary says misleads about privacy.
- COLLAB-04 [major] Keep permission options few and grouped: who can access, view versus edit, and whether collaborators can invite others.
- COLLAB-05 [major] Once content is shared, show a persistent indicator of that fact and who is involved, ideally next to the Share control.
- COLLAB-06 [minor] Keep the collaboration panel lean: collaborator list and contact actions, only essential custom items, and a clear way to manage access.
- COLLAB-07 [major] Provide a management view where people can change sharing settings and add or remove collaborators.
- COLLAB-08 [minor] Offer "send a copy" alongside "invite to collaborate" when both make sense, so people can share a static copy without granting live access.
- COLLAB-09 [minor] Notifications about collaboration events (edits, mentions, membership changes) deep-link to the relevant spot in the content.

Violations look like:
- Share dialog defaults to "anyone with the link can edit" without stating it before the link is copied.
- No visible indicator on a document that it is shared publicly.
- Removing a collaborator requires contacting support or is only possible from a different settings page with no link from the document.
- Collaboration popover crammed with a dozen custom actions and promotional items.

Platform-only notes:
- Native apps should use the system share sheet or sharing popover, the system Collaboration button, Messages collaboration notifications, and universal links for custom backends.
- visionOS pauses screen sharing to others while the app is in a Full Space.
- watchOS uses ShareLink to present the system share sheet.

---

## Drag and drop (DND)

Source: https://developer.apple.com/design/human-interface-guidelines/drag-and-drop

Applies when: the product lets people drag items, files, text, or objects within or between views, windows, or apps (including file upload drop zones, sortable lists, kanban boards).

- DND-01 [minor] Support drag and drop broadly; people try it everywhere, especially for reordering, moving between lists, and dropping files.
- DND-02 [blocker] Every drag-only action must have a non-drag alternative (menu command, move-to button, keyboard shortcut, cut and paste); drag-only reordering or upload traps keyboard and assistive-technology users.
- DND-03 [major] Use predictable move versus copy semantics: within the same container defaults to move, across containers defaults to copy, between apps always copies; pick the default least likely to lose data.
- DND-04 [minor] Allow multi-item drags where it makes sense.
- DND-05 [major] Make a drop undoable; if it cannot be undone, confirm first or offer a way to reverse it afterward.
- DND-06 [major] Show a drag image once the pointer moves about 3 pt; make it translucent so destinations stay visible, and keep it until the drop.
- DND-07 [minor] The drag image may change to preview the result, but must not flicker or change radically during the drag.
- DND-08 [major] Indicate whether the hovered target accepts the item (highlight or insertion point when valid; nothing or a "not allowed" cue when invalid); remove the highlight when the pointer leaves; with many targets, highlight one at a time.
- DND-09 [major] On an invalid drop or failure, give visible feedback (item returns to source, or fades away); never let it silently vanish.
- DND-10 [minor] Auto-scroll a long scrolling destination while dragging inside it; stop auto-scrolling once the pointer leaves.
- DND-11 [minor] Accept the richest format the destination supports (native object before image), and extract only the relevant part of dropped content.
- DND-12 [minor] Honor a modifier key (Option on Mac) to force copy within the same container.
- DND-13 [major] Show progress when a dropped item takes time to transfer, and a placeholder where it will land.
- DND-14 [major] If a drop starts a task (upload, print, import), show that it began and report progress.
- DND-15 [minor] Keep text styling when both ends support it; otherwise apply the destination's style.
- DND-16 [minor] After a drop, the dropped content stays selected at the destination; deselect the source copy as appropriate.
- DND-17 [minor] Offer dragged content in several formats from highest to lowest fidelity so destinations can pick the best one.
- DND-18 [minor] Consider spring loading (hovering a dragged item over a tab, folder, or segment activates it).

Violations look like:
- Kanban board where cards can only be moved by dragging; no "Move to" menu and no keyboard path.
- File drop zone that shows no highlight on hover and silently ignores unsupported file types.
- Dropping a row onto the wrong list deletes it from the source with no undo.
- Upload drop starts with no progress indicator and no placeholder; the file appears 20 seconds later with no explanation.

Platform-only notes:
- macOS: let people drag from an inactive window without activating it or disturbing its background selection; show a count badge on multi-item drags; use copy, link, disappearing-item, and not-allowed pointers; select and drag in one motion; allow dragging to Finder in a format the app can reopen (or as a clipping).
- iPadOS: support adding items to an in-progress drag (flocking) and multiple simultaneous drops.
- visionOS: launch the app to handle content dropped into empty space.
- Not supported on tvOS and watchOS.

---

## Entering data (INPUT)

Source: https://developer.apple.com/design/human-interface-guidelines/entering-data

Applies when: the product asks people to type or choose information (forms, sign-up, checkout, settings fields, search filters).

- INPUT-01 [major] Do not ask for information the system or the product can already get (location with permission, locale, time zone, appearance, data already on the account).
- INPUT-02 [major] State clearly what each field needs: a visible label plus, where useful, an example format as placeholder; placeholder alone is not a label.
- INPUT-03 [minor] Prefill sensible defaults to cut decisions and typing.
- INPUT-04 [blocker] Sensitive values (passwords, PINs, card security codes) use masked secure fields.
- INPUT-05 [blocker] Never prefill a password field with a stored or default value; rely on the platform password manager, passkeys, or biometrics.
- INPUT-06 [minor] Offer choices (picker, menu, segmented control, autocomplete) instead of free text when the set of answers is known.
- INPUT-07 [major] Allow paste and drag into fields; never block paste, especially in password, code, and email fields.
- INPUT-08 [major] Validate as people go and report problems next to the field right away, not only after submitting a long form.
- INPUT-09 [major] Use formatters or the right input type for numbers, currency, percentages, dates, phone, and email so invalid characters are not accepted and values display consistently.
- INPUT-10 [major] Make required data obvious; keep Next or Continue unavailable until required fields are filled, and make clear why it is unavailable.
- INPUT-11 [blocker] Form errors must not wipe what people already entered.

Violations look like:
- Password and confirm-email fields that block paste.
- Long checkout form that only shows errors after submit, at the top of the page, and clears the card fields.
- Country, state, and time zone asked as free text when they could be detected or picked.
- Fields labeled only by placeholder text that disappears on focus.
- Submit button that silently does nothing because a required field off-screen is empty.

Platform-only notes:
- macOS: use an expansion tooltip to show the full value of truncated field text.
- tvOS: digit entry views can be set to obscure numerals; visionOS secure fields blur during AirPlay.

---

## Feedback (FDBK)

Source: https://developer.apple.com/design/human-interface-guidelines/feedback

Applies when: always. Every interactive product reports status, results, warnings, and errors.

- FDBK-01 [blocker] Feedback must be perceivable by everyone: never rely on a single channel such as color alone or sound alone; combine text, color, icon, sound, or haptics, and expose status to screen readers.
- FDBK-02 [minor] Put passive status (sync state, unread count, last updated) inline near the thing it describes, so people can see it without leaving their context.
- FDBK-03 [major] Match interruption to importance: alerts and modal interruptions only for critical, ideally actionable information; frequent or trivial alerts are a violation.
- FDBK-04 [blocker] Warn before an action that would cause unexpected, irreversible data loss.
- FDBK-05 [minor] Do not warn when loss is the expected result of the action and is recoverable (moving a file to trash); over-confirmation trains people to click through.
- FDBK-06 [minor] Confirm completion of significant actions (payment, submission, publish); routine successes need no confirmation.
- FDBK-07 [major] When a command cannot run, say so and explain why, ideally with the fix; disabled or no-op controls with no explanation fail.
- FDBK-08 [major] Failures must be reported; an action that fails silently misleads people into thinking it worked.

Violations look like:
- Form errors shown only as red borders with no text.
- "Are you sure?" dialog on every single archive or close, but no warning when "Delete workspace" wipes all data.
- Save button that, on network failure, spins forever or quietly reverts with no message.
- Toast that says "Something went wrong" with no reason or next step.

Platform-only notes:
- watchOS: avoid indeterminate spinners; tell people they will be notified when a long process finishes.

---

## File management (FILE)

Source: https://developer.apple.com/design/human-interface-guidelines/file-management

Applies when: the product creates, opens, edits, saves, imports, or exports documents or files (including web editors with documents, attachments, or exports).

- FILE-01 [major] Provide clear New and Open commands, with standard keyboard shortcuts where a keyboard is expected, plus a visible Add (+) button to create a document.
- FILE-02 [major] A custom file browser follows the platform's file system model and lets people navigate anywhere they are allowed, not just one app folder.
- FILE-03 [blocker] Work is preserved unless the person cancels or deletes it: autosave periodically while editing and when closing or switching away; do not depend on an explicit Save to avoid data loss.
- FILE-04 [blocker] If autosave is off or unavailable, show clearly that there are unsaved changes and prompt to save on close, quit, logout, or navigation away.
- FILE-05 [minor] Do not show unsaved-change markers when work is autosaved; that implies an action is needed. Remove any "Edited" marker as soon as the save happens.
- FILE-06 [minor] Hide file extensions by default but let people show them, consistently across open and save views.
- FILE-07 [minor] Let people preview files the product cannot open (attachments, unsupported types) without leaving it.
- FILE-08 [major] A save or export view lets people set name, location, and (when multiple are supported) format; new documents default to a placeholder name like "Untitled" until renamed.
- FILE-09 [minor] Offer Open Recent, filtering, and multi-select in a custom open view; rename the Open button to the real task (for example, Insert) when appropriate.
- FILE-10 [minor] When importing or opening from a picker, show only files that fit the current context (for example, only PDFs in a PDF tool), with useful metadata such as modified date, size, local or remote.
- FILE-11 [minor] Let people pick a destination folder when exporting or moving, and create subfolders.

Violations look like:
- Web editor that loses an hour of edits when the tab is closed or the session times out, with no draft recovery.
- Browser tab closes with no "unsaved changes" prompt on a manual-save editor.
- Unsaved-dot indicator stays on even though content autosaved seconds ago.
- Export that always downloads "export.csv" with no option to name it or choose a format.

Platform-only notes:
- iOS and iPadOS 18 document launcher: title card buttons map to the most important actions (primary usually creates a document); background distinct from accessories; keep app name and buttons visible; gentle, sparse animation.
- File provider extensions should not add a second top toolbar inside the system modal.
- macOS: prefer the system open and save panels; consider a custom accessory view in Save; support Finder Sync badges for sync status; when the system "ask to keep changes" option is on, show a dot on the close button and in the Window menu for unsaved documents.
- Provide Quick Look generators for custom file types so Finder, Files, and Spotlight can preview them.

---

## Going full screen (FULL)

Source: https://developer.apple.com/design/human-interface-guidelines/going-full-screen

Applies when: the product offers a full-screen, presentation, theater, focus, or immersive mode (video players, slideshows, games, distraction-free editors, browser Fullscreen API).

- FULL-01 [minor] Offer full screen where it helps: games, media viewing, slideshows, and deep focus tasks.
- FULL-02 [minor] In full screen, adjust layout proportions subtly; do not programmatically resize the window or swap out which elements appear.
- FULL-03 [blocker] Essential controls stay available in full screen (playback controls visible or easy to reveal, navigation that the task needs); people must be able to finish the task without leaving full screen.
- FULL-04 [major] Hidden toolbars come back with a familiar action (tap, swipe down, move pointer to top edge, mouse move).
- FULL-05 [blocker] People decide when to leave full screen and must always have an obvious exit (Esc, exit button, system gesture); do not trap them.
- FULL-06 [major] Do not exit full screen automatically when content ends or people switch away.
- FULL-07 [major] Do not enter full screen without a user action; use the standard entry points (window button, View menu, Control-Command-F on Mac, the player's full-screen button).
- FULL-08 [major] When people switch away, pause time-sensitive content (games, slideshows) and resume where they left off on return.
- FULL-09 [major] Outside games, keep access to OS chrome such as the Dock or taskbar.

Violations look like:
- Web game that requests fullscreen on page load and swallows Esc.
- Fullscreen video where controls never reappear on mouse move or tap.
- Slideshow that drops out of full screen after the last slide.
- Editor "focus mode" with no visible way back and no documented shortcut.

Platform-only notes:
- iOS and iPadOS: keep the auto-hiding Home indicator behavior; only if accidental exits occur, defer system edge gestures so two swipes are needed.
- macOS: use the system full-screen API (handles the camera housing); games must not change display mode on entering full screen; avoid custom window-mode menus.
- Not offered on tvOS, visionOS, or watchOS.

---

## Launching (LAUNCH)

Source: https://developer.apple.com/design/human-interface-guidelines/launching

Applies when: the product has an app start, cold page load, or first screen after opening (native apps, PWAs, SPAs with an initial shell).

- LAUNCH-01 [major] Become usable fast; people often will not wait more than a couple of seconds for a first screen.
- LAUNCH-02 [major] Restore prior state on relaunch or reload: last location, scroll position, open panels, window size and placement, in-progress input.
- LAUNCH-03 [minor] A launch placeholder (launch screen, app shell, skeleton) should look almost identical to the first real screen to avoid a flash; if the first screen is a solid color, show only that color.
- LAUNCH-04 [minor] Match the launch placeholder to the current orientation and light or dark appearance.
- LAUNCH-05 [minor] No text on a static launch placeholder (it cannot be localized).
- LAUNCH-06 [minor] The launch placeholder is not an advertisement: no logos or branding unless they are a fixed part of the first screen; it should not look like a splash screen or About box.
- LAUNCH-07 [minor] If a branded splash is needed, put it at the start of onboarding (or right after launch completes), keep it brief, and never pad load time with it.

Violations look like:
- SPA that shows a white screen for 4 seconds, then a full-screen logo animation, then the app.
- Reload always returns to the dashboard root and loses filters, scroll, and the open record.
- Dark-mode user gets a bright white splash flash before a dark UI.

Platform-only notes:
- iOS, iPadOS, tvOS require a launch screen; macOS, visionOS, watchOS do not.
- iOS and iPadOS: launch in the device's current orientation; landscape-only apps must handle both landscape directions.
- tvOS live-viewing apps may auto-start playback after a few seconds of inactivity.
- visionOS: consider launching in the Shared Space with a control to enter the Full Space.

---

## Live-viewing apps (LIVE)

Source: https://developer.apple.com/design/human-interface-guidelines/live-viewing-apps

Applies when: the product streams live TV, sports, events, or channels, with or without an on-demand catalog or program guide.

- LIVE-01 [major] Feature live content prominently; reaching playback from launch should take at most one action (live content in the first tab or landing view).
- LIVE-02 [major] Start playback with one tap or click, or none; the Watch control disappears immediately and playback goes full screen.
- LIVE-03 [major] Live content must look live and be distinguishable from on-demand at a glance (badge, label, sash, "Live" row).
- LIVE-04 [minor] Show progress through in-progress live programs so people know where they will join.
- LIVE-05 [minor] Playback is always the primary action; secondary actions (start over, record, favorite) appear in the same order everywhere.
- LIVE-06 [minor] Show other airtimes for the same program so people can plan viewing.
- LIVE-07 [minor] A browse overlay during playback has a subtle darkened treatment, marks the currently playing item, uses the same categories as the guide, and opens and closes with symmetric gestures.
- LIVE-08 [major] Give instant visual confirmation on channel change, even before the stream loads.
- LIVE-09 [major] Keep live audio while browsing within the live context; stop it when people leave the live area.
- LIVE-10 [major] In the program guide, make the current program, channel, and time easy to spot with a quick return to playback.
- LIVE-11 [minor] Make the guide easy to page, scroll, and jump; offer Favorites or My Channels and familiar categories (Movies, Sports, Kids).
- LIVE-12 [minor] Let people browse the guide while content keeps playing (PiP or background).
- LIVE-13 [minor] Cloud DVR: start or stop recording from the playback info panel; record single episode or series from a detail view; let people refine (new episodes only, specific teams).
- LIVE-14 [minor] Cloud DVR: play and delete from recording detail views; offer storage management such as auto-deleting watched or oldest recordings.

Violations look like:
- Streaming site whose live channels sit three menus deep below on-demand promos.
- Live and replay tiles that look identical.
- Changing channels shows a frozen frame from the old channel for several seconds with no indication the switch happened.
- Live audio keeps playing after navigating to account settings.

Platform-only notes:
- Guidance is written mainly for tvOS and the Siri Remote; content footers and info panels are tvOS conventions.

---

## Loading (LOAD)

Source: https://developer.apple.com/design/human-interface-guidelines/loading

Applies when: any content, data, asset, or result takes noticeable time to appear.

- LOAD-01 [major] Show something immediately: placeholders, skeletons, or partial content, replaced as real content arrives. A blank screen reads as broken.
- LOAD-02 [major] Keep the rest of the interface usable while content loads in the background; do not block the whole app for one panel.
- LOAD-03 [minor] For unavoidably long loads, give people something worthwhile to look at (tips, hints, feature intros), timed to the expected wait so it neither runs out nor loops many times.
- LOAD-04 [major] Communicate that loading is happening and, when known, how long it will take: determinate progress when duration is known, indeterminate only when it is not.
- LOAD-05 [major] Loads longer than a moment or two need an indicator; long indeterminate spinners need context about what is happening.
- LOAD-06 [minor] Download large optional assets in the background after install or at non-disruptive times rather than blocking first use.
- LOAD-07 [minor] Games may use a custom loading view styled to match the game.

Violations look like:
- Report page that shows an unlabeled spinner for 45 seconds with no progress or explanation.
- Full-page overlay spinner that blocks navigation while one widget fetches.
- Determinate bar that sits at 99 percent for most of the wait.
- Empty white region for several seconds before content pops in, causing layout shift.

Platform-only notes:
- watchOS: avoid loading indicators where possible; for a one-to-two second wait, an indicator beats a blank screen.
- Apple's Background Assets framework schedules large downloads around install and updates.

---

## Managing accounts (ACCT)

Source: https://developer.apple.com/design/human-interface-guidelines/managing-accounts

Applies when: the product has sign-up, sign-in, user accounts, or authentication.

- ACCT-01 [major] Require an account only when core functionality needs it; otherwise let people use the product without one.
- ACCT-02 [major] If an account is required, explain why and what people get, briefly, on the sign-in screen.
- ACCT-03 [major] Delay sign-in as long as possible; let people browse and understand the product before committing (for example, sign in at checkout, not to browse a catalog).
- ACCT-04 [minor] Prefer passkeys or a trusted platform sign-in over passwords; if passwords remain, offer or require two-factor authentication.
- ACCT-05 [minor] Name the specific authentication method on the button ("Sign in with Face ID", "Continue with passkey"), not a generic "Sign in".
- ACCT-06 [minor] Only mention authentication methods the current device supports.
- ACCT-07 [minor] Do not add an in-app toggle to opt into biometrics that the OS already governs.
- ACCT-08 [minor] Do not call an app password or PIN a "passcode"; that term means the device unlock code and invites reuse.
- ACCT-09 [blocker] If people can create an account in the product, they must be able to delete it (actual deletion, not only deactivation).
- ACCT-10 [blocker] Account deletion must be easy to find and start: in the product itself, or via a direct, obvious link to the web page that does it. Not buried in a privacy policy or terms, not requiring a phone call, email, or chat with support.
- ACCT-11 [major] Deletion is equally simple across surfaces; the web and in-app flows should not differ in length or difficulty.
- ACCT-12 [minor] If deletion can be scheduled for later, also offer immediate deletion.
- ACCT-13 [major] Say when deletion will complete and notify people when it is done.
- ACCT-14 [blocker] If records must legally be retained, or a specific process is mandated, explain clearly what is kept and why.
- ACCT-15 [blocker] Explain how billing and subscriptions behave on deletion (for example, a store-billed subscription keeps renewing until cancelled separately) and link to how to cancel or request a refund.
- ACCT-16 [major] Never pre-fill a password field (see INPUT-05).

Violations look like:
- Mobile app that forces account creation before showing any content.
- "Delete account" only reachable by emailing support or calling a phone line.
- Account settings offer "Deactivate" but no permanent delete.
- Deletion link lives inside the privacy policy PDF.
- Account deleted but the subscription keeps billing with no warning beforehand.
- Sign-in button labeled "Use Touch ID" on a device that has Face ID or no biometrics.

Platform-only notes:
- Apple prefers Sign in with Apple when an account is required; revoke its tokens on deletion.
- TV provider apps: use system TV Provider sign-in; avoid a sign-out option when signed in at the system level (or send people to Settings to sign out); never tell people to sign out through privacy controls.
- tvOS: ask for minimal data, prefer sign-in on another device, use the email keyboard screen, do not ask shared-account users to pick a profile every time.
- watchOS: use iCloud Keychain sync for credential autofill.

---

## Managing notifications (NOTIF)

Source: https://developer.apple.com/design/human-interface-guidelines/managing-notifications

Applies when: the product sends push, desktop, browser, email-as-alert, SMS, or in-app interrupting notifications.

- NOTIF-01 [blocker] Get permission before sending any notification.
- NOTIF-02 [major] Represent urgency honestly; do not use high-urgency delivery for low-priority information.
- NOTIF-03 [major] Use "time sensitive" or break-through urgency only for events happening now or within about an hour that directly affect the person (security issue, delivery arriving).
- NOTIF-04 [blocker] Reserve the highest, sound-overriding urgency for genuine health and safety alerts.
- NOTIF-05 [blocker] No marketing or promotional notifications without separate, explicit opt-in that describes what will be sent and offers a clear way to decline.
- NOTIF-06 [blocker] Never send marketing with an urgency level that bypasses Do Not Disturb, focus modes, or scheduled summaries.
- NOTIF-07 [major] Provide in-product notification settings where people can change both informational and marketing notification choices after the first prompt.
- NOTIF-08 [minor] Notify on completion of important tasks people started and left; do not notify about routine background work (see MULTI-05).

Violations look like:
- Browser push permission prompt fired on first page load with no explanation.
- "URGENT" push that is a discount offer.
- Accepting order-status notifications silently enrolls people in promotional pushes.
- No in-app place to turn off marketing notifications; only the OS master switch.

Platform-only notes:
- Apple defines four interruption levels: Passive and Active (neither breaks through Focus or scheduled summary), Time Sensitive (breaks through Focus and summary, not the Ring/Silent switch), Critical (breaks through all, requires an Apple entitlement).
- Communication notifications (calls, messages) use SiriKit intents and are filtered by sender.
- The system explains Time Sensitive on first arrival and periodically lets people turn it off for the app.
- watchOS inherits iPhone notification settings.

---

## Modality (MODAL)

Source: https://developer.apple.com/design/human-interface-guidelines/modality

Applies when: the product uses dialogs, modals, sheets, popovers that block the parent, lightboxes, interstitials, or full-screen task views.

- MODAL-01 [major] Use a modal only with a clear benefit: critical information, a choice about the person's content, or a focused, narrowly scoped task.
- MODAL-02 [major] Keep modal tasks short and simple so people do not lose track of what they left.
- MODAL-03 [blocker] Always give an obvious way to dismiss, following platform convention (close or Cancel button in the top bar on mobile, buttons in the content on desktop, Esc key, swipe down on iOS sheets). A modal with no visible exit traps the user.
- MODAL-04 [major] Avoid a modal that behaves like an app inside the app; if it has sub-steps, provide one linear path and no buttons that could be mistaken for dismiss.
- MODAL-05 [blocker] If dismissing (button, Esc, outside click, or gesture) would discard user-entered content, warn and offer to save or keep editing.
- MODAL-06 [minor] Title the modal with its task, plus guidance text if helpful.
- MODAL-07 [major] Do not stack modals; close one before opening another. Never show more than one alert at once.
- MODAL-08 [minor] Use a full-screen modal for in-depth content or complex multistep editing (photo editing, markup, media).

Violations look like:
- Newsletter popup with a tiny low-contrast X, or an X that appears only after a delay.
- Cookie or promo modal that ignores Esc and outside clicks and has no close button.
- Clicking the backdrop of a long form modal closes it and loses all entered data.
- Modal opens a second modal opens a confirmation alert, three layers deep.
- Wizard modal with its own nav sidebar, back stack, and settings.

Platform-only notes:
- Platform components: alerts (all platforms), sheets, popovers, action sheets or confirmation dialogs, activity views; iPadOS, macOS, and visionOS may use a separate window for a distinct task.
- iOS action sheets are the conventional way to offer save or discard on dismissing edited content.

---

## Multitasking (MULTI)

Source: https://developer.apple.com/design/human-interface-guidelines/multitasking

Applies when: always for apps; on the web, when people switch tabs, windows, or apps mid-task, or the product runs in resizable windows or split views.

- MULTI-01 [blocker] Be ready to save and restore context at any moment; switching away and back must not lose state or input.
- MULTI-02 [major] Pause activities that need attention or active participation (games, video, timed quizzes) when people switch away, and resume as if they never left.
- MULTI-03 [major] Handle audio interruptions: pause long-form audio indefinitely for primary interruptions (call, another music app); duck or pause briefly for short interruptions (navigation prompts) and restore afterward.
- MULTI-04 [major] Finish user-started tasks (downloads, uploads, exports, processing) in the background when no further input is needed.
- MULTI-05 [minor] Notify on completion of an important task people started then left; do not notify about routine or secondary tasks.
- MULTI-06 [major] Adapt gracefully to any window size the system or user picks (split view, resized windows, narrow browser windows).

Violations look like:
- Web form that resets when the tab is backgrounded and the page is discarded, with no draft restore.
- Upload that stops if the user switches tabs or the phone locks.
- Video keeps playing with sound after switching to another app on mobile; or a game keeps running and the player dies while away.
- Layout breaks or hides key controls when the browser window is half-width.

Platform-only notes:
- iPadOS: apps can run full screen or windowed with system window controls; apps get no signal about the configuration chosen; support multiple windows where useful.
- macOS: multitasking is the default; respect window state visuals.
- visionOS: do not alter window edges (the system feathers inactive windows); keep video playing when people look at another window; expect audio to duck when not Now Playing.
- iOS and tvOS: support Picture in Picture for video and calls where applicable.
- Not supported on watchOS.

---

## Offering help (HELP)

Source: https://developer.apple.com/design/human-interface-guidelines/offering-help

Applies when: the product has tooltips, tips, coach marks, help panels, tutorials, or in-product docs.

- HELP-01 [major] Fit help to the task: short inline help for one- or two-step tasks, tutorials for complex multistep goals; relate help to what the person is doing right now.
- HELP-02 [major] Help is easy to dismiss or skip.
- HELP-03 [major] Use language and images that match the current input and device (do not say "click" on touch, "tap" on desktop, or show a game controller when a remote is in use).
- HELP-04 [minor] Keep help content inclusive.
- HELP-05 [minor] Do not explain standard components; explain what this specific control does here. For a nonstandard control or input, orient people quickly, preferring animation or graphics over long text.
- HELP-06 [minor] Choose tip style to fit: popover tip to keep flow, inline tip to keep surrounding info visible; annotation-style when pointing at a control, hint-style when not.
- HELP-07 [minor] Tips are for simple features; more than 3 actions is too complex for a tip.
- HELP-08 [major] Tips are 1 to 2 sentences, action-oriented, and contain no promotional content or content about unrelated features.
- HELP-09 [major] Target tips: do not show them to people who already use the feature; cap frequency (for example, at most one tip per 24 hours).
- HELP-10 [minor] Include a familiar symbol for the feature in the tip (filled variant preferred), but do not duplicate an image the tip already points at.
- HELP-11 [minor] A tip may include a button to the relevant setting or more info.
- HELP-12 [minor] Tooltips describe only the hovered control and start with a verb ("Restore default settings").
- HELP-13 [minor] Tooltips do not repeat the control's name.
- HELP-14 [minor] Tooltips stay within about 60 to 75 characters; if more is needed, simplify the UI.
- HELP-15 [minor] Tooltips use sentence case; omit end punctuation on fragments unless house style requires it.
- HELP-16 [minor] Consider state-specific tooltip text for controls with multiple states.

Violations look like:
- Product tour that stacks five coach marks and cannot be skipped.
- Tip bubble that advertises the paid plan.
- Same "Try keyboard shortcuts!" tip shown on every visit to a power user.
- Icon-only toolbar buttons with no tooltips or accessible names.
- Tooltip that reads "Bold: Click this button to make your selected text bold, which emphasizes it."

Platform-only notes:
- Apple's TipKit implements tips and eligibility rules.
- Tooltips (help tags) apply to macOS and visionOS, including iPhone and iPad apps running on Mac.

---

## Onboarding (ONBOARD)

Source: https://developer.apple.com/design/human-interface-guidelines/onboarding

Applies when: the product has a first-run flow, welcome screens, product tour, setup wizard, or tutorial.

- ONBOARD-01 [major] Onboarding is fast, enjoyable, and optional; ideally the product teaches itself through use.
- ONBOARD-02 [major] Teach by doing: let people try the action safely instead of reading slides.
- ONBOARD-03 [minor] Prefer contextual tips placed near the relevant UI over one big up-front flow.
- ONBOARD-04 [major] A required onboarding flow must be brief and must not demand memorizing lots of information.
- ONBOARD-05 [blocker] A separate tutorial must be skippable; once skipped, do not show it again on later launches, and keep it findable in help, account, or settings.
- ONBOARD-06 [minor] Teach the product, not the device or OS.
- ONBOARD-07 [minor] A splash screen, if any, stays up only long enough to absorb at a glance.
- ONBOARD-08 [major] Do not make people wait for large downloads before they can start; ship enough to begin immediately.
- ONBOARD-09 [minor] Keep license terms and disclaimers out of onboarding where possible; if they must appear, integrate them without derailing the flow.
- ONBOARD-10 [major] Postpone non-essential setup and customization; ship good defaults so people can start right away.
- ONBOARD-11 [major] Ask for permissions in context: during onboarding only if the product cannot work without them (with an explanation of why and the benefit); otherwise at first use of the dependent feature.
- ONBOARD-12 [major] Do not ask for ratings, reviews, or purchases before people have experienced the product.

Violations look like:
- Six-screen carousel with no Skip button before the app is usable.
- Tutorial replays on every launch after being dismissed.
- First-run wizard demanding profile photo, team invites, integrations, and theme choice before showing the product.
- App requests camera, contacts, location, and notifications in a row on first open, none explained.
- "Rate us 5 stars" or a paywall shown on the second screen of onboarding.

Platform-only notes:
- Apple expects license agreements to be shown by the App Store, not the onboarding flow.
- Onboarding runs after launch completes; it is not part of the launch screen.

---

## Playing audio (AUDIO)

Source: https://developer.apple.com/design/human-interface-guidelines/playing-audio

Applies when: the product plays sound of any kind: media, sound effects, alerts, voice, background music, or recordings.

- AUDIO-01 [major] Respect silent mode and mute: non-essential sounds (UI clicks, effects, game music) stay silent when the device is silenced; only audio people explicitly start (media, alarms, calls) plays.
- AUDIO-02 [major] Respect the system volume as the final control; mix relative levels internally but never change overall system volume.
- AUDIO-03 [blocker] When headphones or a Bluetooth output disconnect, pause playback immediately (do not blast through the speaker); on connect, reroute without interruption.
- AUDIO-04 [minor] Let people send audio to other outputs (AirPlay, Bluetooth, cast) unless there is a strong reason not to.
- AUDIO-05 [major] Do not stop other apps' audio unless the product truly needs exclusive sound; ambient sounds should mix with the person's music.
- AUDIO-06 [major] Respond to media keys and remote controls only when actively playing, in an audio context, or connected to an audio device; otherwise do not hijack them or halt other audio.
- AUDIO-07 [major] Never repurpose standard audio controls (play, pause, skip, volume keys) to mean something else; ignore controls you do not support.
- AUDIO-08 [minor] Build custom player controls only for commands the system lacks (custom skip increments, related live info).
- AUDIO-09 [minor] When temporary audio finishes, signal so other apps can resume.
- AUDIO-10 [major] After an interruption, resume automatically only when appropriate: media apps resume only after resumable interruptions (a call), not after the person started other audio; games may resume their ambient audio.
- AUDIO-11 [blocker] Never re-enable a microphone or restart recording after an interruption without the person knowing.
- AUDIO-12 [blocker] Never convey important information by sound alone; always pair with visual or textual cues.

Violations look like:
- Website that autoplays background music with sound on load.
- Mobile web game whose effects play even with the phone in silent mode.
- Pressing the keyboard play/pause key while a page is idle pauses the user's music app and does nothing else.
- Video call app that unmutes the mic after a phone call ends.
- Error communicated only by a beep.

Platform-only notes:
- iOS audio session categories: Solo ambient (silenced by switch, no mixing, no background), Ambient (silenced, mixes, no background), Playback (ignores switch, may mix, background allowed), Record, Play and record.
- Use the system volume view (MPVolumeView) for in-app volume and route picking.
- tvOS plays sound only on user-initiated interactions (no alert or notification sounds).
- visionOS: prefer playing sound (silence can feel broken); design custom sounds for custom elements; use Spatial Audio, vary repetitive sounds by randomizing pitch and volume; choose head-fixed versus object-tracked sound deliberately; Now Playing audio pauses when its window closes.
- watchOS: encode audio as 64 kbps HE-AAC; consider the system Now Playing view.
- macOS: notification sounds mix with other audio by default.

---

## Playing haptics (HAPT)

Source: https://developer.apple.com/design/human-interface-guidelines/playing-haptics

Applies when: the product triggers vibration or haptic feedback (mobile web Vibration API, native apps, game controllers, trackpads, styluses).

- HAPT-01 [major] Use standard haptic patterns only for their documented meaning; do not reuse a "success" or "failure" pattern for something else.
- HAPT-02 [major] Keep haptics consistent: each pattern maps to one cause so people learn it; never use the same pattern for opposite outcomes.
- HAPT-03 [minor] Use haptics to complement visual and audio feedback, matching intensity and sharpness to the animation and sound.
- HAPT-04 [major] Do not overuse haptics; frequent buzzes become tiresome.
- HAPT-05 [minor] In non-game apps, prefer short haptics tied to discrete events over long continuous vibration.
- HAPT-06 [major] Haptics are optional: people can turn them off and the product still works fully without them.
- HAPT-07 [major] Haptics must not disrupt camera, microphone, or motion sensor use.

Violations look like:
- Mobile web app that vibrates on every scroll tick or keystroke with no setting to stop it.
- Same buzz for "payment sent" and "payment failed".
- Vibration during video recording shaking the footage.

Platform-only notes:
- iOS feedback generator categories: notification (task outcome), impact (physical metaphor), selection (value changing).
- Custom haptics (Core Haptics) combine transient and continuous events with sharpness and intensity.
- macOS Force Touch trackpad patterns: alignment, level change, generic.
- watchOS named haptics: notification, up, down, success, failure, retry, start, stop, click (do not overuse click); Digital Crown detents on Series 4 and later.
- Apple Pencil Pro: avoid long continuous haptics.

---

## Playing video (VIDEO)

Source: https://developer.apple.com/design/human-interface-guidelines/playing-video

Applies when: the product plays video (embedded players, streaming, video ads, background or hero video, lessons).

- VIDEO-01 [major] Use the platform's standard player where possible; a custom player must mirror standard controls and behaviors so habits carry over.
- VIDEO-02 [major] Show video at its native aspect ratio; do not bake letterbox or pillarbox bars into the file (it shrinks the video in every mode and breaks PiP).
- VIDEO-03 [minor] Extra metadata (title, description, artwork) must not obscure playback.
- VIDEO-04 [major] Support expected input: Space toggles play and pause with a keyboard; remote or touch gestures work as on the platform; keyboard and assistive tech can reach all controls.
- VIDEO-05 [major] Prevent mixed audio when switching modes (PiP, full screen, other media); secondary audio sources must silence correctly.
- VIDEO-06 [major] Start content immediately when people choose it; no splash screens, detail screens, or intro animations between the choice and playback; any unavoidable interstitial is skippable.
- VIDEO-07 [minor] Resume automatically from the previous position for long content; do not ask "Resume?" when resuming is possible.
- VIDEO-08 [major] With multiple profiles, play under the correct profile; ask once when unknown.
- VIDEO-09 [minor] Skip loading screens if content loads quickly; if loading exceeds 2 seconds, show a plain black screen with a centered spinner, and only until enough has buffered to start.
- VIDEO-10 [minor] On exit, land people on a relevant screen (the item's detail view with Resume), not a disorienting root.
- VIDEO-11 [minor] Keep logos and non-interactive overlays small and unobtrusive.
- VIDEO-12 [major] Interactive overlays (quizzes, surveys) pause playback (about 0.5 seconds delay before pausing) and have a clear dismiss that resumes playback.
- VIDEO-13 [major] Do not auto-launch immersive or full-screen playback without the person choosing it.

Violations look like:
- Custom web player where Space scrolls the page instead of pausing.
- Clicking "Play" on a course lesson shows a 10-second branded intro before the content.
- "Do you want to resume from 23:14?" dialog every time.
- Mobile video embedded with black bars baked into the file, appearing tiny in full screen.
- Mid-roll quiz overlay with no close or continue.

Platform-only notes:
- Default modes: aspect-fill for 2:1 through 2.40:1; fit for 4:3, 16:9, up to 2:1, and above 2.40:1.
- TV app integration (tvOS): present your own black screen immediately; play on Space from Bluetooth keyboards; prepare the exit view early.
- tvOS: overlays in SDR and translucent to avoid image retention; transport controls and content tabs take a step or two at most.
- visionOS: let people choose when to start, use a small resizable window, keep surroundings visible; keep virtual content off playback controls; thumbnail track images 160 px wide for scrubbing; do not expand inline players to fill a window; use a RealityKit player for transitional video.
- watchOS: clips 30 seconds or less; H.264 High Profile, 160 kbps at up to 30 fps, 208x260 px full screen portrait or 320x180 px 16:9 landscape, 64 kbps HE-AAC audio; poster image reflects content and does not look like a control.

---

## Printing (PRINT)

Source: https://developer.apple.com/design/human-interface-guidelines/printing

Applies when: the product offers printing, or content people commonly print (invoices, tickets, reports, labels, documents).

- PRINT-01 [minor] Put Print where people expect it (File menu on desktop, share or action menu on mobile, optional toolbar button).
- PRINT-02 [minor] Disable or hide Print when nothing is printable or no printer is available.
- PRINT-03 [minor] Use the system print dialog for standard options (page range, copies, duplex); do not rebuild them.
- PRINT-04 [minor] App-specific print options go in a clearly named custom section; advanced options sit behind a disclosure labeled as advanced.
- PRINT-05 [minor] Make interdependent options obvious (disable options that conflict with the current choice).
- PRINT-06 [minor] Preview the effect of print settings when possible.
- PRINT-07 [minor] Remember changed print settings at least until the document closes, ideally with the document.

Violations look like:
- Web app whose "Print" button prints the whole app chrome, nav, and ads instead of the invoice (no print stylesheet).
- Custom print modal that duplicates orientation and copies controls the browser already provides.
- Print button active on an empty report that produces a blank page.

Platform-only notes:
- macOS: custom print panel category named after the app; optional page setup dialog for per-document size, orientation, scale (do not reimplement system features like orientation or reverse order).
- Not supported on tvOS and watchOS.

---

## Ratings and reviews (RATE)

Source: https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews

Applies when: the product asks people to rate, review, give NPS, or leave feedback (store rating prompts, in-app surveys, review popups).

- RATE-01 [major] Ask only after people have shown engagement (finished a level or a meaningful task); never on first launch or during onboarding.
- RATE-02 [major] Do not interrupt an active task or game; ask at a natural pause.
- RATE-03 [major] Do not pester: leave at least a week or two between requests and ask again only after more engagement.
- RATE-04 [major] Make the prompt dismissible in one tap or click and respect opt-out.
- RATE-05 [minor] Prefer the platform's standard rating prompt over a custom one.

Violations look like:
- "Enjoying the app? Rate us!" modal on first open.
- NPS survey pops up in the middle of checkout.
- Rating prompt reappears every session after being dismissed.
- Custom prompt that routes only happy users to the store and unhappy ones to a private form (misleads about ratings).

Platform-only notes:
- Apple's system prompt (RequestReviewAction) shows at most 3 times per app per 365 days and respects a global opt-out.
- Resetting the App Store summary rating per version trades currency for fewer total ratings.
- People can always rate in the App Store regardless of prompts.

---

## Searching (SEARCH)

Source: https://developer.apple.com/design/human-interface-guidelines/searching

Applies when: the product has search, filtering by keyword, find-in-page, or a command palette.

- SEARCH-01 [major] If search matters to the product, give it a primary, persistent position (top bar, toolbar, or dedicated tab).
- SEARCH-02 [major] Offer one clearly identified place that searches everything; local search within a section is a supplement that acts as a filter.
- SEARCH-03 [major] Always show the current scope (placeholder text like "Search invoices", scope bar, tokens, or a title).
- SEARCH-04 [minor] Offer recent searches before typing and suggestions or completions while typing.
- SEARCH-05 [major] Consider privacy before showing search history where others could see it; if history is shown, let people clear it.
- SEARCH-06 [minor] Let people narrow by attributes (date, size, type) with scopes or filters where useful.
- SEARCH-07 [minor] Provide find within a long document or page.
- SEARCH-08 [minor] Make content discoverable through the OS or platform search where available (system indexing, site metadata).

Violations look like:
- Search hidden in a hamburger menu on a content-heavy site.
- Three different search boxes (header, sidebar, help) that each search a different subset with no indication.
- Search field inside a folder view gives no hint it only searches that folder.
- Shared-screen search dropdown shows a person's previous queries with no way to clear them.

Platform-only notes:
- Native apps should index content for Spotlight, supply metadata importers for custom file types, use system open and save panels (which include search), and provide Quick Look generators.

---

## Settings (SET)

Source: https://developer.apple.com/design/human-interface-guidelines/settings

Applies when: the product has a settings, preferences, or account options area, or per-task options.

- SET-01 [major] Ship defaults that suit most people so no setup is needed before first use (auto-detect device capability rather than asking).
- SET-02 [minor] Keep the number of settings small; too many make the product harder and settings harder to find.
- SET-03 [minor] Open settings the expected way (Command-Comma on Mac, Esc in games, a standard settings or gear entry point).
- SET-04 [major] Do not ask for setup info you can detect (connected controller, dark mode, language, time zone).
- SET-05 [major] Respect OS-level settings (accessibility, reduced motion, text size, appearance, scrolling, authentication) and do not duplicate them in custom settings; a custom copy implies the system setting does not apply.
- SET-06 [minor] The settings area holds general, rarely changed options (account, saving behavior, key mappings, window layout).
- SET-07 [major] Put task-specific options (show or hide panels, sort, filter, reorder) in the view they affect, not in a distant settings page.
- SET-08 [minor] Put only the rarest options in the OS-level settings app, and link to them directly from the product.
- SET-09 [blocker] A setting the product offers must actually take effect; an ignored or silently reverted setting misleads.

Violations look like:
- App ships its own "Reduce motion" and "Dark mode" toggles that ignore the OS preference.
- List sort order only changeable from Settings, far from the list.
- Settings page with 80 toggles and no search or grouping.
- Game asks players to choose graphics quality and controller type on first launch instead of detecting them.

Platform-only notes:
- macOS: Settings item in the App menu (not toolbar buttons in the main window); document-level options in the File menu; dim minimize and zoom on the settings window; noncustomizable toolbar showing the active pane; window title names the current pane, or "App Name Settings" with one pane; reopen the last viewed pane.
- watchOS: apps do not add to the system Settings app; put a few essential options at the bottom of the main view or in a More menu.

---

## Undo and redo (UNDO)

Source: https://developer.apple.com/design/human-interface-guidelines/undo-and-redo

Applies when: the product lets people create, edit, move, or delete content.

- UNDO-01 [blocker] Reversible editing actions (typing, formatting, moving, deleting content) support undo; destructive actions without undo or confirmation lose data.
- UNDO-02 [major] Make the result predictable: label undo and redo with the action ("Undo Typing", "Redo Bold", "Undo Delete Row").
- UNDO-03 [major] Show the result: scroll to or highlight what changed, especially if it is off-screen, so people do not think undo did nothing.
- UNDO-04 [major] Support multiple levels of undo, back to a logical point such as opening or last save; avoid arbitrary small limits.
- UNDO-05 [minor] Consider batch undo for many small related changes, or a "revert to saved" option.
- UNDO-06 [major] Support standard undo entry points (Edit menu, Command-Z and Shift-Command-Z on Mac, Ctrl-Z and Ctrl-Y or Ctrl-Shift-Z on Windows and Linux, platform gestures); do not override them for other purposes.
- UNDO-07 [minor] Add dedicated undo and redo buttons only when necessary; use standard symbols and put them in the toolbar.

Violations look like:
- Web editor where Ctrl-Z is captured by the app but does nothing, or only undoes the last keystroke in a text field.
- "Item deleted" with no Undo option and no trash.
- Undo silently changes something in a collapsed section with no visual cue.
- Single-level undo in a design tool.

Platform-only notes:
- iOS and iPadOS: do not redefine three-finger swipe or shake-to-undo; undo alert titles take a one- or two-word description after the "Undo " or "Redo " prefix.
- macOS: undo and redo at the top of the Edit menu with Command-Z and Shift-Command-Z.
- Not supported on tvOS and watchOS.

---

## Workouts (WORK)

Source: https://developer.apple.com/design/human-interface-guidelines/workouts

Applies when: the product tracks workouts, fitness sessions, or live activity metrics during exercise.

- WORK-01 [major] During a session, show only the metrics that matter (time, distance, calories, pace) and relevant controls (lap, interval); hide unrelated navigation and catalogs.
- WORK-02 [minor] Make an active session visually distinct at a glance (live-updating metrics, unique layout).
- WORK-03 [blocker] Pause, resume, and stop are easy to find and hit while moving, with clear feedback when a session starts or stops.
- WORK-04 [major] When a sensor reading is unavailable (heart rate in water, GPS indoors), explain what is and is not being recorded and how values are estimated.
- WORK-05 [minor] End with a summary that confirms the session ended and shows what was recorded.
- WORK-06 [minor] Discard extremely short sessions automatically or ask whether to save them.
- WORK-07 [major] Text is legible in motion: large type, high contrast, most important metric easiest to read.

Violations look like:
- Fitness web app with a tiny stop button next to "delete workout".
- Session ends without any confirmation or summary; data silently missing.
- Heart rate shows "0" during a swim with no explanation.

Platform-only notes:
- watchOS: use workout sessions so the app stays on screen between wrist raises.
- Use Activity rings only for their documented meaning and colors.
- Workout sessions not supported on macOS, tvOS, or visionOS.

---

## Generative AI (GENAI)

Source: https://developer.apple.com/design/human-interface-guidelines/generative-ai

Applies when: the product uses a generative model to create, transform, summarize, or converse (chatbots, AI writing, image generation, AI agents, summaries).

- GENAI-01 [major] People stay in control: they can dismiss unwanted output and revert or retry transformations.
- GENAI-02 [blocker] Clearly identify where AI is used; never present AI as a human or AI-written content as human-authored.
- GENAI-03 [major] Use AI only where it adds clear value (time saved, better communication, creativity), not as decoration.
- GENAI-04 [major] Provide a non-AI path or graceful fallback when the AI feature is unavailable, offline, or declined, unless AI is the entire feature.
- GENAI-05 [major] Avoid inferring personal or cultural attributes; ask instead, and test for stereotypes across diverse users.
- GENAI-06 [major] State capabilities and limits up front; offer starter suggestions or example prompts for open-ended inputs.
- GENAI-07 [blocker] Tell people when their data goes to a server, what is shared, what is stored off-device, and whether it is used for training.
- GENAI-08 [blocker] Ask permission before using personal data or usage data with the model; use the minimum, and offer a clear opt-out. Get explicit consent for using sensitive data to improve or store models.
- GENAI-09 [major] Prefer on-device processing and minimize what is sent off-device.
- GENAI-10 [blocker] Warn that AI output may contain errors; do not use generated content for factual claims where a hallucination could misinform or harm.
- GENAI-11 [blocker] Do not let AI perform destructive or hard-to-reverse actions (delete, purchase, send) on someone's behalf without explicit confirmation.
- GENAI-12 [major] Put Edit, Undo, Retry, or Adjust near generated output, and visibly acknowledge when a correction takes effect.
- GENAI-13 [major] When a request is blocked or fails, say so in plain language and coach how to get a better result (examples of requests that work).
- GENAI-14 [major] Design for latency: show a loading state or generate in the background so the rest of the product stays usable.
- GENAI-15 [minor] Progress messages describe what is actually happening ("Summarizing your notes") rather than a generic "Processing"; errors say what happened and the next step.
- GENAI-16 [minor] Consider offering multiple distinct results to choose from.
- GENAI-17 [minor] Offer a voluntary, low-friction feedback control on outputs (thumbs up or down), placed where it does not interrupt, with an option for detailed reports.
- GENAI-18 [major] Test misuse, vague, sensitive, and out-of-scope prompts; guard against harmful output and reproducing copyrighted content.

Violations look like:
- Support chat that signs as a named human agent but is a bot.
- AI rewrite replaces the user's text with no undo or way to see the original.
- AI assistant that sends emails or deletes records on a vague instruction without confirming.
- Privacy policy silently allows training on user documents; no in-product disclosure or opt-out.
- AI summary of a medical or financial document shown as fact with no caveat.
- Generation spinner labeled "Thinking..." for 40 seconds that blocks the whole editor.
- Blocked prompt returns a blank result or a generic "Error".

Platform-only notes:
- Apple's Foundation Models framework needs a compatible device with Apple Intelligence on; plan for unavailability.
- Follow Apple's acceptable use requirements for Foundation Models and stricter rules for apps for kids.
