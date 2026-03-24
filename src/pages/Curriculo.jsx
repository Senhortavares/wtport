import {
  FileText,
  Download,
  GraduationCap,
  Briefcase,
  Cpu,
  Eye,
} from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

export default function Curriculo() {
  const { firstName } = useOutletContext()

  return (
    <section className="relative mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-cyan-400/20 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(34,211,238,0.10)] sm:p-5 md:p-6">
        <div className="mx-auto mb-5 max-w-3xl text-center">
          <div className="mb-3 inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
            <FileText size={22} />
          </div>

          <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300 sm:text-xs">
            Currículo
          </p>

          <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {firstName}, veja e baixe meu currículo
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Aqui você pode visualizar uma prévia e baixar o PDF do meu currículo
            de forma rápida e organizada.
          </p>
        </div>

        <div className="mx-auto mb-5 grid max-w-4xl gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-cyan-400/15 bg-white/5 p-4 sm:p-5">
            <div className="mb-3 inline-flex rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300">
              <Briefcase size={20} />
            </div>
            <h4 className="text-base font-bold sm:text-lg">Experiência</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Suporte técnico, implantação de sistemas, redes de computadores e
              atendimento voltado à tecnologia.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/15 bg-white/5 p-4 sm:p-5">
            <div className="mb-3 inline-flex rounded-xl bg-violet-400/10 p-2.5 text-violet-300">
              <Cpu size={20} />
            </div>
            <h4 className="text-base font-bold sm:text-lg">Habilidades</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              HTML, CSS, JavaScript, React, TypeScript, manutenção, formatação,
              criação de sites e suporte remoto.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-white/5 p-4 sm:p-5 sm:col-span-2 xl:col-span-1">
            <div className="mb-3 inline-flex rounded-xl bg-emerald-400/10 p-2.5 text-emerald-300">
              <GraduationCap size={20} />
            </div>
            <h4 className="text-base font-bold sm:text-lg">Objetivo</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Atuar com tecnologia, suporte e soluções digitais, ajudando
              pessoas e empresas com atendimento moderno e prático.
            </p>
          </div>
        </div>

        <div className="mx-auto mb-5 max-w-3xl">
          <div className="rounded-2xl border border-violet-400/20 bg-black/20 p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-center gap-2 text-violet-300">
              <Eye size={17} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                Prévia do currículo
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img
                src="/curriculo-preview.jpg"
                alt="Prévia da primeira página do currículo"
                className="mx-auto w-full max-w-2xl object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/curriculo-warlen.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:scale-[1.02] sm:w-auto"
          >
            <Eye size={18} />
            Abrir PDF
          </a>

          <a
            href="/curriculo-warlen.pdf"
            download="Curriculo-Warlen-Lucas-Tavares.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:scale-[1.02] sm:w-auto"
          >
            <Download size={18} />
            Baixar currículo em PDF
          </a>
        </div>
      </div>
    </section>
  )
}