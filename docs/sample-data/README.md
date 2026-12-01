# Sample data

Made-up data for the Dev environment only. All names, addresses and emails are fake (`example.com`).

Import order (parents first): `categories.csv` → `regions.csv` → `reports.csv` → `actions.csv`.
Import actions **before** assigning reports to officers: the parental relationship then moves each action to the report's new owner.
Lookups (Category, Region, Report) are matched by name, so import the parent tables first.
