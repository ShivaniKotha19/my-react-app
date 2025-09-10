import type { NavigateFunction } from 'react-router-dom';

// Simplified navigation helper
export function createNavigationHandler(navigate: NavigateFunction) {
  return (page: string, data?: any) => {
    try {
      const navigationMap: Record<string, string> = {
        'signup': '/signup',
        'login': '/login',
        'brands': '/brands',
        'solutions': '/solutions',
        'developers': '/developers',
        'pricing': '/pricing',
        'blog': '/blog',
        'contact': '/contact',
        'about': '/about',
        'landing': '/',
        'forgot-password': '/forgot-password',
        'verify-code': '/verify-code',
        'set-new-password': '/set-new-password',
        'privacy-policy': '/privacy-policy',
        'terms-of-service': '/terms-of-service',
        'cookies-policy': '/cookies-policy',
        'brand-intelligence-engine': '/brand-intelligence-engine',
        'brand-asset-management-hub': '/brand-asset-management-hub',
        'ai-powered-brand-assistant': '/ai-powered-brand-assistant',
        'platform-partner-integrations': '/platform-partner-integrations',
        'reviews-rankings-platform': '/reviews-rankings-platform',
        'brand-comprehensive-analytics': '/brand-comprehensive-analytics',
        'developer-api-docs': '/developer-api-docs',
        'mcp-protocol-docs': '/mcp-protocol-docs',
        'book-demo': '/book-demo',
        'categories': '/brands/categories'
      };

      const path = navigationMap[page];
      if (path) {
        navigate(path, data ? { state: data } : undefined);
      } else {
        console.warn(`Unknown page: ${page}`);
        navigate('/');
      }
    } catch (error) {
      console.error('Navigation error:', error);
      navigate('/');
    }
  };
}