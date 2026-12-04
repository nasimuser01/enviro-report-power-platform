# Progress

## Status

| Phase | Status | Done when | Commit |
|---|---|---|---|
| 0. Setup | ✅ 21 Nov | Empty solution exports and unpacks into the repo | `a859520` |
| 1. Data | ✅ 23 Nov | Each role sees only what it should (SEC-01…14) | `059cd78` |
| 2. Staff app | ✅ 27 Nov | New → Resolved by staff; only a Manager closes | `0723e7d` |
| 3. Automation | ✅ 30 Nov | Flows F1–F4 pass their tests | `4490561` |
| 3b. AI assistant | ✅ 1 Dec (built) | Agent in the app, published and shared; live answers need credits | `c292226` |
| 6. ALM pipeline | ✅ 2 Dec | Managed solution deploys Dev → Test → Prod with no manual fixes | PR #3 |
| 5. Pro-code | 🔄 Working in Dev | Officer can work a case end to end in the code app | `902cca2` |
| 4. Public form | ⏳ Not started | Anonymous user lodges a report with photos; accessibility passes | |

Environments: Dev `orgc25857c4.crm6` · Test `envirotest.crm6` · Prod `enviroprod.crm6` (all Developer, Australia).

## Next

**Phase 5 – Pro-code**
- [x] Azure Function `regionLookup` (TypeScript), runs locally
- [x] Custom connector from OpenAPI, tested through a dev tunnel
- [x] Code app "My cases" (React + TypeScript), runs in Local Play
- [ ] Build and push the code app into the solution (`npm run build`, `pa app push`)
- [ ] Deploy the function to Azure, secure it, set the host per environment, call it from F1
- [ ] Plug-in so only Managers can close a report (server-side)

**Phase 4 – Power Pages**
- [ ] Site in the solution (developer site, private)
- [ ] Web roles and table permissions: Anonymous can create Report and read Category
- [ ] Report form with photos (max 3) and CAPTCHA; confirmation page
- [ ] Tests: anonymous lodge, keyboard and screen reader, accessibility scan

**Phase 3b – AI assistant (later)**
- [ ] Copilot Studio capacity; tool "Add action to report"; tests AG-01…04

## Open items

- F4 in Test: set a region Manager, then test escalation (ALM-08)
- DB-02: check the dashboard as a Field Officer
- Clean up unused connection references in Dev
- Remove the "Debug roles" command from the Report form
- Delete test rows (ER-000011, smoke test reports)
- Rotate the pipeline's client secret before 1 Dec 2027

## Lessons

**Platform**
- Check the environment type is Developer before building; trial environments expire.
- Set Business Required only works on forms. Use Show Error Message (Entity scope) for server-side checks.
- Assign fails if the new owner has no Read privilege. A team needs a role before it can own records.
- Each new action can create a new connection reference; check the solution after building flows.

**ALM**
- The pipeline imports as the service principal, so share the target connections with it.
- Use "Run workflow", not "Re-run": a re-run repeats the old commit and inputs.
- Change the solution only through Export from Dev; local unpacks can leave stale files.
- Static results carry over when you swap an action's connector.

**Pro-code and AI**
- Code apps need the Power Apps host (Local Play URL) to reach Dataverse; localhost alone doesn't.
- Run `pa` commands inside the code app folder.
- A side-pane custom page must stay in the app (hide it from navigation instead of removing it).
- Embedded agents run the published version and must be shared.

**Docs**
- Edit `.md` files in VS Code, not Word; close stale editor tabs without saving.
