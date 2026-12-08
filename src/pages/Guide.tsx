const steps = [
  {
    title: 'Vložte text správy',
    body: 'Na stránke Nová správa vložte text lekárskej správy alebo použite ukážkový text. Text môže byť v španielčine (dátová sada CodiEsp), slovenská lokalizácia je predmetom ďalšieho vývoja.',
  },
  {
    title: 'Nechajte model navrhnúť kódy',
    body: 'Model vráti zoznam navrhnutých ICD kódov s istotou. Vysoká istota (≥ 80 %) zvyčajne zodpovedá správnemu kódu, nízka istota (< 60 %) vyžaduje manuálnu kontrolu.',
  },
  {
    title: 'Skontrolujte a upravte',
    body: 'Každý kód môžete prijať alebo vyradiť. Chýbajúce kódy pridáte ručne cez vyhľadanie v katalógu ICD. Pri zriedkavých diagnózach (označených fialovo) buďte obzvlášť obozretní – tam model chybuje najčastejšie.',
  },
  {
    title: 'Uložte ako dokončené',
    body: 'Po kontrole uložte správu. Všetky správy nájdete v Histórii vrátane ich finálnych kódov.',
  },
]

export default function Guide() {
  return (
    <div className="max-w-2xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Návod</h1>
        <p className="mt-2 text-[15px] text-[#566078]">
          Ako pracovať s asistentom kódovania v štyroch krokoch.
        </p>
      </header>
      <ol className="space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span
              aria-hidden
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12141f] font-mono text-sm text-[#2dd4bf]"
            >
              {i + 1}
            </span>
            <div>
              <h2 className="font-semibold">{s.title}</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-[#566078]">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
