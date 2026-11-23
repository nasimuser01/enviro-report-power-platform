# Progress

## Current position
**Phase 0 – Setup: DONE ✅** (21 Nov 2026). Now: **Phase 1 – Data**, step 6 (security roles)

## Phase 0 checklist
- [x] 1. Create docs files (`progress.md`, `decisions.md`, `user-stories.md`, `data-model.md`, `test-plan.md`)
- [x] 2. Sign up for the Power Apps Developer Plan and create a developer environment with Dataverse — `EnviroReport Dev`
- [x] 3. Install Power Platform CLI, Node.js LTS and Git; sign in with `pac auth create` — Node v24.15.0, Git 2.38.0, auth profile on EnviroReport Dev (crm6, Australia)
- [x] 4. Create the publisher (`env`) and the `EnviroReport` solution — `envpublisher`, choice value prefix 78813, v1.0.0.0 unmanaged
- [x] 5. Initialise the Git repo, export and unpack the empty solution into `solution/`, first commit — `a859520`

**Phase 0 done when:** the empty solution exports and unpacks into the repo.

## Phase 1 checklist
- [x] 1. Design decisions: Status Reason, notes attachments, global Priority choice
- [x] 2. Global choice `env_priority`; tables Category and Region
- [x] 3. Report table — User/team-owned, Owner = assigned officer
- [x] 4. Action table and relationships — Report → Action Parental
- [x] 5. Sample data (made-up) — 6 categories, 4 regions, 10 reports; checkpoint commit `7800d4a`
- [ ] 6. Security roles (Triage Officer, Field Officer, Manager) and tests — roles, 4 test users, Triage team and assignments done; testing SEC-01…SEC-14 in `test-plan.md`
- [ ] 7. Export, unpack, commit

**Phase 1 done when:** each role sees only what section 5 of the proposal allows.

## Session log

### Session 1 – 21 Nov 2026
**Done**
- Read `PROPOSAL.md` and `CLAUDE.md`
- Created the docs files
- Created developer environment `EnviroReport Dev` (Dataverse ready)
- Installed PAC CLI (MSI, v2.16.1) and created auth profile for EnviroReport Dev
- Created publisher `envpublisher` (prefix `env`) and solution `EnviroReport`
- `git init`, exported unmanaged + managed, unpacked with `--packagetype Both`, added `.gitignore` / `.gitattributes`, first commit `a859520`

**Next**
- Phase 0 interview questions (3)
- Phase 1: tables, columns, relationships, sample data, security roles
- Push the repo to GitHub (if not done)

### Session 2 – 22–23 Nov 2026
**Done**
- Phase 1 steps 1–5: decisions, global choice, 4 tables, Parental Report → Action, sample data
- Checkpoint commit `7800d4a` (verified in XML: 2 org-owned + 2 user-owned tables, Report → Action cascades Assign/Share/Delete)

**Next**
- Step 6c: run security tests SEC-01…SEC-14 and record results

**Open questions**
- Only Managers may close reports: security roles can't restrict a status change by itself (Write covers it). Decide in Phase 2 (command bar / business logic) or Phase 3

**Lessons**
- Owner can't be edited in the data grid; use Assign (e.g. via `main.aspx?pagetype=entitylist&etn=env_report`)
- A team needs a security role before it can own records
- `unpack --packagetype Both` needs `X.zip` and `X_managed.zip` side by side
- Open `.md` files in VS Code, not Word (Word lock files `~$*` are now in `.gitignore`)
