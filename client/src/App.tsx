import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { CartDrawer } from './components/checkout/CartDrawer';
import { PaymentModal } from './components/checkout/PaymentModal';
import { LandingPage } from './pages/LandingPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { LearningWorkspace } from './pages/LearningWorkspace';
import { LearnerDashboard } from './pages/LearnerDashboard';
import { CreatorStudio } from './pages/CreatorStudio';
import { AdminModeration } from './pages/AdminModeration';
import { GlobalLearningAgent } from './components/ai/GlobalLearningAgent';
import { SkilloraTest } from './components/SkilloraTest';
import { CinematicCanvas } from './components/3d/CinematicCanvas';
import { Course } from './types';
import { useCart } from './context/CartContext';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('crs_nextjs_ai');
  const { openCheckout } = useCart();

  useEffect(() => {
    if (window.location.pathname === '/test' || window.location.search.includes('test')) {
      setCurrentView('test');
    }
  }, []);

  const handleNavigate = (view: string, courseId?: string) => {
    if (courseId) setSelectedCourseId(courseId);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourseId(course.id);
    setCurrentView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourseById = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollNow = (course: Course) => {
    openCheckout({ type: 'course', item: course });
  };

  const handlePaymentSuccessNavigate = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentView('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090B]/60 text-slate-100 flex flex-col font-sans selection:bg-brand-600 selection:text-white transition-colors duration-200 relative">
      {/* Global Persistent 3D WebGL Stardust & Particle Space Background */}
      <CinematicCanvas />

      {/* Top Navbar with Role Switcher (Learner | Creator | Admin) */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Routed Page Content */}
      <main className="flex-1 relative z-10">
        {currentView === 'landing' && (
          <LandingPage
            onSelectCourse={handleSelectCourse}
            onSelectCourseById={handleSelectCourseById}
            onEnrollNow={handleEnrollNow}
          />
        )}

        {currentView === 'catalog' && (
          <LandingPage
            onSelectCourse={handleSelectCourse}
            onSelectCourseById={handleSelectCourseById}
            onEnrollNow={handleEnrollNow}
          />
        )}

        {currentView === 'pathways' && (
          <LandingPage
            onSelectCourse={handleSelectCourse}
            onSelectCourseById={handleSelectCourseById}
            onEnrollNow={handleEnrollNow}
          />
        )}

        {currentView === 'course' && (
          <CourseDetailPage
            courseId={selectedCourseId}
            onBack={() => handleNavigate('catalog')}
            onGoToLearning={(cId) => handleNavigate('learn', cId)}
          />
        )}

        {currentView === 'learn' && (
          <LearningWorkspace
            courseId={selectedCourseId}
            onBack={() => handleNavigate('catalog')}
          />
        )}

        {currentView === 'dashboard' && (
          <LearnerDashboard
            onGoToLearning={(cId) => handleNavigate('learn', cId)}
            onSelectCourse={handleSelectCourse}
          />
        )}

        {currentView === 'creator' && (
          <CreatorStudio onSelectCourse={handleSelectCourse} />
        )}

        {currentView === 'admin' && (
          <AdminModeration onSelectCourse={handleSelectCourse} />
        )}

        {currentView === 'test' && (
          <div className="max-w-xl mx-auto py-24 px-4">
            <SkilloraTest />
          </div>
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Indian Express Payment Modal */}
      <PaymentModal onSuccessNavigate={handlePaymentSuccessNavigate} />

      {/* Global Interactive Pop-up AI Learning Agent */}
      <GlobalLearningAgent onNavigateToCourse={(cId) => handleNavigate('learn', cId)} />
    </div>
  );
};
