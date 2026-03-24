import { Laptop, Code, Palette, Smartphone, Monitor, Camera } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

const services = [
  {
    icon: Laptop,
    title: 'Formatação e configuração',
    text: 'Formatação de notebooks e computadores, instalação de programas e otimização do sistema.',
  },
  {
    icon: Code,
    title: 'Criação de sites',
    text: 'Desenvolvimento de sites modernos, responsivos e profissionais.',
  },
  {
    icon: Palette,
    title: 'Edição de fotos e logos',
    text: 'Criação de artes, identidade visual e edição para divulgação.',
  },
  {
    icon: Smartphone,
    title: 'Configuração de celular',
    text: 'Ajustes, organização, backup e melhorias para o dia a dia.',
  },
  {
    icon: Monitor,
    title: 'Hardware e manutenção',
    text: 'Suporte com computadores, notebooks, telas e periféricos.',
  },
  {
    icon: Camera,
    title: 'Configuração de câmeras',
    text: 'Auxílio com ajustes e configuração inicial de câmeras.',
  },
]

export default function Servicos() {
  const { firstName } = useOutletContext()

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-emerald-400/20 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(16,185,129,0.10)] sm:p-5 md:p-6">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-emerald-300 sm:text-xs">
            Serviços
          </p>

          <h3 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {firstName}, veja como eu posso te ajudar
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Esses são alguns dos serviços que eu ofereço na área de tecnologia,
            manutenção, configuração e criação digital.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] sm:p-5"
              >
                <div className="mb-3 inline-flex rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300">
                  <Icon size={20} />
                </div>

                <h4 className="text-base font-bold sm:text-lg">
                  {service.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {service.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}