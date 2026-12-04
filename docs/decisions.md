# Decisions

What was decided and why, grouped by area.

## Setup and ALM

| Date | Decision | Why |
|---|---|---|
| 21 Nov | Publisher `envpublisher`, prefix `env`, choice prefix `78813`; solution `EnviroReport` | Every component is easy to find |
| 21 Nov | Source control: `pac solution export` + `unpack --packagetype Both` (XML) | The common format for pipelines |
| 21 Nov | PAC CLI installed with the Windows MSI | Some `pac` commands only work on the Windows install |
| 30 Nov | Moved Dev from a trial to a Developer environment | Trial environments expire and delete everything |
| 1 Dec | Build the pipeline before Power Pages | ALM is a key skill; later phases then deploy through it |
| 1 Dec | Dev, Test and Prod are Developer environments; GitHub Actions signs in with a service principal | Free, don't expire; no MFA prompt to block the pipeline |
| 1 Dec | Repo is public; Prod needs a reviewer's approval | Required reviewers need a public repo on a free plan; no secrets in the repo |
| 1 Dec | Solution changes reach `main` only through Export from Dev (pull request) | One reviewable path |
| 2 Dec | Release packs the managed solution from `main`, not from Dev | What ships is what was reviewed |
| 2 Dec | Per-environment values in `deployment-settings/`; connections shared with the service principal | Flows turn on after import with no manual fixes |
| 2 Dec | Staff app URL uses `appname=` instead of the app ID | The unique name is the same in every environment |
| 2 Dec | Smoke tests in Test only | Prod stays clean, like a live system |

## Data and security

| Date | Decision | Why |
|---|---|---|
| 21 Nov | Status uses built-in Status Reason (New → Resolved; Closed is inactive) | Native pattern; closed reports become read-only |
| 21 Nov | One global choice `env_priority` for Category and Report | Values always match, so F1 can copy the default |
| 21 Nov | Category and Region are organization-owned | Reference data everyone reads |
| 21 Nov | Report owner = assigned officer; new reports owned by the Triage team | Row security by owner: Field Officers see only their reports |
| 22 Nov | Action is user-owned with a Parental relationship from Report | Assigning a report moves its actions too |
| 22 Nov | Action "Done by" = built-in Created By | No extra User lookup |
| 21 Nov | Photos are notes attachments on Report | Works with the Power Pages form and the app timeline |

## Staff app

| Date | Decision | Why |
|---|---|---|
| 24 Nov | Only Managers close; staff work New → Resolved | Matches the role table; a sign-off step is realistic |
| 25 Nov | Close control in the app: Deactivate hidden, Power Fx "Close report" for Managers | Security roles can't separate closing from editing. Limit: an API call could still close (plug-in planned) |
| 25 Nov | BR1 and BR2 use Show Error Message (Entity scope) | Set Business Required only works on forms; this blocks bad saves on the server |

## Automation

| Date | Decision | Why |
|---|---|---|
| 28 Nov | F1 sets Region, Priority and Due date in one update | BR2 would reject a region without a priority |
| 28 Nov | F1 finds the region from postcode ranges in Dataverse | The Azure Function comes in Phase 5 |
| 2 Dec | Email through Office 365 Outlook with a Business Basic mailbox | The Mail connector can't be created in new environments |

## AI and pro-code

| Date | Decision | Why |
|---|---|---|
| 1 Dec | Copilot Studio agent grounded in Dataverse, signed in with Microsoft, opened in a side pane | User security applies; staff keep the list in view |
| 3 Dec | Region lookup as a TypeScript Azure Function behind a custom connector | Logic in code, called from flows like any connector |
| 4 Dec | Code app built with the new Power Apps CLI (`pa`) | Replaces the `pac code` commands |
| 4 Dec | Code app shows open reports without an owner filter | Dataverse security decides who sees what |
