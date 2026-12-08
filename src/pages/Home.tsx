import { Link } from 'react-router'
import { FilePlus2, ArrowRight, CheckCircle2 } from 'lucide-react'
import { loadReports } from '@/lib/store'
import { findEntry } from '@/data/catalog'

export default function Home() {
  const reports = loadReports()
  const finalized = reports.filter((r) => r.finalized).length

  return (
    <div className="space-y-10">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Prehľad</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#566078]">
          Asistent navrhuje diagnostické kódy ICD-10 z textu lekárskej správy. Kóder výsledok
          vždy kontroluje – model je návrhová podpora, nie finálne rozhodnutie.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Štatistiky použitia">
        <div className="rounded-lg border border-[#e4e7ee] bg-white p-5">
          <p className="text-sm text-[#566078]">Spracované správy</p>
          <p className="mt-1 font-mono text-3xl tabular-nums">{reports.length}</p>
        </div>
        <div className="rounded-lg border border-[#e4e7ee] bg-white p-5">
          <p className="text-sm text-[#566078]">Dokončené úpravy</p>
          <p className="mt-1 font-mono text-3xl tabular-nums">{finalized}</p>
        </div>
        <div className="rounded-lg border border-[#e4e7ee] bg-white p-5">
          <p className="text-sm text-[#566078]">Model (simulácia)</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#0f766e]">mBERT · F1 0,83</p>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">Posledné správy</h2>
          <Link
            to="/nova-sprava"
            className="inline-flex items-center gap-2 rounded-md bg-[#12141f] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#232840] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] focus-visible:ring-offset-2"
          >
            <FilePlus2 size={16} aria-hidden /> Nová správa
          </Link>
        </div>

        {reports.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#c9cfdd] bg-white/60 p-10 text-center">
            <p className="text-[#566078]">
              Zatiaľ žiadne správy. Začnite vložením textu lekárskej správy.
            </p>
            <Link
              to="/nova-sprava"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0f766e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
            >
              Prejsť na Novú správu <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-[#e4e7ee] rounded-lg border border-[#e4e7ee] bg-white">
            {reports.slice(0, 5).map((r) => (
              <li key={r.id}>
                <Link
                  to={`/vysledok/${r.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2dd4bf]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{r.text.slice(0, 90)}…</p>
                    <p className="mt-0.5 text-xs text-[#8b93ab]">
                      {new Date(r.createdAt).toLocaleString('sk-SK')} · {r.codes.length} kódov
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {r.finalized && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0f766e]/10 px-2.5 py-1 text-xs font-medium text-[#0f766e]">
                        <CheckCircle2 size={13} aria-hidden /> Dokončené
                      </span>
                    )}
                    <ArrowRight size={16} className="text-[#8b93ab]" aria-hidden />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {reports.length > 0 && (
        <section className="rounded-lg border border-[#e4e7ee] bg-white p-5">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#566078]">
            Naposledy priradené kódy
          </h2>
          <div className="flex flex-wrap gap-2">
            {reports[0].codes.map((c) => (
              <code key={c.code} className="rounded border border-[#e4e7ee] bg-[#f7f8fa] px-2 py-1 font-mono text-xs">
                {c.code} · {findEntry(c.code)?.title ?? 'Neznámy kód'}
              </code>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
