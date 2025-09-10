import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Brain, 
  Package, 
  Zap, 
  Code, 
  Link, 
  Star, 
  Search,
  BarChart3,
  Palette,
  Database,
  Sparkles,
  ArrowRight,
  Play,
  Key,
  CheckCircle,
  TrendingUp,
  Shield,
  Users,
  Globe,
  Workflow,
  Target,
  MessageSquare,
  ExternalLink,
  Layers,
  Puzzle,
  Gauge,
  Rocket,
  Filter,
  Eye,
  Settings,
  Download,
  BookOpen,
  Heart,
  Award,
  Clock,
  Briefcase
} from "lucide-react";
import { Footer } from "../Footer";

// Helper function for smooth scrolling to section
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const offset = 100; // Account for sticky navigation
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

// Hero Section
function SolutionsHero({ setCurrentPage }) {
  const navigate = useNavigate();

  const solutionCards = [
    { name: 'Reviews & Rankings', icon: '⭐', color: 'from-amber-500 to-amber-600', sectionId: 'reviews-rankings' },
    { name: 'Brand Intelligence', icon: '🔍', color: 'from-blue-500 to-blue-600', sectionId: 'brand-intelligence' },
    { name: 'Brand Assets', icon: '🎨', color: 'from-indigo-500 to-indigo-600', sectionId: 'brand-assets' },
    { name: 'AI-Brand Assistant', icon: '🤖', color: 'from-purple-500 to-purple-600', sectionId: 'ai-brand-assistant' },
    { name: 'Developer Tools', icon: '🧩', color: 'from-cyan-500 to-cyan-600', sectionId: 'developer-tools' },
    { name: 'Integrations', icon: '🔗', color: 'from-teal-500 to-teal-600', sectionId: 'integrations' }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden flex items-center">
      {/* Background Elements - Exact copy from Brand Intelligence Engine */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient blobs - matching Brand Intelligence Engine pattern */}
        <div className="absolute top-32 left-32 w-64 h-64 bg-blue-400/30 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-32 w-80 h-80 bg-indigo-400/25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-64 w-96 h-48 bg-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-64 right-64 w-48 h-48 bg-purple-400/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-teal-400/25 rounded-full blur-xl"></div>
        
        {/* Tech Grid pattern - enhanced visibility like Brand Intelligence Engine */}
        <div 
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        ></div>
        
        {/* Animated tech elements - exact copy from Brand Intelligence Engine */}
        <div className="absolute top-20 left-20 w-14 h-14 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-32 right-24 w-24 h-24 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 rounded-full blur-sm"></div>

        
        {/* Geometric shapes - exact copy from Brand Intelligence Engine */}
        <div className="absolute top-2/3 right-20 w-8 h-8 bg-purple-400/15 rounded-full animate-pulse"></div>
        
        {/* Subtle decorative elements - exact copy from Brand Intelligence Engine */}
        <div className="absolute top-1/2 right-12 w-6 h-6 bg-blue-500/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-8 w-4 h-4 bg-purple-500/20 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/4 right-1/3 w-5 h-5 bg-pink-500/20 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="text-center">
          {/* Top Badge */}
          <Badge className="mb-8 bg-blue-500/20 text-blue-100 border-blue-400/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
            <Rocket className="w-4 h-4 mr-2" />
            Built for Brand-Driven Growth
          </Badge>
          
          {/* Main Heading - Hero Title Bigger Than Section Headers */}
          <h1 className="font-black text-white mb-6 leading-tight text-center">
            <span className="bg-gradient-to-r from-blue-200 via-cyan-100 to-purple-200 bg-clip-text text-transparent text-4xl sm:whitespace-nowrap sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
              Discover. Analyze. Automate. Scale.
            </span>
          </h1>
          
          {/* Tagline */}
          <p className="text-lg md:text-xl text-white max-w-5xl mx-auto mb-12 leading-relaxed">
            Explore 6 powerful solutions that help you manage, monitor, and maximize your brand across every channel — powered by AI, APIs, and automation.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              size="lg" 
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-10 py-5 text-lg font-medium"
            >
              <CheckCircle className="w-6 h-6 mr-3" />
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/contact')}
              className="border-2 border-blue-400/50 text-blue-100 hover:bg-blue-500/20 bg-white/10 backdrop-blur-sm px-10 py-5 text-lg font-medium"
            >
              <Play className="w-6 h-6 mr-3" />
              Book a Demo
            </Button>
          </div>

          {/* Core Solutions Preview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto mb-16">
            {solutionCards.map((solution, index) => (
              <Card 
                key={index} 
                onClick={() => scrollToSection(solution.sectionId)}
                className="group cursor-pointer bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${solution.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <span className="text-xl">{solution.icon}</span>
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-blue-200 transition-colors text-sm">
                    {solution.name}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl font-black text-white mb-2">6</div>
              <div className="text-sm text-blue-200">Core Solutions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-white mb-2">API</div>
              <div className="text-sm text-blue-200">First AI Platform</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-white mb-2">AI</div>
              <div className="text-sm text-blue-200">Powered Tools</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Core Solutions Section - Clean Theme Consistent Design
function CoreSolutions({ setCurrentPage }) {
  const navigate = useNavigate();
  
  const solutions = [
    {
      id: 'reviews-rankings',
      emoji: '⭐',
      title: 'Reviews & Rankings Platform',
      subtitle: 'Explore public brand profiles, rate experiences, and discover top-ranked brands across industries.',
      description: 'The ultimate brand discovery experience with community-driven insights and authentic ratings.',
      features: [
        'Sentiment analysis from brand mentions and reviews',
        'Team size, funding data, founding year',
        'User-generated reviews & star ratings',
        'Review moderation & authenticity checker',
        'Category, region, and industry filters',
        'Claimed vs unclaimed brand pages',
        'Brand reputation badges',
        'Trending brands by rating or volume',
        'Community engagement (votes, comments)',
        'Verified reviewer profiles'
      ],
      highlight: '"Your brand, publicly rated and ranked the right way."',
      ctaText: 'Browse Brands & Rankings',
      ctaAction: () => navigate('/reviews-rankings-platform'),
      iconColor: 'text-amber-600',
      gradientColor: 'from-amber-500 to-amber-600'
    },
    {
      id: 'brand-intelligence',
      emoji: '🔍',
      title: 'Brand Intelligence Engine',
      subtitle: 'Get a 360° view of any brand with real-time insights on visibility, traffic, sentiment, and performance.',
      description: 'Comprehensive brand analytics powered by AI to understand market positioning and competitive landscape.',
      features: [
        'Traffic metrics (monthly visits, bounce rate, geo split)',
        'SEO authority score (DA/PA, backlinks, domain age)',
        'Social presence tracking (Twitter, LinkedIn, Instagram)',
        'Competitor comparison and positioning',
        'Category-wise visibility ranking',
        'AI-powered summary cards per brand',
        'Brand Intelligence Score, Brand Progress Tracker',
        'Checklist-Based Diagnostics (logo, category, social links, metadata)',
        'SEO & Performance Insights (metadata issues, mobile-friendly, speed)',
        'AI Suggestions to Improve Visibility'
      ],
      highlight: '"Data-backed insights in one click."',
      ctaText: 'Explore Brand Intelligence',
      ctaAction: () => navigate('/brand-intelligence-engine'),
      iconColor: 'text-blue-600',
      gradientColor: 'from-blue-500 to-blue-600'
    },
    {
      id: 'brand-assets',
      emoji: '🎨',
      title: 'Brand Asset Management Hub',
      subtitle: 'Deliver your brand consistently with one unified hub for logos, colors, files, and developer access.',
      description: 'Centralize and distribute your brand assets across all channels with API-powered delivery.',
      features: [
        'Logo & color palette auto-fetch via domain',
        'Manual uploads for fonts, PDFs, images, and guidelines',
        'Public brand kits with subdomain or vanity URLs',
        'Figma, Sketch, PNG, SVG, and PDF downloads',
        'CDN delivery for real-time asset use',
        'Developer-friendly Brand Asset API:',
        'GET /logos, GET /colors, GET /fonts, GET /assets'
      ],
      highlight: '"Consistency across every partner, platform, and touchpoint."',
      ctaText: 'Manage Your Brand Assets',
      ctaAction: () => navigate('/brand-asset-management-hub'),
      iconColor: 'text-indigo-600',
      gradientColor: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 'ai-brand-assistant',
      emoji: '🤖',
      title: 'AI-Powered Brand Assistant',
      subtitle: 'Automate brand descriptions, categories, SEO metadata, and more — powered by intelligent AI.',
      description: 'Let AI handle the heavy lifting of brand content creation and optimization.',
      features: [
        'AI-generated brand descriptions, Auto-categorization by industry',
        'SEO metadata generation: title, description, OG tags',
        'Keyword assistant for discoverability, Brand tone analyzer',
        'Brand health score, Multilingual summaries',
        'Auto-update from site changes, USP generation',
        'AI-generated brand tags, Metadata completeness checker with fix suggestions'
      ],
      highlight: '"Say goodbye to manual brand building."',
      ctaText: 'Use the AI Brand Assistant',
      ctaAction: () => navigate('/ai-powered-brand-assistant'),
      iconColor: 'text-purple-600',
      gradientColor: 'from-purple-500 to-purple-600'
    },
    {
      id: 'developer-tools',
      emoji: '🧩',
      title: 'Developer Tools for Brands',
      subtitle: 'Access powerful APIs, embeddings, and MCP protocol to build brand-aware products and experiences.',
      description: 'Developer-first platform with comprehensive APIs and integrations for seamless brand data access.',
      features: [
        'RESTful endpoints for brand info, assets, and summaries',
        'Autocomplete API for brand names',
        'Brand card embed + webhook support',
        'API key management with usage logs and quotas',
        'OAuth 2.0 + JWT authentication, Swagger & Postman documentation',
        'MCP Protocol Support, Input prompts, Structured brand metadata (JSON)'
      ],
      highlight: '"One API to power personalization, identity, and UI/UX."',
      ctaText: 'Explore Developer Tools',
      ctaAction: () => navigate('/developers'),
      iconColor: 'text-cyan-600',
      gradientColor: 'from-cyan-500 to-cyan-600'
    },
    {
      id: 'integrations',
      emoji: '🔗',
      title: 'Platform & Partner Integrations',
      subtitle: 'Seamlessly connect RIVO9 to tools like Figma, Notion, Webflow, Zapier, and more to streamline workflows.',
      description: 'Connect your brand intelligence with the tools your team already uses for maximum efficiency.',
      features: [
        'Design & Content Tools: Figma, Canva, Webflow',
        'Collaboration Platforms: Notion, Slack, Airtable',
        'Automation & Delivery: Zapier, Make.com, Webhooks',
        'CDN integration for fast asset delivery',
        'Widgets & SDKs: Review/rating embeds, Brand comparison modules',
        'SDKs for platform partners with comprehensive documentation'
      ],
      highlight: '"Design. Distribute. Automate. Effortlessly."',
      ctaText: 'View Integrations',
      ctaAction: () => navigate('/platform-partner-integrations'),
      iconColor: 'text-teal-600',
      gradientColor: 'from-teal-500 to-teal-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-blue-100 text-blue-700 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            Explore Our 6 Core Solutions
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            Complete Brand Intelligence Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to manage, monitor, and maximize your brand presence across every digital channel.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={solution.id} 
              id={solution.id}
              className="group border border-gray-200 bg-white hover:border-blue-200 transition-all duration-300 cursor-pointer scroll-mt-24"
            >
              <CardHeader className="pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${solution.gradientColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <span className="text-xl text-white">{solution.emoji}</span>
                      </div>
                      <h3 className="text-xl font-black text-gray-900">{solution.title}</h3>
                    </div>
                    <h4 className="text-base font-semibold text-gray-700 mb-3">{solution.subtitle}</h4>
                    <p className="text-gray-600 leading-relaxed">{solution.description}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                {/* Features List */}
                <div className="mb-6">
                  <h5 className="font-semibold text-gray-900 mb-4">Key Features:</h5>
                  <div className="grid gap-3">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlight Quote */}
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                  <p className="font-medium text-blue-800 italic">
                    💡 {solution.highlight}
                  </p>
                </div>

                {/* CTA Button */}
                <Button 
                  onClick={solution.ctaAction}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 h-12"
                >
                  {solution.ctaText}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-200">
            <div className="flex items-center gap-2 text-gray-600">
              <Award className="w-5 h-5 text-blue-600" />
              <span className="font-medium">All solutions include 14-day free trial</span>
            </div>
            <div className="h-6 w-px bg-gray-300"></div>
            <Button 
              onClick={() => navigate('/pricing')}
              variant="outline"
              className="border-blue-200 text-blue-600 hover:bg-blue-50 font-medium"
            >
              View Pricing Plans
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Why Choose RIVO9 Section
function WhyChooseSection() {
  const benefits = [
    {
      icon: Brain,
      title: 'AI-Generated Brand Insights',
      description: 'Leverage advanced AI to automatically generate comprehensive brand summaries, sentiment analysis, and competitive intelligence.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: BarChart3,
      title: 'Sentiment & Social Analytics',
      description: 'Track brand perception across social media platforms with real-time sentiment scoring and engagement metrics.',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Globe,
      title: 'Public Brand Profiles & SEO Metadata',
      description: 'Create SEO-optimized public brand pages with auto-generated metadata for maximum discoverability.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Palette,
      title: 'Asset Management with Developer Access',
      description: 'Centralized brand asset storage with API access for seamless integration into your development workflows.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Code,
      title: 'APIs, Embeds, and Integrations',
      description: 'Developer-first platform with REST APIs, webhook support, and native integrations for popular tools.',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100'
    },
    {
      icon: Zap,
      title: 'Branding Tools to Launch Faster',
      description: 'Complete toolkit of AI-powered branding tools that help you build, launch, and scale brands more efficiently.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-700 px-4 py-2">
            <Target className="w-4 h-4 mr-2" />
            Why Teams Choose RIVO9
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Powered by Intelligence. Built for Scale.
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every feature is designed to save you time, increase accuracy, and scale with your business needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-6">
                <div className={`w-14 h-14 ${benefit.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Industries and Use Cases Section
function IndustriesSection() {
  const industries = [
    { icon: '💻', name: 'Technology & SaaS', description: 'API integrations and developer tools' },
    { icon: '🛒', name: 'E-commerce & Retail', description: 'Brand asset management and competitor analysis' },
    { icon: '🏥', name: 'Healthcare & Wellness', description: 'Reputation monitoring and compliance' },
    { icon: '💰', name: 'Finance & FinTech', description: 'Trust building and regulatory compliance' },
    { icon: '🎓', name: 'Education & EdTech', description: 'Brand credibility and course marketing' },
    { icon: '📺', name: 'Media & Entertainment', description: 'Content creation and audience insights' },
    { icon: '✈️', name: 'Travel & Hospitality', description: 'Reputation management and booking optimization' },
    { icon: '🍔', name: 'Food & Beverage', description: 'Local SEO and review management' },
    { icon: '👕', name: 'Fashion & Lifestyle', description: 'Visual brand consistency and trends' },
    { icon: '🚗', name: 'Automotive', description: 'Dealer networks and brand standards' },
    { icon: '🏠', name: 'Real Estate', description: 'Market positioning and trust building' },
    { icon: '💼', name: 'Professional Services', description: 'Thought leadership and credibility' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-100 text-purple-700 px-4 py-2">
            <Briefcase className="w-4 h-4 mr-2" />
            Trusted Across Every Industry
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Built for Every Business Type
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From startups to Fortune 500 companies, RIVO9 powers brand intelligence across all sectors and industries.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-3">{industry.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{industry.name}</h3>
                <p className="text-sm text-gray-600">{industry.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTA({ setCurrentPage }) {
  const navigate = useNavigate();

  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white overflow-hidden">
      {/* Animated Background Elements - Same as FinalCTASection from Landing Page */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      {/* Grid Pattern Overlay - Same as FinalCTASection from Landing Page */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
          <TrendingUp className="w-4 h-4 mr-2" />
          Start Your Transformation Today
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Ready to Transform Your Brand Intelligence?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Join thousands of brands using RIVO9 to discover, analyze, automate, and scale their brand presence across every digital channel.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate('/signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Start Free Today
          </Button>
          <Button 
            size="lg"
            onClick={() => navigate('/contact')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <Play className="w-5 h-5 mr-2" />
            Schedule Demo
          </Button>
          <Button 
            size="lg"
            onClick={() => navigate('/pricing')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <Key className="w-5 h-5 mr-2" />
            View Pricing
          </Button>
        </div>
        
        {/* Additional CTA Elements */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-semibold mb-2">14-Day Free Trial</h4>
            <p className="text-blue-200 text-sm">No credit card required</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-semibold mb-2">Expert Support</h4>
            <p className="text-blue-200 text-sm">Dedicated success team</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h4 className="font-semibold mb-2">Enterprise Ready</h4>
            <p className="text-blue-200 text-sm">Scale with confidence</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Solutions Page Component
export function SolutionsPage({ setCurrentPage }) {
  return (
    <div>
      <SolutionsHero setCurrentPage={setCurrentPage} />
      <CoreSolutions setCurrentPage={setCurrentPage} />
      <WhyChooseSection />
      <IndustriesSection />
      <FinalCTA setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}