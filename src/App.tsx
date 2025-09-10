import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { clearSpecificCache, clearStaleComponentCache } from './utils/cache';
import { preloadCriticalResources } from './utils/performance';
import { runPostReorganizationCleanup } from './utils/postReorganizationCleanup';

// Lazy load page components for better performance
const LandingPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.LandingPageWrapper })));
const DevelopersPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.DevelopersPageWrapper })));
const PricingPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.PricingPageWrapper })));
const SignUpPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.SignUpPageWrapper })));
const LoginPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.LoginPageWrapper })));
const ForgotPasswordPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.ForgotPasswordPageWrapper })));
const VerifyCodePageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.VerifyCodePageWrapper })));
const SetNewPasswordPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.SetNewPasswordPageWrapper })));
const BrandsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BrandsPageWrapper })));
const AboutPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.AboutPageWrapper })));
const ContactPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.ContactPageWrapper })));
const SolutionsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.SolutionsPageWrapper })));
const BlogPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BlogPageWrapper })));
const BlogDetailPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BlogDetailPageWrapper })));
const AuthorPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.AuthorPageWrapper })));
const PrivacyPolicyPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.PrivacyPolicyPageWrapper })));
const TermsOfServicePageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.TermsOfServicePageWrapper })));
const CookiesPolicyPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.CookiesPolicyPageWrapper })));
const BrandIntelligenceEnginePageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BrandIntelligenceEnginePageWrapper })));
const BrandAssetManagementHubPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BrandAssetManagementHubPageWrapper })));
const AIPoweredBrandAssistantPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.AIPoweredBrandAssistantPageWrapper })));
const DeveloperApiDocsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.DeveloperApiDocsPageWrapper })));
const MCPProtocolDocsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.MCPProtocolDocsPageWrapper })));
const BookDemoPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BookDemoPageWrapper })));
const ReviewsRankingsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.ReviewsRankingsPageWrapper })));
const PlatformPartnerIntegrationsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.PlatformPartnerIntegrationsPageWrapper })));
const BrandComprehensiveAnalyticsPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BrandComprehensiveAnalyticsPageWrapper })));
const CategoriesPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.CategoriesPageWrapper })));
const BrandListingPageWrapper = lazy(() => import('./components/PageWrappers').then(module => ({ default: module.BrandListingPageWrapper })));
// BrandIntelligencePageWrapper removed - now uses BrandIntelligenceEnginePageWrapper directly

// Enhanced Loading Component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600 font-medium">Loading RIVO9...</p>
      <p className="text-gray-400 text-sm mt-2">Optimizing for best experience</p>
    </div>
  </div>
);

// Route Error Boundary Component
const RouteErrorBoundary = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary fallback={
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-6">
        <div className="text-red-600 text-6xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Load Error</h1>
        <p className="text-gray-600 mb-4">This page failed to load properly.</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Reload Page
        </button>
      </div>
    </div>
  }>
    {children}
  </ErrorBoundary>
);







