# EnviroReport – Environmental Incident Reporting on Power Platform

**Type:** Personal practice project (portfolio)
**Target role:** Digital Applications Developer, Microsoft Practice team (DCCEEW, Clerk 9/10)
**Owner:** Nasim Jani
**Build partner:** Claude (see `CLAUDE.md`)
**Estimated effort:** 6 phases, about 35–45 hours in total

> This is a practice project with made-up data. It is not a DCCEEW system and does not use any DCCEEW data, branding or logos.

---

## 1. Problem

Members of the public and field staff see environmental issues: illegal dumping, water pollution, injured wildlife, damage in a national park. Reports arrive by phone, email and paper. They are hard to track, some are missed, and managers cannot see what is open or overdue.

## 2. Proposed solution

One Power Platform solution with four parts that share the same Dataverse data:

| Part | Technology | Who uses it |
|---|---|---|
| Public report form | Power Pages | Members of the public |
| Triage and case management | Model-driven Power App | Triage officers, field officers, managers |
| Notifications, routing, escalation | Power Automate | Automatic |
| Officer workspace ("My cases") | Power Apps code app (React + TypeScript) | Field officers |
| Address check | Azure Function (Node.js) + custom connector | Called by the flow and the code app |

## 3. Goals

1. A person can lodge a report in under 3 minutes on a phone, and gets a reference number by email.
2. Every report is assigned to the right region within 1 business day.
3. Any report not actioned in time is escalated to a manager automatically.
4. The whole solution moves from Dev to Test to Prod as a managed solution, with no manual steps.
5. All screens meet WCAG 2.2 AA.

## 4. Scope

**In scope**
- Lodge a report with category, description, location and up to 3 photos
- Triage: set priority, assign region and officer
- Actions log on each report
- Status changes with email updates to the reporter
- SLA timer and escalation
- Dashboard: open reports by region, category and age
- Security roles for 3 staff roles and 1 anonymous web role
- ALM: solution, environment variables, connection references, pipeline

**Out of scope**
- Real maps or GIS layers (a text address plus latitude/longitude is enough)
- Payments
- Mobile offline
- Integration with any real agency system

## 5. Users and security roles

| Role | Can do |
|---|---|
| Public (anonymous web role) | Create a report, see own confirmation page only |
| Triage Officer | Read and update all reports, assign officers |
| Field Officer | Read and update reports assigned to them, add actions |
| Manager | Read everything, reassign, view dashboards, close reports |

## 6. Data model (Dataverse)

Publisher prefix: `env`

**Report** (`env_report`)
| Column | Type | Notes |
|---|---|---|
| Reference | Autonumber | `ER-{SEQNUM:6}` |
| Title | Text | Required |
| Description | Multiline text | Required |
| Category | Lookup → Category | Required |
| Region | Lookup → Region | Set by flow from postcode |
| Priority | Choice | Low, Medium, High, Critical |
| Status | Choice | New, Triaged, Assigned, In Progress, Resolved, Closed |
| Location address | Text | |
| Postcode | Text | |
| Latitude / Longitude | Decimal | Optional |
| Reporter name | Text | Optional (anonymous allowed) |
| Reporter email | Email | Optional |
| Assigned officer | Lookup → User | |
| Due date | Date and time | Calculated from priority |
| Escalated | Yes/No | |
| Photos | File / Notes attachments | Max 3 |

**Category** (`env_category`): Name, Default priority, Target hours
**Region** (`env_region`): Name, Postcode ranges, Manager (Lookup → User)
**Action** (`env_action`): Report (lookup), Action type (choice), Notes, Action date, Done by

Relationships: Category 1–N Report, Region 1–N Report, Report 1–N Action.

## 7. Automation (Power Automate)

| Flow | Trigger | What it does |
|---|---|---|
| F1 New report | Report created | Calls address check, sets Region and Due date, emails the reference number |
| F2 Assignment | Assigned officer changes | Emails the officer with a link to the record |
| F3 Status update | Status changes | Emails the reporter (if an email was given) |
| F4 Escalation | Scheduled, every hour | Finds overdue open reports, sets Escalated = Yes, emails the region manager |

