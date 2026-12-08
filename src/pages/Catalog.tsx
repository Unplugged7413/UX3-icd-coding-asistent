import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { catalog, chapters } from '@/data/catalog'

export default function Catalog() {
  const [query, setQuery] = useState('')
  const [chapter, setChapter] = useState('all')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return catalog.filter((e) => {
      const matchQ = !q || e.code.toLowerCase().includes(q) || e.title.toLowerCase().includes(q)
      const matchC = chapter === 'all' || e.chapter === chapter
      return matchQ && matchC
    })
  }, [query, chapter])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Katalóg ICD-10</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#566078]">
          Výber často používaných kódov pre prototyp. Slúži na ručné doplnenie kódov, ktoré model
          nenavrhol, a na rýchlu kontrolu názvov diagnóz.
        </p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b93ab]" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hľadať kód alebo diagnózu…"
            aria-label="Hľadať v katalógu"
            className="w-full rounded-md border border-[#c9cfdd] bg-white py-2.5 pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
          />
        </div>
        <select
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
          aria-label="Filtrovať podľa kapitoly"
          className="rounded-md border border-[#c9cfdd] bg-white px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
        >
          <option value="all">Všetky kapitoly</option>
          {chapters.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs text-[#8b93ab]" aria-live="polite">
        {results.length} {results.length === 1 ? 'záznam' : results.length < 5 ? 'záznamy' : 'záznamov'}
      </p>

      <div className="overflow-x-auto rounded-lg border border-[#e4e7ee] bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#e4e7ee] text-xs uppercase tracking-wide text-[#566078]">
              <th scope="col" className="px-4 py-3 font-medium">Kód</th>
              <th scope="col" className="px-4 py-3 font-medium">Diagnóza</th>
              <th scope="col" className="px-4 py-3 font-medium">Kapitola</th>
              <th scope="col" className="px-4 py-3 font-medium">Výskyt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e7ee]">
            {results.map((e) => (
              <tr key={e.code} className="transition-colors hover:bg-[#f7f8fa]">
                <td className="px-4 py-3 font-mono text-[13px]">{e.code}</td>
                <td className="px-4 py-3">{e.title}</td>
                <td className="px-4 py-3 text-[#566078]">{e.chapter}</td>
                <td className="px-4 py-3">
                  {e.rare ? (
                    <span className="rounded-full bg-[#f4e8ff] px-2 py-0.5 text-xs font-medium text-[#6b21a8]">
                      zriedkavý
                    </span>
                  ) : (
                    <span className="text-xs text-[#8b93ab]">bežný</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
