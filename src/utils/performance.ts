// Optimized performance monitoring - Less intrusive, production-ready

export function measurePerformance() {
  if (typeof window === 'undefined') return;
  
  // Only enable detailed monitoring in development
  if (process.env.NODE_ENV !== 'development') {
    return; // Skip in production for better performance
  }
  
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        // Only log significant performance issues
        if (entry.duration > 1000) { // Only log if > 1 second
          console.warn(`⚠️ Slow Performance: ${entry.name} - ${Math.round(entry.duration)}ms`);
        }
      }
    });
    
    observer.observe({ entryTypes: ['measure', 'navigation'] });
  } catch (error) {
    // Silently fail in production
    if (process.env.NODE_ENV === 'development') {
      console.warn('Performance monitoring not available:', error);
    }
  }
}

export function preloadCriticalResources() {
  if (typeof window === 'undefined') return;
  
  try {
    // Check if fonts are already loaded
    const existingFontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
    if (existingFontLinks.length > 0) {
      console.log('🔤 Fonts already loaded, skipping preload');
      return;
    }
    
    // Preload critical fonts with error handling
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap'
    ];
    
    fontLinks.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = href;
      link.crossOrigin = 'anonymous';
      
      // Handle load errors gracefully
      link.onerror = () => {
        console.warn('⚠️ Font preload failed, falling back to system fonts');
      };
      
      document.head.appendChild(link);
    });
    
    console.log('🔤 Critical fonts preloaded');
  } catch (error) {
    console.warn('⚠️ Font preloading failed:', error);
  }
}

export function optimizeImages() {
  // Enable lazy loading for images
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (!img.loading) {
        img.loading = 'lazy';
      }
    });
  }
}

// Memory management
export function cleanupMemory() {
  // Force garbage collection in development
  if (process.env.NODE_ENV === 'development' && 'gc' in window) {
    (window as any).gc();
  }
}

// Bundle analysis helper
export function logBundleInfo() {
  if (process.env.NODE_ENV === 'development') {
    console.log('📦 Bundle Info:', {
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      url: window.location.href
    });
  }
}

// React DevTools detection - Optimized
export function checkReactDevTools() {
  if (process.env.NODE_ENV === 'development') {
    setTimeout(() => {
      const hasReactDevTools = !!(window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (hasReactDevTools) {
        console.log('🔧 React DevTools: ✅ Available');
      } else {
        console.log('🔧 React DevTools: ❌ Not detected - Install for better debugging');
      }
    }, 500); // Reduced timeout
  }
}

// Performance monitoring for Core Web Vitals
export function monitorWebVitals() {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'development') return;
  
  try {
    // Monitor Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const lcp = entry.startTime;
        if (lcp > 2500) {
          console.warn(`⚠️ LCP (Largest Contentful Paint): ${Math.round(lcp)}ms - Consider optimizing`);
        } else {
          console.log(`✅ LCP: ${Math.round(lcp)}ms - Good performance`);
        }
      }
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Monitor First Input Delay
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const fid = entry.processingStart - entry.startTime;
        if (fid > 100) {
          console.warn(`⚠️ FID (First Input Delay): ${Math.round(fid)}ms - Consider optimizing JavaScript`);
        } else {
          console.log(`✅ FID: ${Math.round(fid)}ms - Good responsiveness`);
        }
      }
    });
    fidObserver.observe({ entryTypes: ['first-input'] });
  } catch (error) {
    console.warn('Web Vitals monitoring not available:', error);
  }
}

// Detect slow loading components
export function detectSlowComponents() {
  if (process.env.NODE_ENV !== 'development') return;
  
  const componentLoadTimes = new Map();
  
  return {
    start: (componentName: string) => {
      componentLoadTimes.set(componentName, performance.now());
    },
    end: (componentName: string) => {
      const startTime = componentLoadTimes.get(componentName);
      if (startTime) {
        const loadTime = performance.now() - startTime;
        if (loadTime > 500) {
          console.warn(`⚠️ Slow Component: ${componentName} took ${Math.round(loadTime)}ms to load`);
        }
        componentLoadTimes.delete(componentName);
      }
    }
  };
}

// Memory usage monitoring
export function monitorMemoryUsage() {
  if (process.env.NODE_ENV !== 'development' || !(performance as any).memory) return;
  
  const memory = (performance as any).memory;
  const memoryInfo = {
    used: Math.round(memory.usedJSHeapSize / 1048576), // MB
    total: Math.round(memory.totalJSHeapSize / 1048576), // MB
    limit: Math.round(memory.jsHeapSizeLimit / 1048576) // MB
  };
  
  console.log(`💾 Memory Usage: ${memoryInfo.used}MB / ${memoryInfo.total}MB (Limit: ${memoryInfo.limit}MB)`);
  
  if (memoryInfo.used > memoryInfo.limit * 0.9) {
    console.warn('⚠️ High memory usage detected - Consider optimizing');
  }
}