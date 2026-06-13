'use client';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚽</span>
            <div>
              <p className="font-['Bebas_Neue'] text-2xl text-gold-gradient">FIGURINHAS COPA</p>
              <p className="text-[#8b95b0] text-xs">Sua figurinha personalizada com IA</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-[#8b95b0] text-sm">
            <a href="#como-funciona" className="hover:text-[#d4af37] transition-colors">Como Funciona</a>
            <a href="#galeria" className="hover:text-[#d4af37] transition-colors">Galeria</a>
            <a href="#preco" className="hover:text-[#d4af37] transition-colors">Preço</a>
            <a href="#faq" className="hover:text-[#d4af37] transition-colors">FAQ</a>
          </div>

          {/* Copyright */}
          <p className="text-[#8b95b0] text-xs">
            © {new Date().getFullYear()} Figurinhas Copa. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
