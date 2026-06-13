'use client';

export default function Pricing() {
  return (
    <section id="preco" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1525] to-[#0a0e1a]" />
      <div className="absolute inset-0 pattern-lines" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-[#d4af37] text-sm font-semibold uppercase tracking-wider mb-4">
            Preço Especial
          </span>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            INVISTA NA SUA <span className="text-gold-gradient">FIGURINHA</span>
          </h2>
        </div>

        {/* Pricing card */}
        <div className="max-w-md mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] rounded-3xl blur-sm opacity-50 group-hover:opacity-80 transition-opacity" />
            
            <div className="relative glass-gold rounded-2xl p-8 sm:p-10">
              {/* Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0e1a] text-xs font-bold uppercase tracking-wider">
                  ⭐ Mais Popular
                </span>
              </div>

              <div className="text-center">
                <h3 className="text-white text-2xl font-bold mb-2">Figurinha Personalizada</h3>
                <p className="text-[#8b95b0] text-sm mb-6">Sua figurinha oficial de Copa do Mundo</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-[#8b95b0] text-lg line-through">R$ 49,90</span>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-[#8b95b0] text-lg">R$</span>
                    <span className="font-['Bebas_Neue'] text-7xl text-gold-gradient">29</span>
                    <span className="text-[#d4af37] text-2xl font-bold">,90</span>
                  </div>
                  <p className="text-[#8b95b0] text-sm mt-1">Pagamento único</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 text-left mb-8">
                  {[
                    'Figurinha gerada por IA',
                    'Design estilo Copa do Mundo',
                    'PDF pronto para impressão',
                    'Dimensões exatas (6,5cm × 9cm)',
                    'Resolução 300 DPI',
                    'Folha A4 com múltiplas cópias',
                    'Marcas de corte para recorte',
                    'Entrega por e-mail em minutos',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                      <svg className="w-5 h-5 text-[#d4af37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#criar" className="btn-gold w-full block text-center">
                  ⚽ QUERO MINHA FIGURINHA
                </a>

                <p className="text-[#8b95b0] text-xs mt-4">
                  🔒 Pagamento seguro • Satisfação garantida
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
