# Progress

## Current position
**Phase 0 – Setup: DONE ✅** (21 Nov 2026) · **Phase 1 – Data: DONE ✅** (23 Nov 2026) · **Phase 2 – Staff app: DONE ✅** (27 Nov 2026) · **Phase 3 – Automation: DONE ✅** (30 Nov 2026)
**Phase 3b – AI agent: DONE for this stage ✅** (1 Dec 2026)
**Phase 6 core – ALM pipeline: DONE ✅** (2 Dec 2026)
**Phase 5 – Pro-code: minimum version working in Dev 🔄** (3–4 Dec 2026)
Now: Phase 5 finish (push the code app into the solution, deploy the function) or Phase 4 – Power Pages

## Phase 0 checklist
- [x] 1. Create docs files (`progress.md`, `decisions.md`, `user-stories.md`, `data-model.md`, `test-plan.md`)
- [x] 2. Sign up for the Power Apps Developer Plan and create a developer environment with Dataverse — `EnviroReport Dev`
- [x] 3. Install Power Platform CLI, Node.js LTS and Git; sign in with `pac auth create` — Node v24.15.0, Git 2.38.0, PAC CLI 2.16.1 (MSI), auth profile on EnviroReport Dev (crm6, Australia)
- [x] 4. Create the publisher (`env`) and the `EnviroReport` solution — `envpublisher`, choice value prefix 78813, v1.0.0.0 unmanaged
- [x] 5. Initialise the Git repo, export and unpack the empty solution into `solution/`, first commit — `a859520`

**Phase 0 done when:** the empty solution exports and unpacks into the repo. ✅

## Phase 1 checklist
- [x] 1. Design decisions: Status Reason, notes attachments, global Priority choice
- [x] 2. Global choice `env_priority`; tables Category and Region (organization-owned)
- [x] 3. Report table — User/team-owned, Owner = assigned officer
- [x] 4. Action table and relationships — Report → Action Parental
- [x] 5. Sample data (made-up) — 6 categories, 4 regions, 10 reports in `docs/sample-data/`
- [x] 6. Security roles (Triage Officer, Field Officer, Manager), 4 test users, Triage team — SEC-01…SEC-14 all pass
- [x] 7. Export, unpack, commit — `059cd78`

**Phase 1 done when:** each role sees only what section 5 of the proposal allows. ✅

## Phase 2 checklist
- [x] 1. Decide who can close a report — Manager closes (proposal "done when" updated)
- [x] 2. Views: Report (Active, New, My open, Escalated, Closed) and Action; Quick Find and Lookup views updated
- [x] 3. Forms: Report main form (sections, Actions subgrid, timeline for photos), Action quick create; attachments enabled on Report; Region and Category forms fixed 30 Nov
- [x] 4. Business rules — BR1 coordinates pair and BR2 priority required when region set (Show Error Message, Entity, server-side); BR3 lock reporter details (All forms)
- [x] 5. Model-driven app "EnviroReport Staff": site map (Case work, Reference data), shared with the 3 roles
- [x] 6. Dashboard "Reports overview": 3 charts (region, category, age) + Escalated reports list; built in the classic designer
- [x] 7. Control who can close a report — Deactivate hidden, Power Fx "Close report" for Managers only
- [x] 8. Tests: BR-01…03, DB-01, CL-01…04, E2E-01 New → Closed by the right roles
- [x] 9. Export, unpack, commit — `0723e7d`

**Phase 2 done when:** a report goes from New to Resolved by staff, and only a Manager can close it. ✅

## Phase 3 checklist
- [x] 1. F1 New report: Region from postcode, Priority and Due date from Category (one update), email the reference — FL-01 pass
- [x] 2. Environment variable for the staff app URL (`env_StaffAppUrl`)
- [x] 3. F2 Assignment: email the new owner with a link — FL-02 pass
- [x] 4. F3 Status update: email the reporter — FL-03 pass
- [x] 5. F4 Escalation: hourly, overdue open reports → Escalated = Yes, email the region manager — FL-04 pass (idempotent on run 2)
- [x] 6. Tests FL-01…FL-04 — all pass (emails mocked with static results)
- [x] 7. Export, unpack, commit — `4490561` (4 flows, `env_StaffappURL`, connection references in the repo)

**Phase 3 done when:** all 4 flows pass their test cases. ✅

