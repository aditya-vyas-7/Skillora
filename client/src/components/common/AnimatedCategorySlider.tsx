import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedCategorySliderProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  className?: string;
}

export const AnimatedCategorySlider: React.FC<AnimatedCategorySliderProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  className = '',
}) => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <div className={`relative w-full ${className}`}>
      {/* Horizontal Scrollable Container with Native Touch Momentum & Large Tap Targets */}
      <div className="flex items-center gap-2 overflow-x-auto py-2 px-1 no-scrollbar scroll-smooth touch-pan-x">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const isHovered = hoveredCategory === category;

          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              onMouseEnter={() => setHoveredCategory(category)}
              onMouseLeave={() => setHoveredCategory(null)}
              className={`relative min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-200 focus:outline-none select-none z-10 flex items-center gap-2 active:scale-95 touch-manipulation ${
                isSelected
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Active Glowing Sliding Capsule Indicator */}
              {isSelected && (
                <motion.div
                  layoutId="activeFilterCapsule"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 32,
                  }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-purple-600 shadow-glow-purple border border-brand-400/40 -z-10"
                />
              )}

              {/* Hover Ambient Pill */}
              {!isSelected && isHovered && (
                <motion.div
                  layoutId="hoverFilterCapsule"
                  transition={{
                    type: 'spring',
                    stiffness: 450,
                    damping: 35,
                  }}
                  className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.08] -z-10"
                />
              )}

              {/* Category Dot */}
              <span
                className={`w-2 h-2 rounded-full transition-colors shrink-0 ${
                  isSelected
                    ? 'bg-amber-400 shadow-glow-gold'
                    : 'bg-slate-600'
                }`}
              />

              <span>{category}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
