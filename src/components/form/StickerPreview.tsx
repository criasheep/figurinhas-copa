'use client';

// Country flag mapping (emoji flags)
const FLAG_MAP: Record<string, string> = {
  'Brasil': '🇧🇷', 'Argentina': '🇦🇷', 'Alemanha': '🇩🇪', 'França': '🇫🇷',
  'Espanha': '🇪🇸', 'Itália': '🇮🇹', 'Portugal': '🇵🇹', 'Inglaterra': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  'Holanda': '🇳🇱', 'Bélgica': '🇧🇪', 'Croácia': '🇭🇷', 'Uruguai': '🇺🇾',
  'Colômbia': '🇨🇴', 'México': '🇲🇽', 'Estados Unidos': '🇺🇸', 'Japão': '🇯🇵',
  'Coreia do Sul': '🇰🇷', 'Austrália': '🇦🇺', 'Senegal': '🇸🇳', 'Marrocos': '🇲🇦',
  'Suíça': '🇨🇭', 'Dinamarca': '🇩🇰', 'Suécia': '🇸🇪', 'Polônia': '🇵🇱',
  'Sérvia': '🇷🇸', 'Turquia': '🇹🇷', 'Chile': '🇨🇱', 'Peru': '🇵🇪',
  'Paraguai': '🇵🇾', 'Equador': '🇪🇨', 'Canadá': '🇨🇦',
};

// Country jersey colors
const JERSEY_COLORS: Record<string, { primary: string; secondary: string; bg: string }> = {
  'Brasil': { primary: '#FFDF00', secondary: '#009739', bg: 'from-[#009739] to-[#002776]' },
  'Argentina': { primary: '#75AADB', secondary: '#FFFFFF', bg: 'from-[#75AADB] to-[#3B6FB6]' },
  'Alemanha': { primary: '#FFFFFF', secondary: '#000000', bg: 'from-[#DD0000] to-[#FFCE00]' },
  'França': { primary: '#002395', secondary: '#FFFFFF', bg: 'from-[#002395] to-[#ED2939]' },
  'Espanha': { primary: '#AA151B', secondary: '#F1BF00', bg: 'from-[#AA151B] to-[#F1BF00]' },
  'Portugal': { primary: '#006600', secondary: '#FF0000', bg: 'from-[#006600] to-[#FF0000]' },
  'Inglaterra': { primary: '#FFFFFF', secondary: '#CF081F', bg: 'from-[#CF081F] to-[#012169]' },
};

const DEFAULT_COLORS = { primary: '#d4af37', secondary: '#1a2138', bg: 'from-[#1a2138] to-[#0d1117]' };

interface StickerPreviewProps {
  playerName: string;
  shirtNumber: string;
  country: string;
  position: string;
  photoPreview: string;
}

export default function StickerPreview({
  playerName,
  shirtNumber,
  country,
  position,
  photoPreview,
}: StickerPreviewProps) {
  const colors = JERSEY_COLORS[country] || DEFAULT_COLORS;
  const flag = FLAG_MAP[country] || '🏳️';
  const displayName = playerName || 'SEU NOME';
  const displayNumber = shirtNumber || '?';
  const displayCountry = country || 'SELEÇÃO';

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Label */}
      <div className="flex items-center gap-2 text-[#8b95b0] text-sm">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        Prévia em tempo real
      </div>

      {/* Sticker Card */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-2 bg-gradient-to-r from-[#d4af37]/20 via-[#f4d03f]/10 to-[#d4af37]/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />

        <div className="relative w-[260px] h-[360px] sm:w-[280px] sm:h-[388px] rounded-xl overflow-hidden animate-card-flip"
          style={{
            background: `linear-gradient(135deg, #1a2138 0%, #0d1117 100%)`,
            border: '3px solid transparent',
            backgroundClip: 'padding-box',
          }}
        >
          {/* Gold border */}
          <div className="absolute inset-0 rounded-xl border-[3px] border-[#d4af37] z-10 pointer-events-none" />

          {/* Top section - Country gradient */}
          <div className={`absolute top-0 left-0 right-0 h-[65%] bg-gradient-to-b ${colors.bg} opacity-30`} />

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.03) 8px, rgba(255,255,255,0.03) 16px)`,
            }} />
          </div>

          {/* Flag badge */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/40 backdrop-blur-sm">
            <span className="text-lg">{flag}</span>
            <span className="text-[10px] text-white/80 font-bold uppercase tracking-wide">
              {displayCountry}
            </span>
          </div>

          {/* Number */}
          <div className="absolute top-3 right-3 z-20">
            <span className="font-['Bebas_Neue'] text-4xl text-[#d4af37] drop-shadow-lg">
              {displayNumber}
            </span>
          </div>

          {/* Photo area */}
          <div className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[160px] h-[180px] sm:w-[180px] sm:h-[200px] rounded-lg overflow-hidden z-10">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Player"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-white/5">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto text-white/20 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-white/20 text-xs">Sua foto aqui</span>
                </div>
              </div>
            )}
          </div>

          {/* Position badge */}
          {position && (
            <div className="absolute bottom-[85px] left-1/2 -translate-x-1/2 z-20">
              <span className="px-3 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-wide border border-[#d4af37]/30">
                {position}
              </span>
            </div>
          )}

          {/* Bottom section - Name plate */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            {/* Gold separator */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
            
            <div className="bg-gradient-to-b from-[#1a1f3a]/95 to-[#0a0e1a]/95 backdrop-blur-sm px-4 py-3 text-center">
              <p className="font-['Bebas_Neue'] text-xl sm:text-2xl text-white tracking-wider truncate">
                {displayName.toUpperCase()}
              </p>
              <div className="flex items-center justify-center gap-2 mt-0.5">
                <div className="h-[1px] w-6 bg-[#d4af37]/50" />
                <span className="text-[#d4af37] text-[10px] font-bold uppercase tracking-widest">
                  Copa do Mundo
                </span>
                <div className="h-[1px] w-6 bg-[#d4af37]/50" />
              </div>
            </div>
          </div>

          {/* Star decorations */}
          <div className="absolute top-[42px] left-1/2 -translate-x-1/2 flex gap-1 z-20">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className="w-2.5 h-2.5 text-[#d4af37]/60" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* Info text */}
      <p className="text-[#8b95b0] text-xs text-center max-w-[280px]">
        Esta é uma prévia simplificada. A IA irá gerar uma figurinha muito mais detalhada e profissional.
      </p>
    </div>
  );
}
