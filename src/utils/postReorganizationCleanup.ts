// Post-reorganization cleanup utility
// Run this after major component reorganization to ensure clean state

import { clearCache, clearSpecificCache, clearStaleComponentCache } from './cache';
import { validateComponents, quickHealthCheck } from './componentValidator';

export async function runPostReorganizationCleanup() {
  console.log('🧹 Starting post-reorganization cleanup (including developer folder)...');
  
  try {
    // Step 1: Clear all stale component references
    console.log('📁 Clearing stale component cache...');
    clearStaleComponentCache();
    
    // Step 2: Clear specific old patterns
    console.log('🗑️ Clearing old import patterns...');
    const oldPatterns = [
      'components/LoginPage',
      'components/SignUpPage',
      'components/AboutPage', 
      'components/ContactPage',
      'components/ForgotPasswordPage',
      'components/VerifyCodePage',
      'components/SetNewPasswordPage',
      // Add moved solution components
      'components/BrandAnalyticsDashboardPage',
      'components/AIPoweredBrandAssistantPage',
      'components/BrandAssetManagementHubPage',
      'components/BrandIntelligenceEnginePage',
      'components/ReviewsRankingsPage',
      './LoginPage',
      './SignUpPage',
      './AboutPage',
      './ContactPage',
      './BrandAnalyticsDashboardPage',
      './AIPoweredBrandAssistantPage',
      './BrandAssetManagementHubPage',
      './BrandIntelligenceEnginePage',
      './ReviewsRankingsPage',
      // Add moved general components
      './BookDemoPage',
      './PricingPage',
      // Add moved solutions component  
      './SolutionsPage',
      // Add moved blog components
      './BlogPage',
      './BlogDetailPage',
      './AuthorPage',
      // Add moved developer components
      './DevelopersPage',
      './DeveloperApiDocsPage',
      './MCPProtocolDocsPage',
      './PlatformPartnerIntegrationsPage'
    ];
    
    oldPatterns.forEach(pattern => {
      clearSpecificCache(pattern);
    });
    
    // Step 3: Clear module resolution cache
    console.log('⚡ Clearing module resolution cache...');
    clearSpecificCache('module');
    clearSpecificCache('import');
    clearSpecificCache('resolve');
    
    // Step 4: Validate current setup
    console.log('✅ Validating reorganized components...');
    const validation = validateComponents();
    const health = quickHealthCheck();
    
    if (validation.valid && health.healthy) {
      console.log('🎉 Post-reorganization cleanup completed successfully!');
      console.log('📂 Developer folder organization verified!');
      console.log('📊 System Health:', health.score);
      return { success: true, issues: [] };
    } else {
      console.warn('⚠️ Cleanup completed with warnings');
      console.log('Issues:', validation.issues);
      console.log('Warnings:', validation.warnings);
      return { 
        success: false, 
        issues: validation.issues,
        warnings: validation.warnings
      };
    }
  } catch (error) {
    console.error('❌ Post-reorganization cleanup failed:', error);
    return { 
      success: false, 
      issues: [error instanceof Error ? error.message : 'Unknown cleanup error']
    };
  }
}

export function verifyNewComponentStructure() {
  console.log('🔍 Verifying new component structure...');
  
  const expectedStructure = {
    auth: [
      'LoginPage.tsx',
      'SignUpPage.tsx', 
      'ForgotPasswordPage.tsx',
      'VerifyCodePage.tsx',
      'SetNewPasswordPage.tsx'
    ],
    general: [
      'AboutPage.tsx',
      'ContactPage.tsx',
      'BookDemoPage.tsx',
      'PricingPage.tsx'
    ],
    legal: [
      'PrivacyPolicyPage.tsx',
      'TermsOfServicePage.tsx', 
      'CookiesPolicyPage.tsx'
    ],
    solutions: [
      'SolutionCard.tsx',
      'solutionsData.ts',
      'SolutionsPage.tsx',
      'BrandAnalyticsDashboardPage.tsx',
      'AIPoweredBrandAssistantPage.tsx',
      'BrandAssetManagementHubPage.tsx',
      'BrandIntelligenceEnginePage.tsx',
      'ReviewsRankingsPage.tsx'
    ],
    blog: [
      'BlogPage.tsx',
      'BlogDetailPage.tsx',
      'AuthorPage.tsx'
    ],
    developer: [
      'DevelopersPage.tsx',
      'DeveloperApiDocsPage.tsx',
      'MCPProtocolDocsPage.tsx',
      'PlatformPartnerIntegrationsPage.tsx'
    ]
  };
  
  console.log('📂 Expected structure:', expectedStructure);
  console.log('✅ Manual verification required - check file structure matches expected layout');
  
  return expectedStructure;
}

// Auto-run cleanup in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Add a slight delay to ensure all modules are loaded
  setTimeout(() => {
    console.log('🚀 Auto-running post-reorganization cleanup...');
    runPostReorganizationCleanup();
  }, 1000);
}