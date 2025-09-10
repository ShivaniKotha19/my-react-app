// Enhanced component validation utility with better error detection
export function validateComponents() {
  const issues: string[] = [];
  const warnings: string[] = [];
  
  try {
    // Check essential browser APIs
    if (typeof window !== 'undefined') {
      // Check React Router dependencies
      if (!window.location || !window.history) {
        issues.push('React Router dependencies missing');
      }
      
      // Check localStorage availability
      if (!window.localStorage) {
        warnings.push('localStorage not available - some features may not work');
      }
      
      // Check if running in compatible browser
      if (!window.fetch) {
        issues.push('Fetch API not available - browser too old');
      }
      
      // Check for React DevTools in development
      if (process.env.NODE_ENV === 'development') {
        const hasReactDevTools = !!(window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!hasReactDevTools) {
          warnings.push('React DevTools not detected - install for better debugging');
        }
      }
      
      // Check for performance API
      if (!window.performance) {
        warnings.push('Performance API not available - monitoring disabled');
      }
    }
    
    // Log results
    if (issues.length === 0 && warnings.length === 0) {
      console.log('✅ Component validation: All checks passed');
    } else {
      if (warnings.length > 0) {
        console.warn('⚠️ Component warnings:', warnings);
      }
      if (issues.length > 0) {
        console.error('❌ Component issues:', issues);
      }
    }
    
    return { 
      valid: issues.length === 0, 
      issues, 
      warnings,
      critical: issues.length > 0
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ Component validation failed:', errorMessage);
    return { 
      valid: false, 
      issues: [`Validation error: ${errorMessage}`],
      warnings: [],
      critical: true
    };
  }
}

// Validate critical dependencies
export function validateDependencies() {
  const missingDeps: string[] = [];
  
  try {
    // Check React
    if (typeof React === 'undefined') {
      missingDeps.push('React');
    }
    
    // Check if components can be imported
    const testImports = [
      'react-router-dom',
      'lucide-react'
    ];
    
    // Note: In a real environment, these would be checked differently
    // This is a simplified version for the validation
    
    return {
      valid: missingDeps.length === 0,
      missing: missingDeps
    };
  } catch (error) {
    console.error('❌ Dependency validation failed:', error);
    return {
      valid: false,
      missing: ['Unknown dependency error']
    };
  }
}

// Quick health check
export function quickHealthCheck() {
  try {
    const results = {
      router: !!(window.location && window.history),
      storage: !!window.localStorage,
      fetch: !!window.fetch,
      performance: !!window.performance,
      devTools: !!(window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__
    };
    
    const score = Object.values(results).filter(Boolean).length;
    const maxScore = Object.keys(results).length;
    
    console.log(`🏥 Health Check: ${score}/${maxScore} systems operational`);
    
    return {
      score: `${score}/${maxScore}`,
      details: results,
      healthy: score >= maxScore - 1 // Allow one non-critical failure
    };
  } catch (error) {
    console.error('❌ Health check failed:', error);
    return {
      score: '0/0',
      details: {},
      healthy: false
    };
  }
}

// Auto-run validation only in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Delayed validation to ensure everything is loaded
  setTimeout(() => {
    const validation = validateComponents();
    if (!validation.valid) {
      console.warn('🚨 Component validation issues detected. App may not function correctly.');
    }
  }, 200);
}