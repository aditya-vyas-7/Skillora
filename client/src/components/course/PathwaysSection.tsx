import React from 'react';
import { Layers, ArrowRight, CheckCircle2, Clock, Users, Star, Sparkles, Shield } from 'lucide-react';
import { Pathway } from '../../types';
import { TiltCard } from '../common/TiltCard';
import { useCart } from '../../context/CartContext';

interface PathwaysSectionProps {
  pathways: Pathway[];
  onSelectCourseById: (courseId: string) => void;
}

export const PathwaysSection: React.FC<PathwaysSectionProps> = ({ pathways, onSelectCourseById }) => {
  const { openCheckout } = useCart();

  return (
    <section className="py-12 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Curated Career Roadmaps</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Curated Learning Pathways
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Multi-course sequenced roadmaps combining technical mastery with professional readiness. Save up to 35% with anchored bundle pricing.
          </p>
        </div>
      </div>

      {/* Pathways Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {pathways.map((pathway) => (
          <TiltCard
            key={pathway.id}
            className="flex flex-col justify-between p-6 overflow-hidden"
          >
            <div className="space-y-4">
              {/* Badge & Target Outcome */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-gold-500/15 text-gold-400 border border-gold-500/30">
                  {pathway.badge}
                </span>
                <span className="font-mono text-xs text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  Save {pathway.savingsPercent}%
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-heading text-lg font-bold text-white leading-snug">
                  {pathway.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {pathway.description}
                </p>
              </div>

              {/* Verified Outcome Banner */}
              <div className="p-3 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Target Outcome</span>
                </div>
                <div className="text-slate-200 font-medium">
                  {pathway.targetOutcome}
                </div>
              </div>

              {/* Sequential Milestones */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Roadmap Phases:
                </div>
                <div className="space-y-1.5">
                  {(pathway.milestones || []).map((m) => (
                    <div
                      key={m.step}
                      className="flex items-center gap-2.5 text-xs text-slate-300"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-600/20 text-brand-300 border border-brand-500/30 flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                        {m.step}
                      </span>
                      <span className="flex-1 truncate">{m.title}</span>
                      <span className="font-mono text-[10px] text-slate-500 shrink-0">{m.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Courses Quick Chips */}
              {pathway.courses && pathway.courses.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                  <div className="text-[11px] font-mono text-slate-400">Included In Bundle:</div>
                  <div className="flex flex-col gap-1">
                    {pathway.courses.map((c) => (
                      <button
                        key={c.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourseById(c.id);
                        }}
                        className="text-left text-xs text-slate-300 hover:text-brand-400 truncate flex items-center gap-1.5 group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                        <span className="truncate group-hover:underline">{c.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price Anchoring & Action Footer */}
            <div className="pt-6 mt-6 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-extrabold text-white">
                    ₹{pathway.bundlePrice}
                  </span>
                  <span className="font-mono text-sm text-slate-500 line-through">
                    ₹{pathway.regularPrice}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-slate-400 block">
                  {pathway.totalDuration}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openCheckout({ type: 'pathway', item: pathway });
                }}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-glow-purple transition-all"
              >
                <span>Enroll in Bundle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};
