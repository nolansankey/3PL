3PL Website V4.8 — December 18, 2026
Requires Apps Script V2.12 and one-time setupV48 migration.
Contains all V4.7.2 mobile/UI changes. No scoring, history, or picking-day rules changed.

DEPLOY
1. Back up the live spreadsheet, Code.gs and GitHub website. Keep the current deployment URL.
2. Replace Code.gs with the V2.12 file, save and run setupV48 once in the Apps Script editor. It adds only Registrations I and Players F (Phone number). It is safe to rerun. If it reports a column conflict, stop and inspect; it does not overwrite an occupied column. Do not run any initialization, cleanup, or scoring migration.
3. Deploy > Manage deployments > edit the existing web app > New version > Deploy. Keep the same URL and access settings. Immediately upload this website ZIP's contents to the GitHub Pages root. Older registration pages without a phone field cannot register against V2.12, so keep the deployment gap short.
4. Reload browser and PWA; cache/assets updated to 480. Existing accounts, approved registrations, picks, questions, scores, and ordinary sessions are preserved.

TEST
- Registration: blank phone fails; typical formatted phone accepted. Digits (including any country code) are stored as text in Registrations I, copied to Players F upon approval. Existing accounts/registrations without a phone are grandfathered; enter missing numbers manually in Players F.
- Create two disposable test registrations with different names. Keep both Pending. Commissioner > Registrations > Approve all 2 pending. Confirm both appear in Players, both registrations marked Approved, phone copied, no duplicate accounts, no commission access.
- Reset one test account: Commissioner > Registrations > Enable password reset. Confirm previous session and old password no longer work. On sign-in select that player and leave password blank, then select a new password, confirm and sign in. Existing picks remain. Repeat blank sign-in after reset: rejected. Use short password if testing no length requirement. Expired resets require renewal; commissioner account excluded.
- Security tradeoff: anyone knowing the player's name can claim a reset during its 24-hour authorization window. Enable only when the player is ready. Reset is one-time, expires, and does not expose a temporary password. No commissioner account can be reset this way.
- Performance: save picks, save questions, results and advance on practice days. Successful writes now usually return fresh page data in the same response; if it fails, the existing follow-up fetch is used. No stale data caching. Actual timing improvement needs live measurement.
- Check V4.7.2 spinner, native picker, safe area, PWA and Android on device.
- Do not reset production accounts merely to test; use a dedicated test player. Remove test data/accounts before official scoring starts using your established cleanup workflow.
Deferred: deeper history, optional dictation (native phone keyboard dictation already works), further performance measurement, beta feedback.
Verification: JS syntax, unit fixtures for scoring/order/partial drafts, account tests for migration, registration, approve-all, reset expiry/one-time use/privilege protection. No live or iPhone browser/device verification.
