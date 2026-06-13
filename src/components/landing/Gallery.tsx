'use client';

import Image from 'next/image';

export default function Gallery() {
  const stickers = [
    { src: '/sticker-mockup-1.jfif', name: 'Figurinha 1', player: 'Figurinha' },
    { src: '/sticker-mockup-2.jfif', name: 'Figurinha 2', player: 'Figurinha' },
    { src: '/sticker-mockup-3.jfif', name: 'Figurinha 3', player: 'Figurinha' },
  ];

  return (
    <section id="galeria" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1525] to-[#0a0e1a]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-[#d4af37] text-sm font-semibold uppercase tracking-wider mb-4">
            Exemplos Reais
          </span>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            GALERIA DE <span className="text-gold-gradient">FIGURINHAS</span>
          </h2>
          <p className="text-[#8b95b0] text-lg max-w-2xl mx-auto">
            Veja exemplos de figurinhas geradas pela nossa IA. Cada uma é única e personalizada.
          </p>
        </div>

        {/* Sticker gallery */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
          {stickers.map((sticker, index) => (
            <div
              key={index}
              className="group relative"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative w-[220px] h-[305px] sm:w-[260px] sm:h-[360px] rounded-xl overflow-hidden sticker-shadow transition-all duration-500 group-hover:scale-105 group-hover:rotate-0"
                style={{ transform: `rotate(${(index - 1) * 5}deg)` }}
              >
                <Image
                  src={sticker.src}
                  alt={`Figurinha ${sticker.name}`}
                  fill
                  className="object-cover"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-[#d4af37] font-bold text-lg">{sticker.player}</p>
                  <p className="text-white/70 text-sm">{sticker.name}</p>
                </div>
                {/* Shimmer */}
                <div className="absolute inset-0 animate-shimmer rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Label */}
              <div className="mt-4 text-center">
                <p className="text-white font-semibold">{sticker.player}</p>
                <p className="text-[#8b95b0] text-sm">{sticker.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '🎨', title: 'Design Premium', desc: 'Qualidade de álbum oficial com bordas douradas e elementos decorativos.' },
            { icon: '🖨️', title: 'Pronta para Imprimir', desc: 'PDF em alta resolução (300 DPI) com dimensões exatas de 6,5cm × 9cm.' },
            { icon: '⚡', title: 'Entrega Rápida', desc: 'Receba sua figurinha por e-mail em poucos minutos após o pagamento.' },
          ].map((feature, i) => (
            <div key={i} className="glass rounded-2xl p-6 hover:border-[#d4af37]/30 transition-all duration-300 hover:-translate-y-1">
              <span className="text-3xl mb-3 block">{feature.icon}</span>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-[#8b95b0] text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
