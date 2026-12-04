# Data model

Publisher prefix `env` · Solution `EnviroReport`

## Report (`env_report`) – user or team owned

| Column | Logical name | Type | Notes |
|---|---|---|---|
| Reference | `env_reference` | Autonumber | `ER-{SEQNUM:6}` |
| Title | `env_title` | Text (primary) | Required |
| Description | `env_description` | Multiline text | Required |
| Category | `env_category` | Lookup → Category | Required |
| Region | `env_region` | Lookup → Region | Set by F1 from the postcode |
| Priority | `env_priority` | Choice (global) | Low, Medium, High, Critical |
| Status | `statecode` / `statuscode` | Built-in | Active: New, Triaged, Assigned, In Progress, Resolved · Inactive: Closed |
| Location address | `env_locationaddress` | Text | |
| Postcode | `env_postcode` | Text | |
| Latitude / Longitude | `env_latitude` / `env_longitude` | Decimal | Both or neither (BR1) |
| Reporter name / email | `env_reportername` / `env_reporteremail` | Text / Email | Optional |
| Due date | `env_duedate` | Date and time | Set by F1 from Category target hours |
| Escalated | `env_escalated` | Yes/No | Set by F4 |
| Owner | `ownerid` | Owner | Assigned officer; new reports owned by the Triage team |
| Photos | – | Notes attachments | Max 3 on the public form |

## Category (`env_category`) – organization owned

| Column | Logical name | Type |
|---|---|---|
| Name | `env_name` | Text (primary) |
| Default priority | `env_defaultpriority` | Choice (global `env_priority`) |
| Target hours | `env_targethours` | Whole number |

## Region (`env_region`) – organization owned

| Column | Logical name | Type | Notes |
|---|---|---|---|
| Name | `env_name` | Text (primary) | |
| Postcode ranges | `env_postcoderanges` | Text | e.g. `2000-2249` |
| Manager | `env_manager` | Lookup → User | Receives escalations |

## Action (`env_action`) – user or team owned

| Column | Logical name | Type | Notes |
|---|---|---|---|
| Subject | `env_subject` | Text (primary) | |
| Report | `env_report` | Lookup → Report | Required |
| Action type | `env_actiontype` | Choice | Site visit, Phone call, Email, Clean-up arranged, Referral |
| Notes | `env_notes` | Multiline text | |
| Action date | `env_actiondate` | Date and time | |
| Done by | `createdby` | Built-in | No extra User lookup |

## Relationships

| Parent → Child | Type |
|---|---|
| Category → Report | Referential |
| Region → Report | Referential |
| Report → Action | Parental (assign, share and delete cascade) |
