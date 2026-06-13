'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0d1525] to-[#0a1020]" />
      
      {/* Animated background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3b82f6]/8 rounded-full blur-[120px] animate-float delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[150px]" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 pattern-dots opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left animate-slide-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-6">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse" />
              <span className="text-[#d4af37] text-sm font-semibold tracking-wide uppercase">
                Edição Limitada 2024
              </span>
            </div>

            <h1 className="font-['Bebas_Neue'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              <span className="text-white block">CRIE SUA</span>
              <span className="text-gold-gradient block">FIGURINHA</span>
              <span className="text-white block">DE COPA</span>
            </h1>

            <p className="text-[#8b95b0] text-lg sm:text-xl max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Transforme sua foto em uma <span className="text-[#d4af37] font-semibold">figurinha oficial</span> de álbum de Copa do Mundo usando <span className="text-[#d4af37] font-semibold">Inteligência Artificial</span>. Pronta para imprimir e colecionar!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#criar" className="btn-gold text-center">
                ⚽ CRIAR MINHA FIGURINHA
              </a>
              <a href="#como-funciona" className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-[#d4af37]/50 transition-all duration-300 font-semibold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ver como funciona
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8942e] border-2 border-[#0a0e1a] flex items-center justify-center text-[10px] font-bold text-[#0a0e1a]">
                    {['⚽','🏆','⭐','🥇','🎯'][i-1]}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-bold text-sm">+2.500 figurinhas criadas</p>
                <p className="text-[#8b95b0] text-xs">Clientes satisfeitos ⭐⭐⭐⭐⭐</p>
              </div>
            </div>
          </div>

          {/* Right: Sticker mockups */}
          <div className="relative flex justify-center items-center animate-slide-right">
            {/* Main sticker */}
            <div className="relative z-20 animate-float">
              <div className="relative w-[260px] h-[360px] sm:w-[300px] sm:h-[415px] rounded-xl overflow-hidden sticker-shadow animate-pulse-glow">
                <Image
                  src="/sticker-mockup-1.jfif"
                  alt="Figurinha personalizada"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Shimmer overlay */}
                <div className="absolute inset-0 animate-shimmer rounded-xl" />
              </div>
            </div>

            {/* Background stickers */}
            <div className="absolute -left-4 sm:-left-10 top-10 z-10 transform -rotate-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
              <div className="relative w-[180px] h-[250px] sm:w-[200px] sm:h-[277px] rounded-xl overflow-hidden sticker-shadow">
                <Image
                  src="/sticker-mockup-2.jfif"
                  alt="Figurinha 2"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -right-4 sm:-right-10 bottom-10 z-10 transform rotate-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
              <div className="relative w-[180px] h-[250px] sm:w-[200px] sm:h-[277px] rounded-xl overflow-hidden sticker-shadow">
                <Image
                  src="/sticker-mockup-3.jfif"
                  alt="Figurinha 3"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 border border-[#d4af37]/20 rounded-full animate-spin-slow" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 border border-[#d4af37]/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0e1a] to-transparent" />
    </section>
  );
}
