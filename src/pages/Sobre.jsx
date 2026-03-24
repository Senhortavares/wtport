import { User, Cpu, Wrench, Globe } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

export default function Sobre() {
  const { firstName } = useOutletContext()

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-cyan-400/20 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(34,211,238,0.10)] sm:p-5 md:p-6">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <div className="mb-3 inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
            <User size={22} />
          </div>

          <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300 sm:text-xs">
            Sobre mim
          </p>

          <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {firstName}, conheça um pouco mais sobre mim
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Trabalho com tecnologia, suporte e soluções digitais, sempre com
            foco em clareza, agilidade e um visual profissional.
          </p>
        </div>

        <div className="mx-auto mb-5 grid max-w-4xl gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-cyan-400/15 bg-white/5 p-4 text-center">
            <div className="mb-3 inline-flex rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300">
              <Cpu size={20} />
            </div>
            <h4 className="text-base font-bold">Tecnologia</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Soluções modernas para problemas reais.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/15 bg-white/5 p-4 text-center">
            <div className="mb-3 inline-flex rounded-xl bg-violet-400/10 p-2.5 text-violet-300">
              <Wrench size={20} />
            </div>
            <h4 className="text-base font-bold">Suporte</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Atendimento técnico com clareza e rapidez.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/15 bg-white/5 p-4 text-center">
            <div className="mb-3 inline-flex rounded-xl bg-emerald-400/10 p-2.5 text-emerald-300">
              <Globe size={20} />
            </div>
            <h4 className="text-base font-bold">Digital</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Sites, presença online e serviços remotos.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-400/15 bg-white/5 p-4 text-center">
            <div className="mb-3 inline-flex rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300">
              <User size={20} />
            </div>
            <h4 className="text-base font-bold">Atendimento</h4>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Cada cliente recebe atenção mais pessoal.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-4xl gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <p className="text-sm leading-7 text-slate-300">
              Sou um profissional focado em tecnologia, suporte técnico e
              soluções digitais. Trabalho com formatação e configuração de
              notebooks, computadores e celulares, além de criação de sites
              modernos e atendimento remoto.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <p className="text-sm leading-7 text-slate-300">
              Também atuo com edição de fotos, criação de logos, ajustes de
              hardware, configuração de câmeras e suporte técnico em geral.
              Quando possível, também realizo atendimentos presenciais.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5 md:col-span-2">
            <p className="text-sm leading-7 text-slate-300">
              {firstName}, meu objetivo é oferecer um atendimento claro,
              moderno e prático para quem precisa resolver problemas com
              tecnologia ou quer tirar uma ideia do papel.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}