// Main App Component with Performance Optimizations
export default function App() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Optimized app initialization
    const initializeApp = async () => {
      try {
        console.log('🚀 Initializing RIVO9 App (Optimized)...');
        
        // Run post-reorganization cleanup
        await runPostReorganizationCleanup();
        
        // Only clear stale component references, not all cache
        clearStaleComponentCache();
        
        // Only clear specific problematic caches
        clearSpecificCache('stale');
        clearSpecificCache('temp');
        
        // Preload critical resources only
        preloadCriticalResources();
        
        // Set up minimal error handlers
        const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
          console.error('❌ Promise rejection:', event.reason);
          // Only show critical errors to users
          if (event.reason?.message?.includes('network') || event.reason?.message?.includes('fetch')) {
            setError(`Network error: Please check your connection`);
          }
          event.preventDefault();
        };

        const handleError = (event: ErrorEvent) => {
          console.error('❌ Global error:', event.error);
          // Only show critical errors
          if (event.error?.message?.includes('ChunkLoadError') || event.error?.message?.includes('Loading')) {
            setError(`Loading error: Please refresh the page`);
          }
        };

        // Optimized keyboard shortcut for cache clearing
        const handleKeyPress = async (event: KeyboardEvent) => {
          if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'R') {
            event.preventDefault();
            console.log('🔄 Force refresh triggered...');
            // Clear all caches and reload
            try {
              const { clearCache } = await import('./utils/cache');
              clearCache();
            } catch (error) {
              console.error('Failed to import cache utility:', error);
              // Fallback: just reload the page
              window.location.reload();
            }
          }
        };

        // Auto-recovery on page visibility
        const handleVisibilityChange = () => {
          if (document.visibilityState === 'visible' && error) {
            console.log('🔄 Auto-recovering from error...');
            setError(null);
          }
        };

        // Add event listeners
        window.addEventListener('unhandledrejection', handleUnhandledRejection);
        window.addEventListener('error', handleError);
        window.addEventListener('keydown', handleKeyPress);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Minimal initialization delay
        await new Promise(resolve => setTimeout(resolve, 50));
        
        console.log('✅ App initialized successfully (Optimized)');
        setIsInitialized(true);

        // Cleanup
        return () => {
          window.removeEventListener('unhandledrejection', handleUnhandledRejection);
          window.removeEventListener('error', handleError);
          window.removeEventListener('keydown', handleKeyPress);
          document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
      } catch (initError) {
        console.error('❌ App initialization failed:', initError);
        setError(`App failed to start: ${initError instanceof Error ? initError.message : 'Unknown error'}`);
        setIsInitialized(true); // Allow app to load anyway
      }
    };

    initializeApp();
  }, []);

  // Show loading only during initialization
  if (!isInitialized) {
    return <LoadingSpinner />;
  }

  // Enhanced error state with better recovery options
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Application Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-y-3">
            <button 
              onClick={() => setError(null)}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors font-medium"
            >
              Try Again
            </button>
            <button 
              onClick={() => {
                clearSpecificCache('all');
                setError(null);
              }}
              className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors font-medium"
            >
              Clear Cache & Retry
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors font-medium"
            >
              Reload Page
            </button>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-xs text-blue-700">
              💡 <strong>Quick Fix:</strong> Press Ctrl+Shift+R (⌘+Shift+R on Mac) to force refresh
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <Layout>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Core Pages - Highest Priority */}
              <Route path="/" element={
                <RouteErrorBoundary>
                  <LandingPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brands" element={
                <RouteErrorBoundary>
                  <BrandsPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/solutions" element={
                <RouteErrorBoundary>
                  <SolutionsPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Authentication Pages */}
              <Route path="/login" element={
                <RouteErrorBoundary>
                  <LoginPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/signup" element={
                <RouteErrorBoundary>
                  <SignUpPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/forgot-password" element={
                <RouteErrorBoundary>
                  <ForgotPasswordPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/verify-code" element={
                <RouteErrorBoundary>
                  <VerifyCodePageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/set-new-password" element={
                <RouteErrorBoundary>
                  <SetNewPasswordPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Solution Pages */}
              <Route path="/brand-intelligence-engine" element={
                <RouteErrorBoundary>
                  <BrandIntelligenceEnginePageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brand-intelligence" element={
                <RouteErrorBoundary>
                  <BrandIntelligenceEnginePageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brand-asset-management-hub" element={
                <RouteErrorBoundary>
                  <BrandAssetManagementHubPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/ai-powered-brand-assistant" element={
                <RouteErrorBoundary>
                  <AIPoweredBrandAssistantPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/reviews-rankings-platform" element={
                <RouteErrorBoundary>
                  <ReviewsRankingsPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/platform-partner-integrations" element={
                <RouteErrorBoundary>
                  <PlatformPartnerIntegrationsPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brand-comprehensive-analytics" element={
                <RouteErrorBoundary>
                  <BrandComprehensiveAnalyticsPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Developer & Documentation Pages */}
              <Route path="/developers" element={
                <RouteErrorBoundary>
                  <DevelopersPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/developer-api-docs" element={
                <RouteErrorBoundary>
                  <DeveloperApiDocsPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/mcp-protocol-docs" element={
                <RouteErrorBoundary>
                  <MCPProtocolDocsPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Business Pages */}
              <Route path="/pricing" element={
                <RouteErrorBoundary>
                  <PricingPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/book-demo" element={
                <RouteErrorBoundary>
                  <BookDemoPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Content Pages */}
              <Route path="/blog" element={
                <RouteErrorBoundary>
                  <BlogPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/blog/:slug" element={
                <RouteErrorBoundary>
                  <BlogDetailPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/blog/author/:authorSlug" element={
                <RouteErrorBoundary>
                  <AuthorPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Brand Category Pages */}
              <Route path="/brands/categories" element={
                <RouteErrorBoundary>
                  <CategoriesPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brands/categories/industry/:category" element={
                <RouteErrorBoundary>
                  <CategoriesPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Company Pages */}
              <Route path="/about" element={
                <RouteErrorBoundary>
                  <AboutPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/contact" element={
                <RouteErrorBoundary>
                  <ContactPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Legal Pages */}
              <Route path="/privacy-policy" element={
                <RouteErrorBoundary>
                  <PrivacyPolicyPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/terms-of-service" element={
                <RouteErrorBoundary>
                  <TermsOfServicePageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/cookies-policy" element={
                <RouteErrorBoundary>
                  <CookiesPolicyPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Specific Brand Pages - High Priority */}
              <Route path="/apple" element={
                <RouteErrorBoundary>
                  <BrandListingPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Brand Category Routes - More Specific */}
              <Route path="/brands/:categoryGroup/:category" element={
                <RouteErrorBoundary>
                  <BrandsPageWrapper />
                </RouteErrorBoundary>
              } />
              
              <Route path="/brands/:categoryGroup" element={
                <RouteErrorBoundary>
                  <BrandsPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Dynamic Brand Listing - Catch All for Brand Slugs */}
              <Route path="/:brandSlug" element={
                <RouteErrorBoundary>
                  <BrandListingPageWrapper />
                </RouteErrorBoundary>
              } />

              {/* Fallback Route */}
              <Route path="*" element={
                <RouteErrorBoundary>
                  <LandingPageWrapper />
                </RouteErrorBoundary>
              } />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}