import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { AuthModal } from '@/components/common/AuthModal';
import { useAuthStore } from '@/store/useAuthStore';

export const RootLayout: React.FC = () => {
  const { pathname } = useLocation();
  const checkSession = useAuthStore((s) => s.checkSession);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 overflow-x-hidden transition-colors duration-200">
      {/* Ambient background glowing orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/15 dark:bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-secondary/15 dark:bg-secondary/15 rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-accent/10 dark:bg-accent/15 rounded-full blur-[140px]" />
      </div>

      {/* Main navigation */}
      <Navbar />

      {/* Global Authentication Modal */}
      <AuthModal />

      {/* Viewport content */}
      <main className="relative z-10 flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
