3PL Website V4.9 — December 20, 2026
Requires Apps Script V2.13. No spreadsheet schema migration or initialization is required when upgrading from V4.8.

CHANGES
- Week 1 Monday: no preseason results, no previous-week standings, and no Sunday column on league scoreboard. Weekly points and opt-out allowance start fresh.
- Week 2+ Monday: Sunday's results, three-pointers and airballs, then final prior-week standings with top 10 ranks (all ties at rank 10 included). First three ranks use the Prizes award icons. No prize dollar amounts. If the prior week is not completely scored, the standings show pending rather than premature winners. Monday scoreboard only shows Monday picks.
- Past Picks keeps full-week loading and hides Week 0 after the official season begins. This is display filtering, not a deletion of data.
- Commissioner active players and pending registrations sorted alphabetically.
- 3PL browser favicon, solid standalone status bar fill with safe-area spacing, updated asset cache.
- Home speed: one roster read for authenticated Home requests, indexed daily consensus, single rank calculation per metric, reused own score and daily picks, suppressed duplicate automatic refresh requests, and timing logs. No shared/stale cache of picks or scores. Actual production speed depends on Apps Script/Sheets/network latency.
- Previous V4.8 registration, phone number, bulk approvals, password reset and question scheduling functionality retained.

DEPLOY WHEN READY
1. Back up the league workbook, current Apps Script and current GitHub website.
2. Replace existing Code.gs with 3PL_Code_v2.13.txt (from companion ZIP). Save. Do not run setup or initialize. Deploy > Manage deployments > Edit > New version > Deploy, keeping existing URL and access settings.
3. Upload the website ZIP contents into the GitHub Pages root, including assets, icons, manifest and sw.js. Wait until GitHub Pages is live. Verify asset version 490 and backend version 2.13.
4. Reload in browser and force-quit/reopen installed PWA; if necessary reinstall the home screen app after confirming the site is updated.
5. Separately perform the live Week 0 to Week 1 turnover when ready. Finish Sunday's results and advance the active picking day to W01D01 only after the three valid Monday questions are ready. Back up/archive Week 0 questions, responses and response history before clearing the actual preseason records. Do not delete players, registration records, formula rows, historical season data, or Monday questions. Verify active day and season mode before deleting anything. This ZIP does not perform any data cleanup.

ACCEPTANCE CHECKLIST
[ ] Chrome favicon shows 3PL (may require a reload).
[ ] Commissioner player and pending registration lists alphabetical; save questions/result and advance work.
[ ] Week 1 Monday: Results / No results yet; Monday picks or pending questions; no Week 0, prior winners or Sunday scoreboard column; all official scores start at zero and weekly opt-out available.
[ ] Past Picks: no official results yet on first Monday; Week 0 absent; subsequent days load the full selected week and permit switching.
[ ] Week 2 Monday (fixture or future live check): Sunday results + prior-week final top ranks, only Monday picks in league scoreboard; pending standings until all prior results are final.
[ ] Save/edit picks; scores, consensus, opt-out reset, hidden picks, lock deadlines and refresh work.
[ ] iPhone installed PWA: solid navy status-bar/header area without fading, content does not overlap system icons, pull-to-refresh and refresh spinner still work. Check after force quit/reopen; if still faded, try reinstall and compare. Device-native appearance is not guaranteed by code.
[ ] Android installed PWA: install/open, sign-in persists, correct safe area and refresh.
[ ] Measure Home cold load and refresh before/after on same device/network; inspect Apps Script execution logs for 3PL timing readMs/scoreMs/assembleMs/totalMs. No timing target is guaranteed.

VERIFICATION
Local JS syntax, account/schedule regression fixtures, date rollover and Monday markup tests, full-week Past Picks, scoring and consensus comparison to V4.8, tie ranks and pending prior-week standings passed. Not verified on production or a physical iPhone/Android. Deeper historical stats deferred until Weeks 2–3. No live data altered by packaging.