All flows are inside the solution and use connection references and environment variables. Each flow has error handling (a Scope with a "run after failed" branch).

## 8. Integration

- **Azure Function (Node.js, HTTP trigger):** takes a postcode, returns suburb, region code and whether the postcode is valid. Uses a small local JSON lookup, so it needs no paid service.
- **Custom connector:** OpenAPI definition for the function, secured with an API key.
- Used by flow F1 and by the code app.

## 9. Code app (React + TypeScript)

"My cases" workspace for field officers:
- List of reports assigned to the signed-in officer, with filter and sort
- Report detail with photos and actions timeline
- Add an action and change status
- Loading, empty and error states on every view
- Keyboard and screen-reader friendly

Reads and writes Dataverse through the Power Apps client library for code apps.

## 10. Phases and deliverables

| Phase | What gets built | Done when |
|---|---|---|
| 0. Setup | Developer environment, publisher, solution, GitHub repo, PAC CLI | Empty solution exports and unpacks into the repo |
| 1. Data | Tables, columns, relationships, sample data, security roles | Each role sees only what the table in section 5 allows |
| 2. Staff app | Model-driven app: forms, views, business rules, dashboard | A report goes from New to Resolved by staff, and only a Manager can close it |
| 3. Automation | Flows F1–F4, environment variables, connection references | All 4 flows pass their test cases |
| 4. Public form | Power Pages site, multi-step form, table permissions, confirmation page | Anonymous user can lodge a report with photos; accessibility check passes |
| 5. Pro-code | Azure Function, custom connector, code app | Officer can work a case end to end in the code app |
| 6. ALM and quality | Test and Prod environments, pipeline, test plan, README, demo | Managed solution deploys Dev → Test → Prod with no manual fixes |

## 11. Testing

- **Test plan** with test cases for each role, each flow and each form (kept in `docs/test-plan.md`)
- **Functional tests** run in Test after every deployment
- **Security tests:** try each restricted action as each role
- **Accessibility:** keyboard-only pass, screen reader pass, automated scan of the Power Pages form
- **Unit tests** (Vitest) for the code app and the Azure Function

## 12. Risks

| Risk | What to do |
|---|---|
| Developer environment limits (Power Pages and AI features run on trials) | Build Power Pages in one block during phase 4; export the site as soon as it works |
| Code app tooling changes often | Check the current Microsoft Learn docs before each CLI step |
| Scope grows | Finish phases 0–3 first. They alone make a complete demo |
| Personal data in sample records | Use made-up names and emails only |

## 13. What this project proves for the role

| Role requirement | Where it is shown |
|---|---|
| Power Apps, Power Automate, Dataverse, Power Pages | Phases 1–4 |
| Power Apps code apps | Phase 5 |
| Integrations using APIs and connectors | Phase 5 |
| Source control, automated deployment, testing, documentation | Phases 0 and 6 |
| Secure development and governance | Security roles, table permissions, environment variables |
| Accessibility and user experience | Phase 4 form and Phase 5 code app |
| Requirements definition | This proposal and `docs/user-stories.md` |
| Functional testing | `docs/test-plan.md` and results |

## 14. Optional stretch (after phase 6)

- AI: summarise long descriptions and suggest a category with AI Builder or Copilot Studio
- Canvas app for mobile field inspections
- Power BI report on the same data

## 15. Folder structure

```
enviro-report-power-platform/
  PROPOSAL.md          this file
  CLAUDE.md            how Claude should help
  README.md            written in phase 6
  docs/
    user-stories.md
    data-model.md
    test-plan.md
    decisions.md       short log of choices and why
    progress.md        what is done, what is next
  solution/            unpacked Power Platform solution (source control)
  code-app/            React + TypeScript code app
  api/                 Azure Function
  connector/           OpenAPI definition for the custom connector
```
