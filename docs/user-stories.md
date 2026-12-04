# User stories

Each story links to tests in `test-plan.md`.

## Public

**US-01 Lodge a report.** As a member of the public, I want to report an issue from my phone, so the right team can deal with it.
- Choose a category; enter title, description, address and postcode; attach up to 3 photos
- Done in under 3 minutes; works with keyboard and screen reader (WCAG 2.2 AA)

**US-02 Get a reference.** As a member of the public, I want a reference number, so I can follow up.
- Shown on the confirmation page (`ER-000123`) and emailed if I gave an email
- I can't see other people's reports

**US-03 Stay informed.** As a reporter who gave an email, I want an email when my report's status changes.
- No email if I gave no address

## Triage Officer

**US-04 Region set automatically.** New reports get a region from the postcode and a due date from the category.

**US-05 Triage and assign.** I can see all reports, filter New ones, set priority and assign an officer, who gets an email with a link.

## Field Officer

**US-06 Work my cases.** I see only my reports and can't open other officers' reports.

**US-07 Record actions.** I can add actions (type, notes, date), see them on the report, and move it to In Progress or Resolved.

## Manager

**US-08 Escalation.** Every hour, overdue open reports are marked Escalated and the region manager gets an email.

**US-09 Dashboard.** I see open reports by region, category and age, and can drill into the list.

**US-10 Reassign and close.** I can reassign any report. Only managers can close.

## Platform

**US-11 Safe deployment.** The solution moves Dev → Test → Prod as a managed solution with no manual steps; environment variables and connections are set per environment.
