import { Briefcase } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

const works = [
  'Experiência com TCOP, redes de computadores e implantação de sistemas.',
  'sou programador frontend.',
  'Criação de páginas modernas com foco em visual forte e experiência no celular.',
  'Atendimento com suporte remoto e orientação para configurações técnicas.',
  'Interesse em tecnologia, novos projetos e soluções digitais sob medida.',
]

export default function Trabalhos() {
  const { firstName } = useOutletContext()

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-violet-400/20 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(168,85,247,0.10)] sm:p-5 md:p-6">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <div className="mb-3 inline-flex rounded-2xl bg-violet-400/10 p-3 text-violet-300">
            <Briefcase size={22} />
          </div>

          <p className="text-[11px] uppercase tracking-[0.28em] text-violet-300 sm:text-xs">
            Trabalhos
          </p>

          <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {firstName}, veja parte da minha experiência
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Essas são algumas áreas em que já atuei e conhecimentos que fazem
            parte da minha caminhada com tecnologia.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {works.map((work, index) => (
            <div
              key={index}
              className="rounded-2xl border border-violet-400/15 bg-white/5 p-4 shadow-[0_0_18px_rgba(168,85,247,0.06)] sm:p-5"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-violet-300 sm:text-xs">
                Trabalho {index + 1}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{work}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}