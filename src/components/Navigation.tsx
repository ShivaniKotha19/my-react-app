import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "./ui/button";
import { Phone } from 'lucide-react';
import { AnimatedHamburger } from "./AnimatedHamburger";
import { SolutionsMegaDropdown, DevelopersMegaDropdown } from "./MegaDropdown";
import { QuickTooltip } from "./ui/enhanced-tooltip";
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';

// Navigation Component with improved error handling
export function Navigation() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Discover RIVO9 features for mobile menu
  const discoverFeatures = [
    {
      title: "Brand Intelligence Engine",
      description: "Get comprehensive insights into any brand's digital presence",
      icon: "🎯",
      link: "/brand-intelligence-engine"
    },
    {
      title: "AI Brand Assistant", 
      description: "Instantly generate detailed brand analysis reports",
      icon: "🤖",
      link: "/ai-powered-brand-assistant"
    },
    {
      title: "Brand Asset Management Hub",
      description: "Access logos, colors, and design elements from top brands", 
      icon: "🎨",
      link: "/brand-asset-management-hub"
    }
  ];

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle escape key and body scroll
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Check if current path is solutions-related
  const isSolutionsActive = currentPath === '/solutions' || 
    currentPath.startsWith('/brand-intelligence-engine') ||
    currentPath.startsWith('/brand-asset-management-hub') ||
    currentPath.startsWith('/ai-powered-brand-assistant') ||
    currentPath.startsWith('/reviews-rankings-platform') ||
    currentPath.startsWith('/brand-comprehensive-analytics');

  // Check if current path is developers-related
  const isDevelopersActive = currentPath === '/developers' ||
    currentPath.startsWith('/developer-api-docs') ||
    currentPath.startsWith('/mcp-protocol-docs') ||
    currentPath.startsWith('/platform-partner-integrations');

  return (
    <>
      {/* Navigation Bar */}
      <nav className="w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              to="/"
              className="hover:opacity-80 transition-opacity cursor-pointer"
              onClick={closeMobileMenu}
            >
              <img 
                src={brandLogo} 
                alt="RIVO9 - Brands. Rated. Ranked. Revealed." 
                className="h-12 w-auto"
              />
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {/* Brands link */}
              <Link 
                to="/brands"
                className={`text-base font-medium transition-colors cursor-pointer ${
                  currentPath === '/brands' || currentPath.startsWith('/brands/')
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Brands
              </Link>
              
              {/* Solutions Mega Dropdown */}
              <SolutionsMegaDropdown>
                <span className={`text-base font-medium transition-colors cursor-pointer ${
                  isSolutionsActive
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}>
                  Solutions
                </span>
              </SolutionsMegaDropdown>

              {/* Developers Mega Dropdown */}
              <DevelopersMegaDropdown>
                <span className={`text-base font-medium transition-colors cursor-pointer ${
                  isDevelopersActive
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}>
                  Developers
                </span>
              </DevelopersMegaDropdown>

              <Link 
                to="/pricing"
                className={`text-base font-medium transition-colors cursor-pointer ${
                  currentPath === '/pricing'
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Pricing
              </Link>

              <Link 
                to="/blog"
                className={`text-base font-medium transition-colors cursor-pointer ${
                  currentPath === '/blog' || currentPath.startsWith('/blog/')
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Blog
              </Link>
            </div>
            
            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <QuickTooltip content="Sign in to your account">
                <Button 
                  variant="outline"
                  asChild
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  <Link to="/login">Login</Link>
                </Button>
              </QuickTooltip>
              <QuickTooltip content="Create your free RIVO9 account">
                <Button 
                  asChild
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Link to="/signup">Get Started</Link>
                </Button>
              </QuickTooltip>
            </div>

            {/* Mobile Hamburger Button */}
            <QuickTooltip content={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}>
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 relative z-[1001] cursor-pointer"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <AnimatedHamburger 
                  isOpen={isMobileMenuOpen} 
                  className="h-6 w-6 text-gray-700"
                />
              </button>
            </QuickTooltip>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[1000] md:hidden transition-all duration-300 ease-in-out ${
        isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ease-in-out cursor-pointer ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeMobileMenu}
        />
        
        {/* Menu Panel */}
        <div className={`absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {/* Fixed Header */}
          <div className="flex-shrink-0 w-full border-b border-gray-200 bg-white">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-gray-900">Menu</span>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 cursor-pointer"
                  aria-label="Close menu"
                >
                  <AnimatedHamburger 
                    isOpen={isMobileMenuOpen} 
                    className="h-5 w-5 text-gray-700"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Menu Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-6 py-6 space-y-8">
              {/* Navigation Links Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Navigation
                </h3>
                <div className="space-y-1">
                  {[
                    { 
                      path: '/brands', 
                      label: 'Brands', 
                      active: currentPath === '/brands' || currentPath.startsWith('/brands/'),
                      description: 'Explore brand directory'
                    },
                    { 
                      path: '/solutions', 
                      label: 'Solutions', 
                      active: isSolutionsActive,
                      description: 'Brand intelligence tools'
                    },
                    { 
                      path: '/developers', 
                      label: 'Developers', 
                      active: isDevelopersActive,
                      description: 'APIs & integrations'
                    },
                    { 
                      path: '/pricing', 
                      label: 'Pricing',
                      description: 'Plans & pricing'
                    },
                    { 
                      path: '/blog', 
                      label: 'Blog',
                      description: 'Latest insights'
                    }
                  ].map((item, index) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={closeMobileMenu}
                      className={`group block w-full text-left px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${
                        (item.active !== undefined ? item.active : currentPath === item.path || currentPath.startsWith(item.path + '/'))
                          ? 'text-blue-600 bg-blue-50 border border-blue-200'
                          : 'text-gray-900 hover:text-blue-600 hover:bg-gray-50 border border-transparent'
                      }`}
                      style={{ 
                        transitionDelay: isMobileMenuOpen ? `${Math.min(index * 30, 150)}ms` : '0ms'
                      }}
                    >
                      <div className="font-medium">{item.label}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{item.description}</div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Auth Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Account
                </h3>
                <div className="space-y-3">
                  <Button 
                    variant="outline"
                    asChild
                    className="w-full h-11 text-sm font-medium border-gray-300 text-gray-700 hover:bg-gray-50 justify-start"
                    style={{ transitionDelay: isMobileMenuOpen ? '180ms' : '0ms' }}
                  >
                    <Link to="/login" onClick={closeMobileMenu}>
                      <div className="text-left">
                        <div className="font-medium">Login</div>
                        <div className="text-xs text-gray-500">Access your account</div>
                      </div>
                    </Link>
                  </Button>
                  <Button 
                    asChild
                    className="w-full h-11 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white justify-start"
                    style={{ transitionDelay: isMobileMenuOpen ? '210ms' : '0ms' }}
                  >
                    <Link to="/signup" onClick={closeMobileMenu}>
                      <div className="text-left">
                        <div className="font-medium">Get Started</div>
                        <div className="text-xs text-blue-100">Start your free trial</div>
                      </div>
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Support Section */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Support
                </h3>
                <div className="space-y-1">
                  <Link
                    to="/contact"
                    onClick={closeMobileMenu}
                    className="group flex items-center w-full text-left px-4 py-3 rounded-lg text-gray-900 hover:text-blue-600 hover:bg-gray-50 transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-200"
                    style={{ transitionDelay: isMobileMenuOpen ? '240ms' : '0ms' }}
                  >
                    <Phone className="w-4 h-4 mr-3 text-gray-400 group-hover:text-blue-600" />
                    <div>
                      <div className="font-medium">Contact Us</div>
                      <div className="text-sm text-gray-500">Get help and support</div>
                    </div>
                  </Link>
                  <Link
                    to="/book-demo"
                    onClick={closeMobileMenu}
                    className="group flex items-center w-full text-left px-4 py-3 rounded-lg text-gray-900 hover:text-blue-600 hover:bg-gray-50 transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-200"
                    style={{ transitionDelay: isMobileMenuOpen ? '270ms' : '0ms' }}
                  >
                    <div className="w-4 h-4 mr-3 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium">Book a Demo</div>
                      <div className="text-sm text-gray-500">See RIVO9 in action</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex-shrink-0 border-t border-gray-200 bg-gray-50 px-6 py-4">
            <div className="text-center">
              <Link 
                to="/"
                onClick={closeMobileMenu}
                className="inline-block hover:opacity-80 transition-opacity cursor-pointer mb-3"
              >
                <img 
                  src={brandLogo} 
                  alt="RIVO9" 
                  className="h-8 w-auto mx-auto"
                />
              </Link>
              <p className="text-xs text-gray-500 leading-relaxed">
                Brand intelligence platform trusted by thousands of companies worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}