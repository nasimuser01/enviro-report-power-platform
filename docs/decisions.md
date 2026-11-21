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
