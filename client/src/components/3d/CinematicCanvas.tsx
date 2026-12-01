import React, { useState, useEffect } from 'react';
import { NaturalSkilloraEmblem } from './NaturalSkilloraEmblem';

interface CinematicCanvasProps {
  className?: string;
}

export const CinematicCanvas: React.FC<CinematicCanvasProps> = ({ className = '' }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
          const currentScroll = window.scrollY;
          const progress = totalScroll > 0 ? Math.min(1, Math.max(0, currentScroll / 1200)) : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed inset-0 pointer-events-none -z-10 overflow-hidden ${className}`}
      style={{ perspective: '1200px' }}
    >
      {/* 3D WebGL Canvas containing the optimized Emblem & Micro-Orbital Environment */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto">
        <NaturalSkilloraEmblem scrollProgress={scrollProgress} />
      </div>

      {/* Cinematic Vignette & Radial Atmospheric Lighting */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60 pointer-events-none" />
    </div>
  );
};
