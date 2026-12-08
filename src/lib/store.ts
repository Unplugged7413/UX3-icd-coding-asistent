import type { Report } from '@/types'

const KEY = 'icd-assistant-reports'

export function loadReports(): Report[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Report[]) : []
  } catch {
    return []
  }
}

export function saveReports(reports: Report[]): void {
  localStorage.setItem(KEY, JSON.stringify(reports))
}

export function getReport(id: string): Report | undefined {
  return loadReports().find((r) => r.id === id)
}

export function upsertReport(report: Report): void {
  const all = loadReports()
  const idx = all.findIndex((r) => r.id === report.id)
  if (idx >= 0) all[idx] = report
  else all.unshift(report)
  saveReports(all)
}
