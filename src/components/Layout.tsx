import { NavLink, Outlet } from 'react-router'
import { FilePlus2, FolderOpen, LayoutDashboard, Library, LineChart, BookOpen } from 'lucide-react'

const nav = [
  { to: '/', label: 'Prehľad', icon: LayoutDashboard, end: true },
  { to: '/nova-sprava', label: 'Nová správa', icon: FilePlus2 },
  { to: '/historia', label: 'História', icon: FolderOpen },
  { to: '/katalog', label: 'Katalóg ICD', icon: Library },
  { to: '/vykon', label: 'Výkon modelu', icon: LineChart },
  { to: '/navod', label: 'Návod', icon: BookOpen },
]

export default function Layout() {
  return (
    <div className="min-h-dvh bg-[#f7f8fa] text-[#1c2333]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col bg-[#12141f] text-[#e8eaf2] md:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#8b93ab]">ICD Coding Asistent</p>
          <p className="mt-1 text-sm font-semibold">Semestrálny projekt</p>
        </div>
        <nav className="flex-1 space-y-1 p-3" aria-label="Hlavná navigácia">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] ${
                  isActive ? 'bg-[#1e2233] text-white' : 'text-[#aab2c8] hover:bg-[#191d2c] hover:text-white'
                }`
              }
            >
              <Icon size={17} aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 px-5 py-4 text-[11px] leading-relaxed text-[#8b93ab]">
          Prototyp so simulovanými dátami.
          <br />
          Backend ani databáza nie sú súčasťou odovzdávky.
        </div>
      </aside>

      <header className="sticky top-0 z-10 border-b border-[#e4e7ee] bg-[#12141f] text-[#e8eaf2] md:hidden">
        <div className="px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#8b93ab]">ICD Coding Asistent</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-2" aria-label="Hlavná navigácia">
          {nav.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] ${
                  isActive ? 'bg-[#2dd4bf]/20 text-white' : 'text-[#aab2c8] hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="px-4 pb-16 pt-6 md:ml-60 md:px-10 md:pt-10">
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
