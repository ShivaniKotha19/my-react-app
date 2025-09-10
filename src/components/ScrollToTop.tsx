import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// ScrollToTop component to handle scroll restoration
export function ScrollToTop() {
  const location = useLocation();
  
  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
    
    // Set scroll restoration to manual
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, [location.pathname]);
  
  return null;
}