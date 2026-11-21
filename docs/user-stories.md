# User stories

Based on sections 3–5 of `PROPOSAL.md`. Each story has acceptance criteria that feed `test-plan.md`.

## Public

**US-01 Lodge a report**
As a member of the public, I want to report an environmental issue from my phone, so that the right team can deal with it.
- I can choose a category, enter a title, description, address and postcode
- I can attach up to 3 photos
- I can finish in under 3 minutes on a phone
- The form works with keyboard only and a screen reader (WCAG 2.2 AA)

**US-02 Get a reference number**
As a member of the public, I want a reference number on screen and by email, so that I can follow up later.
- The confirmation page shows a reference like `ER-000123`
- If I gave an email, I receive the reference by email
- I can only see my own confirmation page, not other reports

**US-03 Stay informed**
As a reporter who gave an email, I want an email when the status of my report changes, so that I know it is being handled.
- An email is sent when status changes (e.g. Triaged, In Progress, Resolved, Closed)
- No email is sent if I did not give an email address

## Triage Officer

**US-04 Region set automatically**
As a triage officer, I want each new report to get a region and due date automatically, so that I can triage faster.
- Region is set from the postcode by the address check
- Due date is calculated from the priority / category target hours
- An invalid postcode is flagged for manual review

**US-05 Triage and assign**
As a triage officer, I want to set priority, region and officer on a new report, so that it reaches the right person within 1 business day.
- I can see all reports and filter by status "New"
- I can set priority and assign an officer
- The assigned officer gets an email with a link to the record

## Field Officer

**US-06 Work my cases**
As a field officer, I want to see only the reports assigned to me, so that I can focus on my work.
- "My cases" lists only my reports, with filter and sort
- I cannot open reports assigned to other officers

**US-07 Record actions**
As a field officer, I want to add actions and change the status of my report, so that there is a full history of what was done.
- I can add an action with type, notes and date
- Actions show as a timeline on the report
- I can change the status to In Progress or Resolved

## Manager

**US-08 Escalation**
As a manager, I want overdue open reports escalated to me automatically, so that nothing is missed.
- Every hour, overdue open reports are marked Escalated = Yes
- The region manager receives an email for each escalated report

**US-09 Dashboard**
As a manager, I want a dashboard of open reports by region, category and age, so that I can see where the backlog is.
- Dashboard shows counts by region, category and age band
- I can drill down into the list of reports

**US-10 Reassign and close**
As a manager, I want to reassign and close any report, so that I can balance workload and finish cases.
- I can read every report and change the assigned officer
- Only managers can set status to Closed

## Platform

**US-11 Safe deployment**
As the developer, I want the solution to move Dev → Test → Prod as a managed solution with no manual steps, so that releases are repeatable.
- Environment variables and connection references are set per environment
- A pipeline deploys the managed solution
