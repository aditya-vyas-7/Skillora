import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  Circle,
  FileDown,
  HelpCircle,
  MessageSquare,
  Award,
  BookOpen,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Star,
  Send,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { Course, Lesson, Progress, CertificateData } from '../types';
import { CustomVideoPlayer } from '../components/player/CustomVideoPlayer';
import { CourseAssistantChat } from '../components/ai/CourseAssistantChat';
import { CertificateModal } from '../components/player/CertificateModal';
import { useAuth } from '../context/AuthContext';

interface LearningWorkspaceProps {
  courseId: string;
  onBack: () => void;
}

export const LearningWorkspace: React.FC<LearningWorkspaceProps> = ({ courseId, onBack }) => {
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeTab, setActiveTab] = useState<'curriculum' | 'resources' | 'quiz' | 'reviews'>('curriculum');
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [progressPercent, setProgressPercent] = useState<number>(0);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<number[]>([-1, -1, -1]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null);

  // Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Fetch course & user progress
  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const res = await fetch(`/api/courses/${courseId}`);
        if (res.ok) {
          const data = await res.json();
          setCourse(data.course);

          // Default active lesson: first lesson of first module
          const firstMod = data.course.modules?.[0];
          const firstLes = firstMod?.lessons?.[0];
          if (firstLes) setActiveLesson(firstLes);
        }

        // Fetch user progress
        const progRes = await fetch('/api/enrollments');
        if (progRes.ok) {
          const enrollData = await progRes.json();
          const currentEnrollment = (enrollData.enrolled || []).find((e: any) => e.course?.id === courseId);
          if (currentEnrollment?.progress) {
            setCompletedLessonIds(currentEnrollment.progress.completedLessonIds || []);
            setProgressPercent(currentEnrollment.progress.progressPercent || 0);
            if (currentEnrollment.progress.certificateIssued && currentEnrollment.progress.certificateId) {
              setCertificateData({
                certificateId: currentEnrollment.progress.certificateId,
                issuedTo: user?.name || 'Verified Learner',
                courseTitle: currentEnrollment.course.title,
                instructorName: currentEnrollment.course.instructor.name,
                issuedDate: currentEnrollment.progress.issuedDate || '12 November 2026',
                verificationUrl: `https://verify.skillora.in/cert/${currentEnrollment.progress.certificateId}`,
              });
            }
          }
        }
      } catch (err) {
        console.error('Error fetching course or progress:', err);
      }
    };

    fetchCourseData();
  }, [courseId, user]);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading Learning Workspace...</span>
        </div>
      </div>
    );
  }

  // Calculate flatten lessons list for next/prev navigation
  const allLessons: Lesson[] = [];
  (course.modules || []).forEach((m) => {
    (m.lessons || []).forEach((l) => allLessons.push(l));
  });

  const currentIndex = allLessons.findIndex((l) => l.id === activeLesson?.id);
  const nextLesson = currentIndex !== -1 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const handleToggleComplete = async (lessonId: string) => {
    const isCompleted = completedLessonIds.includes(lessonId);
    try {
      const res = await fetch(`/api/enrollments/progress/${course.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isCompleted ? { removeLessonId: lessonId } : { completedLessonId: lessonId }
        ),
      });
      if (res.ok) {
        const data = await res.json();
        setCompletedLessonIds(data.progress.completedLessonIds);
        setProgressPercent(data.progress.progressPercent);
      } else {
        // Local fallback
        const updated = isCompleted
          ? completedLessonIds.filter((id) => id !== lessonId)
          : [...completedLessonIds, lessonId];
        setCompletedLessonIds(updated);
        setProgressPercent(Math.round((updated.length / allLessons.length) * 100));
      }
    } catch (e) {
      const updated = isCompleted
        ? completedLessonIds.filter((id) => id !== lessonId)
        : [...completedLessonIds, lessonId];
      setCompletedLessonIds(updated);
      setProgressPercent(Math.round((updated.length / allLessons.length) * 100));
    }
  };

  const handleDownloadResource = () => {
    const resource = course.resource || {
      name: `${course.title.replace(/\s+/g, '_')}_Companion_Resource.txt`,
      content: `SKILLORA VERIFIED LEARNING RESOURCE: ${course.title}\n=======================================================\nOutcome Target: ${course.verifiedOutcomeBadge}\nInstructor: ${course.instructor.name}\n(c) 2026 Skillora EdTech`,
    };

    const blob = new Blob([resource.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = resource.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleQuizAnswer = (qIndex: number, optIndex: number) => {
    const updated = [...quizAnswers];
    updated[qIndex] = optIndex;
    setQuizAnswers(updated);
  };

  const handleSubmitQuiz = async () => {
    const quiz = course.quiz || [];
    let correctCount = 0;
    quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) correctCount += 1;
    });

    const passed = correctCount >= Math.ceil(quiz.length * 0.66);
    setQuizScore(correctCount);
    setQuizSubmitted(true);

    try {
      const res = await fetch(`/api/enrollments/quiz/${course.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: correctCount, passed }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.certificate) {
          setCertificateData(data.certificate);
        }
      }
    } catch (e) {}
  };

  const handlePostReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    try {
      const res = await fetch(`/api/courses/${course.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: reviewRating, comment: reviewComment }),
      });
      if (res.ok) {
        const data = await res.json();
        setCourse(data.course);
        setReviewSubmitted(true);
        setReviewComment('');
      }
    } catch (e) {}
  };

  const isCurrentLessonCompleted = activeLesson ? completedLessonIds.includes(activeLesson.id) : false;

  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col">
      {/* Top Learning Bar */}
      <div className="h-14 border-b border-white/[0.08] bg-[#0D0D11] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
            title="Back to Catalog"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="font-heading text-xs sm:text-sm font-bold text-white truncate">
              {course.title}
            </h2>
            <p className="text-[10px] text-slate-400 truncate">
              Now Playing: <span className="text-slate-200">{activeLesson?.title || 'Lesson'}</span>
            </p>
          </div>
        </div>

        {/* Real-time Progress Widget */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex flex-col items-end">
            <span className="font-mono text-xs font-bold text-brand-400">
              {progressPercent}% Completed
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              {completedLessonIds.length} of {allLessons.length} Lessons
            </span>
          </div>

          <div className="w-24 sm:w-32 h-2 bg-white/[0.08] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {certificateData && (
            <button
              onClick={() => setShowCertificateModal(true)}
              className="px-2.5 py-1 rounded-lg bg-gold-500/20 text-gold-400 border border-gold-500/30 text-xs font-semibold flex items-center gap-1 hover:bg-gold-500/30 transition-colors shadow-glow-gold"
            >
              <Award className="w-3.5 h-3.5" />
              <span className="hidden md:inline">View Certificate</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Video Player & Tabs (8 cols) */}
        <div className="lg:col-span-8 p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Custom Video Player */}
          {activeLesson && (
            <CustomVideoPlayer
              videoUrl={activeLesson.videoUrl}
              title={activeLesson.title}
              onLessonComplete={() => {
                if (!completedLessonIds.includes(activeLesson.id)) {
                  handleToggleComplete(activeLesson.id);
                }
              }}
              hasNextLesson={Boolean(nextLesson)}
              onNextLesson={() => {
                if (nextLesson) setActiveLesson(nextLesson);
              }}
            />
          )}

          {/* Under-video Controls Bar */}
          <div className="p-4 bg-[#121216] border border-white/[0.08] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-solid-card">
            <div>
              <div className="font-mono text-xs text-brand-400 font-medium">
                {course.category} • {activeLesson?.duration || '20m'}
              </div>
              <h3 className="font-heading text-base font-bold text-white mt-0.5">
                {activeLesson?.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => activeLesson && handleToggleComplete(activeLesson.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isCurrentLessonCompleted
                    ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow-purple'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>{isCurrentLessonCompleted ? 'Completed ✓' : 'Mark Lesson Complete'}</span>
              </button>

              {nextLesson && (
                <button
                  onClick={() => setActiveLesson(nextLesson)}
                  className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-300 transition-colors"
                >
                  Next Lesson →
                </button>
              )}
            </div>
          </div>

          {/* Interactive Lesson Tabs Bar */}
          <div className="border-b border-white/[0.08] flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`pb-3 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                activeTab === 'curriculum'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Syllabus & Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`pb-3 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                activeTab === 'resources'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Actionable Resources</span>
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`pb-3 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                activeTab === 'quiz'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Interactive Quiz & Cert</span>
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-colors ${
                activeTab === 'reviews'
                  ? 'border-brand-500 text-brand-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Verified Reviews</span>
            </button>
          </div>

          {/* Tab Content Display */}
          <div className="pt-2">
            {activeTab === 'curriculum' && (
              <div className="space-y-4">
                <div className="p-4 bg-[#121216] border border-white/[0.08] rounded-xl space-y-2">
                  <h4 className="font-heading text-sm font-bold text-white">Course Objectives:</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {(course.outcomes || []).map((o, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#121216] border border-white/[0.08] rounded-xl space-y-2">
                  <h4 className="font-heading text-sm font-bold text-white">Instructor Profile:</h4>
                  <div className="flex items-center gap-3">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/10"
                    />
                    <div>
                      <div className="font-semibold text-sm text-white">{course.instructor.name}</div>
                      <div className="text-xs text-brand-400">{course.instructor.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{course.instructor.bio}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-heading text-base font-bold text-white">Downloadable Production Template</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Accompanying actionable checklist / framework files designed for direct workplace use.
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadResource}
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-glow-purple transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Download {course.resource?.name || 'Resource.txt'}</span>
                  </button>
                </div>

                <div className="p-4 bg-[#09090B] border border-white/[0.08] rounded-xl font-mono text-xs text-slate-300 overflow-x-auto max-h-56 whitespace-pre">
                  {course.resource?.content || 'Resource contents loaded.'}
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-xl space-y-6">
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    Module Mastery & Certification Assessment
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Score at least 2 out of 3 questions (66%) correctly to unlock your official verified certificate.
                  </p>
                </div>

                <div className="space-y-6">
                  {(course.quiz || []).map((q, qIdx) => (
                    <div key={qIdx} className="space-y-2 p-4 bg-[#09090B] border border-white/[0.08] rounded-xl">
                      <div className="font-semibold text-xs text-white flex items-center gap-2">
                        <span className="font-mono text-brand-400 font-bold">Q{qIdx + 1}.</span>
                        <span>{q.question}</span>
                      </div>
                      <div className="space-y-1.5 pt-1">
                        {q.options.map((opt, optIdx) => (
                          <label
                            key={optIdx}
                            className={`flex items-center gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                              quizAnswers[qIdx] === optIdx
                                ? 'bg-brand-600/15 border-brand-500 text-white'
                                : 'bg-[#121216] border-white/[0.06] text-slate-300 hover:text-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`quiz_${qIdx}`}
                              checked={quizAnswers[qIdx] === optIdx}
                              onChange={() => handleQuizAnswer(qIdx, optIdx)}
                              className="accent-brand-500"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`mt-2 p-2.5 rounded-lg text-xs ${
                            quizAnswers[qIdx] === q.correctIndex
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}
                        >
                          <div className="font-semibold">
                            {quizAnswers[qIdx] === q.correctIndex ? '✓ Correct Answer' : '✗ Incorrect'}
                          </div>
                          <div className="text-[11px] mt-0.5 text-slate-300">{q.explanation}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {quizSubmitted ? (
                  <div className="p-4 bg-brand-950/40 border border-brand-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-heading text-sm font-bold text-white flex items-center gap-2">
                        {quizScore !== null && quizScore >= 2 ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" /> Passed with Score: {quizScore} / {course.quiz?.length || 3}
                          </span>
                        ) : (
                          <span className="text-amber-400">Score: {quizScore} / {course.quiz?.length || 3}</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {quizScore !== null && quizScore >= 2
                          ? 'Congratulations! Your Skillora Certificate is unlocked.'
                          : 'You need at least 2 correct answers to unlock certification. Try again!'}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setQuizSubmitted(false);
                          setQuizAnswers([-1, -1, -1]);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-xs text-slate-200 transition-colors"
                      >
                        Retry Quiz
                      </button>
                      {certificateData && (
                        <button
                          onClick={() => setShowCertificateModal(true)}
                          className="px-4 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-black font-semibold text-xs transition-colors shadow-glow-gold flex items-center gap-1.5"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={quizAnswers.some((a) => a === -1)}
                    className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white font-semibold text-xs shadow-glow-purple transition-all"
                  >
                    Submit Quiz & Unlock Certification
                  </button>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {/* Submit Review Card */}
                <form onSubmit={handlePostReview} className="p-4 bg-[#121216] border border-white/[0.08] rounded-xl space-y-3">
                  <h4 className="font-heading text-xs font-bold text-white">Leave a Verified Review:</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Your Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              reviewRating >= star ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share how this course helped your career or daily readiness..."
                    className="w-full p-3 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
                    rows={2}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold rounded-lg shadow-glow-purple transition-colors flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Review</span>
                  </button>
                </form>

                {/* Existing Reviews List */}
                <div className="space-y-2">
                  {(course.reviews || []).map((rev) => (
                    <div key={rev.id} className="p-3 bg-[#121216] border border-white/[0.08] rounded-xl text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="font-semibold text-white flex items-center gap-1.5">
                          <span>{rev.author}</span>
                          <span className="text-[10px] text-emerald-400 font-mono">✓ Verified Learner</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400 font-mono text-[11px]">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{rev.rating}.0</span>
                        </div>
                      </div>
                      <p className="text-slate-300">{rev.comment}</p>
                      <div className="text-[10px] text-slate-500 font-mono">{rev.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Curriculum Accordion Sidebar (4 cols) */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#0D0D11] flex flex-col h-full overflow-hidden">
          <div className="p-4 border-b border-white/[0.08] bg-[#121216] flex items-center justify-between">
            <h3 className="font-heading text-xs font-bold text-white uppercase tracking-wider">
              Course Content
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              {allLessons.length} Total Lessons
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-white/[0.06]">
            {(course.modules || []).map((mod, modIdx) => (
              <div key={mod.id} className="p-3 space-y-2">
                <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>{mod.title}</span>
                  <span className="font-mono text-[10px] text-slate-500">{mod.lessons.length} lessons</span>
                </div>

                <div className="space-y-1">
                  {mod.lessons.map((lesson) => {
                    const isSelected = activeLesson?.id === lesson.id;
                    const isCompleted = completedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full p-2.5 rounded-xl text-left text-xs transition-colors flex items-center justify-between gap-2.5 ${
                          isSelected
                            ? 'bg-brand-600/20 text-white border border-brand-500/40 shadow-sm'
                            : 'hover:bg-white/[0.04] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleComplete(lesson.id);
                            }}
                            className="shrink-0 text-slate-500 hover:text-emerald-400"
                            title={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                          >
                            {isCompleted ? (
                              <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/20" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </button>
                          <span className={`truncate font-medium ${isSelected ? 'text-white' : ''}`}>
                            {lesson.title}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-500 shrink-0">
                          {lesson.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating AI Chat Assistant */}
      <CourseAssistantChat
        courseTitle={course.title}
        category={course.category}
        currentLessonTitle={activeLesson?.title || 'Course Lesson'}
      />

      {/* Certificate Modal */}
      {showCertificateModal && certificateData && (
        <CertificateModal
          certificate={certificateData}
          onClose={() => setShowCertificateModal(false)}
        />
      )}
    </div>
  );
};
