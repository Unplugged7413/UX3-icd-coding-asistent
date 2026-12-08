import type { AssignedCode } from '@/types'

// Simulácia klasifikačného modela pre prototyp.
// V reálnom projekte bude nahradená fine-tunovaným Transformerom (CodiEsp).
// Pravidlá nižšie napodobňujú keyword-based rozhodovanie s istotou.

interface Rule {
  keywords: string[]
  code: string
  base: number
}

const rules: Rule[] = [
  { keywords: ['hipertensión', 'hipertension'], code: 'I10', base: 0.93 },
  { keywords: ['diabetes mellitus tipo 2', 'diabetes'], code: 'E11', base: 0.91 },
  { keywords: ['amlodipino'], code: 'I10', base: 0.8 },
  { keywords: ['metformina'], code: 'E11.9', base: 0.86 },
  { keywords: ['neumonía', 'condensación pulmonar', 'estertores'], code: 'J18.9', base: 0.88 },
  { keywords: ['epoc', 'EPOC'], code: 'J44.1', base: 0.82 },
  { keywords: ['fiebre', 'tos'], code: 'J18.9', base: 0.66 },
  { keywords: ['fractura de cuello femoral'], code: 'S72.0', base: 0.95 },
  { keywords: ['fractura'], code: 'S72.0', base: 0.7 },
  { keywords: ['osteoporosis'], code: 'M81.0', base: 0.75 },
  { keywords: ['pancreatitis aguda'], code: 'K85.9', base: 0.92 },
  { keywords: ['lipasa'], code: 'K85.9', base: 0.78 },
  { keywords: ['hiperlipemia'], code: 'E78.5', base: 0.72 },
  { keywords: ['amiloide'], code: 'E85.4', base: 0.58 },
  { keywords: ['proteinuria'], code: 'N39.0', base: 0.55 },
  { keywords: ['hepatomegalia'], code: 'K76.0', base: 0.51 },
  { keywords: ['nefrología'], code: 'N18.9', base: 0.49 },
  { keywords: ['dificultad respiratoria'], code: 'J96.0', base: 0.6 },
  { keywords: ['nauseas', 'náuseas'], code: 'K29.7', base: 0.45 },
]

const RARE_CODES = new Set(['E85.4'])

function hashSeed(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function isRareCode(code: string): boolean {
  return RARE_CODES.has(code)
}

export async function simulateModel(text: string): Promise<AssignedCode[]> {
  // Simulovaná latencia inferencie
  await new Promise((r) => setTimeout(r, 900 + (hashSeed(text) % 800)))

  const lower = text.toLowerCase()
  const found = new Map<string, number>()

  for (const rule of rules) {
    const hits = rule.keywords.filter((k) => lower.includes(k.toLowerCase())).length
    if (hits > 0) {
      const conf = Math.min(0.97, rule.base + (hits - 1) * 0.05)
      const prev = found.get(rule.code)
      if (prev === undefined || conf > prev) found.set(rule.code, conf)
    }
  }

  // Výrazne krátky / všeobecný text -> model nevráti nič (problémový scenár)
  if (text.trim().length < 40) return []

  return [...found.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([code, confidence]) => ({
      code,
      confidence: Math.round(confidence * 100) / 100,
      source: 'model' as const,
      accepted: true,
    }))
}

export function confidenceTone(c: number): 'good' | 'warn' | 'bad' {
  if (c >= 0.8) return 'good'
  if (c >= 0.6) return 'warn'
  return 'bad'
}
