import React from 'react';
import { useLocation } from 'react-router-dom';
import { EnhancedTooltipProvider } from "./ui/enhanced-tooltip";
import { Navigation } from './Navigation';
import { ScrollToTop } from './ScrollToTop';
import { Toaster } from "./ui/sonner";

// Layout wrapper with error boundary
export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideNavPaths = ['/signup', '/login', '/forgot-password', '/verify-code', '/set-new-password'];
  const shouldHideNav = hideNavPaths.includes(location.pathname);

  return (
    <EnhancedTooltipProvider>
      <div className="min-h-screen bg-white">
        <ScrollToTop />
        {!shouldHideNav && <Navigation />}
        <main>
          {children}
        </main>
        <Toaster />
      </div>
    </EnhancedTooltipProvider>
  );
}