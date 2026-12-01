import React, { useState, useEffect } from 'react';
import {
  Video,
  DollarSign,
  Users,
  Star,
  Plus,
  Sparkles,
  CheckCircle,
  FileText,
  Upload,
  ArrowRight,
  TrendingUp,
  Shield,
  Layers,
  Trash2
} from 'lucide-react';
import { Course, Module, Lesson, Transaction } from '../types';
import { useAuth } from '../context/AuthContext';

interface CreatorStudioProps {
  onSelectCourse: (course: Course) => void;
}

export const CreatorStudio: React.FC<CreatorStudioProps> = ({ onSelectCourse }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'analytics' | 'builder' | 'my_courses'>('analytics');
  const [creatorCourses, setCreatorCourses] = useState<Course[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Multi-step Course Builder Form State
  const [currentStep, setCurrentStep] = useState(1);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSubtitle, setCourseSubtitle] = useState('');
  const [courseCategory, setCourseCategory] = useState('Technology & AI');
  const [courseLevel, setCourseLevel] = useState('Beginner to Intermediate');
  const [coursePrice, setCoursePrice] = useState(799);
  const [courseOriginalPrice, setCourseOriginalPrice] = useState(1999);
  const [courseThumbnail, setCourseThumbnail] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80');
  const [courseOutcomes, setCourseOutcomes] = useState<string[]>([
    'Design and build production workflows from ground up',
    'Integrate state-of-the-art tools and frameworks',
    'Deploy to live staging with full monitoring'
  ]);
  const [newOutcomeInput, setNewOutcomeInput] = useState('');

  // Curriculum Builder & AI Co-pilot
  const [modules, setModules] = useState<Module[]>([
    {
      id: 'mod_1',
      title: 'Module 1: Introduction & Architecture',
      lessons: [
        { id: 'les_1', title: '1. Fundamentals & Mental Models', duration: '18m', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
        { id: 'les_2', title: '2. Project Blueprint Walkthrough', duration: '22m', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
      ]
    }
  ]);

  // AI Co-pilot State
  const [aiTopicInput, setAiTopicInput] = useState('');
  const [isGeneratingOutline, setIsGeneratingOutline] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccessMessage, setPublishSuccessMessage] = useState<string | null>(null);

  // Fetch creator data
  const fetchData = async () => {
    try {
      const [coursesRes, txRes] = await Promise.all([
        fetch('/api/courses?includeAll=true'),
        fetch('/api/transactions'),
      ]);

      if (coursesRes.ok) {
        const data = await coursesRes.json();
        setCreatorCourses(data.courses || []);
      }
      if (txRes.ok) {
        const data = await txRes.json();
        setTransactions(data.transactions || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // Revenue & Analytics Calculation
  const totalGrossSales = transactions.reduce((acc, t) => acc + (t.status !== 'refunded' ? t.netPaid : 0), 0);
  const creatorNetEarnings = transactions.reduce((acc, t) => acc + (t.status !== 'refunded' ? t.creatorEarnings : 0), 0);
  const creatorPromotedTxCount = transactions.filter((t) => t.isCreatorPromoted).length;
  const organicTxCount = transactions.filter((t) => !t.isCreatorPromoted).length;

  // AI Outline Generation
  const handleGenerateAiOutline = async () => {
    if (!aiTopicInput.trim() && !courseTitle.trim()) return;
    const topicToUse = aiTopicInput.trim() || courseTitle.trim();
    setIsGeneratingOutline(true);

    try {
      const res = await fetch('/api/ai/course-outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicToUse,
          category: courseCategory,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const outline = data.outline;
        if (outline) {
          if (!courseTitle) setCourseTitle(outline.title || '');
          if (!courseSubtitle) setCourseSubtitle(outline.subtitle || '');
          if (outline.suggestedPrice) setCoursePrice(outline.suggestedPrice);
          if (outline.outcomes && outline.outcomes.length > 0) setCourseOutcomes(outline.outcomes);
          if (outline.modules && outline.modules.length > 0) setModules(outline.modules);
        }
      }
    } catch (err) {
      console.error('Failed to generate AI outline:', err);
    } finally {
      setIsGeneratingOutline(false);
    }
  };

  const handleAddOutcome = () => {
    if (!newOutcomeInput.trim()) return;
    setCourseOutcomes([...courseOutcomes, newOutcomeInput.trim()]);
    setNewOutcomeInput('');
  };

  const handleRemoveOutcome = (idx: number) => {
    setCourseOutcomes(courseOutcomes.filter((_, i) => i !== idx));
  };

  const handleAddModule = () => {
    const modNum = modules.length + 1;
    const newMod: Module = {
      id: `mod_${Date.now()}`,
      title: `Module ${modNum}: New Core Concept`,
      lessons: [
        {
          id: `les_${Date.now()}_1`,
          title: `1. Core Lesson`,
          duration: '20m',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        }
      ]
    };
    setModules([...modules, newMod]);
  };

  const handleAddLessonToModule = (modIdx: number) => {
    const updated = [...modules];
    const lessonNum = updated[modIdx].lessons.length + 1;
    updated[modIdx].lessons.push({
      id: `les_${Date.now()}`,
      title: `${lessonNum}. Practical Exercise`,
      duration: '25m',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    });
    setModules(updated);
  };

  const handlePublishCourse = async () => {
    if (!courseTitle || !courseSubtitle) return;
    setIsPublishing(true);

    try {
      const payload = {
        title: courseTitle,
        subtitle: courseSubtitle,
        category: courseCategory,
        level: courseLevel,
        price: coursePrice,
        originalPrice: courseOriginalPrice,
        thumbnail: courseThumbnail,
        outcomes: courseOutcomes,
        modules,
      };

      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setPublishSuccessMessage(data.message || 'Course submitted successfully!');
        await fetchData();
        setCurrentStep(1);
        setActiveTab('my_courses');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Creator Studio Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#181822] via-[#121216] to-[#181822] border border-white/[0.08] rounded-2xl shadow-solid-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'}
              alt={user?.name || 'Creator'}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-500 shadow-glow-purple"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-2xl font-bold text-white">Creator Studio</h1>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  Verified Instructor
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {user?.name} • Transparent Indian EdTech Revenue Sharing
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setActiveTab('builder');
              setCurrentStep(1);
            }}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs flex items-center gap-2 shadow-glow-purple transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Course</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto no-scrollbar touch-pan-x whitespace-nowrap min-h-[48px]">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'analytics'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Revenue & Economics</span>
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'builder'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Course Builder + AI Co-Pilot</span>
          </button>
          <button
            onClick={() => setActiveTab('my_courses')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'my_courses'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Published Catalog ({creatorCourses.length})</span>
          </button>
        </div>

        {/* Success Alert */}
        {publishSuccessMessage && (
          <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>{publishSuccessMessage}</span>
            </div>
            <button
              onClick={() => setPublishSuccessMessage(null)}
              className="text-slate-400 hover:text-white font-mono"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab 1: Revenue & Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Gross Platform Sales</span>
                  <DollarSign className="w-4 h-4 text-brand-400" />
                </div>
                <div className="font-mono text-2xl font-bold text-white">₹{totalGrossSales.toLocaleString()}</div>
                <div className="font-mono text-[10px] text-emerald-400">Total student spend</div>
              </div>

              <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Your Net Earnings</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="font-mono text-2xl font-bold text-emerald-400">
                  ₹{Math.round(creatorNetEarnings).toLocaleString()}
                </div>
                <div className="font-mono text-[10px] text-slate-400">Paid out via direct NEFT/RTGS</div>
              </div>

              <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Active Students</span>
                  <Users className="w-4 h-4 text-blue-400" />
                </div>
                <div className="font-mono text-2xl font-bold text-white">4,280</div>
                <div className="font-mono text-[10px] text-brand-400">Across 28 Indian States</div>
              </div>

              <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Average Course Rating</span>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <div className="font-mono text-2xl font-bold text-white">4.88 / 5.0</div>
                <div className="font-mono text-[10px] text-slate-400">From 1,840 verified reviews</div>
              </div>
            </div>

            {/* Transparent Commission Model Breakdown */}
            <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-400" />
                <h3 className="font-heading text-base font-bold text-white">
                  Skillora Transparent Commission Economics
                </h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                Unlike traditional marketplaces that obscure revenue cuts, Skillora features a transparent, audited policy:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#09090B] border border-brand-500/30 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-brand-300">
                      Creator-Promoted / Coupon Sales
                    </span>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold">
                      97% Creator Share
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    When students enroll through your personalized coupon code or direct link, you receive <span className="text-white font-semibold">97% of net proceeds</span>. Skillora retains just 3% to cover payment gateway processing.
                  </p>
                  <div className="font-mono text-[11px] text-slate-500 pt-1">
                    Your Share: ₹970 per ₹1,000 transaction • Platform Fee: ₹30
                  </div>
                </div>

                <div className="p-4 bg-[#09090B] border border-white/[0.08] rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-slate-200">
                      Organic Marketplace Sales
                    </span>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-bold">
                      37% Creator Share
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    When students discover and purchase your course through Skillora homepage search, outcome recommendations, or paid platform campaigns, you receive <span className="text-white font-semibold">37% net revenue</span>.
                  </p>
                  <div className="font-mono text-[11px] text-slate-500 pt-1">
                    Your Share: ₹370 per ₹1,000 transaction • Platform: ₹630 (ad spend, cloud video CDN)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Course Builder + Creator AI Co-Pilot */}
        {activeTab === 'builder' && (
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-8 shadow-solid-card">
            {/* Step Indicators */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
              {[
                { num: 1, label: 'Course Basics & INR Price' },
                { num: 2, label: 'Media & Verified Outcomes' },
                { num: 3, label: 'Curriculum & AI Co-Pilot' },
                { num: 4, label: 'Review & Publish' },
              ].map((step) => (
                <div key={step.num} className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      currentStep === step.num
                        ? 'bg-brand-600 text-white shadow-glow-purple'
                        : currentStep > step.num
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-white/[0.05] text-slate-500'
                    }`}
                  >
                    {currentStep > step.num ? '✓' : step.num}
                  </div>
                  <span className="hidden md:inline text-xs font-medium text-slate-300">{step.label}</span>
                </div>
              ))}
            </div>

            {/* Step 1: Basics */}
            {currentStep === 1 && (
              <div className="space-y-5 max-w-2xl">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Course Title</label>
                  <input
                    type="text"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g. Micro-SaaS & D2C Business Playbook for India"
                    className="w-full px-4 py-2.5 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-sm text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Subtitle / Outcome Promise</label>
                  <textarea
                    value={courseSubtitle}
                    onChange={(e) => setCourseSubtitle(e.target.value)}
                    placeholder="e.g. Master GST, Razorpay, WhatsApp Business API, and scale to ₹5L monthly revenue."
                    rows={2}
                    className="w-full px-4 py-2.5 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Category</label>
                    <select
                      value={courseCategory}
                      onChange={(e) => setCourseCategory(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none"
                    >
                      <option value="Technology & AI">Technology & AI</option>
                      <option value="UI/UX & Design">UI/UX & Design</option>
                      <option value="Business & Finance">Business & Finance</option>
                      <option value="Professional & Personal Readiness">Professional & Personal Readiness</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Experience Level</label>
                    <select
                      value={courseLevel}
                      onChange={(e) => setCourseLevel(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="All Levels">All Levels</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Selling Price (₹)</label>
                    <input
                      type="number"
                      value={coursePrice}
                      onChange={(e) => setCoursePrice(Number(e.target.value))}
                      className="w-full px-4 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-sm font-mono text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Regular / Strikethrough Price (₹)</label>
                    <input
                      type="number"
                      value={courseOriginalPrice}
                      onChange={(e) => setCourseOriginalPrice(Number(e.target.value))}
                      className="w-full px-4 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-sm font-mono text-white focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setCurrentStep(2)}
                    disabled={!courseTitle || !courseSubtitle}
                    className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white font-semibold text-xs transition-colors flex items-center gap-2"
                  >
                    <span>Next: Media & Outcomes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Media & Outcomes */}
            {currentStep === 2 && (
              <div className="space-y-5 max-w-2xl">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Cover Image (Thumbnail URL)</label>
                  <input
                    type="text"
                    value={courseThumbnail}
                    onChange={(e) => setCourseThumbnail(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-4 py-2.5 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                  />
                  {courseThumbnail && (
                    <img
                      src={courseThumbnail}
                      alt="Preview"
                      className="mt-2 w-48 h-28 object-cover rounded-xl border border-white/[0.08]"
                    />
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    What Practical Outcomes Will Learners Master?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newOutcomeInput}
                      onChange={(e) => setNewOutcomeInput(e.target.value)}
                      placeholder="e.g. Build an automated GST invoice reconciliation system"
                      className="flex-1 px-4 py-2 bg-[#09090B] border border-white/[0.08] rounded-xl text-xs text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddOutcome}
                      className="px-4 py-2 bg-white/[0.06] hover:bg-white/[0.1] rounded-xl text-xs font-medium text-slate-200 transition-colors"
                    >
                      Add
                    </button>
                  </div>

                  <div className="space-y-1.5 pt-3">
                    {courseOutcomes.map((out, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-[#09090B] rounded-lg border border-white/[0.06] text-xs">
                        <span className="text-slate-300 truncate">{out}</span>
                        <button
                          onClick={() => handleRemoveOutcome(idx)}
                          className="text-slate-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="px-4 py-2 rounded-xl bg-white/[0.06] text-xs text-slate-300 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs flex items-center gap-2"
                  >
                    <span>Next: Curriculum & AI Co-Pilot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Curriculum & Creator AI Co-Pilot */}
            {currentStep === 3 && (
              <div className="space-y-6">
                {/* AI Co-Pilot Box */}
                <div className="p-5 bg-gradient-to-r from-brand-950/40 via-[#121216] to-brand-950/40 border border-brand-500/30 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <h4 className="font-heading text-sm font-bold text-white">
                      Creator AI Co-Pilot (Powered by Gemini)
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400">
                    Need instant inspiration? Enter your topic, and the Gemini API will automatically synthesize a 5-module, 10-lesson practical syllabus for you.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      value={aiTopicInput}
                      onChange={(e) => setAiTopicInput(e.target.value)}
                      placeholder={courseTitle || 'Enter course topic (e.g. Next.js 15 Vector RAG or ITR-1 Filing)'}
                      className="flex-1 px-4 py-2 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleGenerateAiOutline}
                      disabled={isGeneratingOutline}
                      className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-glow-purple transition-all shrink-0"
                    >
                      {isGeneratingOutline ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Generating Curriculum...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                          <span>Generate 5-Module Outline</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Modules List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading text-sm font-bold text-white">Course Modules & Lessons</h4>
                    <button
                      type="button"
                      onClick={handleAddModule}
                      className="px-3 py-1.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 rounded-lg flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Module</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {modules.map((mod, modIdx) => (
                      <div key={mod.id} className="p-4 bg-[#09090B] border border-white/[0.08] rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <input
                            type="text"
                            value={mod.title}
                            onChange={(e) => {
                              const updated = [...modules];
                              updated[modIdx].title = e.target.value;
                              setModules(updated);
                            }}
                            className="bg-transparent font-semibold text-xs text-white border-b border-transparent hover:border-white/20 focus:border-brand-500 focus:outline-none px-1 py-0.5 w-3/4"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddLessonToModule(modIdx)}
                            className="text-[11px] text-brand-400 hover:underline flex items-center gap-1"
                          >
                            <Plus className="w-3 h-3" /> Add Lesson
                          </button>
                        </div>

                        <div className="space-y-2 pl-3 border-l border-white/[0.08]">
                          {mod.lessons.map((lesson, lesIdx) => (
                            <div key={lesson.id} className="flex items-center justify-between gap-3 text-xs text-slate-300 p-2 bg-[#121216] rounded-lg">
                              <span className="font-medium truncate">{lesson.title}</span>
                              <span className="font-mono text-[11px] text-slate-400 shrink-0">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-4 py-2 rounded-xl bg-white/[0.06] text-xs text-slate-300 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs flex items-center gap-2"
                  >
                    <span>Next: Review & Publish</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Review & Publish */}
            {currentStep === 4 && (
              <div className="space-y-6 max-w-2xl">
                <div className="p-5 bg-[#09090B] border border-white/[0.08] rounded-xl space-y-3">
                  <h4 className="font-heading text-lg font-bold text-white">{courseTitle}</h4>
                  <p className="text-xs text-slate-400">{courseSubtitle}</p>
                  <div className="flex gap-4 text-xs font-mono">
                    <span className="text-brand-400">{courseCategory}</span>
                    <span className="text-slate-300">Level: {courseLevel}</span>
                    <span className="text-emerald-400 font-bold">₹{coursePrice}</span>
                  </div>
                  <div className="text-xs text-slate-400 pt-2 border-t border-white/[0.06]">
                    Total Modules: {modules.length} • Total Lessons: {modules.reduce((a, m) => a + m.lessons.length, 0)}
                  </div>
                </div>

                <div className="p-4 bg-brand-950/20 border border-brand-500/20 rounded-xl text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-brand-300 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Skillora Zero Dead Ends Guarantee</span>
                  </div>
                  <p>
                    Publishing immediately assigns working video streams, downloadable starter resources, and quiz assessments. Learner purchases directly route 97% or 37% revenue to your ledger.
                  </p>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-4 py-2 rounded-xl bg-white/[0.06] text-xs text-slate-300 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePublishCourse}
                    disabled={isPublishing}
                    className="px-8 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-xs shadow-glow-purple transition-all flex items-center gap-2"
                  >
                    {isPublishing ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Publish Course to Marketplace</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Published Courses */}
        {activeTab === 'my_courses' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creatorCourses.map((c) => (
                <div
                  key={c.id}
                  onClick={() => onSelectCourse(c)}
                  className="p-5 bg-[#121216] border border-white/[0.08] hover:border-white/[0.15] rounded-2xl space-y-3 cursor-pointer shadow-solid-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={c.thumbnail}
                      alt={c.title}
                      className="w-full aspect-video object-cover rounded-xl border border-white/[0.08]"
                    />
                    <div className="flex items-center justify-between text-xs mt-3">
                      <span className="font-mono text-brand-400">{c.category}</span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded capitalize ${
                          c.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        {c.status || 'published'}
                      </span>
                    </div>
                    <h4 className="font-heading text-sm font-bold text-white mt-1 line-clamp-2">
                      {c.title}
                    </h4>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                    <span className="text-white font-bold">₹{c.price}</span>
                    <span className="text-slate-400">{c.enrolledCount} enrolled</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
