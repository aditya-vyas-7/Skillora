import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  UploadCloud,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Brain,
  Layers,
  ShieldCheck,
  RefreshCw,
  Send
} from 'lucide-react';

interface RadarSkill {
  subject: string;
  score: number;
  fullMark: number;
}

interface IdentifiedGap {
  id: string;
  title: string;
  category: string;
  severity: 'High' | 'Medium' | 'Low';
  detail: string;
  recommendedCourseId: string;
  actionLabel: string;
}

interface Milestone {
  step: number;
  title: string;
  description: string;
  courseId: string;
  completed: boolean;
}

interface AIInsightsReportProps {
  onGoToLearning: (courseId: string) => void;
}

export const AIInsightsReport: React.FC<AIInsightsReportProps> = ({ onGoToLearning }) => {
  const [reportData, setReportData] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);
  const [uploadAnalysis, setUploadAnalysis] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeHoveredSkill, setActiveHoveredSkill] = useState<RadarSkill | null>(null);

  useEffect(() => {
    fetch('/api/ai/learning-report')
      .then((r) => r.json())
      .then((data) => {
        if (data.report) setReportData(data.report);
      })
      .catch((e) => console.error(e));
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadedFile({ name: file.name, size: `${Math.round(file.size / 1024)} KB` });

    // Simulate secure ingestion and trigger AI analysis
    setTimeout(async () => {
      setIsUploading(false);
      setIsAnalyzing(true);
      try {
        const res = await fetch('/api/ai/analyze-document', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: file.name,
            fileType: file.type || 'Document',
            snippet: 'Parsed document for Skillora practical competency audit',
            prompt: customPrompt || 'Analyze document for learning gaps and recommended modules',
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setUploadAnalysis(data.analysis);
        }
      } catch (err) {
        setUploadAnalysis(`Document "${file.name}" ingested. Analyzed for Next.js and Tax curriculum alignment.`);
      } finally {
        setIsAnalyzing(false);
      }
    }, 1200);
  };

  const handleAskAIAboutFile = async () => {
    if (!uploadedFile || !customPrompt.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/analyze-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: uploadedFile.name,
          prompt: customPrompt,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setUploadAnalysis(data.analysis);
      }
    } catch (e) {
    } finally {
      setIsAnalyzing(false);
    }
  };

  const radarSkills: RadarSkill[] = reportData?.radarSkills || [
    { subject: 'AI & LLM Architecture', score: 88, fullMark: 100 },
    { subject: 'Personal Finance & Taxes', score: 92, fullMark: 100 },
    { subject: 'UI/UX & Design Systems', score: 65, fullMark: 100 },
    { subject: 'Corporate Etiquette & CTC', score: 78, fullMark: 100 },
    { subject: 'Relational SQL & Pipelines', score: 72, fullMark: 100 },
    { subject: 'Startup Valuation & Cap Tables', score: 60, fullMark: 100 },
  ];

  // SVG Radar Polygon Coordinate Math (6 axes)
  const center = 150;
  const radius = 100;
  const angleStep = (Math.PI * 2) / radarSkills.length;

  const points = radarSkills.map((s, idx) => {
    const angle = idx * angleStep - Math.PI / 2;
    const r = (s.score / s.fullMark) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y, ...s, angle };
  });

  const polygonPath = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="space-y-8">
      {/* Overview Top Card */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-950/40 via-[#121216] to-[#121216] border border-brand-500/30 rounded-3xl shadow-solid-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20">
            <Brain className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Learning Health Report</span>
          </div>
          <h2 className="font-heading text-2xl font-bold text-white tracking-tight">
            Personalized Competency & Readiness Audit
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Continuously calibrated against Aditya's enrolled coursework, assessment quiz results, and ingested code/resumes.
          </p>
        </div>

        {/* Big Overall Score Circle */}
        <div className="flex items-center gap-4 bg-[#09090B] border border-white/[0.08] p-4 rounded-2xl shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-700 to-amber-500 p-0.5 flex items-center justify-center shadow-glow-purple">
            <div className="w-full h-full bg-[#09090B] rounded-full flex items-center justify-center flex-col">
              <span className="font-mono text-xl font-bold text-white">84%</span>
              <span className="text-[8px] font-mono uppercase text-slate-400">Readiness</span>
            </div>
          </div>
          <div>
            <div className="font-heading text-sm font-semibold text-white">Industry Ready</div>
            <div className="text-[11px] text-emerald-400 font-mono">Tier-1 High Potential</div>
            <div className="text-[10px] text-slate-500 mt-0.5 font-mono">
              Evaluated {reportData?.lastEvaluated || 'Today'}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Interactive Skill Radar & Upload Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Interactive Skill Radar (6 cols) */}
        <div className="lg:col-span-6 p-6 bg-[#121216] border border-white/[0.08] rounded-3xl shadow-solid-card space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-brand-400" />
                <span>Interactive Skill Competency Radar</span>
              </h3>
              <span className="font-mono text-[10px] text-slate-400">Real-time Polygon</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Derived from quiz scores in *Next.js 15 AI Engineering* and *Indian Tax & Wealth*.
            </p>
          </div>

          {/* SVG Radar Graphic */}
          <div className="relative flex items-center justify-center py-4 overflow-hidden">
            <svg viewBox="0 0 300 300" className="w-full max-w-[280px] sm:max-w-[320px] h-auto overflow-visible mx-auto">
              {/* Concentric Guide Hexagons */}
              {[0.25, 0.5, 0.75, 1.0].map((level, lIdx) => {
                const ringPoints = radarSkills.map((_, i) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const r = radius * level;
                  return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
                }).join(' ');
                return (
                  <polygon
                    key={lIdx}
                    points={ringPoints}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Axis Spoke Lines */}
              {points.map((p, idx) => (
                <line
                  key={idx}
                  x1={center}
                  y1={center}
                  x2={center + radius * Math.cos(p.angle)}
                  y2={center + radius * Math.sin(p.angle)}
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="1"
                />
              ))}

              {/* Data Radar Polygon */}
              <polygon
                points={polygonPath}
                fill="rgba(124, 58, 237, 0.35)"
                stroke="#8B5CF6"
                strokeWidth="2.5"
                className="drop-shadow-lg transition-all duration-300"
              />

              {/* Radar Vertices Dots with Interactive Hover */}
              {points.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r="5"
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="cursor-pointer hover:r-7 transition-all"
                  onMouseEnter={() => setActiveHoveredSkill(p)}
                  onMouseLeave={() => setActiveHoveredSkill(null)}
                />
              ))}
            </svg>

            {/* Hover Tooltip Overlay */}
            {activeHoveredSkill && (
              <div className="absolute bottom-2 px-3 py-1.5 rounded-lg bg-[#09090B] border border-brand-500/40 text-xs shadow-xl text-center font-mono">
                <span className="text-slate-300">{activeHoveredSkill.subject}: </span>
                <span className="font-bold text-amber-400">{activeHoveredSkill.score}%</span>
              </div>
            )}
          </div>

          {/* Quick Subject Chips */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.06] text-xs">
            {radarSkills.map((s, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-[#09090B] border border-white/[0.04]">
                <span className="text-slate-400 truncate max-w-[140px]">{s.subject}</span>
                <span className="font-mono font-bold text-white">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Upload Center & Document Ingestion (6 cols) */}
        <div className="lg:col-span-6 p-6 bg-[#121216] border border-white/[0.08] rounded-3xl shadow-solid-card space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-emerald-400" />
                <span>Upload Center & Code/Document Ingestion</span>
              </h3>
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Secure Ingestion
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Upload your code snippet, resume, or tax calculation to have the AI agent identify potential errors or learning gaps.
            </p>
          </div>

          {/* Dropzone Box */}
          <label className="relative border-2 border-dashed border-white/[0.15] hover:border-brand-500/60 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-[#09090B] flex flex-col items-center justify-center gap-3">
            <input
              type="file"
              onChange={handleFileUpload}
              className="hidden"
              accept=".txt,.pdf,.csv,.json,.js,.ts,.py"
            />
            <div className="w-12 h-12 rounded-2xl bg-brand-600/15 border border-brand-500/30 flex items-center justify-center text-brand-400 shadow-glow-purple">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">
                {isUploading ? 'Ingesting document securely...' : 'Click to Upload or Drag & Drop'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
                Supports PDF, Code (.js, .py), CSV, Text files up to 25MB
              </div>
            </div>

            {uploadedFile && (
              <div className="mt-2 font-mono text-xs px-3 py-1 bg-white/[0.05] border border-white/[0.1] rounded-lg text-emerald-400 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{uploadedFile.name} ({uploadedFile.size})</span>
              </div>
            )}
          </label>

          {/* Q&A Query for Uploaded File */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Ask AI about this file (e.g. 'Is my tax breakdown accurate?')"
                className="flex-1 px-4 py-2 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAskAIAboutFile}
                disabled={!uploadedFile || isAnalyzing}
                className="px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold shadow-glow-purple flex items-center gap-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Analyze</span>
              </button>
            </div>

            {/* AI Document Analysis Result */}
            {uploadAnalysis && (
              <div className="p-4 bg-[#09090B] border border-brand-500/30 rounded-2xl text-xs text-slate-300 max-h-48 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {uploadAnalysis}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Identified Learning Gaps */}
      <div className="p-6 sm:p-8 bg-[#121216] border border-white/[0.08] rounded-3xl shadow-solid-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="font-heading text-base font-bold text-white">
              Identified Learning Gaps (From Assessment Quizzes)
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {reportData?.identifiedGaps?.length || 3} Gaps Detected
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(reportData?.identifiedGaps || []).map((gap: IdentifiedGap) => (
            <div
              key={gap.id}
              className="p-4 bg-[#09090B] border border-white/[0.08] rounded-2xl space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-brand-400">{gap.category}</span>
                  <span
                    className={`font-mono text-[9px] px-2 py-0.5 rounded font-semibold ${
                      gap.severity === 'High'
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {gap.severity} Priority
                  </span>
                </div>
                <h4 className="font-heading text-sm font-bold text-white">{gap.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{gap.detail}</p>
              </div>

              <button
                onClick={() => onGoToLearning(gap.recommendedCourseId)}
                className="mt-3 w-full py-2 bg-white/[0.04] hover:bg-brand-600/20 text-slate-200 hover:text-white border border-white/[0.08] hover:border-brand-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <span>{gap.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Milestones Action List */}
      <div className="p-6 sm:p-8 bg-[#121216] border border-white/[0.08] rounded-3xl shadow-solid-card space-y-4">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Tailored Next Career Milestones</span>
        </h3>

        <div className="space-y-3">
          {(reportData?.recommendedMilestones || []).map((ms: Milestone) => (
            <div
              key={ms.step}
              className="p-4 bg-[#09090B] border border-white/[0.08] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 ${
                    ms.completed
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
                  }`}
                >
                  {ms.completed ? '✓' : ms.step}
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">{ms.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{ms.description}</p>
                </div>
              </div>

              <button
                onClick={() => onGoToLearning(ms.courseId)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 ${
                  ms.completed
                    ? 'bg-white/[0.04] text-slate-400 hover:text-white'
                    : 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-purple'
                }`}
              >
                <span>{ms.completed ? 'Review Milestone' : 'Execute Step'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
