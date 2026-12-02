# Decisions

Short log of choices and why. Newest at the bottom.

| Date | Decision | Why |
|---|---|---|
| 21 Nov 2026 | Publisher prefix `env`, solution name `EnviroReport` | Set in the proposal; one prefix keeps every component easy to find |
| 21 Nov 2026 | Use a free Power Apps Developer Plan environment for Dev | Free, includes Dataverse, enough for phases 0–5 |
| 21 Nov 2026 | Keep the unpacked solution in `solution/` under Git | Source control for every Power Platform change; needed for ALM in phase 6 |
| 21 Nov 2026 | Install PAC CLI with the Windows MSI | Some `pac` commands (e.g. `pac data`, `pac package deploy`) only work with the Windows install, and the MSI lets us switch versions |
| 21 Nov 2026 | Publisher `envpublisher` (display "EnviroReport Publisher"), prefix `env`, choice value prefix `78813` | Every table, column and choice value gets a recognisable, unique prefix |
| 21 Nov 2026 | Source control with `pac solution export` + `unpack --packagetype Both` (XML format), not `clone` (YAML) | Matches the proposal; XML is the classic format most pipelines and teams still use |
| 21 Nov 2026 | Report status uses the built-in Status Reason (Active: New, Triaged, Assigned, In Progress, Resolved · Inactive: Closed) | Native Dataverse pattern; closed reports become read-only and "Active" views work out of the box |
| 21 Nov 2026 | Photos stored as notes attachments on Report | Power Pages form supports multiple files with a max-files setting; photos show in the model-driven timeline |
| 21 Nov 2026 | One global choice `env_priority` (Low, Medium, High, Critical) for Category and Report | Options defined once, values always match, so a flow can copy the default priority to a report |
| 21 Nov 2026 | Category and Region are organization-owned | Reference data that everyone reads; no per-user ownership needed |
| 21 Nov 2026 | Report is User/team-owned; Owner = assigned officer (replaces the separate "Assigned officer" lookup). New reports are owned by a Triage team | Security roles filter rows by Owner, so Field Officer (User level) sees only own reports with native row security |
| 21 Nov 2026 | User table removed from the solution | System table we don't customise; keeps the solution small and safe to deploy |
| 22 Nov 2026 | Action is User/team-owned, with a Parental relationship from Report | Assigning or sharing a report cascades to its actions, so a Field Officer sees the actions on their own reports only |
| 22 Nov 2026 | Action "Done by" uses the built-in Created By; primary column is Subject | No extra User lookup (keeps User out of the solution); Created By is set automatically |
| 22 Nov 2026 | Sample data kept as CSV files in `docs/sample-data/` | Repeatable: the same made-up data can be loaded into Test later |
| 24 Nov 2026 | Only Managers close reports; staff work a report New → Resolved and the Manager closes it. Phase 2 "done when" in the proposal updated to match | Section 5 and the Phase 2 "done when" conflicted; a manager sign-off step is realistic and matches the role table |
| 25 Nov 2026 | Business rules (corrected): BR1 and BR2 use Show Error Message with Entity scope (server-side, block invalid saves); BR3 lock is All forms. Flow F1 must set Region and Priority in the same update | Set Business Required only applies on forms, even with Entity scope (Microsoft Learn). With BR2 on the server, F1 setting Region alone would be rejected |
| 25 Nov 2026 | "Only Managers close" enforced in the app: built-in Deactivate hidden, custom "Close report" command visible only to the Manager role (Power Fx). Server-side enforcement (plug-in) not built | Security roles can't separate closing from editing; low-code app control fits Phase 2. Honest limit: a direct API call could still close a report |
| 28 Nov 2026 | Scope for the deadline: finish Phase 3 next; Phases 4–6 after | The proposal's risk table: phases 0–3 alone make a complete demo |
| 30 Nov 2026 | Emails use Office 365 Outlook (Send an email V2) with a Microsoft 365 Business Basic trial mailbox for NasimJani | The Mail connector is restricted for new tenants; Gmail (consumer) can't be used with Dataverse in one flow. Outlook is the real-world pattern |
| 28 Nov 2026 | F1: Region from the Regions table (postcode ranges) for now; Due date = created time + Category target hours | The Azure Function address check is Phase 5; target hours live on Category |
| 30 Nov 2026 | Until a mailbox is ready, every email action uses a static result (mocked Succeeded) | Lets the flows be built and tested now; turn the static results off once Outlook works |
| 30 Nov 2026 | Move the solution from "EnviroReport Dev" (trial environment, expires in 21 days) to "Nasim Jani's Environment" (Developer type) by importing the unmanaged solution, then reloading sample data, users and roles | A trial environment and everything in it (solution, data, Power Pages trial site) is deleted when it expires; developer environments and developer sites don't expire while used |
| 1 Dec 2026 | Staff assistant built in Copilot Studio, grounded in Dataverse, authenticated with Microsoft, opened from the app in a side pane | Staff keep the list in view; user security applies to answers. Live use needs Copilot Studio capacity (licensing, not design) |
| 1 Dec 2026 | Build the ALM pipeline (Phase 6 core) before Power Pages (Phase 4) | ALM is a top job-ad skill, and later phases can then deploy through the pipeline |
| 1 Dec 2026 | Three Developer environments (Dev, Test, Prod) in Australia; GitHub Actions with a service principal (application user, System Administrator) | Free and don't expire; service principal works without MFA prompts. A narrower custom role would suit a real team |
| 1 Dec 2026 | Repo made public; `prod` GitHub environment has a required reviewer | Required reviewers need a public repo on a free account, and the CV links to the repo. No secrets are stored in the repo |
| 1 Dec 2026 | Solution changes reach `main` only through the Export from Dev workflow (branch + pull request) | One clean, reviewable path; the first run removed leftover files from manual unpacks |
| 2 Dec 2026 | Replace the Mail connector with Office 365 Outlook in all flows; M365 Business Basic trial for a mailbox | Mail connections can't be created in new environments, so Test/Prod imports would fail |
| 2 Dec 2026 | Staff app URL uses `main.aspx?appname=env_EnviroReportStaffTriageandcasemanage` per environment | The unique name is the same in every environment; avoids depending on an app GUID |
| 2 Dec 2026 | Release builds the managed solution from `main` (pack), not from Dev | What ships is exactly what was reviewed and merged |
| 2 Dec 2026 | Test and Prod connections are created by Nasim and shared with the service principal; their IDs live in the deployment settings files | The pipeline imports as the service principal, so it needs use of the connections to turn the flows on. Connection IDs aren't secrets |
| 2 Dec 2026 | Smoke tests run in Test only; Prod stays without test data | Prod acts like a live system |
