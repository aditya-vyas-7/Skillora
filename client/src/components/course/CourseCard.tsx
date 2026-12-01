import React from 'react';
import { Star, Clock, CheckCircle2, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Course } from '../../types';
import { TiltCard } from '../common/TiltCard';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

interface CourseCardProps {
  course: Course;
  onSelect: (course: Course) => void;
  onEnrollNow?: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect, onEnrollNow }) => {
  const { addToCart, isInCart, openCheckout } = useCart();
  const { user, refreshUser } = useAuth();

  const isEnrolled = (user?.enrolledCourses || []).includes(course.id);
  const isWishlisted = (user?.wishlist || []).includes(course.id);

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch('/api/enrollments/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course.id }),
      });
      await refreshUser();
    } catch (err) {}
  };

  const handleEnrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEnrolled) {
      window.location.href = `/learn/${course.id}`;
      return;
    }
    if (onEnrollNow) {
      onEnrollNow(course);
    } else {
      openCheckout({ type: 'course', item: course });
    }
  };

  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(course);
  };

  return (
    <TiltCard
      onClick={() => onSelect(course)}
      className="group cursor-pointer flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* Thumbnail & Badges Container */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian-950">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-80" />

          {/* Top Badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
            <div className="flex items-center gap-1.5 flex-wrap">
              {course.isOriginal ? (
                <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 backdrop-blur-md shadow-glow-gold">
                  ★ Skillora Original
                </span>
              ) : (
                <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-600/30 text-brand-300 border border-brand-500/30 backdrop-blur-md">
                  Verified Creator
                </span>
              )}
            </div>

            {/* Wishlist Heart Button */}
            <button
              onClick={toggleWishlist}
              className={`pointer-events-auto w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-full transition-all touch-manipulation ${
                isWishlisted
                  ? 'bg-red-500 text-white shadow-md'
                  : 'bg-black/60 text-slate-300 hover:text-white hover:bg-black/80'
              }`}
              title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Bottom Duration Badge */}
          <div className="absolute bottom-2.5 right-2.5 font-mono text-[11px] px-2 py-0.5 rounded bg-black/70 text-slate-200 border border-white/10 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{Math.round(course.durationMinutes / 60)}h {course.durationMinutes % 60}m</span>
          </div>

          {/* Outcome Badge */}
          {course.verifiedOutcomeBadge && (
            <div className="absolute bottom-2.5 left-2.5 font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>{course.verifiedOutcomeBadge}</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Category & Level */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="text-brand-400 font-medium">{course.category}</span>
            <span className="font-mono text-[11px] text-slate-400">{course.level}</span>
          </div>

          {/* Title */}
          <h3 className="font-heading text-base font-bold text-white group-hover:text-brand-400 transition-colors line-clamp-2 leading-snug">
            {course.title}
          </h3>

          {/* Subtitle / Outcome */}
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {course.subtitle}
          </p>

          {/* Instructor & Rating */}
          <div className="pt-2 flex items-center justify-between border-t border-white/[0.06] text-xs">
            <div className="flex items-center gap-2">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-5 h-5 rounded-full object-cover border border-white/10"
              />
              <span className="text-slate-300 truncate max-w-[120px] font-medium">
                {course.instructor.name}
              </span>
            </div>

            <div className="flex items-center gap-1 text-slate-300 font-mono text-[11px]">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-white">{course.rating}</span>
              <span className="text-slate-500">({course.ratingCount})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & Action Footer */}
      <div className="p-4 sm:p-5 pt-0 mt-2 border-t border-white/[0.06] flex items-center justify-between gap-2">
        <div className="leading-tight">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-lg font-bold text-white">
              {course.price === 0 ? 'FREE' : `₹${course.price}`}
            </span>
            {course.price > 0 && course.originalPrice > course.price && (
              <span className="font-mono text-xs text-slate-500 line-through">
                ₹{course.originalPrice}
              </span>
            )}
          </div>
          {course.discountPercent > 0 && (
            <span className="font-mono text-[10px] text-emerald-400 font-semibold block">
              Save {course.discountPercent}%
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {isEnrolled ? (
            <button
              onClick={handleEnrollClick}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-600/30 transition-colors flex items-center gap-1.5 touch-manipulation"
            >
              <span>Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <button
                onClick={handleCartClick}
                className={`w-11 h-11 flex items-center justify-center rounded-xl border text-xs transition-colors touch-manipulation shrink-0 ${
                  isInCart(course.id)
                    ? 'bg-brand-600/20 text-brand-300 border-brand-500/40'
                    : 'bg-white/[0.04] text-slate-300 border-white/[0.08] hover:text-white hover:bg-white/[0.08]'
                }`}
                title={isInCart(course.id) ? 'Already in Cart' : 'Add to Cart'}
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
              <button
                onClick={handleEnrollClick}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors shadow-glow-purple touch-manipulation"
              >
                {course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
              </button>
            </>
          )}
        </div>
      </div>
    </TiltCard>
  );
};
