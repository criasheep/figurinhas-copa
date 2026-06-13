'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#como-funciona', label: 'Como Funciona' },
    { href: '#galeria', label: 'Galeria' },
    { href: '#preco', label: 'Preço' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0e1a]/90 backdrop-blur-xl border-b border-white/5 py-3' : 'py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="text-2xl group-hover:animate-bounce">⚽</span>
          <span className="font-['Bebas_Neue'] text-xl sm:text-2xl text-gold-gradient tracking-wider">
            FIGURINHAS COPA
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/60 hover:text-[#d4af37] text-sm font-medium transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a href="#criar" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0e1a] font-bold text-sm hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300">
            Criar Figurinha
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white/70 p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a0e1a]/95 backdrop-blur-xl border-t border-white/5 p-4 space-y-3 animate-slide-up">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-white/70 hover:text-[#d4af37] text-sm font-medium py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#criar" onClick={() => setMobileOpen(false)} className="btn-gold w-full block text-center text-sm py-3">
            ⚽ Criar Figurinha
          </a>
        </div>
      )}
    </nav>
  );
}
