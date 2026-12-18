3PL Website V4.7.1 — Dec 18, 2026
Final beta usability revision; supersedes V4.7. Requires Apps Script V2.11.
1. Back up current GitHub Pages files and Apps Script Code.gs.
2. Replace Code.gs with 3PL_Code_v2.11.txt, Save, Deploy > Manage deployments > Edit existing web app > New version > Deploy. Keep same URL, credentials, access settings and spreadsheet. No setup, initialization, migration or cleanup.
3. Upload full website ZIP contents to GitHub Pages root; preserve any CNAME and repo settings. Wait for deployment. Relaunch PWA or reload the site. Cache/assets bumped to 471.
4. Confirm existing Friday picks and Week 0 scores are preserved.
5. Schedule Saturday: save one question alone. Then add an earlier deadline; saved questions should immediately renumber chronologically. Equal times preserve original slot order. Active/released day slots never change. Reload and verify.
6. Test incomplete drafts: leave one new slot partially typed while saving another valid question. Completed questions should save and reorder; the incomplete draft is retained in the remaining slot with highlighted fields. Drafts are local to the current form, not posted; leaving/refreshing prompts before discarding.
7. Attempt advance before all three questions are complete; it must stay unavailable. When advancing with all required questions and current results complete, chronological order is checked again.
8. Home: an unchanged saved selection is solid green/red/blue without a separate border/checkmark. Changed draft has solid background, previous saved selection has matching colored border. Warning is shown near submit. Saving, results, scheduling and advancement show inline rotating spinner then green confirmation on success; errors remain near relevant control.
9. Five-minute time selector remains. Existing saved odd minutes are preserved. Optional league and HTTPS game information links remain optional.
10. Backend accepts new website schedule snapshots and rejects stale future edits. If seeing "Update or refresh website", reload V4.7.1; older website builds cannot save future schedules against V2.11.
Local JS syntax, mocked save/advance order, stale protection, incomplete draft mapping, selection markup and ZIP tests passed. Full native browser/device and live deployment verification remain. No production changes made in building this package.
Deferred: iPhone header blur, password-free reset, bulk approvals, performance optimization, history enhancements, optional dictation.
