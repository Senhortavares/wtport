import { useState } from 'react'
import HackerBoot from '../components/HackerBoot'
import HackerTypewriter from '../components/HackerTypewriter'
import MatrixBackground from '../components/MatrixBackground'

export default function Contato() {
  const [ready, setReady] = useState(false)
  const [showWhats, setShowWhats] = useState(false)
  const [showEmail, setShowEmail] = useState(false)
  const [showInsta, setShowInsta] = useState(false)

  const lines = [
    'scan --contacts',
    'unlocking whatsapp...',
    'unlocking email...',
    'unlocking instagram...',
    'system ready',
  ]

  function handleLine(lineIndex) {
    if (lineIndex === 1) setShowWhats(true)
    if (lineIndex === 2) setShowEmail(true)
    if (lineIndex === 3) setShowInsta(true)
  }

  return (
    <>
      <MatrixBackground />

      <section className="relative z-10 mx-auto w-full max-w-5xl p-4">
        <div className="relative z-10 rounded-[28px] border border-cyan-400/20 bg-black/70 p-4 shadow-[0_0_30px_rgba(34,211,238,0.10)] backdrop-blur-xl sm:p-5 md:p-6">
          <div className="mb-6 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">
              Contato
            </p>

            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
              Vamos nos conectar
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Escolha um canal de contato e fale comigo rapidamente.
            </p>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-cyan-400/20 bg-[#07111f] shadow-[0_0_35px_rgba(34,211,238,0.10)]">
            <div className="flex items-center justify-between border-b border-cyan-400/10 bg-black/20 px-4 py-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>

              <div className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">
                kali-terminal
              </div>
            </div>

            <div className="p-4 sm:p-5 md:p-6">
              {!ready && <HackerBoot onFinish={() => setReady(true)} />}

              {ready && (
                <>
                  <HackerTypewriter
                    lines={lines}
                    onLineComplete={handleLine}
                  />

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {showWhats && (
                      <a
                        href="https://wa.me/5561996941014"
                        className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-center text-sm font-semibold text-emerald-300 transition hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                      >
                        WhatsApp
                      </a>
                    )}

                    {showEmail && (
                      <a
                        href="mailto:warlen99dom99@gmail.com"
                        className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-center text-sm font-semibold text-cyan-300 transition hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                      >
                        Email
                      </a>
                    )}

                    {showInsta && (
                      <a
                        href="https://instagram.com/wtaaaa_1"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-violet-400/30 bg-violet-400/10 p-3 text-center text-sm font-semibold text-violet-300 transition hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                      >
                        Instagram
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}