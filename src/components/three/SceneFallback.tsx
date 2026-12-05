import React from 'react';

interface SceneFallbackProps {
  label?: string;
}

export const SceneFallback: React.FC<SceneFallbackProps> = ({
  label = 'Interactive 3D Experience'
}) => {
  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] flex items-center justify-center overflow-hidden rounded-2xl select-none">
      {/* Ambient background glow (Electric Violet, Neon Magenta & Electric Cyan) */}
      <div className="absolute inset-0 bg-radial from-[#7F00FF]/12 via-[#FF007A]/8 to-[#00F5D4]/6 blur-3xl pointer-events-none" />

      {/* Decorative orbital rings */}
      <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border border-[#7F00FF]/25 animate-spin-slow pointer-events-none" />
      <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full border border-dashed border-[#00F5D4]/30 animate-reverse-spin pointer-events-none" />

      {/* Central logo sculpture illustration */}
      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center filter drop-shadow-[0_15px_30px_rgba(127,0,255,0.25)]">
          <img
            src="/logo/yazhven-logo.png"
            alt="Yazhven 3D Sculpture"
            width={1024}
            height={682}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transform hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white/95 border border-[#EAE0F5] text-[11px] font-semibold text-[#7F00FF] shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
          <span>{label}</span>
        </div>
      </div>
    </div>
  );
};
