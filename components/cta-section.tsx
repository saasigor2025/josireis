"use client"

import { Phone, Mail, Calendar, CheckCircle } from "lucide-react"

export default function CTASection() {
  return (
    <section id="cta" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background with opacity */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-primary via-primary to-accent rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <Calendar size={28} className="text-white" />
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-balance">
            Sua Empresa Merece um RH que Produz Resultados
          </h2>

          <p className="text-lg md:text-xl text-white/90 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
            Agende agora uma conversa e receba um diagnóstico inicial gratuito. Vamos descobrir juntos como transformar
            a gestão de pessoas da sua empresa.
          </p>

          <button className="w-full md:w-auto px-8 py-4 bg-white text-primary rounded-full font-bold text-base md:text-lg hover:bg-neutral-100 transition-all hover:shadow-lg flex items-center justify-center gap-3">
            <Calendar size={20} />
            Agendar Consulta Gratuita
          </button>

          <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-white/20">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 bg-white/10 rounded-xl p-4 md:p-6">
                <Phone size={24} className="text-white flex-shrink-0" />
                <div className="text-center md:text-left">
                  <p className="text-sm text-white/70 mb-1">Telefone</p>
                  <input
                    type="text"
                    placeholder="_____________"
                    className="bg-transparent text-white placeholder-white/40 font-semibold border-b border-white/30 focus:border-white outline-none px-1 py-1 w-full md:w-auto"
                  />
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 bg-white/10 rounded-xl p-4 md:p-6">
                <Mail size={24} className="text-white flex-shrink-0" />
                <div className="text-center md:text-left">
                  <p className="text-sm text-white/70 mb-1">Email</p>
                  <input
                    type="text"
                    placeholder="_____________"
                    className="bg-transparent text-white placeholder-white/40 font-semibold border-b border-white/30 focus:border-white outline-none px-1 py-1 w-full md:w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 text-center">
            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold text-foreground">Diagnóstico gratuito</span>
          </div>
          <div className="flex items-center gap-3 text-center">
            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold text-foreground">Sem compromisso</span>
          </div>
          <div className="flex items-center gap-3 text-center">
            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold text-foreground">20 anos de expertise</span>
          </div>
        </div>
      </div>
    </section>
  )
}
