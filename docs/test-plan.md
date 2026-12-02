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
| SEC-07 | US-05 | Triage Officer | Open the Reports list | All 10 reports are shown | ✅ Pass | 23 Nov 2026 |
| SEC-08 | US-05 | Triage Officer | Assign a Triage-team report to Sam | Assign succeeds; Sam now sees 3 reports | ✅ Pass | 23 Nov 2026 |
| SEC-09 | US-05 | Triage Officer | Try to edit a Category | Not allowed (read only) | ✅ Pass | 23 Nov 2026 |
| SEC-10 | US-08, US-10 | Manager | Open the Reports list | All reports are shown | ✅ Pass | 23 Nov 2026 |
| SEC-11 | US-10 | Manager | Reassign a report from Jordan to Sam | Assign succeeds | ✅ Pass | 23 Nov 2026 |
| SEC-12 | US-10 | Manager | Create a new Category "Test category" | Saves successfully | ✅ Pass | 23 Nov 2026 |
| SEC-13 | – | Triage Officer, Field Officer, Manager | Try to delete a report | Not allowed for any staff role | ✅ Pass | 23 Nov 2026 |
| SEC-14 | US-07 | Triage Officer → Field Officer | Triage Officer adds an Action to a Triage-team report, then assigns the report to Jordan. Jordan opens it | Jordan sees the report and its Action (Parental cascade) | ✅ Pass | 23 Nov 2026 |

## Phase 2 – Staff app

| ID | Story | Role (user) | Steps | Expected result | Result | Date |
|---|---|---|---|---|---|---|
| BR-01 | US-04 | Admin (data grid, no form) | Enter Latitude only in the table data grid and save | Save blocked by the server: error on Longitude | ✅ Pass – "1 row is not saved" in the grid, so the rule runs on the server | 25 Nov 2026 |
| BR-02 | US-05 | Admin (data grid, no form) | On a report with no Priority, set a Region and save | Save blocked by the server: "Please select a priority when a region is assigned." | | |
| BR-03 | US-02 | Field Officer (Jordan) | Open a report with a reporter email | Reporter name and email are locked | ✅ Pass | 24 Nov 2026 |
| DB-01 | US-09 | Manager | Open Reports overview in the app | 3 charts count all open reports (11) by age, category and region; Escalated list shows (empty until Phase 3) | ✅ Pass | 25 Nov 2026 |
| DB-02 | US-09 | Field Officer (Jordan) | Open Reports overview in the app | Charts count only Jordan's reports | | |
| CL-01 | US-10 | Manager | Open an open report (form) | "Close report" shows; built-in Deactivate is hidden | ✅ Pass | 27 Nov 2026 |
| CL-02 | US-07 | Field Officer (Jordan) | Open own report (form) and the Reports list (grid) | No "Close report" and no Deactivate, in the form or the grid | ✅ Pass (grid and form) | 27 Nov 2026 |
| CL-03 | US-05 | Triage Officer | Open a report; set Status Reason to Resolved | Can resolve; no "Close report" and no Deactivate | ✅ Pass | 27 Nov 2026 |
| CL-04 | US-10 | Manager | On a Resolved report, select Close report and confirm | Report moves to Closed reports and becomes read-only | ✅ Pass | 27 Nov 2026 |
| E2E-01 | US-05, US-07, US-10 | Triage → Field Officer → Manager | Triage sets Priority and assigns to Jordan; Jordan adds an Action and sets Resolved; Manager closes | Report goes New → Triaged/Assigned → In Progress → Resolved → Closed, each step by the right role | ✅ Pass | 27 Nov 2026 |

## Phase 3 – Automation

| ID | Story | Role (user) | Steps | Expected result | Result | Date |
|---|---|---|---|---|---|---|
| FL-01 | US-01, US-02, US-04 | Triage Officer | Create a report: Category Air pollution, Postcode 2153, reporter email, no Priority | F1 sets Region (Sydney Metro), Priority (Category default: Medium), Due date (+ target hours) in one update; reporter gets the reference by email | ✅ Pass (email mocked) – ER-000014: Sydney Metro, Medium, due 1 Dec 8:57 PM; email step uses a static result until a mailbox is ready | 30 Nov 2026 |
| FL-02 | US-05 | Triage Officer → Field Officer | Assign a report to Jordan | F2 emails Jordan with a link to the record (check run history: To = Jordan) | ✅ Pass (email mocked) | 30 Nov 2026 |
| FL-03 | US-03 | Field Officer | Change Status Reason of a report that has a reporter email | F3 emails the reporter the new status; no email when there is no reporter email | ✅ Pass (email mocked) | 30 Nov 2026 |
| FL-04 | US-08 | Manager | Set a report's Due date in the past, run F4 | Escalated = Yes; region manager emailed; report shows in Escalated reports | ✅ Pass – ER-000014 (due 29/11) escalated; mocked email To manager@…; run 2 looped 0 times (no double escalation) | 30 Nov 2026 |

## Phase 6 core – ALM pipeline

Environments: Dev `orgc25857c4.crm6`, Test `envirotest.crm6`, Prod `enviroprod.crm6`.

| ID | Story | Role (user) | Steps | Expected result | Result | Date |
|---|---|---|---|---|---|---|
| ALM-01 | – | Nasim (GitHub) | Run "Export from Dev" | Export, unpack and a pull request with only the Dev changes | ✅ Pass – PR #1 and PR #3 | 1–2 Dec 2026 |
| ALM-02 | – | Nasim (GitHub) | Run "Release" | Managed solution packed from `main` and imported to Test; Prod waits for approval | ✅ Pass – after sharing the connections with the service principal | 2 Dec 2026 |
| ALM-03 | – | Nasim (GitHub) | Approve the `prod` deployment | Imported to Prod; F1–F4 on; app opens | ✅ Pass | 2 Dec 2026 |
| ALM-04 | – | Admin (Test) | Open the EnviroReport Staff app in Test | App loads | ✅ Pass | 2 Dec 2026 |
| ALM-05 | US-01, US-04 | Admin (Test) | Create a report: postcode in Sydney Metro, own email, no Priority | F1 sets Sydney Metro, Medium, due +72h; real confirmation email | ✅ Pass – ER-001000, email at 20:17 | 2 Dec 2026 |
| ALM-06 | US-05 | Admin (Test) | Change the report's owner | F2 sends a real email; the link opens Test (deployment settings value) | ✅ Pass – email at 20:20 | 2 Dec 2026 |
| ALM-07 | US-03 | Admin (Test) | Change the report's status | F3 sends the reporter a real email | ✅ Pass – email at 20:20 | 2 Dec 2026 |
| ALM-08 | US-08 | Admin (Test) | Set a region manager; make a report overdue; run F4 | Escalated = Yes; manager gets a real email | ⏳ Not run – no region manager in Test yet | |

