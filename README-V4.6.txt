3PL Website V4.6 — paired with Apps Script V2.9

DEPLOY BACKEND FIRST
Replace Code.gs with 3PL_Code_v2.9.txt, save, run setupV46, migrateScoringV46, diagnose3PL and diagnoseV46. Deploy a new version of the existing web app. Do not create a new endpoint or regenerate SESSION_SECRET. See the backend README for full instructions. Then upload all website files, preserving paths under assets/v3 and the root service worker. Preserve CNAME and unrelated historical archives. The service worker cache and asset version are bumped to V4.6. Sign in again after upgrading; V2.9 deliberately invalidates legacy sessions.

V4.6 changes
- Public registration accepts any nonempty password without minimum length or complexity rules; confirmation still required. New registrations are pending review. League B12 remains the open/closed toggle. Venmo normalization, optional free-text referral and duplicate-name protection are retained.
- Commissioner > Registrations supports approving/rejecting pending requests, resetting non-admin account passwords, and deactivating mock accounts. Reset passwords are shown once and must be shared privately. No commissioner rights can be granted by registering. Existing accounts retain their original passwords after setupV46 hashes readable credentials.
- Schedule: one Save questions button saves all changed editable questions in the selected day; Q1–Q3 order enforced, native five-minute step with typed minute values accepted, locked questions read-only. The server validates all submitted edits before writing.
- Home: Submit picks wording, retained green All changes saved state. Existing V4.5 Home layout, countdowns, refresh, consensus, results and scoreboard are retained.
- Week 0: all date math and schedule/past-picks navigation support W00. Practice points, opt-outs and participation can be tested normally; season totals never include Week 0. Statistics and Prizes pages mark preseason while Week 0 is active. The official statistics view excludes practice after Week 1 begins.
- Authentication: active roster, session epoch and credential version verified for every authenticated API action; deleted/deactivated accounts and old reset-password sessions cannot use the API. Existing signing secret is preserved.

Before publicly announcing registration: confirm index registration link, submit a disposable test account with short password, ensure Pending status and no login, approve from the commissioner page, sign in as the test account, and confirm Commissioner is unavailable. Retire the test account/row before the real launch as appropriate. Keep registration open by setting League B12 TRUE. Test mock players only privately; they will appear in the public sign-in dropdown until deactivated.

Local checks: mocked Apps Script and isolated browser UI tests pass. Live deployment, real Google Sheets formula evaluation, iPhone header, pull-to-refresh, offline behavior, actual PWA update and Android still need device verification.
