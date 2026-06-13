'use client';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: '📝',
      title: 'Preencha o Formulário',
      description: 'Insira o nome do jogador, número da camisa, seleção e envie uma foto.',
      color: 'from-[#3b82f6] to-[#2563eb]',
    },
    {
      number: '02',
      icon: '💳',
      title: 'Realize o Pagamento',
      description: 'Finalize o pagamento de forma rápida e segura pela Cakto.',
      color: 'from-[#d4af37] to-[#b8942e]',
    },
    {
      number: '03',
      icon: '🤖',
      title: 'IA Gera Sua Figurinha',
      description: 'Nossa inteligência artificial cria sua figurinha personalizada com qualidade premium.',
      color: 'from-[#10b981] to-[#059669]',
    },
    {
      number: '04',
      icon: '📧',
      title: 'Receba por E-mail',
      description: 'Receba automaticamente o PDF pronto para impressão no seu e-mail.',
      color: 'from-[#f59e0b] to-[#d97706]',
    },
  ];

  return (
    <section id="como-funciona" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pattern-lines" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-[#d4af37] text-sm font-semibold uppercase tracking-wider mb-4">
            Processo Simples
          </span>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            COMO <span className="text-gold-gradient">FUNCIONA</span>
          </h2>
          <p className="text-[#8b95b0] text-lg max-w-2xl mx-auto">
            Em apenas 4 passos simples, sua figurinha personalizada estará pronta para imprimir e colar no álbum.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(100%+4px)] w-[calc(100%-56px)] h-[2px] bg-gradient-to-r from-[#d4af37]/40 to-[#d4af37]/10 z-0" />
              )}

              <div className="relative glass rounded-2xl p-6 hover:border-[#d4af37]/30 transition-all duration-500 h-full group-hover:-translate-y-2">
                {/* Step number */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} text-white text-2xl font-bold mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>

                {/* Number badge */}
                <div className="absolute top-4 right-4 text-5xl font-['Bebas_Neue'] text-white/5 group-hover:text-[#d4af37]/10 transition-colors">
                  {step.number}
                </div>

                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-[#8b95b0] text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
