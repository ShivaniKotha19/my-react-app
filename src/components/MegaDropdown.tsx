import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, 
  Brain, 
  Palette, 
  Bot, 
  Link as LinkIcon, 
  Star, 
  TrendingUp,
  ArrowRight,
  Zap,
  Shield,
  Users,
  BarChart3,
  Code,
  FileText,
  BookOpen,
  Github,
  Terminal,
  Rocket
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface MegaDropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

interface SolutionItem {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  isNew?: boolean;
  isPopular?: boolean;
}

interface SolutionCategory {
  title: string;
  items: SolutionItem[];
}

const solutionsData: SolutionCategory[] = [
  {
    title: "Core Intelligence",
    items: [
      {
        title: "Brand Intelligence Engine",
        description: "Get comprehensive insights into any brand's digital presence and market position",
        href: "/brand-intelligence-engine",
        icon: Brain,
        isPopular: true
      },
      {
        title: "AI-Powered Brand Assistant",
        description: "Instantly generate detailed brand analysis reports with AI-driven insights",
        href: "/ai-powered-brand-assistant", 
        icon: Bot,
        isNew: true
      },
      {
        title: "Reviews & Rankings Platform",
        description: "Track brand reputation and competitive rankings across all platforms",
        href: "/reviews-rankings-platform",
        icon: Star
      }
    ]
  },
  {
    title: "Asset & Analytics",
    items: [
      {
        title: "Brand Asset Management Hub",
        description: "Access logos, colors, and design elements from top brands worldwide",
        href: "/brand-asset-management-hub",
        icon: Palette
      },
      {
        title: "Brand Comprehensive Analytics",
        description: "Visualize brand performance metrics and competitive intelligence data",
        href: "/brand-comprehensive-analytics",
        icon: BarChart3,
        badge: "Coming Soon"
      }
    ]
  }
];

const featuredContent = {
  title: "New: AI Brand Reports",
  description: "Generate comprehensive brand analysis reports in seconds with our new AI-powered system",
  href: "/ai-powered-brand-assistant",
  image: "🤖",
  cta: "Try AI Reports"
};

const quickActions = [
  { title: "View All Solutions", href: "/solutions", icon: ArrowRight },
  { title: "Compare Plans", href: "/pricing", icon: TrendingUp },
  { title: "Book a Demo", href: "/book-demo", icon: Users }
];

