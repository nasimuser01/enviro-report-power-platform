# EnviroReport

Environmental incident reporting on Microsoft Power Platform. Staff triage, assign, work and close reports of illegal dumping, water pollution, injured wildlife and similar issues.

> Portfolio project with made-up data. Not a real government system; no real agency data, branding or logos.

## What's built

| Part | Technology | Status |
|---|---|---|
| Data and security | Dataverse tables, row-level security for 3 staff roles | ✅ |
| Staff app | Model-driven app, business rules, dashboard, Manager-only close (Power Fx) | ✅ |
| Automation | Power Automate flows F1–F4 with error handling | ✅ |
| AI assistant | Copilot Studio agent grounded in Dataverse, in a side pane | ✅ Built (needs credits to answer) |
| ALM | GitHub Actions: Dev → Test → Prod as a managed solution, with approval | ✅ |
| Pro-code | Azure Function (TypeScript), custom connector, React + TypeScript code app | 🔄 Working in Dev |
| Public form | Power Pages | ⏳ Planned |

## How it works

1. A report is created as **New** with a reference like `ER-001000`.
2. **F1** sets the region from the postcode and the priority and due date from the category.
3. A triage officer assigns it; **F2** emails the officer.
4. The officer logs actions and moves it to Resolved; **F3** emails the reporter on each status change.
5. **F4** escalates overdue reports to the region manager every hour.
6. Only a **Manager** can close a report.

## ALM

- One solution, `EnviroReport`, prefix `env`. Three Developer environments: Dev, Test, Prod.
- **Export from Dev** exports and unpacks the solution and opens a pull request.
- **Release** packs a managed solution from `main`, deploys to Test, then to Prod after approval. Values per environment come from `deployment-settings/`.
- GitHub signs in with a service principal; secrets are kept in GitHub Secrets.

## Pro-code

- `api/`: Azure Function. `GET /api/region?postcode=2153` → `{ "postcode": "2153", "region": "Sydney Metro" }`. Run with `npm install` and `npm start`.
- `connector/`: OpenAPI definition for the custom connector `GetRegionByPostcode`.
- `code-app/`: "My cases", a React + TypeScript app that lists open reports from Dataverse. Run with `npm install` and `pa app run`, then open the Local Play URL.

## Repo layout

```
.github/workflows/    Export and Release pipelines
deployment-settings/  Test and Prod values
solution/             Unpacked solution (source of truth)
api/                  Azure Function
connector/            Custom connector definition
code-app/             Code app
docs/                 Progress, decisions, stories, data model, tests, sample data
scripts/              Helper scripts
PROPOSAL.md           Project proposal and phase plan
```

## Docs

[Proposal](PROPOSAL.md) · [Progress](docs/progress.md) · [Decisions](docs/decisions.md) · [User stories](docs/user-stories.md) · [Data model](docs/data-model.md) · [Test plan](docs/test-plan.md)

## Author

Nasim Jani
