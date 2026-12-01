import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Sparkles,
  Layers,
  Award,
  ShieldCheck,
  TrendingUp,
  Filter,
  CheckCircle,
  Zap,
  ArrowRight,
  BookOpen,
  X,
  Coffee,
  FileCheck
} from 'lucide-react';
import { Course, Pathway } from '../types';
import { NaturalSkilloraEmblem } from '../components/3d/NaturalSkilloraEmblem';
import { AnimatedCategorySlider } from '../components/common/AnimatedCategorySlider';
import { OutcomeFinder } from '../components/course/OutcomeFinder';
import { CourseCard } from '../components/course/CourseCard';
import { PathwaysSection } from '../components/course/PathwaysSection';

interface LandingPageProps {
  onSelectCourse: (course: Course) => void;
  onSelectCourseById: (courseId: string) => void;
  onEnrollNow: (course: Course) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSelectCourse,
  onSelectCourseById,
  onEnrollNow,
}) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [pathways, setPathways] = useState<Pathway[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceTier, setSelectedPriceTier] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [isOriginalsOnly, setIsOriginalsOnly] = useState(false);

  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch courses and pathways from backend API
    Promise.all([
      fetch('/api/courses'),
      fetch('/api/pathways'),
    ])
      .then(([cRes, pRes]) => Promise.all([cRes.json(), pRes.json()]))
      .then(([cData, pData]) => {
        if (cData.courses) setCourses(cData.courses);
        if (pData.pathways) setPathways(pData.pathways);
      })
      .catch((err) => console.error(err));
  }, []);

  // Handle Outcome Finder smart filters
  const handleOutcomeFilterChange = (filters: { goal: string; level: string; budget: string }) => {
    if (filters.goal === 'tech_ai') setSelectedCategory('Technology & AI');
    else if (filters.goal === 'tax_wealth') setSelectedCategory('Daily Life & Adulting');
    else if (filters.goal === 'design') setSelectedCategory('UI/UX & Design');
    else if (filters.goal === 'job_readiness') setSelectedCategory('Daily Life & Adulting');
    else if (filters.goal === 'business') setSelectedCategory('Business & Finance');
    else setSelectedCategory('All');

    setSelectedLevel(filters.level);
    setSelectedPriceTier(filters.budget);

    // Smooth scroll to catalog
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Real-time Active Derived Filtering with useMemo
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      // Category filter (support 'Daily Life & Adulting' and 'Professional & Personal Readiness' synonymously)
      if (selectedCategory !== 'All') {
        if (
          selectedCategory === 'Daily Life & Adulting' ||
          selectedCategory === 'Professional & Personal Readiness'
        ) {
          if (c.category !== 'Professional & Personal Readiness') return false;
        } else if (c.category !== selectedCategory) {
          return false;
        }
      }

      // Price Tier filter
      if (selectedPriceTier === 'free' && c.price !== 0) return false;
      if (selectedPriceTier === 'under_500' && (c.price === 0 || c.price > 500)) return false;
      if (selectedPriceTier === 'under_1500' && (c.price <= 500 || c.price > 1500)) return false;
      if (selectedPriceTier === 'above_1500' && c.price <= 1500) return false;

      // Experience Level filter
      if (selectedLevel !== 'All' && !c.level.toLowerCase().includes(selectedLevel.toLowerCase())) {
        return false;
      }

      // Language filter
      if (selectedLanguage !== 'All' && !c.language.toLowerCase().includes(selectedLanguage.toLowerCase())) {
        return false;
      }

      // Originals Only Toggle
      if (isOriginalsOnly && !c.isOriginal) return false;

      // Real-time Search Query across Title, Subtitle, Instructor, Category & Outcomes
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = (c.title || '').toLowerCase().includes(q);
        const matchSubtitle = (c.subtitle || '').toLowerCase().includes(q);
        const matchInstructor = (c.instructor?.name || '').toLowerCase().includes(q);
        const matchCategory = (c.category || '').toLowerCase().includes(q);
        const matchOutcomes = (c.outcomes || []).some((o) => o.toLowerCase().includes(q));

        if (!matchTitle && !matchSubtitle && !matchInstructor && !matchCategory && !matchOutcomes) {
          return false;
        }
      }

      return true;
    });
  }, [courses, selectedCategory, selectedPriceTier, selectedLevel, selectedLanguage, isOriginalsOnly, searchQuery]);

  // Daily Life & Adulting Specific Subset for Dedicated Showcase
  const dailyLifeCourses = useMemo(() => {
    return courses.filter((c) => c.category === 'Professional & Personal Readiness');
  }, [courses]);

  const categories = [
    'All',
    'Daily Life & Adulting',
    'Technology & AI',
    'UI/UX & Design',
    'Business & Finance',
    'Professional & Personal Readiness',
  ];

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedPriceTier !== 'All' ||
    selectedLevel !== 'All' ||
    selectedLanguage !== 'All' ||
    isOriginalsOnly ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedPriceTier('All');
    setSelectedLevel('All');
    setSelectedLanguage('All');
    setIsOriginalsOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="space-y-16 pb-20 relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 lg:pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-gradient-to-b from-[#121218]/80 via-[#09090B]/60 to-transparent">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-brand-600/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Hero Left: Value Prop (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 font-mono text-xs px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 shadow-glow-purple">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>India's Outcome-First EdTech Flagship</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Skills Built for <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-200 to-amber-300">
                Real Independence
              </span>
              <br />& Rapid Careers.
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Skillora pairs top Indian creator courses with <strong className="text-white">Skillora Originals</strong> and structured learning roadmaps. From Next.js 15 AI engineering to filing your own ITR-1 taxes and negotiating corporate CTC.
            </p>

            {/* Micro Metrics Trust Badges */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 sm:gap-6 flex-wrap font-mono text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-200">₹0 – ₹3,999 Direct Pricing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-gold-400" />
                <span className="text-slate-200">Zero AI Slop / Verified Media</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-brand-400" />
                <span className="text-slate-200">97% Creator Revenue Model</span>
              </div>
            </div>

            {/* Fast Action CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-glow-purple transition-all flex items-center justify-center gap-2 touch-manipulation min-h-[48px]"
              >
                <span>Explore Catalog & Roadmaps</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('Daily Life & Adulting');
                  catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 text-sm font-medium transition-colors touch-manipulation min-h-[48px]"
              >
                Daily Life & Adulting (₹0–₹399)
              </button>
            </div>
          </div>

          {/* Hero Right: Natural 3D Skillora Emblem (5 cols) */}
          <div className="lg:col-span-5 relative w-full h-[280px] sm:h-[360px] lg:h-[520px] flex items-center justify-center">
            <NaturalSkilloraEmblem />
            <div className="absolute -bottom-4 w-3/4 h-20 bg-gradient-to-r from-brand-600/30 via-amber-500/25 to-emerald-500/20 blur-3xl rounded-full pointer-events-none" />
          </div>
        </div>

        {/* Outcome Finder Interactive Widget */}
        <div className="max-w-7xl mx-auto mt-10">
          <OutcomeFinder
            onFilterChange={handleOutcomeFilterChange}
            matchCount={filteredCourses.length}
          />
        </div>
      </section>

      {/* Curated Learning Pathways Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PathwaysSection
          pathways={pathways}
          onSelectCourseById={onSelectCourseById}
        />
      </div>

      {/* NEW DEDICATED SECTION: Essential Daily Life & Adulting Skills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Essential Life Competencies</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Essential Daily Life & Adulting Skills
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Practical outcomes schools never covered: filing ITR-1 taxes with zero CA fees, understanding 11-month lease laws, cooking healthy hostel meals on ₹150/day, and negotiating CTC in-hand cash.
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('Daily Life & Adulting');
              catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 self-start md:self-auto touch-manipulation min-h-[44px]"
          >
            <span>View All Adulting Modules ({dailyLifeCourses.length})</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
          </button>
        </div>

        {/* Responsive Grid for Daily Life & Adulting Courses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {dailyLifeCourses.slice(0, 4).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelect={onSelectCourse}
              onEnrollNow={onEnrollNow}
            />
          ))}
        </div>
      </section>

      {/* Main Course Catalog Section */}
      <section ref={catalogRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 rounded-md bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Full Marketplace Catalog</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Explore Practical Outcome Courses
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Filter in real-time by subject, Indian Rupee tiered pricing, skill level, and platform-verified originals.
            </p>
          </div>

          {/* Skillora Originals Only Toggle Switch */}
          <div className="flex items-center gap-3 bg-[#121216] border border-white/[0.08] px-4 py-2 rounded-xl self-start md:self-auto">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-gold-400 inline-block" />
              Skillora Originals Only
            </span>
            <button
              type="button"
              onClick={() => setIsOriginalsOnly(!isOriginalsOnly)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isOriginalsOnly ? 'bg-gold-500' : 'bg-white/[0.15]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                  isOriginalsOnly ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Search & Category Filter Pills */}
        <div className="space-y-4">
          {/* Instant Live Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, instructor, outcome (e.g. Next.js, ITR filing, rent agreements, CTC negotiation)..."
              className="w-full pl-11 pr-20 py-3.5 bg-[#121216] border border-white/[0.08] focus:border-brand-500 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none shadow-solid-card"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-white/[0.06]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Fluid Kinetic Category Slider */}
          <AnimatedCategorySlider
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Secondary Dropdown Filter Bar */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs text-slate-400 pt-1">
            <span className="font-mono text-[11px] text-slate-500 hidden sm:inline">Refine by:</span>

            {/* Price Tier Filter */}
            <select
              value={selectedPriceTier}
              onChange={(e) => setSelectedPriceTier(e.target.value)}
              className="min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none cursor-pointer touch-manipulation"
            >
              <option value="All">All Price Tiers</option>
              <option value="free">Free Courses (₹0)</option>
              <option value="under_500">Short Focused (Under ₹500)</option>
              <option value="under_1500">Comprehensive (₹500 - ₹1,500)</option>
              <option value="above_1500">Advanced Project (Above ₹1,500)</option>
            </select>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none cursor-pointer touch-manipulation"
            >
              <option value="All">All Experience Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            {/* Language Filter */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="min-h-[44px] px-3.5 py-2 bg-[#121216] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none cursor-pointer touch-manipulation"
            >
              <option value="All">All Languages</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi & Hinglish</option>
            </select>

            {/* Real-time Match Count & Reset Button */}
            <div className="ml-auto flex items-center gap-2 font-mono text-[11px]">
              <span className="text-slate-400">
                Showing <strong className="text-brand-400">{filteredCourses.length}</strong> of {courses.length}
              </span>
              {hasActiveFilters && (
                <button
                  onClick={resetAllFilters}
                  className="min-h-[40px] px-3 text-brand-400 hover:underline font-mono text-[11px] flex items-center gap-1 touch-manipulation"
                >
                  <X className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filtered Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 bg-[#121216]/60 border border-white/[0.08] rounded-2xl space-y-3">
            <Filter className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="font-heading text-lg font-bold text-white">No Matching Courses Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No courses matched your current filter criteria. Try clearing some filters.
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-semibold touch-manipulation min-h-[44px]"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onSelect={onSelectCourse}
                onEnrollNow={onEnrollNow}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#060608]/80 pt-12 pb-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/[0.06]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-bold text-white">Skillora</span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                India First
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Two-sided open EdTech marketplace and Skillora Originals, positioned around verifiable career outcomes and daily life adulting readiness.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-3">Marketplace Pillars</h4>
            <ul className="space-y-2">
              <li><button onClick={() => { setSelectedCategory('Technology & AI'); catalogRef.current?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white">Technology & AI Masterclasses</button></li>
              <li><button onClick={() => { setSelectedCategory('UI/UX & Design'); catalogRef.current?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white">UI/UX & Bharat Design Systems</button></li>
              <li><button onClick={() => { setSelectedCategory('Business & Finance'); catalogRef.current?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white">Startups & Financial Modeling</button></li>
              <li><button onClick={() => { setSelectedCategory('Daily Life & Adulting'); catalogRef.current?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white">Essential Adulting & Taxes</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-3">Creator Platform</h4>
            <ul className="space-y-2">
              <li><span className="text-slate-300">97% Creator Share (Promo Sales)</span></li>
              <li><span className="text-slate-300">37% Creator Share (Marketplace)</span></li>
              <li><span className="text-slate-300">Instant Course Builder + AI Co-Pilot</span></li>
              <li><span className="text-slate-300">Monthly Direct INR Bank Settlement</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-3">Safety & Trust</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>30-Day Money-Back Guarantee (&lt;20%)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-brand-400" />
                <span>256-Bit SSL Secured Checkout</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>UPI, RuPay, Netbanking Supported</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 font-mono text-[11px]">
          <div>
            © 2026 Skillora EdTech Private Limited. All Rights Reserved. Built for Indian Builders.
          </div>
          <div className="flex items-center gap-4">
            <span>Bengaluru • Mumbai • Delhi NCR</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
