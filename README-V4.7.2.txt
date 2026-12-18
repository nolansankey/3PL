3PL Website V4.7.2 — Dec 18, 2026
Website-only beta polish; requires unchanged Apps Script V2.11 (already paired with V4.7.1).
Deployment:
1. Keep a copy of GitHub Pages V4.7.1 for rollback.
2. Extract this ZIP and replace the website root files and assets, preserving repository settings, CNAME, and other unrelated files. Commit/push; wait for Pages deployment.
3. Do not change Apps Script, initialize, or edit the spreadsheet. Existing registration, picks, questions and scores remain untouched.
4. Reload browser and installed PWA; assets and service-worker cache bumped to 472. If iOS still shows old assets, close and reopen the PWA, then reload. The status-bar metadata may require removing and reinstalling the Home Screen shortcut; this may sign you out, but does not delete server data.
Changes:
- Compact loading spinners remain animated even when Reduce Motion is enabled; previous explicit disabling removed. No decorative animations added.
- Home save confirmation uses the existing green All changes saved button, without a duplicate notice at top. Errors/uncertain saves remain visible.
- Commissioner native date/time controls restored (one-minute precision) and styled to match. The full-day list of 288 choices removed.
- Mobile form text set to at least 16px to prevent iOS focus auto-zoom; pinch zoom stays available. Side gutters retained.
- Refresh schedule button centered on separate row above the spreadsheet link. Reloads latest server schedule (including direct spreadsheet edits); warns before discarding unsaved drafts.
- Experimental standalone iOS status bar: viewport-fit=cover, black-translucent system metadata and solid navy safe-area overlay.
Acceptance:
- Home: change pick, submit, verify rotating inline icon, solid saved choice/green confirmation, no top success notice.
- Home: use upper-right refresh and pull-to-refresh; verify spinner rotates until data returns, then success.
- Commissioner: navigate to Schedule on phone, verify matched date/time boxes and native hour/minute selector. Save a single future question and confirm earlier deadline reorders on save; refresh schedule after spreadsheet edit.
- Results and advancement: verify inline spinner while waiting. Use practice days only.
- iPhone PWA: check status bar top at rest and while scrolling; focus inputs and verify gutters do not disappear. Android beta check remains outstanding.
Verification: JS syntax and mocked V2.11 schedule ordering, stale snapshot protection, partial drafts, saved pick state, and static patch checks passed; browser animation and native iOS verification are outstanding (local browser binary unavailable).
Deferred: registration phone number capture, password-free reset, bulk approvals UI, page performance, history enhancements, optional dictation.
