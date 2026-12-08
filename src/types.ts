export interface IcdEntry {
  code: string
  title: string
  chapter: string
  rare?: boolean
}

export interface AssignedCode {
  code: string
  confidence: number // 0..1, for manual codes = 1
  source: 'model' | 'manual'
  accepted: boolean
}

export interface Report {
  id: string
  createdAt: string
  text: string
  codes: AssignedCode[]
  finalized: boolean
}
