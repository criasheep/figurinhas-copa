'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Quanto tempo leva para receber minha figurinha?',
    a: 'Após a confirmação do pagamento, sua figurinha é gerada por IA e enviada para o seu e-mail em poucos minutos. Em casos excepcionais, pode levar até 30 minutos.',
  },
  {
    q: 'Como faço para imprimir?',
    a: 'Você receberá um PDF já configurado para impressão. Basta imprimir em escala 100% em papel fotográfico ou couché. A figurinha terá exatamente 6,5cm × 9cm. Também enviamos uma versão A4 com múltiplas cópias.',
  },
  {
    q: 'A figurinha fica parecida comigo?',
    a: 'Nossa IA utiliza sua foto como referência principal para gerar a figurinha, preservando as características do rosto. O resultado é uma figurinha estilizada com visual de álbum oficial, mantendo a semelhança com a pessoa da foto.',
  },
  {
    q: 'Posso usar qualquer foto?',
    a: 'Sim! Recomendamos fotos bem iluminadas, com o rosto visível de frente. Fotos com boa qualidade geram resultados melhores. Formatos aceitos: JPG, PNG ou WebP (máx 10MB).',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'O pagamento é processado de forma segura pela plataforma Cakto. Aceitamos as principais formas de pagamento. Após a confirmação, o processo de geração é automático.',
  },
  {
    q: 'Posso criar mais de uma figurinha?',
    a: 'Sim! Cada figurinha é um pedido individual. Você pode criar quantas figurinhas quiser, cada uma com dados e fotos diferentes.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-20" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-[#d4af37] text-sm font-semibold uppercase tracking-wider mb-4">
            Dúvidas
          </span>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            PERGUNTAS <span className="text-gold-gradient">FREQUENTES</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass rounded-xl overflow-hidden transition-all duration-300 hover:border-[#d4af37]/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-semibold text-sm sm:text-base pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-[#d4af37] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                }`}
              >
                <p className="px-5 text-[#8b95b0] text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
