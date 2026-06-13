'use client';

import { useState, useRef } from 'react';
import StickerPreview from './StickerPreview';

const COUNTRIES = [
  'Brasil', 'Argentina', 'Alemanha', 'França', 'Espanha',
  'Itália', 'Portugal', 'Inglaterra', 'Holanda', 'Bélgica',
  'Croácia', 'Uruguai', 'Colômbia', 'México', 'Estados Unidos',
  'Japão', 'Coreia do Sul', 'Austrália', 'Senegal', 'Marrocos',
  'Gana', 'Camarões', 'Nigéria', 'Egito', 'Arábia Saudita',
  'Suíça', 'Dinamarca', 'Suécia', 'Polônia', 'Sérvia', 'Turquia',
  'Chile', 'Peru', 'Paraguai', 'Equador', 'Canadá',
];

const POSITIONS = [
  'Goleiro', 'Zagueiro', 'Lateral Direito', 'Lateral Esquerdo',
  'Volante', 'Meia', 'Meia Atacante', 'Ponta Direita',
  'Ponta Esquerda', 'Centroavante', 'Atacante',
];

interface FormData {
  playerName: string;
  email: string;
  shirtNumber: string;
  country: string;
  position: string;
  photo: File | null;
  photoPreview: string;
}

export default function StickerForm() {
  const [formData, setFormData] = useState<FormData>({
    playerName: '',
    email: '',
    shirtNumber: '',
    country: '',
    position: '',
    photo: null,
    photoPreview: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('Arquivo muito grande. Máximo: 10MB.');
      return;
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Use apenas JPG, PNG ou WebP.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({
        ...prev,
        photo: file,
        photoPreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Validate
      if (!formData.playerName || !formData.email || !formData.shirtNumber || !formData.country) {
        throw new Error('Preencha todos os campos obrigatórios.');
      }

      if (!formData.photo) {
        throw new Error('Envie uma foto do jogador.');
      }

      // 1. Upload photo
      const uploadFormData = new FormData();
      uploadFormData.append('photo', formData.photo);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      if (!uploadRes.ok) {
        const uploadError = await uploadRes.json();
        throw new Error(uploadError.error || 'Erro no upload da foto.');
      }

      const { filePath, url: photoUrl } = await uploadRes.json();

      // 2. Create order
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName: formData.playerName,
          email: formData.email,
          shirtNumber: parseInt(formData.shirtNumber),
          country: formData.country,
          position: formData.position || null,
          photoPath: filePath,
          photoUrl,
        }),
      });

      if (!orderRes.ok) {
        const orderError = await orderRes.json();
        throw new Error(orderError.error || 'Erro ao criar pedido.');
      }

      const { checkoutUrl, orderId } = await orderRes.json();

      // 3. Redirect to checkout or success page
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        window.location.href = `/sucesso?order=${orderId}`;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="criar" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0f1629] to-[#0a0e1a]" />
      <div className="absolute inset-0 pattern-dots opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-gold text-[#d4af37] text-sm font-semibold uppercase tracking-wider mb-4">
            Crie Agora
          </span>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            MONTE SUA <span className="text-gold-gradient">FIGURINHA</span>
          </h2>
          <p className="text-[#8b95b0] text-lg max-w-2xl mx-auto">
            Preencha os dados abaixo e veja a prévia da sua figurinha em tempo real.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <div className="glass rounded-2xl p-6 sm:p-8 order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Player Name */}
              <div>
                <label htmlFor="playerName" className="form-label">
                  Nome do Jogador *
                </label>
                <input
                  type="text"
                  id="playerName"
                  name="playerName"
                  value={formData.playerName}
                  onChange={handleChange}
                  placeholder="Ex: Ronaldo Fenômeno"
                  className="form-input"
                  required
                  maxLength={50}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="form-label">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="form-input"
                  required
                />
              </div>

              {/* Shirt Number & Country */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="shirtNumber" className="form-label">
                    Nº da Camisa *
                  </label>
                  <input
                    type="number"
                    id="shirtNumber"
                    name="shirtNumber"
                    value={formData.shirtNumber}
                    onChange={handleChange}
                    placeholder="10"
                    min={1}
                    max={99}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="country" className="form-label">
                    País / Seleção *
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="">Selecione...</option>
                    {COUNTRIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Position (optional) */}
              <div>
                <label htmlFor="position" className="form-label">
                  Posição <span className="text-[#8b95b0] text-xs normal-case">(opcional)</span>
                </label>
                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Selecione...</option>
                  {POSITIONS.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="form-label">
                  Foto do Jogador *
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="relative border-2 border-dashed border-white/10 hover:border-[#d4af37]/50 rounded-xl p-8 text-center cursor-pointer transition-all duration-300 group"
                >
                  {formData.photoPreview ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#d4af37]/50">
                        <img
                          src={formData.photoPreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[#d4af37] text-sm font-medium">Foto carregada ✓</p>
                      <p className="text-[#8b95b0] text-xs">Clique para alterar</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                        <svg className="w-8 h-8 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-white/60 text-sm">Clique para enviar sua foto</p>
                      <p className="text-[#8b95b0] text-xs">JPG, PNG ou WebP (máx 10MB)</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  ⚠️ {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processando...
                  </>
                ) : (
                  <>⚽ CRIAR FIGURINHA E PAGAR — R$ 29,90</>
                )}
              </button>

              <p className="text-[#8b95b0] text-xs text-center">
                🔒 Pagamento seguro via Cakto. Sua figurinha será enviada por e-mail após a confirmação.
              </p>
            </form>
          </div>

          {/* Preview */}
          <div className="order-1 lg:order-2 flex justify-center lg:sticky lg:top-8">
            <StickerPreview
              playerName={formData.playerName}
              shirtNumber={formData.shirtNumber}
              country={formData.country}
              position={formData.position}
              photoPreview={formData.photoPreview}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
