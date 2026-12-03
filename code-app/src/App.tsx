import { useEffect, useState } from 'react'
import { Env_reportsService } from './generated'
import {
  Env_reportsenv_priority,
  Env_reportsstatuscode,
  type Env_reports,
} from './generated/models/Env_reportsModel'
import './App.css'

// Columns we read from Dataverse (only what the screen needs).
const COLUMNS = [
  'env_reportid',
  'env_reference',
  'env_title',
  'statuscode',
  'env_priority',
  'env_duedate',
  'env_escalated',
]

function formatDate(value?: string): string {
  if (!value) return '–'
  return new Date(value).toLocaleString('en-AU', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function isOverdue(report: Env_reports): boolean {
  return !!report.env_duedate && new Date(report.env_duedate) < new Date()
}

function App() {
  const [reports, setReports] = useState<Env_reports[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      // Open reports only (statecode 0 = Active), soonest due first.
      // Dataverse security still applies: a Field Officer only gets their own reports.
      const result = await Env_reportsService.getAll({
        select: COLUMNS,
        filter: 'statecode eq 0',
        orderBy: ['env_duedate asc'],
        top: 50,
      })

      if (result.success) {
        setReports(result.data ?? [])
      } else {
        setError(result.error?.message ?? 'Could not load reports.')
      }
      setLoading(false)
    }
    load()
  }, [])

  return (
    <main className="page">
      <h1>My cases</h1>
      <p className="intro">Open environmental reports, soonest due first.</p>

      {loading && <p role="status">Loading reports…</p>}

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      {!loading && !error && reports.length === 0 && <p>You have no open reports.</p>}

      {!loading && !error && reports.length > 0 && (
        <table>
          <caption className="visually-hidden">Open reports</caption>
          <thead>
            <tr>
              <th scope="col">Reference</th>
              <th scope="col">Title</th>
              <th scope="col">Status</th>
              <th scope="col">Priority</th>
              <th scope="col">Due</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.env_reportid} className={isOverdue(r) ? 'overdue' : undefined}>
                <td>{r.env_reference ?? '–'}</td>
                <td>{r.env_title}</td>
                <td>{r.statuscode !== undefined ? Env_reportsstatuscode[r.statuscode] : '–'}</td>
                <td>{r.env_priority !== undefined ? Env_reportsenv_priority[r.env_priority] : '–'}</td>
                <td>
                  {formatDate(r.env_duedate)}
                  {isOverdue(r) && <span className="badge"> Overdue</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App