## Phase 3b checklist – AI agent (before Phase 4)
- [x] 1. Copilot Studio trial in the Developer environment
- [x] 2. Create "EnviroReport Staff Assistant" inside the EnviroReport solution
- [x] 3. Instructions (what it helps with; never changes status or closes reports; always quotes the reference)
- [x] 4. Knowledge: Dataverse tables Report, Action, Category; authentication with Microsoft (user security applies)
- [x] 5. Embedded in the staff app: "Assistant" command on the Reports grid and Report form opens the agent in a 400px side pane (custom page `env_AssistantChat`, kept in the app but hidden from navigation)
- [x] 6. Published and shared with the 4 test users — reaches the agent; stops at `EnforcementUsageCredits` (needs Copilot Studio capacity)
- [x] 7. Export, unpack, commit — `c292226`
- [ ] 8. Later: credits; tool (agent flow "Add action to report"); tests AG-01…AG-04; interview questions

## Phase 6 core checklist – ALM pipeline (moved before Phase 4)
- [x] 1. Test and Prod Developer environments (Australia): `envirotest.crm6`, `enviroprod.crm6`; Dev renamed "EnviroReport Dev"
- [x] 2. Service principal `EnviroReport-GitHub` (App ID `b03cef9e-…786f`) with `pac admin create-service-principal`; application user (System Administrator) in Dev, Test and Prod. Client secret expires 1 Dec 2027 — rotate before then
- [x] 3. GitHub: secrets `PP_TENANT_ID`, `PP_APP_ID`, `PP_CLIENT_SECRET`; variables `PP_DEV_URL`, `PP_TEST_URL`, `PP_PROD_URL`; environments `test` and `prod` (required reviewer). Repo made public
- [x] 4. Workflow "Export from Dev" (`.github/workflows/export-from-dev.yml`): export unmanaged + managed, unpack Both, branch + PR. Run #1 green (3m 24s), PR #1 merged — removed leftover files from manual unpacks
- [x] 5. Deployment settings `deployment-settings/test.json` and `prod.json`: Dataverse and Office 365 Outlook connection IDs, Staff app URL (`appname=`). Email moved from Mail to Office 365 Outlook in F1–F4 (Mail connections can't be created in new environments); static results off, real emails from Dev (PR #3)
- [x] 6. Workflow "Release" (`.github/workflows/release.yml`): pack managed from `main` → import to Test with settings → approval → Prod
- [x] 7. First release green to Test and Prod after the connections were shared with the service principal; F1–F4 on in both. Smoke test in Test: F1, F2, F3 pass with real emails (ALM-01…ALM-07). F4 not tested in Test (no region manager yet)
- [x] 8. README, decisions, test plan, interview questions updated

**Phase 6 core done when:** the managed solution deploys Dev → Test → Prod with no manual fixes. ✅ (one-time setup: share the connections with the service principal)

## Phase 5 checklist – Pro-code (minimum first)
- [x] 1. Azure Function `regionLookup` in TypeScript (`api/`): validates the postcode, 400/404/200; runs locally — `ef6ae5e`
- [x] 2. Dev tunnel (VS Code port forwarding, public); `X-Tunnel-Skip-AntiPhishing-Page` header for API calls; tested with curl
- [x] 3. Custom connector from OpenAPI (`connector/region-lookup.swagger.json`) inside the solution; Test operation 200 — `47c49a2`
- [x] 4. Code app "My cases" (`code-app/`) with the new Power Apps CLI (`pa`): Dataverse data source `env_report`, open reports by due date, overdue badge; runs in Local Play — `902cca2`
- [ ] 5. `npm run build` + `pa app push` into the EnviroReport solution
- [ ] 6. Deploy the function to Azure, secure it (Entra ID or function key), host from an environment variable; call it from F1
- [ ] 7. Plug-in for "only Managers close" (server-side)
- [ ] 8. Tests, docs, interview questions

## Phase 4 checklist
- [x] 0. Move the solution to "Nasim Jani's Environment" (now renamed "EnviroReport Dev", Developer, orgc25857c4.crm6) — import, flows on, connections, 4 users with roles, Triage team, command library shared, pac auth, sample data, assignments, smoke test FL-01. To do: Staff app URL current value
- [ ] 1. Clean up connection references: ~33 unused Office 365, 1 Gmail and 1 Mail reference left over from building; keep one Dataverse, one Mail (until Outlook) per flow
- [ ] 2. Create the Power Pages site (developer site, private by default) and add it to the solution
- [ ] 3. Web roles and table permissions: Anonymous can create Report, read Category
- [ ] 4. Report form page: fields, photos (attachments, max 3), CAPTCHA
- [ ] 5. Confirmation page
- [ ] 6. Tests: anonymous lodge with photos; keyboard and screen reader; automated accessibility scan
- [ ] 7. Download the site with PAC CLI, export, unpack, commit

**Phase 4 done when:** an anonymous user can lodge a report with photos, and the accessibility check passes.

## Session log

### Session 1 – 21 Nov 2026
- Phase 0 complete: docs, developer environment, PAC CLI, publisher and solution, Git repo, first commit `a859520`

### Session 2 – 22–23 Nov 2026
- Phase 1 complete: tables, relationships, sample data, security roles, 15 security tests, commit `059cd78`

### Session 3 – 24–27 Nov 2026
- Phase 2 complete: views, forms, business rules (corrected to server-side Show Error Message), app, dashboard, Manager-only close, E2E test, commit `0723e7d`

### Session 4 – 28–30 Nov 2026
- Phase 3: flows F1–F4 with Try/Catch scopes, environment variable, all 4 flow tests pass
- Email: Mail connector blocked for new tenants → Office 365 Outlook actions with static results until a mailbox is ready
- `progress.md` was accidentally emptied by a script on 25 Nov and rebuilt on 30 Nov

### Session 5 – 1–2 Dec 2026
- Phase 3b: staff assistant agent built, embedded in the app as a side pane, published and shared; blocked only by credits
- Pipeline: Test and Prod environments, service principal, GitHub secrets and environments, Export from Dev workflow (PR #1 merged), README added
- Mail connector can't be created in Test/Prod → switching to Office 365 Outlook; M365 Business Basic trial bought 2 Dec, waiting for provisioning

- 2 Dec (evening): real emails in Dev; Release workflow; first release Dev → Test → Prod; smoke test in Test (F1–F3 pass)

### Session 6 – 3–4 Dec 2026
- Phase 5 minimum: Azure Function, dev tunnel, custom connector, code app — all working in Dev

**Next (old, done)**
- When the mailbox is ready: replace Mail steps with Office 365 Outlook in F1–F4 (Dev), export through the pipeline, create Outlook connections in Test and Prod, finish the settings files
- Then the Release workflow, then Phase 4 (Power Pages), Phase 5 (pro-code)

**Open questions**
- F4 in Test: set a Manager on one region, then run F4 with an overdue report (ALM-08)
- Users and roles in Test/Prod: run `scripts/assign-users.ps1` against each environment when needed
- Email actions run with static results (mocked); switch them off once the Outlook mailbox works (Microsoft 365 Business Basic trial), then re-test FL-01…FL-04 emails
- "Only Managers close" is app-level only; a direct API call could still close a report (possible plug-in in Phase 5)
- ER-000011 (empty test row) — delete
- Remove the "Debug roles" command from the Report form before the demo
- DB-02: check the dashboard as a Field Officer

**Lessons**
- Code apps must run inside the Power Apps host (Local Play URL); opening the Vite dev server directly has no Dataverse connection
- `pa app init` and `pa app add data-source` must run inside the code app folder (it writes `power.config.json` there)
- The code app SDK returned choice values as numbers; use the generated label maps to show text
- A pipeline imports as the service principal, so the target environment's connections must be shared with it, or the flows can't turn on
- "Re-run" in GitHub Actions repeats the old commit and inputs; use "Run workflow" for a fresh export
- Static results carry over when you swap an action's connector; check them after the swap
- Use the Export from Dev workflow for solution changes; local unpacks over an old folder can leave stale files behind
- Custom pages opened in a side pane must stay in the app (untick "Show in navigation" instead of removing them)
- Embedded agents run the published version and need sharing; `EnforcementUsageCredits` means everything else works
- "EnviroReport Dev" turned out to be a trial environment (expires); always check Environment type = Developer before building
- A new connection reference was created each time an action was added; check the solution's connection references after building flows
- An editor tab with stale content can overwrite docs; close tabs without saving when files change on disk
- `unpack --packagetype Both` needs `X.zip` and `X_managed.zip` side by side
- Open `.md` files in VS Code, not Word (Word lock files `~$*` are in `.gitignore`)
- Owner can't be edited in the data grid; use Assign
- Assign fails if the new owner has no Read privilege on the table (check the user's roles in the right environment)
- A team needs a security role before it can own records
- Field Officer role had Append/Append To mixed up on Category and Region; found by reading the unpacked role XML
- Timeline error "not enabled for Notes" = table attachments were off; enabled later (one-way setting)
- Rename auto-generated subgrid labels ("New SG control…") for screen readers
- Set Business Required is form-only even with Entity scope; use Show Error Message (Entity) for server-side validation — proved in the data grid
- Dashboard designer canvas may not load; the classic solution explorer works. Untick Microsoft's system dashboards in the app
- The Mail connector is restricted for new tenants; use Office 365 Outlook with a licensed mailbox
- Region and Category main forms were empty; fixed (Category tab needed an internal name `tab_general`)
- Read-only form fields (Due date) can be set for tests through the data grid or the Dataverse API
