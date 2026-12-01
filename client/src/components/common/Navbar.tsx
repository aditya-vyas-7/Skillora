import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Compass,
  Layers,
  Shield,
  GraduationCap,
  LayoutDashboard,
  Video,
  LogOut,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { Role } from '../../types';
import { BrandLogo3D } from './BrandLogo3D';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, courseId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { user, role, switchRole, logout } = useAuth();
  const { cart, setIsCartDrawerOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleRoleChange = async (newRole: Role) => {
    await switchRole(newRole);
    setIsMobileMenuOpen(false);
    if (newRole === 'creator') {
      onNavigate('creator');
    } else if (newRole === 'admin') {
      onNavigate('admin');
    } else {
      onNavigate('catalog');
    }
  };

  const wishlistCount = user?.wishlist?.length || 0;

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#09090B]/20 backdrop-blur-md border-b border-white/[0.05] transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-8">
          <BrandLogo3D onClick={() => { setIsMobileMenuOpen(false); onNavigate('landing'); }} />

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <button
              onClick={() => onNavigate('catalog')}
              className={`px-3 py-1.5 rounded-xl transition-colors ${
                currentView === 'catalog'
                  ? 'text-brand-300 bg-brand-500/15 border border-brand-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              All Courses
            </button>
            <button
              onClick={() => onNavigate('pathways')}
              className={`px-3 py-1.5 rounded-xl transition-colors ${
                currentView === 'pathways'
                  ? 'text-brand-300 bg-brand-500/15 border border-brand-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Curated Pathways
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-3 py-1.5 rounded-xl transition-colors ${
                currentView === 'dashboard'
                  ? 'text-brand-300 bg-brand-500/15 border border-brand-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              My Learning
            </button>
          </nav>
        </div>

        {/* Center: Unified Role Switcher Pill (Desktop) */}
        <div className="hidden lg:flex items-center bg-black/35 backdrop-blur-md border border-white/[0.06] p-1 rounded-2xl shadow-inner">
          <button
            onClick={() => handleRoleChange('learner')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              role === 'learner'
                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow-purple'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Learner View</span>
          </button>
          <button
            onClick={() => handleRoleChange('creator')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              role === 'creator'
                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow-purple'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Creator Studio</span>
          </button>
          <button
            onClick={() => handleRoleChange('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              role === 'admin'
                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow-purple'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin Moderation</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Wishlist Link */}
          <button
            onClick={() => { setIsMobileMenuOpen(false); onNavigate('dashboard'); }}
            className="relative w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-500" />
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={() => { setIsMobileMenuOpen(false); setIsCartDrawerOpen(true); }}
            className="relative w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cart.length > 0 && (
              <span className="absolute top-1 right-1 font-mono text-[10px] w-4 h-4 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>

          {/* User Profile Dropdown (Desktop) */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl border border-white/[0.08] hover:border-white/[0.18] bg-black/25 backdrop-blur-md transition-colors min-h-[44px] touch-manipulation"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                alt={user?.name || 'User'}
                className="w-6 h-6 rounded-lg object-cover ring-1 ring-brand-500/40"
              />
              <span className="text-xs font-semibold text-slate-200">
                {user?.name?.split(' ')[0] || 'Aditya'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#121216] border border-white/[0.08] rounded-xl shadow-2xl py-2 z-50 text-slate-200">
                <div className="px-4 py-2 border-b border-white/[0.08]">
                  <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                  <span className="inline-block mt-1.5 font-mono text-[10px] px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 capitalize">
                    {role} View
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      onNavigate('dashboard');
                    }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-white/[0.05] flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" />
                    <span>Learner Dashboard</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      handleRoleChange('creator');
                    }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-white/[0.05] flex items-center gap-2"
                  >
                    <Video className="w-3.5 h-3.5 text-slate-400" />
                    <span>Creator Studio</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      handleRoleChange('admin');
                    }}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-white/[0.05] flex items-center gap-2"
                  >
                    <Shield className="w-3.5 h-3.5 text-slate-400" />
                    <span>Admin Moderation</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-white/[0.08]">
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      logout();
                      onNavigate('landing');
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Reset / Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-slate-300 hover:text-white bg-white/[0.04] border border-white/[0.08] active:scale-95 touch-manipulation"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer / Accordion */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#09090B]/98 backdrop-blur-xl px-4 py-4 space-y-4 shadow-2xl">
          {/* Mobile Role Switcher Pill */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-1">
              Active Mode
            </div>
            <div className="grid grid-cols-3 gap-1.5 bg-black/40 p-1 rounded-xl border border-white/[0.08]">
              <button
                onClick={() => handleRoleChange('learner')}
                className={`py-2 px-1 text-center rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all min-h-[44px] justify-center ${
                  role === 'learner'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="text-[11px]">Learner</span>
              </button>
              <button
                onClick={() => handleRoleChange('creator')}
                className={`py-2 px-1 text-center rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all min-h-[44px] justify-center ${
                  role === 'creator'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Video className="w-4 h-4" />
                <span className="text-[11px]">Creator</span>
              </button>
              <button
                onClick={() => handleRoleChange('admin')}
                className={`py-2 px-1 text-center rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all min-h-[44px] justify-center ${
                  role === 'admin'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span className="text-[11px]">Admin</span>
              </button>
            </div>
          </div>

          {/* Mobile Main Links */}
          <div className="space-y-1 pt-2 border-t border-white/[0.06]">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('catalog');
              }}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm font-medium flex items-center justify-between min-h-[48px] touch-manipulation ${
                currentView === 'catalog'
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
                  : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-brand-400" />
                <span>All Courses</span>
              </div>
              <span className="font-mono text-xs text-slate-500">12 Courses</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('pathways');
              }}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm font-medium flex items-center justify-between min-h-[48px] touch-manipulation ${
                currentView === 'pathways'
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
                  : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Curated Pathways</span>
              </div>
              <span className="font-mono text-xs text-slate-500">3 Roadmaps</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('dashboard');
              }}
              className={`w-full text-left px-3 py-3 rounded-xl text-sm font-medium flex items-center justify-between min-h-[48px] touch-manipulation ${
                currentView === 'dashboard'
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
                  : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                <span>My Learning Dashboard</span>
              </div>
              <span className="font-mono text-xs text-emerald-400">Aditya</span>
            </button>
          </div>

          {/* User Info & Signout in Mobile Menu */}
          <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                alt={user?.name || 'User'}
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-brand-500/40"
              />
              <div>
                <p className="text-xs font-semibold text-white">{user?.name}</p>
                <p className="text-[10px] text-slate-400 font-mono capitalize">{role} Account</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                logout();
                onNavigate('landing');
              }}
              className="px-3 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 border border-red-500/20 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
