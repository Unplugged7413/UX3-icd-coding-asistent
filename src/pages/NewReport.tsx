import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Sparkles, Loader2 } from 'lucide-react'
import { sampleTexts } from '@/data/samples'
import { simulateModel } from '@/lib/model'
import { upsertReport } from '@/lib/store'
import type { Report } from '@/types'

export default function NewReport() {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function analyze() {
    if (text.trim().length === 0) {
      setError('Zadajte text lekárskej správy.')
      return
    }
    setError('')
    setBusy(true)
    const codes = await simulateModel(text)
    const report: Report = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      text,
      codes,
      finalized: false,
    }
    upsertReport(report)
    setBusy(false)
    navigate(`/vysledok/${report.id}`)
  }

  return (
    <div className="max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Nová správa</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#566078]">
          Vložte text lekárskej správy. Model analyzuje text a navrhne príslušné diagnostické kódy.
        </p>
      </header>

      <div>
        <label htmlFor="report-text" className="mb-2 block text-sm font-medium">
          Text správy
        </label>
        <textarea
          id="report-text"
          rows={10}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setError('')
          }}
          placeholder="Napr. Paciente de 64 años con antecedentes de hipertensión arterial…"
          className="w-full rounded-md border border-[#c9cfdd] bg-white px-4 py-3 text-[15px] leading-relaxed placeholder:text-[#9aa2b8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
          aria-invalid={!!error}
          aria-describedby={error ? 'text-error' : undefined}
        />
        {error && (
          <p id="text-error" role="alert" className="mt-2 text-sm text-[#b42318]">
            {error}
          </p>
        )}
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Alebo vyskúšajte ukážkový text:</p>
        <div className="flex flex-wrap gap-2">
          {sampleTexts.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setText(s.text)
                setError('')
              }}
              className="rounded-full border border-[#c9cfdd] bg-white px-3.5 py-1.5 text-[13px] transition-colors hover:border-[#0f766e] hover:text-[#0f766e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={analyze}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-md bg-[#0f766e] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b5c54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Sparkles size={16} aria-hidden />}
          {busy ? 'Model analyzuje…' : 'Analyzovať'}
        </button>
        <p className="text-xs text-[#8b93ab]">{text.trim().length} znakov</p>
      </div>
    </div>
  )
}
