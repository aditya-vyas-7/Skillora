import React, { useState } from 'react';
import { Target, Sparkles, Filter, ArrowRight, Zap, Check } from 'lucide-react';

interface OutcomeFinderProps {
  onFilterChange: (filters: { goal: string; level: string; budget: string }) => void;
  matchCount?: number;
}

export const OutcomeFinder: React.FC<OutcomeFinderProps> = ({ onFilterChange, matchCount = 12 }) => {
  const [goal, setGoal] = useState('All');
  const [level, setLevel] = useState('All');
  const [budget, setBudget] = useState('All');

  const goals = [
    { id: 'All', label: 'All Learning Goals' },
    { id: 'tech_ai', label: '🚀 Land First AI / Tech Role', category: 'Technology & AI' },
    { id: 'tax_wealth', label: '💰 File Taxes & Build ₹1Cr SIP', category: 'Professional & Personal Readiness' },
    { id: 'design', label: '🎨 Master Figma & Bharat UX', category: 'UI/UX & Design' },
    { id: 'job_readiness', label: '🏢 Workplace Etiquette & CTC', category: 'Professional & Personal Readiness' },
    { id: 'business', label: '📈 Launch Micro-SaaS & D2C', category: 'Business & Finance' },
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const budgets = [
    { id: 'All', label: 'Any Budget' },
    { id: 'free', label: 'Free (₹0)' },
    { id: 'under_500', label: 'Under ₹500' },
    { id: 'under_1500', label: 'Under ₹1,500' },
  ];

  const handleApply = (newGoal = goal, newLevel = level, newBudget = budget) => {
    setGoal(newGoal);
    setLevel(newLevel);
    setBudget(newBudget);
    onFilterChange({ goal: newGoal, level: newLevel, budget: newBudget });
  };

  return (
    <div className="w-full bg-[#121216] border border-white/[0.08] rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-600 via-amber-500 to-emerald-500" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
              Outcome-Oriented Discovery Engine
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-normal">
                Smart Match
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Filter by verified tangible career outcomes, skill level, and Indian Rupee budget.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300">
            <span className="text-brand-400 font-bold">{matchCount}</span> Courses Matched
          </span>
        </div>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Step 1: Goal */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>1. What is your primary outcome goal?</span>
          </label>
          <select
            value={goal}
            onChange={(e) => handleApply(e.target.value, level, budget)}
            className="w-full px-3 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 font-medium cursor-pointer"
          >
            {goals.map((g) => (
              <option key={g.id} value={g.id} className="bg-[#09090B] text-white">
                {g.label}
              </option>
            ))}
          </select>
        </div>

        {/* Step 2: Skill Level */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-brand-400" />
            <span>2. Experience / Skill Level</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[#09090B] p-1 border border-white/[0.08] rounded-xl">
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleApply(goal, lvl, budget)}
                className={`min-h-[40px] py-2 text-[11px] font-medium rounded-lg transition-colors touch-manipulation ${
                  level === lvl
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Budget in INR */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-emerald-400" />
            <span>3. Price Budget (₹)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[#09090B] p-1 border border-white/[0.08] rounded-xl">
            {budgets.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleApply(goal, level, b.id)}
                className={`min-h-[40px] py-2 text-[11px] font-mono rounded-lg transition-colors truncate touch-manipulation ${
                  budget === b.id
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fast Preset Tags */}
      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center gap-2 flex-wrap text-xs text-slate-400">
        <span className="font-mono text-[11px] text-slate-500">Popular Paths:</span>
        <button
          onClick={() => handleApply('tax_wealth', 'Beginner', 'under_500')}
          className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.06] text-[11px] transition-colors"
        >
          Fresh Graduate Tax Filing (₹399)
        </button>
        <button
          onClick={() => handleApply('job_readiness', 'Beginner', 'free')}
          className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.06] text-[11px] transition-colors"
        >
          First-Job Etiquette & Offer Counter (Free)
        </button>
        <button
          onClick={() => handleApply('tech_ai', 'Intermediate', 'under_1500')}
          className="px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.06] text-[11px] transition-colors"
        >
          Next.js 15 & AI Vector RAG (₹1,499)
        </button>
        {(goal !== 'All' || level !== 'All' || budget !== 'All') && (
          <button
            onClick={() => handleApply('All', 'All', 'All')}
            className="text-[11px] text-brand-400 hover:underline ml-auto"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};
