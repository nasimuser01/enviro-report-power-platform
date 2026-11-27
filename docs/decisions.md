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
| 26 Nov 2026 | BMad Method (v6.13.0-next) installed per project: `core-tools` and `method` modules in `.claude/skills/`, config in `_bmad/`, output in `_bmad-output/` | BMad docs say to install per project, not globally; these two modules cover planning, build and review. Founder and Toolsmith are not needed here |
