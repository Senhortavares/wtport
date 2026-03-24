import { motion } from 'framer-motion'
import { Sparkles, MessageCircle } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'

export default function Home() {
  const { firstName } = useOutletContext()

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-cyan-400/20 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_30px_rgba(34,211,238,0.10)] sm:p-5 md:p-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-cyan-300">
            <Sparkles size={14} /> WEB SITE
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-black leading-tight sm:text-3xl md:text-4xl"
          >
            Olá, <span className="text-cyan-300">{firstName}</span>.
            <br />
            Bem-vindo ao meu portfólio.
          </motion.h2>

          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Aqui você encontra meus serviços, trabalhos, currículo e formas de
            contato em uma experiência moderna e organizada.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-center">
            <p className="text-xs text-cyan-200">Atendimento</p>
            <p className="mt-1 text-base font-bold sm:text-lg">
              Remoto e presencial
            </p>
          </div>

          <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-4 text-center">
            <p className="text-xs text-violet-200">Foco</p>
            <p className="mt-1 text-base font-bold sm:text-lg">
              Sites, suporte e tecnologia
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4 text-center">
          <h3 className="text-lg font-bold sm:text-xl">
            {firstName}, precisa de ajuda?
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            Me chama no WhatsApp e me explica o que você precisa.
          </p>

          <a
            href="https://wa.me/5561996941014?text=Olá,%20vim%20pelo%20portfólio"
            className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:scale-[1.02]"
          >
            <MessageCircle size={18} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}