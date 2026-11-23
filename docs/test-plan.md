# Test plan

Test cases are added phase by phase. Each case links to a user story in `user-stories.md`.
Environment: EnviroReport Dev. Sign in as each test user in an InPrivate window.
Open reports with `https://org0a8e22ad.crm6.dynamics.com/main.aspx?pagetype=entitylist&etn=env_report` until the staff app exists (Phase 2).

## Phase 1 – Security roles

Setup: Jordan owns 3 reports, Sam owns 2, the Triage team owns 5.

| ID | Story | Role (user) | Steps | Expected result | Result | Date |
|---|---|---|---|---|---|---|
| SEC-01 | US-06 | Field Officer (Jordan) | Open the Reports list | Only Jordan's 3 reports are shown | ✅ Pass – 3 reports (Building waste, Chemical drums, Damaged walking track signs) | 23 Nov 2026 |
| SEC-01b | US-06 | Field Officer (Sam) | Open the Reports list | Only Sam's 2 reports are shown, none of Jordan's | ✅ Pass – 2 reports (Dead fish in lake, Kangaroo hit by car) | 23 Nov 2026 |
| SEC-02 | US-06 | Field Officer (Jordan) | Paste the URL of one of Sam's reports | Access error; the record does not open | ✅ Pass – "Access Is Denied": Jordan has no ReadAccess on Sam's report (direct URL without appid) | 23 Nov 2026 |
| SEC-03 | US-07 | Field Officer (Jordan) | Open own report, change Location address, save | Saves successfully | ✅ Pass | 23 Nov 2026 |
| SEC-04 | US-07 | Field Officer (Jordan) | Create an Action linked to own report | Action is saved and linked | ✅ Pass | 23 Nov 2026 |
| SEC-05 | US-06 | Field Officer (Jordan) | Select own report and look for Assign / Delete | Assign and Delete are not available (or fail) | ✅ Pass | 23 Nov 2026 |
| SEC-06 | US-06 | Field Officer (Jordan) | Try to create a new Category | Not allowed | ✅ Pass | 23 Nov 2026 |
| SEC-07 | US-05 | Triage Officer | Open the Reports list | All 10 reports are shown | | |
| SEC-08 | US-05 | Triage Officer | Assign a Triage-team report to Sam | Assign succeeds; Sam now sees 3 reports | | |
| SEC-09 | US-05 | Triage Officer | Try to edit a Category | Not allowed (read only) | | |
| SEC-10 | US-08, US-10 | Manager | Open the Reports list | All reports are shown | | |
| SEC-11 | US-10 | Manager | Reassign a report from Jordan to Sam | Assign succeeds | | |
| SEC-12 | US-10 | Manager | Create a new Category "Test category" | Saves successfully | | |
| SEC-13 | – | Triage Officer, Field Officer, Manager | Try to delete a report | Not allowed for any staff role | | |
| SEC-14 | US-07 | Triage Officer → Field Officer | Triage Officer adds an Action to a Triage-team report, then assigns the report to Jordan. Jordan opens it | Jordan sees the report and its Action (Parental cascade) | | |
