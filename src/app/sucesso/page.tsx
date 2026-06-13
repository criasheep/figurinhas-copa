'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');

  return (
    <main className="min-h-screen bg-[#0a0e1a] flex items-center justify-center px-4">
      {/* Background */}
      <div className="fixed inset-0 pattern-dots opacity-20" />
      <div className="fixed top-20 left-10 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-[100px] animate-float" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-[#3b82f6]/8 rounded-full blur-[120px] animate-float delay-300" />

      <div className="relative z-10 max-w-lg w-full text-center">
        {/* Success icon */}
        <div className="mb-8 animate-scale-in">
          <div className="relative inline-block">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#d4af37] to-[#f4d03f] flex items-center justify-center animate-pulse-glow">
              <span className="text-5xl">🏆</span>
            </div>
            {/* Confetti dots */}
            <div className="absolute -top-4 -left-4 w-4 h-4 bg-[#d4af37] rounded-full animate-float" />
            <div className="absolute -top-2 -right-6 w-3 h-3 bg-[#3b82f6] rounded-full animate-float delay-200" />
            <div className="absolute -bottom-3 -left-6 w-3 h-3 bg-[#10b981] rounded-full animate-float delay-400" />
            <div className="absolute -bottom-4 right-0 w-4 h-4 bg-[#f59e0b] rounded-full animate-float delay-300" />
          </div>
        </div>

        <h1 className="font-['Bebas_Neue'] text-4xl sm:text-5xl text-white mb-4 animate-slide-up">
          PAGAMENTO <span className="text-gold-gradient">CONFIRMADO!</span>
        </h1>

        <p className="text-[#8b95b0] text-lg mb-8 animate-slide-up delay-100">
          Sua figurinha personalizada está sendo criada pela nossa Inteligência Artificial neste momento! ⚡
        </p>

        {/* Status card */}
        <div className="glass-gold rounded-2xl p-6 mb-8 animate-slide-up delay-200">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#10b981] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-white text-sm font-medium">Pagamento confirmado</p>
                <p className="text-[#8b95b0] text-xs">Processado com sucesso</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#0a0e1a] animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-white text-sm font-medium">Gerando figurinha com IA</p>
                <p className="text-[#8b95b0] text-xs">Isso pode levar alguns minutos...</p>
              </div>
            </div>

            <div className="flex items-center gap-3 opacity-50">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-white/50 text-sm font-medium">Envio por e-mail</p>
                <p className="text-[#8b95b0]/50 text-xs">PDF pronto para impressão</p>
              </div>
            </div>
          </div>
        </div>

        {orderId && (
          <p className="text-[#8b95b0] text-xs mb-6 animate-slide-up delay-300">
            ID do pedido: <span className="text-[#d4af37] font-mono">{orderId}</span>
          </p>
        )}

        <div className="glass rounded-xl p-4 mb-6 animate-slide-up delay-300">
          <p className="text-[#d4af37] text-sm font-medium mb-1">📧 Fique de olho no seu e-mail!</p>
          <p className="text-[#8b95b0] text-xs">
            Sua figurinha será enviada em PDF para o e-mail cadastrado em poucos minutos.
            Verifique também a pasta de spam.
          </p>
        </div>

        <a
          href="/"
          className="inline-flex items-center gap-2 text-[#d4af37] hover:text-[#f4d03f] text-sm font-medium transition-colors animate-slide-up delay-400"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Criar outra figurinha
        </a>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#0a0e1a] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full" />
      </main>
    }>
      <SuccessContent />
    </Suspense>
  );
}
