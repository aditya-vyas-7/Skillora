import React, { useState } from 'react';

interface BrandLogo3DProps {
  onClick?: () => void;
  className?: string;
}

export const BrandLogo3D: React.FC<BrandLogo3DProps> = ({ onClick, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`flex items-center gap-3 group focus:outline-none text-left ${className}`}
      title="Skillora Home"
    >
      {/* 3D Natural Emblem Miniature */}
      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-brand-900/60 via-[#181822] to-black border border-white/[0.12] p-1 flex items-center justify-center shadow-solid-card group-hover:border-brand-500/50 group-hover:shadow-glow-purple transition-all duration-300">
        <svg
          viewBox="0 0 100 100"
          className={`w-7 h-7 transform transition-transform duration-500 ease-out ${
            isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Outer Orbital Glow */}
          <circle cx="50" cy="50" r="46" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="50" cy="50" r="40" stroke="rgba(245, 158, 11, 0.25)" strokeWidth="1.5" />

          {/* Open Book Wings (Gilded Metallic Ochre-Gold) */}
          <g filter="url(#goldGlow)">
            {/* Left Page Wing */}
            <path
              d="M 50 82 C 38 80, 22 74, 14 68 C 14 74, 38 88, 50 88 Z"
              fill="url(#goldGradient)"
            />
            <path
              d="M 50 78 C 36 74, 22 68, 16 62 C 22 60, 38 66, 50 72 Z"
              fill="url(#creamParchment)"
              opacity="0.9"
            />
            {/* Right Page Wing */}
            <path
              d="M 50 82 C 62 80, 78 74, 86 68 C 86 74, 62 88, 50 88 Z"
              fill="url(#goldGradient)"
            />
            <path
              d="M 50 78 C 64 74, 78 68, 84 62 C 78 60, 62 66, 50 72 Z"
              fill="url(#creamParchment)"
              opacity="0.9"
            />
            {/* Spine */}
            <line x1="50" y1="72" x2="50" y2="88" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Organic Interlocking Stem & Leaves */}
          <path
            d="M 50 74 C 47 58, 53 44, 48 28 C 45 20, 52 14, 52 12"
            stroke="url(#leafGradient)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Natural Leaf 1 (Left) */}
          <path
            d="M 48 38 C 40 36, 34 42, 38 48 C 44 48, 48 44, 48 38 Z"
            fill="url(#leafGradient)"
          />
          {/* Natural Leaf 2 (Right) */}
          <path
            d="M 49 52 C 58 50, 64 56, 60 62 C 54 62, 50 58, 49 52 Z"
            fill="url(#leafGradient)"
          />

          {/* Smooth Ceramic Curved 'S' */}
          <path
            d="M 66 22 C 62 16, 52 14, 44 18 C 36 22, 36 32, 42 38 C 50 46, 62 50, 60 62 C 58 70, 48 72, 40 68"
            stroke="url(#ceramicGradient)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Ceramic Highlight Edge */}
          <path
            d="M 64 22 C 60 17, 52 15, 45 19 C 38 23, 38 31, 44 37"
            stroke="#C4B5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Orbital Gold Stardust Node */}
          <circle cx="78" cy="34" r="3.5" fill="#F59E0B" />
          <circle cx="22" cy="58" r="2.8" fill="#10B981" />

          {/* Gradients Definition */}
          <defs>
            <linearGradient id="ceramicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="creamParchment" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#F59E0B" floodOpacity="0.4" />
            </filter>
          </defs>
        </svg>

        {/* Ambient Halo behind miniature */}
        <div className="absolute -inset-1 rounded-xl bg-brand-500/20 blur-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Brand Typography (Gold & Lavender) */}
      <div className="flex flex-col">
        <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-300 flex items-center gap-1.5 leading-none drop-shadow-sm">
          Skillora
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block animate-pulse shadow-glow-gold" />
        </span>
        <span className="text-[9px] font-mono tracking-[0.22em] text-amber-400/80 uppercase mt-0.5">
          India First EdTech
        </span>
      </div>
    </button>
  );
};