export function MegaDropdown({ trigger, children, className = "" }: MegaDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={dropdownRef}
    >
      {/* Trigger Element */}
      <div className="flex items-center gap-1 cursor-pointer">
        {trigger}
        <ChevronDown 
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </div>

      {/* Mega Dropdown Panel - Positioned at 70px */}
      <div 
        className={`fixed top-[70px] left-1/2 transform -translate-x-1/2 w-screen max-w-[67.2rem] bg-white rounded-lg border border-gray-200 shadow-2xl z-40 transition-all duration-300 ease-out ${
          isOpen 
            ? 'opacity-100 translate-y-0 visible' 
            : 'opacity-0 -translate-y-2 invisible'
        }`}
        style={{ 
          transformOrigin: 'top center'
        }}
      >
        {/* Dropdown Content - Reduced Padding */}
        <div className="p-4">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Solutions Grid - Takes up 3 columns */}
            <div className="lg:col-span-3">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
                    <Zap className="w-3 h-3 text-blue-600" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">RIVO9 Solutions</h3>
                </div>
                <p className="text-xs text-gray-600">
                  Comprehensive brand intelligence tools for modern businesses
                </p>
              </div>

              {/* Solutions Categories - Reduced Spacing */}
              <div className="grid md:grid-cols-2 gap-6">
                {solutionsData.map((category, categoryIndex) => (
                  <div key={category.title}>
                    <h4 className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                      {category.title}
                    </h4>
                    <div className="space-y-2">
                      {category.items.map((item, itemIndex) => (
                        <Link
                          key={item.title}
                          to={item.href}
                          onClick={handleLinkClick}
                          className="group block p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 border border-transparent hover:border-blue-200"
                          style={{
                            transitionDelay: `${(categoryIndex * 3 + itemIndex) * 30}ms`
                          }}
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                              <item.icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition-colors duration-200">
                                  {item.title}
                                </h5>
                                {item.isNew && (
                                  <Badge className="bg-green-100 text-green-700 text-xs px-1.5 py-0">
                                    New
                                  </Badge>
                                )}
                                {item.isPopular && (
                                  <Badge className="bg-orange-100 text-orange-700 text-xs px-1.5 py-0">
                                    Popular
                                  </Badge>
                                )}
                                {item.badge && (
                                  <Badge className="bg-gray-100 text-gray-600 text-xs px-1.5 py-0">
                                    {item.badge}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                            <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Content & Quick Actions - Takes up 1 column */}
            <div className="lg:col-span-1">
              {/* Featured Content - Reduced Size */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-4 text-white mb-4">
                <div className="text-2xl mb-2">{featuredContent.image}</div>
                <h4 className="font-bold text-sm mb-2">{featuredContent.title}</h4>
                <p className="text-blue-100 text-xs mb-3 leading-relaxed">
                  {featuredContent.description}
                </p>
                <Button
                  asChild
                  size="sm"
                  className="bg-white text-blue-600 hover:bg-blue-50 font-medium text-xs h-7"
                >
                  <Link to={featuredContent.href} onClick={handleLinkClick}>
                    {featuredContent.cta}
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </Button>
              </div>

              {/* Quick Actions - Reduced Size */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 text-xs">Quick Actions</h4>
                <div className="space-y-1">
                  {quickActions.map((action, index) => (
                    <Link
                      key={action.title}
                      to={action.href}
                      onClick={handleLinkClick}
                      className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-50 transition-all duration-200 group"
                      style={{
                        transitionDelay: `${(index + 6) * 30}ms`
                      }}
                    >
                      <div className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
                        <action.icon className="w-3 h-3 text-gray-600 group-hover:text-blue-600" />
                      </div>
                      <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900">
                        {action.title}
                      </span>
                      <ArrowRight className="w-2 h-2 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all duration-200 ml-auto" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Trust Badge - Reduced Size */}
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-medium text-gray-900">Trusted by 10,000+ brands</span>
                </div>
                <p className="text-xs text-gray-600">
                  Enterprise-grade security and 99.9% uptime guaranteed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar - Reduced Height */}
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xs text-gray-600">
                <span className="font-medium text-gray-900">New to RIVO9?</span> Start with our most popular solution
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild className="h-7 text-xs">
                <Link to="/solutions" onClick={handleLinkClick}>
                  View All Solutions
                </Link>
              </Button>
              <Button size="sm" asChild className="bg-blue-600 hover:bg-blue-700 h-7 text-xs">
                <Link to="/signup" onClick={handleLinkClick}>
                  Get Started Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Developer-specific data
const developersData = [
  {
    title: "MCP Protocol Docs",
    description: "Complete documentation for the Model Context Protocol integration",
    href: "/mcp-protocol-docs",
    icon: Terminal,
    isNew: true
  },
  {
    title: "Developer API Docs", 
    description: "RESTful API documentation with examples and SDK references",
    href: "/developer-api-docs",
    icon: Code,
    isPopular: true
  },
  {
    title: "Platform & Partner Integrations", 
    description: "Connect RIVO9 with design tools, productivity apps, and automation platforms",
    href: "/platform-partner-integrations",
    icon: LinkIcon
  }
];

const developerFeaturedContent = {
  title: "New: MCP Protocol",
  description: "Build powerful AI integrations with our Model Context Protocol implementation",
  href: "/mcp-protocol-docs",
  image: "🚀",
  cta: "View MCP Docs"
};

const developerQuickActions = [
  { title: "API Reference", href: "/developer-api-docs", icon: BookOpen },
  { title: "View Integrations", href: "/platform-partner-integrations", icon: LinkIcon },
  { title: "Get Started", href: "/signup", icon: Rocket }
];

// Developers Mega Dropdown component
export function DevelopersMegaDropdown({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={dropdownRef}
    >
      {/* Trigger Element */}
      <div className="flex items-center gap-1 cursor-pointer">
        {children}
        <ChevronDown 
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </div>

      {/* Mega Dropdown Panel - Positioned at 70px */}
      <div 
        className={`fixed top-[70px] left-1/2 transform -translate-x-1/2 w-screen max-w-[67.2rem] bg-white rounded-lg border border-gray-200 shadow-2xl z-40 transition-all duration-300 ease-out ${
          isOpen 
            ? 'opacity-100 translate-y-0 visible' 
            : 'opacity-0 -translate-y-2 invisible'
        }`}
        style={{ 
          transformOrigin: 'top center'
        }}
      >
        {/* Dropdown Content - Compact Layout */}
        <div className="p-4">
          {/* Header Section */}
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
                <Code className="w-3 h-3 text-blue-600" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Developer Resources</h3>
            </div>
            <p className="text-xs text-gray-600">
              Build powerful integrations with RIVO9's brand intelligence platform
            </p>
          </div>

          {/* Main Developer Links - First Row */}
          <div className="grid md:grid-cols-3 gap-2 mb-4">
            {developersData.map((item, index) => (
              <Link
                key={item.title}
                to={item.href}
                onClick={handleLinkClick}
                className="group block p-3 rounded-lg hover:bg-blue-50 transition-all duration-200 border border-transparent hover:border-blue-200"
                style={{
                  transitionDelay: `${index * 30}ms`
                }}
              >
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition-colors duration-200">
                        {item.title}
                      </h5>
                      {item.isNew && (
                        <Badge className="bg-green-100 text-green-700 text-xs px-1.5 py-0">
                          New
                        </Badge>
                      )}
                      {item.isPopular && (
                        <Badge className="bg-orange-100 text-orange-700 text-xs px-1.5 py-0">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {/* Secondary Cards - Second Row */}
          <div className="grid md:grid-cols-3 gap-3">
            {/* Featured Content Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-3 text-white">
              <div className="text-xl mb-2">{developerFeaturedContent.image}</div>
              <h4 className="font-bold text-sm mb-1">{developerFeaturedContent.title}</h4>
              <p className="text-blue-100 text-xs mb-2 leading-relaxed">
                {developerFeaturedContent.description}
              </p>
              <Button
                asChild
                size="sm"
                className="bg-white text-blue-600 hover:bg-blue-50 font-medium text-xs h-6"
              >
                <Link to={developerFeaturedContent.href} onClick={handleLinkClick}>
                  {developerFeaturedContent.cta}
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
              </Button>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-gray-50 rounded-lg p-3">
              <h4 className="font-semibold text-gray-900 mb-2 text-xs">Quick Actions</h4>
              <div className="space-y-1">
                {developerQuickActions.map((action, index) => (
                  <Link
                    key={action.title}
                    to={action.href}
                    onClick={handleLinkClick}
                    className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white transition-all duration-200 group"
                    style={{
                      transitionDelay: `${(index + 3) * 30}ms`
                    }}
                  >
                    <div className="w-5 h-5 bg-gray-200 rounded-md flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
                      <action.icon className="w-3 h-3 text-gray-600 group-hover:text-blue-600" />
                    </div>
                    <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900">
                      {action.title}
                    </span>
                    <ArrowRight className="w-2 h-2 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all duration-200 ml-auto" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Developer-First Platform Card */}
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-3 h-3 text-green-600" />
                <span className="text-xs font-medium text-gray-900">Developer-First Platform</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                RESTful APIs, comprehensive docs, and SDK support for rapid integration
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar - Reduced Height */}
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xs text-gray-600">
                <span className="font-medium text-gray-900">Ready to build?</span> Get started with our comprehensive API documentation
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild className="h-7 text-xs">
                <Link to="/developers" onClick={handleLinkClick}>
                  View All Resources
                </Link>
              </Button>
              <Button size="sm" asChild className="bg-blue-600 hover:bg-blue-700 h-7 text-xs">
                <Link to="/signup" onClick={handleLinkClick}>
                  Get API Access
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Solutions Mega Dropdown specifically for navigation
export function SolutionsMegaDropdown({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <MegaDropdown
      trigger={children}
      className={className}
    >
      {/* Content is handled internally by MegaDropdown */}
    </MegaDropdown>
  );
}