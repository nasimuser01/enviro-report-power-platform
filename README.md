# EnviroReport

Environmental incident reporting on Microsoft Power Platform. Staff triage, assign, work and close reports of illegal dumping, water pollution, injured wildlife and similar issues.

> **Portfolio project with made-up data.** It is not a real government system, and it uses no real agency data, branding or logos.

## What's built

| Part | Technology | Status |
|---|---|---|
| Data model and security | Dataverse tables, global choice, autonumber, 3 security roles, owner team | ✅ Done |
| Staff app | Model-driven app: views, forms, business rules, dashboard, Power Fx command (Manager-only close) | ✅ Done |
| Automation | Power Automate flows F1–F4 (new report, assignment, status update, escalation) with Try/Catch, environment variable, connection references | ✅ Done |
| Staff assistant | Copilot Studio agent grounded in Dataverse, opened from the app in a side pane | ✅ Built (live answers need Copilot Studio capacity) |
| ALM pipeline | GitHub Actions: export from Dev into a pull request; managed release to Test and Prod with approval and deployment settings | ✅ Done |
| Public form | Power Pages multi-step form with table permissions | ⏳ Planned |
| Pro-code | Azure Function (TypeScript), custom connector (OpenAPI), "My cases" code app (React + TypeScript) | 🔄 Working in Dev; not yet in the pipeline |

## How it works

1. A report comes in with a **New** status and a reference like `ER-001000`.
2. Flow **F1** finds the region from the postcode, sets priority and a due date from the category, and sends the report to the Triage team.
3. A triage officer assigns it to a field officer (**F2** notifies them).
4. The field officer logs actions and moves it through **Triaged → Assigned → In Progress → Resolved** (**F3** sends status updates).
5. Flow **F4** escalates overdue reports to managers.
6. Only a **Manager** can close a report.

## Pro-code

- **Region lookup function** (`api/`): an Azure Function in TypeScript. `GET /api/region?postcode=2153` returns `{ "postcode": "2153", "region": "Sydney Metro" }`. It validates the input and returns 400 for a bad postcode and 404 when no region matches. Run it with `npm install` and `npm start` (Azure Functions Core Tools 4).
- **Custom connector** (`connector/region-lookup.swagger.json`): an OpenAPI 2.0 definition with one action, `GetRegionByPostcode`. It's in the EnviroReport solution and was tested from Power Platform through a dev tunnel. Next: deploy the function to Azure, secure it with Entra ID, and set the host per environment.
- **"My cases" code app** (`code-app/`): a React + TypeScript app that runs inside Power Apps, built with the Power Apps CLI (`pa`). It reads open reports from Dataverse through the generated `Env_reportsService`, sorts them by due date and flags overdue ones. Dataverse security decides which reports each user sees. Run it with `npm install` and `pa app run`, then open the Local Play URL.

## ALM

- Everything lives in one unmanaged solution, `EnviroReport`, with the publisher prefix `env`.
- Three Developer environments: **Dev**, **Test**, **Prod**.
- **Export from Dev** (`.github/workflows/export-from-dev.yml`) exports the solution, unpacks it into `solution/EnviroReport/`, and opens a pull request to review.
- **Release** (`.github/workflows/release.yml`) packs a managed solution from `main`, imports it to Test, then to Prod after an approval. Each environment's connections and app URL come from `deployment-settings/`, so the flows turn on with no manual fixes.
- GitHub connects with a service principal (an Entra app with an application user in each environment). The secrets are stored in GitHub Secrets, never in the repo.

## Repo layout

```
.github/workflows/   GitHub Actions pipeline (export, release)
deployment-settings/ Connection and environment variable values for Test and Prod
solution/            Unpacked EnviroReport solution (source of truth)
docs/                Progress, decisions, user stories, data model, test plan, sample data
scripts/             Helper scripts (assign test users and roles)
api/                 Azure Function (TypeScript): region lookup
connector/           Custom connector OpenAPI definition
code-app/            "My cases" code app (React + TypeScript)
PROPOSAL.md          Full project proposal and phase plan
```

## Docs

- [Project proposal](PROPOSAL.md)
- [Progress](docs/progress.md)
- [Design decisions](docs/decisions.md)
- [User stories](docs/user-stories.md)
- [Data model](docs/data-model.md)
- [Test plan](docs/test-plan.md)
- [Sample data](docs/sample-data/README.md)

## Author

Nasim Jani
