# Test plan

Test users: Triage Officer, Jordan and Sam (Field Officers), Manager. Use an InPrivate window per user.

## Security (Phase 1)

| ID | Who | Test | Expected | Result |
|---|---|---|---|---|
| SEC-01 | Jordan | Open the Reports list | Only Jordan's 3 reports | ✅ 23 Nov |
| SEC-01b | Sam | Open the Reports list | Only Sam's 2 reports | ✅ 23 Nov |
| SEC-02 | Jordan | Open Sam's report by URL | Access denied | ✅ 23 Nov |
| SEC-03 | Jordan | Edit own report | Saves | ✅ 23 Nov |
| SEC-04 | Jordan | Add an Action to own report | Saves and links | ✅ 23 Nov |
| SEC-05 | Jordan | Assign or delete own report | Not available | ✅ 23 Nov |
| SEC-06 | Jordan | Create a Category | Not allowed | ✅ 23 Nov |
| SEC-07 | Triage | Open the Reports list | All reports | ✅ 23 Nov |
| SEC-08 | Triage | Assign a report to Sam | Sam now sees it | ✅ 23 Nov |
| SEC-09 | Triage | Edit a Category | Read only | ✅ 23 Nov |
| SEC-10 | Manager | Open the Reports list | All reports | ✅ 23 Nov |
| SEC-11 | Manager | Reassign Jordan → Sam | Succeeds | ✅ 23 Nov |
| SEC-12 | Manager | Create a Category | Saves | ✅ 23 Nov |
| SEC-13 | All staff | Delete a report | Not allowed | ✅ 23 Nov |
| SEC-14 | Triage → Jordan | Add an Action, then assign the report | Jordan sees the report and its Action | ✅ 23 Nov |

## Staff app (Phase 2)

| ID | Who | Test | Expected | Result |
|---|---|---|---|---|
| BR-01 | Admin (data grid) | Latitude without Longitude | Save blocked on the server | ✅ 25 Nov |
| BR-02 | Admin (data grid) | Region without Priority | Save blocked on the server | ⏳ |
| BR-03 | Jordan | Open a report with reporter details | Reporter fields locked | ✅ 24 Nov |
| DB-01 | Manager | Open Reports overview | 3 charts and Escalated list | ✅ 25 Nov |
| DB-02 | Jordan | Open Reports overview | Charts count only Jordan's reports | ⏳ |
| CL-01 | Manager | Open an open report | "Close report" shown; Deactivate hidden | ✅ 27 Nov |
| CL-02 | Jordan | Form and grid | No Close report or Deactivate | ✅ 27 Nov |
| CL-03 | Triage | Set a report to Resolved | Allowed; can't close | ✅ 27 Nov |
| CL-04 | Manager | Close a Resolved report | Closed and read-only | ✅ 27 Nov |
| E2E-01 | Triage → Jordan → Manager | Full journey | New → Resolved → Closed, each step by the right role | ✅ 27 Nov |

## Flows (Phase 3, Dev, emails mocked)

| ID | Test | Expected | Result |
|---|---|---|---|
| FL-01 | Create a report: postcode 2153, no Priority | F1 sets Sydney Metro, Medium, due date; email sent | ✅ 30 Nov |
| FL-02 | Assign a report to Jordan | F2 emails Jordan with a link | ✅ 30 Nov |
| FL-03 | Change status of a report with a reporter email | F3 emails the reporter | ✅ 30 Nov |
| FL-04 | Make a report overdue, run F4 twice | Escalated = Yes, manager emailed; run 2 does nothing | ✅ 30 Nov |

## Pipeline (Phase 6)

| ID | Test | Expected | Result |
|---|---|---|---|
| ALM-01 | Run Export from Dev | Pull request with only the Dev changes | ✅ 2 Dec |
| ALM-02 | Run Release | Imports to Test; Prod waits for approval | ✅ 2 Dec |
| ALM-03 | Approve Prod | Imports to Prod; F1–F4 on; app opens | ✅ 2 Dec |
| ALM-04 | Open the staff app in Test | Loads | ✅ 2 Dec |
| ALM-05 | Create a report in Test | F1 fills Region, Priority, Due date; real email | ✅ 2 Dec |
| ALM-06 | Change the owner in Test | F2 real email; link opens Test | ✅ 2 Dec |
| ALM-07 | Change the status in Test | F3 real email | ✅ 2 Dec |
| ALM-08 | Overdue report in Test, run F4 | Manager gets a real email | ⏳ Needs a region manager |

## Pro-code (Phase 5, Dev)

| ID | Test | Expected | Result |
|---|---|---|---|
| PC-01 | Call the function with 2153 (local and through the tunnel) | 200 with Sydney Metro | ✅ 3 Dec |
| PC-01b | Call the function with abc and 9999 | 400 and 404 | ⏳ |
| PC-02 | Test the custom connector with 2153 | 200 with the region | ✅ 3 Dec |
| PC-03 | Open "My cases" in Local Play | Open reports by due date; overdue flagged | ✅ 4 Dec |
