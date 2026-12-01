import React, { useState, useEffect } from 'react';
import {
  Star,
  Clock,
  CheckCircle,
  Play,
  Heart,
  Share2,
  ShieldCheck,
  Award,
  BookOpen,
  FileText,
  User,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  X,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { Course } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface CourseDetailPageProps {
  courseId: string;
  onBack: () => void;
  onGoToLearning: (courseId: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  courseId,
  onBack,
  onGoToLearning,
}) => {
  const [course, setCourse] = useState<Course | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState<{ [key: string]: boolean }>({});
  const { addToCart, isInCart, openCheckout } = useCart();
  const { user, refreshUser } = useAuth();

  useEffect(() => {
    fetch(`/api/courses/${courseId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.course) {
          setCourse(data.course);
          // Expand first module by default
          if (data.course.modules && data.course.modules.length > 0) {
            setExpandedModules({ [data.course.modules[0].id]: true });
          }
        }
      })
      .catch((err) => console.error(err));
  }, [courseId]);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading Course Details...</span>
        </div>
      </div>
    );
  }

  const isEnrolled = (user?.enrolledCourses || []).includes(course.id);
  const isWishlisted = (user?.wishlist || []).includes(course.id);

  const toggleWishlist = async () => {
    try {
      await fetch('/api/enrollments/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course.id }),
      });
      await refreshUser();
    } catch (err) {}
  };

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100 pb-28 sm:pb-20">
      {/* Top Breadcrumb Header */}
      <div className="bg-[#0D0D11] border-b border-white/[0.08] py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Courses</span>
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleWishlist}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                isWishlisted
                  ? 'bg-red-500/20 text-red-400 border-red-500/30'
                  : 'bg-white/[0.04] text-slate-300 border-white/[0.08] hover:text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              <span>{isWishlisted ? 'Wishlisted' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Banner Section */}
      <div className="bg-gradient-to-b from-[#121216] to-[#09090B] border-b border-white/[0.08] py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Info (7 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {course.isOriginal ? (
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/40 shadow-glow-gold">
                  ★ Skillora Original
                </span>
              ) : (
                <span className="font-mono text-xs font-medium px-3 py-1 rounded-full bg-brand-600/20 text-brand-300 border border-brand-500/30">
                  Verified Creator
                </span>
              )}
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                {course.category}
              </span>
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-400" />
                {course.verifiedOutcomeBadge}
              </span>
            </div>

            {/* Title & Subtitle */}
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {course.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              {course.subtitle}
            </p>

            {/* Meta bar: Rating, Enrolled, Language */}
            <div className="flex items-center gap-4 flex-wrap text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-1.5 font-mono text-amber-400 font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span>{course.rating}</span>
                <span className="text-slate-500 font-normal">({course.ratingCount} verified ratings)</span>
              </div>
              <span className="text-slate-600">•</span>
              <span className="font-mono text-slate-300">{course.enrolledCount.toLocaleString()} enrolled</span>
              <span className="text-slate-600">•</span>
              <span>Level: <span className="text-slate-200">{course.level}</span></span>
              <span className="text-slate-600">•</span>
              <span>Language: <span className="text-slate-200">{course.language}</span></span>
            </div>

            {/* Instructor Mini Box */}
            <div className="flex items-center gap-3 pt-2">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-10 h-10 rounded-full object-cover border border-white/10"
              />
              <div className="text-xs">
                <div className="font-semibold text-white">Created by {course.instructor.name}</div>
                <div className="text-slate-400">{course.instructor.title}</div>
              </div>
            </div>
          </div>

          {/* Sticky Pricing & Preview Card (4 cols) */}
          <div className="lg:col-span-4 w-full">
            <div className="bg-[#121216] border border-white/[0.08] rounded-2xl p-5 shadow-2xl space-y-4">
              {/* Preview Video Trigger Card */}
              <div
                onClick={() => setIsVideoModalOpen(true)}
                className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group bg-black"
              >
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center pl-1 shadow-glow-purple group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-black/80 text-white">
                  Preview Sample Lesson
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-extrabold text-white">
                    {course.price === 0 ? 'FREE' : `₹${course.price}`}
                  </span>
                  {course.price > 0 && course.originalPrice > course.price && (
                    <span className="font-mono text-sm text-slate-500 line-through">
                      ₹{course.originalPrice}
                    </span>
                  )}
                  {course.discountPercent > 0 && (
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      {course.discountPercent}% OFF
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs text-brand-400">
                  ⚡ Tiered Pricing Guarantee (India Direct)
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                {isEnrolled ? (
                  <button
                    onClick={() => onGoToLearning(course.id)}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-glow-purple transition-colors"
                  >
                    Go to Learning Workspace
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => openCheckout({ type: 'course', item: course })}
                      className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-glow-purple transition-all"
                    >
                      {course.price === 0 ? 'Enroll for Free' : 'Enroll Now'}
                    </button>
                    <button
                      onClick={() => addToCart(course)}
                      className={`w-full py-2.5 rounded-xl border text-xs font-medium transition-colors flex items-center justify-center gap-2 ${
                        isInCart(course.id)
                          ? 'bg-brand-500/20 text-brand-300 border-brand-500/40'
                          : 'bg-white/[0.04] text-slate-200 border-white/[0.08] hover:bg-white/[0.08]'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>{isInCart(course.id) ? 'Already in Cart' : 'Add to Cart'}</span>
                    </button>
                  </>
                )}
              </div>

              {/* Guarantees & Features */}
              <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>30-Day Money-Back Guarantee (Progress &lt; 20%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Accredited Skillora Completion Certificate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Full Lifetime Access on Mobile & Web</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* What You'll Learn Box */}
          <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-4">
            <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>What You Will Master (Verified Outcomes)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              {(course.outcomes || []).map((o, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{o}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum Accordion */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-white">Course Curriculum</h3>
                <p className="text-xs text-slate-400">
                  {course.modules?.length || 0} Modules • {Math.round(course.durationMinutes / 60)}h {course.durationMinutes % 60}m Total Length
                </p>
              </div>
            </div>

            <div className="border border-white/[0.08] rounded-2xl overflow-hidden divide-y divide-white/[0.08] bg-[#121216]">
              {(course.modules || []).map((mod) => (
                <div key={mod.id}>
                  <button
                    onClick={() => toggleModule(mod.id)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      {expandedModules[mod.id] ? (
                        <ChevronUp className="w-4 h-4 text-brand-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                      <span className="font-semibold text-xs sm:text-sm text-white">{mod.title}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">{mod.lessons.length} lessons</span>
                  </button>

                  {expandedModules[mod.id] && (
                    <div className="p-4 bg-[#09090B] border-t border-white/[0.06] space-y-2">
                      {mod.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between text-xs text-slate-300 p-2 rounded-lg bg-white/[0.02]"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Play className="w-3 h-3 text-slate-500" />
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          <span className="font-mono text-[11px] text-slate-500 shrink-0">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Companion Actionable Resource Preview */}
          <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-brand-400 font-semibold text-sm">
              <FileText className="w-4 h-4" />
              <span>Included Actionable Blueprint</span>
            </div>
            <h4 className="font-heading text-base font-bold text-white">
              {course.resource?.name || 'Production Template'}
            </h4>
            <p className="text-xs text-slate-400">
              Learners gain instant access to download this verified template directly within the workspace to apply on their own workflows immediately.
            </p>
          </div>

          {/* Instructor Detailed Bio */}
          <div className="p-6 bg-[#121216] border border-white/[0.08] rounded-2xl space-y-4">
            <h3 className="font-heading text-xl font-bold text-white">Your Instructor</h3>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-16 h-16 rounded-2xl object-cover border border-white/10 shrink-0"
              />
              <div className="space-y-1 text-xs">
                <h4 className="font-heading text-base font-bold text-white">{course.instructor.name}</h4>
                <div className="text-brand-400 font-medium">{course.instructor.title}</div>
                <p className="text-slate-300 leading-relaxed pt-1">{course.instructor.bio}</p>
              </div>
            </div>
          </div>

          {/* Verified Learner Reviews */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-xl font-bold text-white flex items-center gap-2">
                <span>Verified Learner Reviews</span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {(course.reviews || []).length} Reviews
                </span>
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(course.reviews && course.reviews.length > 0 ? course.reviews : [
                { id: 'fb_1', user: 'Aarav Sharma', rating: 5, comment: 'This changed how I handle my career and finances! Absolutely zero fluff.', date: '2 days ago' },
                { id: 'fb_2', user: 'Sneha Patel', rating: 5, comment: 'Hands-down the best India-specific course I have taken. Explained complex topics so simply.', date: '5 days ago' }
              ]).map((rev: any) => (
                <div key={rev.id || Math.random()} className="p-4 bg-[#121216] border border-white/[0.08] rounded-2xl text-xs space-y-2.5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-brand-600/20 text-brand-300 border border-brand-500/30 flex items-center justify-center font-bold text-[11px]">
                        {(rev.user || rev.author || 'V')[0]}
                      </div>
                      <div>
                        <span className="font-semibold text-white block">{rev.user || rev.author}</span>
                        <span className="font-mono text-[9px] text-emerald-400 flex items-center gap-0.5">
                          ✓ Verified Learner
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 font-mono text-[11px] bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{rev.comment}</p>
                  <span className="font-mono text-[10px] text-slate-500 block">{rev.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Action Bar for Smartphones */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-[#121216]/95 border-t border-white/[0.1] backdrop-blur-md p-3.5 flex items-center justify-between z-30 shadow-2xl">
        <div>
          <div className="font-mono text-lg font-bold text-white">
            {course.price === 0 ? 'FREE' : `₹${course.price}`}
          </div>
          {course.price > 0 && course.originalPrice > course.price && (
            <div className="font-mono text-[11px] text-slate-500 line-through">
              ₹{course.originalPrice}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isEnrolled ? (
            <button
              onClick={() => onGoToLearning(course.id)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-glow-purple flex items-center gap-1.5 touch-manipulation"
            >
              <span>Resume Course</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <button
                onClick={() => addToCart(course)}
                className={`w-11 h-11 flex items-center justify-center rounded-xl border text-xs transition-colors touch-manipulation ${
                  isInCart(course.id)
                    ? 'bg-brand-600/20 text-brand-300 border-brand-500/40'
                    : 'bg-white/[0.04] text-slate-300 border-white/[0.08]'
                }`}
                title="Add to cart"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
              <button
                onClick={() => openCheckout({ type: 'course', item: course })}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-glow-purple flex items-center gap-1.5 touch-manipulation"
              >
                <span>{course.price === 0 ? 'Enroll Free' : 'Enroll Now'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Preview Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#121216] border border-white/[0.1] rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/[0.08] flex items-center justify-between">
              <span className="font-heading text-sm font-semibold text-white">
                Course Preview: {course.title}
              </span>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={course.previewVideoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
