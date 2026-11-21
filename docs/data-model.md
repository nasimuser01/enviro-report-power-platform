# Data model (Dataverse)

Publisher prefix: `env` · Solution: `EnviroReport`
Source: section 6 of `PROPOSAL.md`. Built in Phase 1.

## Tables

### Report (`env_report`)
| Display name | Logical name | Type | Required | Notes |
|---|---|---|---|---|
| Reference | `env_reference` | Autonumber | System | Format `ER-{SEQNUM:6}` |
| Title | `env_title` | Text (primary name) | Yes | |
| Description | `env_description` | Multiline text | Yes | |
| Category | `env_category` | Lookup → Category | Yes | |
| Region | `env_region` | Lookup → Region | No | Set by flow F1 from postcode |
| Priority | `env_priority` | Choice | No | Low, Medium, High, Critical |
| Status | `env_status` | Choice | Yes | New, Triaged, Assigned, In Progress, Resolved, Closed |
| Location address | `env_locationaddress` | Text | No | |
| Postcode | `env_postcode` | Text | No | |
| Latitude | `env_latitude` | Decimal | No | |
| Longitude | `env_longitude` | Decimal | No | |
| Reporter name | `env_reportername` | Text | No | Anonymous allowed |
| Reporter email | `env_reporteremail` | Email | No | |
| Assigned officer | `env_assignedofficer` | Lookup → User | No | |
| Due date | `env_duedate` | Date and time | No | Calculated from priority |
| Escalated | `env_escalated` | Yes/No | No | Default No |
| Photos | — | Notes attachments / File | No | Max 3 |

### Category (`env_category`)
| Display name | Logical name | Type | Notes |
|---|---|---|---|
| Name | `env_name` | Text (primary name) | |
| Default priority | `env_defaultpriority` | Choice | Same options as Report priority |
| Target hours | `env_targethours` | Whole number | Used to calculate due date |

### Region (`env_region`)
| Display name | Logical name | Type | Notes |
|---|---|---|---|
| Name | `env_name` | Text (primary name) | |
| Postcode ranges | `env_postcoderanges` | Text | e.g. `2000-2234` |
| Manager | `env_manager` | Lookup → User | Receives escalations |

### Action (`env_action`)
| Display name | Logical name | Type | Notes |
|---|---|---|---|
| Report | `env_report` | Lookup → Report | Required |
| Action type | `env_actiontype` | Choice | Options to decide in Phase 1 |
| Notes | `env_notes` | Multiline text | |
| Action date | `env_actiondate` | Date and time | |
| Done by | `env_doneby` | Lookup → User | |

## Relationships
| Parent | Child | Type |
|---|---|---|
| Category | Report | 1–N |
| Region | Report | 1–N |
| Report | Action | 1–N |

## Open questions (Phase 1)
- Status: custom choice column vs the built-in Status Reason
- Photos: notes attachments vs file columns
- Action type options
