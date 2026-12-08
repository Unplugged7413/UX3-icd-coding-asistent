import { Info } from 'lucide-react'

// Simulované hodnoty – v reálnom projekte budú vypočítané z natrénovaného modela (CodiEsp).
const metrics = [
  { label: 'Micro F1 (celkový)', value: 0.83, note: 'prevážené častými kódmi' },
  { label: 'Macro F1 (priemer cez kódy)', value: 0.41, note: 'každý kód rovnako' },
  { label: 'Macro F1 – zriedkavé kódy', value: 0.22, note: 'kódy s < 10 výskytmi' },
  { label: 'Macro F1 – časté kódy', value: 0.68, note: 'kódy s ≥ 100 výskytmi' },
]

const topCodes = [
  { code: 'I10', f1: 0.92 },
  { code: 'E11', f1: 0.9 },
  { code: 'J18.9', f1: 0.84 },
  { code: 'K85.9', f1: 0.79 },
  { code: 'E85.4', f1: 0.18 },
]

export default function Metrics() {
  return (
    <div className="max-w-3xl space-y-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Výkon modelu</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#566078]">
          Hodnotenie klasifikačného modelu na testovacej časti dát. Rozdiel medzi Micro a Macro F1
          zobrazuje, ako výrazne výkon klesá pri zriedkavých diagnózach – a prečeš kódér výsledky
          kontroluje.
        </p>
      </header>

      <div
        className="flex items-start gap-3 rounded-lg border border-[#c9cfdd] bg-white p-4 text-sm text-[#566078]"
        role="note"
      >
        <Info size={16} className="mt-0.5 shrink-0 text-[#0f766e]" aria-hidden />
        <p>
          Údaje na tejto stránke sú <strong>simulované</strong> na účely prototypu. Skutočné metriky
          budú doplnené po natrénovaní modelu v rámci semestrálnej práce (CodiEsp).
        </p>
      </div>

      <section aria-labelledby="f1-heading">
        <h2 id="f1-heading" className="mb-4 text-xl font-semibold">
          F1-skóre
        </h2>
        <ul className="space-y-4">
          {metrics.map((m) => (
            <li key={m.label}>
              <div className="mb-1.5 flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium">
                  {m.label} <span className="font-normal text-[#8b93ab]">· {m.note}</span>
                </span>
                <span className="font-mono text-sm tabular-nums">{m.value.toFixed(2)}</span>
              </div>
              <div
                className="h-2.5 rounded-full bg-[#e4e7ee]"
                role="img"
                aria-label={`${m.label}: ${Math.round(m.value * 100)} percent`}
              >
                <div
                  className={`h-2.5 rounded-full ${m.value < 0.4 ? 'bg-[#dc2626]' : m.value < 0.7 ? 'bg-[#d97706]' : 'bg-[#0f766e]'}`}
                  style={{ width: `${m.value * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="codes-heading">
        <h2 id="codes-heading" className="mb-4 text-xl font-semibold">
          F1-skóre vybraných kódov
        </h2>
        <div className="overflow-hidden rounded-lg border border-[#e4e7ee] bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e4e7ee] text-xs uppercase tracking-wide text-[#566078]">
                <th scope="col" className="px-4 py-3 font-medium">Kód</th>
                <th scope="col" className="px-4 py-3 font-medium">F1</th>
                <th scope="col" className="px-4 py-3 font-medium">Graf</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e7ee]">
              {topCodes.map((c) => (
                <tr key={c.code}>
                  <td className="px-4 py-3 font-mono text-[13px]">{c.code}</td>
                  <td className="px-4 py-3 font-mono tabular-nums">{c.f1.toFixed(2)}</td>
                  <td className="w-1/2 px-4 py-3">
                    <div className="h-2 rounded-full bg-[#e4e7ee]">
                      <div
                        className={`h-2 rounded-full ${c.f1 < 0.4 ? 'bg-[#dc2626]' : 'bg-[#0f766e]'}`}
                        style={{ width: `${c.f1 * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
