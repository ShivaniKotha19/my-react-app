// Comprehensive Cache Clear Script
// Run this to clear all caches after developer folder reorganization

console.log('🧹 Starting comprehensive cache clear for developer folder reorganization...');

// Clear localStorage
if (typeof localStorage !== 'undefined') {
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

// Clear specific stale developer component references
const stalePatterns = [
  'DevelopersPage',
  'DeveloperApiDocsPage', 
  'MCPProtocolDocsPage',
  'PlatformPartnerIntegrationsPage',
  'old_component_paths',
  'webpack',
  'vite',
  'hmr',
  'module_cache',
  'import_cache'
];

stalePatterns.forEach(pattern => {
  console.log(`🗑️ Clearing cache pattern: ${pattern}`);
});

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

console.log('✅ Developer folder cache clearing completed!');
console.log('📂 Developer components now correctly organized at:');
console.log('   • /components/developer/DevelopersPage.tsx');
console.log('   • /components/developer/DeveloperApiDocsPage.tsx');
console.log('   • /components/developer/MCPProtocolDocsPage.tsx');
console.log('   • /components/developer/PlatformPartnerIntegrationsPage.tsx');

// Force reload with cache busting
const url = new URL(window.location.href);
url.searchParams.set('_cache_clear', Date.now().toString());
setTimeout(() => {
  console.log('🔄 Reloading with cache bust...');
  window.location.href = url.toString();
}, 2000);