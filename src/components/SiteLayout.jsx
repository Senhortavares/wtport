import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Home,
  User,
  Briefcase,
  Settings,
  Mail,
  FileText,
  RefreshCcw,
} from 'lucide-react'
import {
  getVisitorName,
  saveLastRoute,
  saveVisitHistory,
  clearVisitorName,
} from './storage'
import NameGate from './NameGate'

const navItems = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/sobre', label: 'Sobre', icon: User },
  { to: '/trabalhos', label: 'Trabalhos', icon: Briefcase },
  { to: '/servicos', label: 'Serviços', icon: Settings },
  { to: '/curriculo', label: 'Currículo', icon: FileText },
  { to: '/contato', label: 'Contato', icon: Mail },
]

function NeonCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-[28px] border border-cyan-400/20 bg-white/5 backdrop-blur-xl shadow-[0_0_24px_rgba(34,211,238,0.10)] ${className}`}
    >
      {children}
    </div>
  )
}

export default function SiteLayout() {
  const [visitorName, setVisitorName] = useState('')
  const location = useLocation()

  useEffect(() => {
    const saved = getVisitorName()
    if (saved) setVisitorName(saved)
  }, [])

  useEffect(() => {
    saveLastRoute(location.pathname)
    saveVisitHistory(location.pathname)
  }, [location.pathname])

  function handleChangeUser() {
    clearVisitorName()
    setVisitorName('')
  }

  const firstName = visitorName || 'Visitante'

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_35%),linear-gradient(to_bottom,#050816,#090d1d,#050816)]" />
      </div>

      {!visitorName && <NameGate onFinish={setVisitorName} />}

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl gap-4 px-3 pb-24 pt-4 sm:px-4 md:px-5 lg:gap-5 lg:px-6 lg:pb-8">
        <aside className="relative z-50 hidden w-64 shrink-0 lg:block xl:w-72">
          <NeonCard className="sticky top-5 p-4 xl:p-5">
            <div className="mb-5">
              <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-cyan-300">
                Portfolio
              </p>

              <h1 className="text-2xl font-bold leading-tight xl:text-3xl">
                Warlen Lucas <span className="text-cyan-300">Tavares</span>
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Olá, {firstName}. Conheça meus serviços, trabalhos, currículo e
                formas de contato em uma experiência moderna e direta.
              </p>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm transition ${
                        isActive
                          ? 'bg-cyan-400/15 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.15)]'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <a
                href="https://wa.me/5561996941014"
                className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-3 text-center text-sm font-semibold text-emerald-300 transition hover:scale-[1.02]"
              >
                WhatsApp
              </a>

              <a
                href="/curriculo"
                className="rounded-2xl border border-violet-400/30 bg-violet-400/10 px-3 py-3 text-center text-sm font-semibold text-violet-300 transition hover:scale-[1.02]"
              >
                Currículo
              </a>
            </div>

            <button
              onClick={handleChangeUser}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/20 bg-black/20 px-3 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
            >
              <RefreshCcw size={16} />
              Trocar usuário
            </button>
          </NeonCard>
        </aside>

        <main className="w-full">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
            <Outlet context={{ firstName }} />
          </div>
        </main>
      </div>

      <div className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1rem)] max-w-xl -translate-x-1/2 lg:hidden">
        <div className="rounded-full border border-cyan-400/20 bg-[#10152d]/90 p-1.5 shadow-[0_0_28px_rgba(34,211,238,0.10)] backdrop-blur-xl">
          <div className="grid grid-cols-6 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center rounded-full px-2 py-2 text-[10px] transition ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-300'
                        : 'text-slate-300'
                    }`
                  }
                >
                  <Icon size={15} />
                  <span className="mt-1 truncate">{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}