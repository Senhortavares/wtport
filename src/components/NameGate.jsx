import { useState } from 'react'
import { saveVisitorName, enablePortfolioSound } from './storage'

export default function NameGate({ onFinish }) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    const cleanName = name.trim()

    if (!cleanName) {
      alert('Digite seu nome para acessar o portfólio.')
      return
    }

    const firstName = cleanName.split(' ')[0]

    saveVisitorName(firstName)
    enablePortfolioSound()
    setLoading(true)

    setTimeout(() => {
      onFinish(firstName)
    }, 1200)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816] px-4 text-cyan-300">
      <div className="w-full max-w-md overflow-hidden rounded-[28px] border border-cyan-400/20 bg-black/80 shadow-[0_0_35px_rgba(34,211,238,0.14)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-cyan-400/10 bg-black/30 px-4 py-3">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>

          <div className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">
            access-terminal
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {!loading ? (
            <>
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">
                system access
              </p>

              <h2 className="mt-2 text-2xl font-bold leading-tight text-white">
                IDENTIFY USER
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Digite seu primeiro nome para acessar o portfólio e iniciar a
                experiência personalizada.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  placeholder="enter your name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-cyan-400/20 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300"
                />

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 px-4 py-3 font-bold text-slate-950 transition hover:scale-[1.01]"
                >
                  ACCESS SYSTEM
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-3 font-mono text-sm">
              <p>{'> validating user...'}</p>
              <p>{'> decrypting interface...'}</p>
              <p>{'> loading portfolio...'}</p>
              <p className="text-emerald-400">{'> access granted'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}