import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Award,
  Heart,
  Receipt,
  Flame,
  ArrowRight,
  Clock,
  RotateCcw,
  CheckCircle,
  FileText,
  AlertCircle,
  Sparkles,
  Download
} from 'lucide-react';
import { Course, Progress, Transaction, CertificateData } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { CertificateModal } from '../components/player/CertificateModal';
import { AIInsightsReport } from '../components/dashboard/AIInsightsReport';
import { Brain } from 'lucide-react';

interface LearnerDashboardProps {
  onGoToLearning: (courseId: string) => void;
  onSelectCourse: (course: Course) => void;
}

export const LearnerDashboard: React.FC<LearnerDashboardProps> = ({
  onGoToLearning,
  onSelectCourse,
}) => {
  const { user, refreshUser } = useAuth();
  const { openCheckout } = useCart();

  const [activeTab, setActiveTab] = useState<'enrolled' | 'insights' | 'certificates' | 'wishlist' | 'transactions'>('enrolled');
  const [enrolledList, setEnrolledList] = useState<{ course: Course; progress: Progress }[]>([]);
  const [wishlistCourses, setWishlistCourses] = useState<Course[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [learningStreak, setLearningStreak] = useState(7);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateData | null>(null);
  const [refundMessage, setRefundMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const fetchDashboardData = async () => {
    try {
      const [enrollRes, txRes] = await Promise.all([
        fetch('/api/enrollments'),
        fetch('/api/transactions'),
      ]);

      if (enrollRes.ok) {
        const data = await enrollRes.json();
        setEnrolledList(data.enrolled || []);
        setWishlistCourses(data.wishlist || []);
        setLearningStreak(data.learningStreak || 7);
      }

      if (txRes.ok) {
        const txData = await txRes.json();
        setTransactions(txData.transactions || []);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const handleRequestRefund = async (txId: string) => {
    setRefundMessage(null);
    try {
      const res = await fetch(`/api/transactions/${txId}/refund`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Learner requested refund (< 20% progress threshold)' }),
      });

      const data = await res.json();
      if (res.ok) {
        setRefundMessage({ text: data.message || 'Refund processed successfully!', isError: false });
        await fetchDashboardData();
        await refreshUser();
      } else {
        setRefundMessage({ text: data.error || 'Failed to process refund.', isError: true });
      }
    } catch (err) {
      setRefundMessage({ text: 'Error connecting to refund gateway.', isError: true });
    }
  };

  // Find earned certificates from enrolled list
  const earnedCertificates: CertificateData[] = enrolledList
    .filter((e) => e.progress.certificateIssued && e.progress.certificateId)
    .map((e) => ({
      certificateId: e.progress.certificateId!,
      issuedTo: user?.name || 'Verified Learner',
      courseTitle: e.course.title,
      instructorName: e.course.instructor.name,
      issuedDate: e.progress.issuedDate || '12 November 2026',
      verificationUrl: `https://verify.skillora.in/cert/${e.progress.certificateId}`,
    }));

  return (
    <div className="min-h-screen bg-transparent text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* User Hero Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#181822] via-[#121216] to-[#181822] border border-white/[0.08] rounded-2xl shadow-solid-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
              alt={user?.name || 'Learner'}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-500 shadow-glow-purple"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-2xl font-bold text-white">{user?.name}</h1>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Active Learner
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{user?.title} • {user?.location}</p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="px-4 py-3 bg-[#09090B] border border-white/[0.08] rounded-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Flame className="w-5 h-5 fill-amber-400" />
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">{learningStreak} Days</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Daily Streak</div>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#09090B] border border-white/[0.08] rounded-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">{enrolledList.length}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Courses Enrolled</div>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#09090B] border border-white/[0.08] rounded-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-white">{earnedCertificates.length}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Certificates</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto no-scrollbar touch-pan-x whitespace-nowrap min-h-[48px]">
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'enrolled'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Enrolled Courses ({enrolledList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'insights'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Brain className="w-4 h-4 text-amber-400" />
            <span>AI Insights & Analytics</span>
            <span className="font-mono text-[9px] px-1.5 py-0.2 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
              New
            </span>
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'certificates'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Earned Certificates ({earnedCertificates.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'wishlist'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Wishlist ({wishlistCourses.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'transactions'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Purchase History & Refunds</span>
          </button>
        </div>

        {/* Notification Alert */}
        {refundMessage && (
          <div
            className={`p-4 rounded-xl text-xs flex items-center justify-between ${
              refundMessage.isError
                ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            }`}
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{refundMessage.text}</span>
            </div>
            <button
              onClick={() => setRefundMessage(null)}
              className="text-slate-400 hover:text-white text-xs font-mono"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab 1: Enrolled Courses */}
        {activeTab === 'enrolled' && (
          <div className="space-y-4">
            {enrolledList.length === 0 ? (
              <div className="text-center py-16 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-3">
                <BookOpen className="w-10 h-10 text-slate-500 mx-auto" />
                <h3 className="font-heading text-lg font-bold text-white">No Enrolled Courses Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Browse our high-impact curriculum in AI, UI/UX, Personal Finance, and Professional Readiness.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolledList.map(({ course, progress }) => (
                  <div
                    key={course.id}
                    className="bg-[#121216] border border-white/[0.08] rounded-2xl overflow-hidden shadow-solid-card hover:border-white/[0.15] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-video">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />
                        {course.isOriginal && (
                          <div className="absolute top-2.5 left-2.5 font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30">
                            Skillora Original
                          </div>
                        )}
                        <div className="absolute bottom-2.5 right-2.5 font-mono text-xs px-2 py-0.5 rounded bg-black/80 text-white">
                          {progress.progressPercent}% Completed
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="font-mono text-xs text-brand-400 font-medium">
                          {course.category}
                        </div>
                        <h3 className="font-heading text-base font-bold text-white line-clamp-2">
                          {course.title}
                        </h3>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-white/[0.08] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-brand-600 to-emerald-500 transition-all duration-300"
                            style={{ width: `${progress.progressPercent}%` }}
                          />
                        </div>

                        <div className="text-[11px] text-slate-400 flex items-center justify-between">
                          <span>By {course.instructor.name}</span>
                          <span className="font-mono text-emerald-400 font-medium">
                            {progress.completedLessonIds.length} lessons done
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => onGoToLearning(course.id)}
                        className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-glow-purple transition-all"
                      >
                        <span>Resume Lesson</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: AI Insights & Analytics Report */}
        {activeTab === 'insights' && (
          <AIInsightsReport onGoToLearning={onGoToLearning} />
        )}

        {/* Tab 2: Earned Certificates */}
        {activeTab === 'certificates' && (
          <div className="space-y-4">
            {earnedCertificates.length === 0 ? (
              <div className="text-center py-16 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-3">
                <Award className="w-10 h-10 text-gold-400 mx-auto" />
                <h3 className="font-heading text-lg font-bold text-white">No Certificates Unlocked Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Complete any enrolled course's lessons and pass the 3-question module assessment to earn your official verifiable certificate.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {earnedCertificates.map((cert) => (
                  <div
                    key={cert.certificateId}
                    className="p-6 bg-gradient-to-b from-[#181820] to-[#121216] border border-gold-500/30 rounded-2xl space-y-4 shadow-solid-card"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shadow-glow-gold">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">
                        {cert.issuedDate}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-heading text-base font-bold text-white line-clamp-2">
                        {cert.courseTitle}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">Instructor: {cert.instructorName}</p>
                      <div className="font-mono text-[10px] text-emerald-400 mt-2">
                        Verification ID: {cert.certificateId}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedCertificate(cert)}
                      className="w-full py-2 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 text-gold-300 border border-gold-500/40 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View & Print Certificate</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Wishlist */}
        {activeTab === 'wishlist' && (
          <div className="space-y-4">
            {wishlistCourses.length === 0 ? (
              <div className="text-center py-16 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-3">
                <Heart className="w-10 h-10 text-slate-500 mx-auto" />
                <h3 className="font-heading text-lg font-bold text-white">Your Wishlist is Empty</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Click the heart icon on any course in the catalog to save it for later review.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistCourses.map((course) => (
                  <div
                    key={course.id}
                    className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full aspect-video object-cover rounded-xl border border-white/[0.08]"
                      />
                      <div className="font-mono text-xs text-brand-400 mt-3">{course.category}</div>
                      <h4 className="font-heading text-sm font-bold text-white mt-1 line-clamp-2">
                        {course.title}
                      </h4>
                      <div className="font-mono text-base font-bold text-white mt-2">
                        {course.price === 0 ? 'FREE' : `₹${course.price}`}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="flex-1 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => openCheckout({ type: 'course', item: course })}
                        className="flex-1 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-glow-purple transition-all"
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Transactions & Refunds */}
        {activeTab === 'transactions' && (
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl overflow-hidden shadow-solid-card">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-white">Purchase & Payout Ledger</h3>
                <p className="text-xs text-slate-400">
                  Includes full transaction receipts, promo discounts, and automated 30-day refund requests (&lt;20% progress).
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#09090B] font-mono text-[11px] text-slate-400 uppercase tracking-wider border-b border-white/[0.08]">
                  <tr>
                    <th className="py-3 px-4">Transaction ID</th>
                    <th className="py-3 px-4">Item / Course</th>
                    <th className="py-3 px-4">Payment Method</th>
                    <th className="py-3 px-4">Amount Paid</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action / Refund</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {transactions.map((tx) => {
                    const progress = tx.courseId
                      ? enrolledList.find((e) => e.course.id === tx.courseId)?.progress?.progressPercent || 0
                      : 0;
                    const canRefund = tx.status === 'completed' && progress < 20;

                    return (
                      <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-4 font-mono text-slate-400">{tx.id}</td>
                        <td className="py-3.5 px-4 font-medium text-white max-w-xs truncate">
                          {tx.courseTitle}
                        </td>
                        <td className="py-3.5 px-4">{tx.paymentMethod}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-white">₹{tx.netPaid}</td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded-full capitalize ${
                              tx.status === 'completed'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : tx.status === 'refund_requested'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}
                          >
                            {tx.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {canRefund ? (
                            <button
                              onClick={() => handleRequestRefund(tx.id)}
                              className="px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs transition-colors"
                              title="Progress < 20% - Eligible for immediate refund"
                            >
                              Request Refund
                            </button>
                          ) : tx.status === 'refund_requested' ? (
                            <span className="font-mono text-[10px] text-amber-400">Under Review</span>
                          ) : tx.status === 'refunded' ? (
                            <span className="font-mono text-[10px] text-slate-500">Refunded ✓</span>
                          ) : (
                            <span className="font-mono text-[10px] text-slate-500" title="Course progress >= 20%">
                              Ineligible ({progress}% done)
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </div>
  );
};
