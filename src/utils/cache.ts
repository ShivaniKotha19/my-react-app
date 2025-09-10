// Enhanced cache clearing utility - More selective and performance-focused
export function clearCache() {
  try {
    console.log('🧹 Starting comprehensive cache clear...');
    
    // Clear localStorage completely
    if (typeof Storage !== 'undefined') {
      const keyCount = localStorage.length;
      localStorage.clear();
      console.log(`✅ Cleared ${keyCount} localStorage items`);
    }
    
    // Clear sessionStorage
    if (typeof sessionStorage !== 'undefined') {
      const sessionKeyCount = sessionStorage.length;
      sessionStorage.clear();
      console.log(`✅ Cleared ${sessionKeyCount} sessionStorage items`);
    }
    
    // Clear service worker caches
    if ('caches' in window) {
      caches.keys().then(cacheNames => {
        const deletePromises = cacheNames.map(cacheName => {
          console.log(`🗑️ Deleting cache: ${cacheName}`);
          return caches.delete(cacheName);
        });
        
        Promise.all(deletePromises).then(() => {
          console.log(`✅ Cleared ${cacheNames.length} service worker caches`);
        });
      }).catch(error => {
        console.warn('⚠️ Service worker cache clearing failed:', error);
      });
    }
    
    // Force reload in development with cache busting
    if (typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' || 
      window.location.hostname.includes('127.0.0.1') ||
      window.location.hostname.includes('dev')
    )) {
      console.log('🔄 Development mode: Reloading with cache bust...');
      const url = new URL(window.location.href);
      url.searchParams.set('_cache_bust', Date.now().toString());
      setTimeout(() => {
        window.location.href = url.toString();
      }, 1000);
    }
    
    console.log('✅ Cache cleared successfully');
  } catch (error) {
    console.error('❌ Cache clearing failed:', error);
  }
}

// Optimized utility to clear specific cache types or patterns
export function clearSpecificCache(cacheType: string) {
  try {
    if (typeof Storage === 'undefined') return;
    
    let clearedCount = 0;
    
    // Handle special cache types
    if (cacheType === 'all') {
      clearCache();
      return;
    }
    
    if (cacheType === 'stale') {
      // Clear known stale patterns
      const stalePatterns = [
        'old_',
        'temp_',
        'cache_',
        '_deprecated',
        'ai-powered-brand-summaries',
        'BrandAssetsPage',
        'AppleTestPage'
      ];
      
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (stalePatterns.some(pattern => key.includes(pattern))) {
          localStorage.removeItem(key);
          clearedCount++;
        }
      });
      
      console.log(`🧹 Cleared ${clearedCount} stale cache items`);
      return;
    }
    
    if (cacheType === 'temp') {
      // Clear temporary cache items (older than 1 hour)
      const keys = Object.keys(localStorage);
      const oneHourAgo = Date.now() - (60 * 60 * 1000);
      
      keys.forEach(key => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            const parsed = JSON.parse(item);
            if (parsed.timestamp && parsed.timestamp < oneHourAgo) {
              localStorage.removeItem(key);
              clearedCount++;
            }
          }
        } catch {
          // Skip invalid JSON items
        }
      });
      
      console.log(`🧹 Cleared ${clearedCount} temporary cache items`);
      return;
    }
    
    // Default: clear items containing the cache type
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.toLowerCase().includes(cacheType.toLowerCase())) {
        localStorage.removeItem(key);
        clearedCount++;
      }
    });
    
    if (clearedCount > 0) {
      console.log(`🧹 Cleared ${clearedCount} ${cacheType} cache items`);
    }
  } catch (error) {
    console.warn(`⚠️ Failed to clear ${cacheType} cache:`, error);
  }
}

// Clear any remaining stale component references after reorganization
export function clearStaleComponentCache() {
  try {
    const staleComponents = [
      'ai-powered-brand-summaries',
      'AIPoweredBrandSummaries', 
      'BrandAssetsPage',
      'AppleTestPage',
      // Clear any old component paths that may be cached
      'LoginPage',
      'SignUpPage', 
      'ForgotPasswordPage',
      'VerifyCodePage',
      'SetNewPasswordPage',
      'AboutPage',
      'ContactPage',
      // Clear moved solution component references
      'BrandAnalyticsDashboardPage',
      'AIPoweredBrandAssistantPage',
      'BrandAssetManagementHubPage', 
      'BrandIntelligenceEnginePage',
      'ReviewsRankingsPage',
      // Clear moved general component references
      'BookDemoPage',
      'PricingPage',
      // Clear moved solutions component references
      'SolutionsPage',
      // Clear moved blog component references
      'BlogPage',
      'BlogDetailPage',
      'AuthorPage',
      // Clear moved developer component references
      'DevelopersPage',
      'DeveloperApiDocsPage',
      'MCPProtocolDocsPage',
      'PlatformPartnerIntegrationsPage',
      'old_component_paths',
      'duplicate_components'
    ];
    
    staleComponents.forEach(component => {
      clearSpecificCache(component);
    });
    
    // Also clear any webpack/vite module cache references
    clearSpecificCache('webpack');
    clearSpecificCache('vite');
    clearSpecificCache('hmr');
    
    console.log('🧹 Cleared stale component cache references after reorganization');
  } catch (error) {
    console.warn('Failed to clear stale component cache:', error);
  }
}

// Force clear all caches and reload
export function hardResetCache() {
  clearCache();
  
  // Also clear browser's disk cache by adding timestamp to reload
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href);
    url.searchParams.set('_t', Date.now().toString());
    window.location.href = url.toString();
  }
}