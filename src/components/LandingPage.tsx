import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Search, Check, Star, ArrowRight, Mail, Brain } from "lucide-react";
import { Footer } from "./Footer";
import { TrustedBySection } from "./TrustedBySection";

// Hero Section with Search
function HeroSection({ setCurrentPage }) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Handle search functionality
  };

  return (
    <section className="relative min-h-[700px] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden flex items-start justify-center border-b border-gray-200">
      {/* Light Tech Background Patterns - Adapted from DevelopersPage */}
      <div className="absolute inset-0">
        {/* Base gradient blobs - keeping original design */}
        <div className="absolute top-32 left-32 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-32 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-64 w-96 h-48 bg-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-64 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl"></div>
        
        {/* Tech Grid pattern - enhanced visibility */}
        <div 
          className="absolute inset-0 opacity-12"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 0, 0, 0.18) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.18) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        ></div>
        
        {/* Animated tech elements - enhanced visibility */}
        <div className="absolute top-20 left-20 w-14 h-14 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-32 right-24 w-24 h-24 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 rounded-full blur-sm"></div>

        
        {/* Geometric shapes - enhanced visibility */}
        <div className="absolute top-2/3 right-20 w-8 h-8 bg-purple-400/15 rounded-full animate-pulse"></div>
        
        {/* Subtle decorative elements - enhanced */}
        <div className="absolute top-1/2 right-12 w-6 h-6 bg-blue-500/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-8 w-4 h-4 bg-purple-500/20 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/4 right-1/3 w-5 h-5 bg-pink-500/20 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
      
      <div className="relative max-w-6xl mx-auto px-6 pt-23 flex flex-col items-center text-center">
        {/* Pre-header Badge */}
        <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            💡 Welcome to Brand Intelligence Platform
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 max-w-5xl leading-tight">
          Brands. Rated. Ranked. Reviewed. Revealed.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl">
          Unlock brand truth with real-time data, insights, and user reviews. RIVO9 helps you discover, compare, and analyze brands like never before.
        </p>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="w-full max-w-2xl mb-8">
          <div className="relative">
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by brand name or domain"
              className="w-full text-lg rounded-2xl border-2 border-gray-200 focus:border-blue-500 pr-16"
              style={{ 
                background: '#fff',
                padding: '20px 20px'
              }}
            />
            <button 
              type="submit"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 text-gray-500 hover:text-blue-600 transition-colors"
            >
              <Search className="w-6 h-6" />
            </button>
          </div>
        </form>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button 
            size="lg" 
            onClick={() => setCurrentPage('brands')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium rounded-xl"
          >
            🎯 Explore Brands Now
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => setCurrentPage('login')}
            className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg font-medium rounded-xl"
          >
            🏢 Claim Your Brand Profile
          </Button>
        </div>

        {/* Visual preview hint */}
        <p className="text-sm text-gray-500">
          Discover live brand snapshots, dynamic ratings, and real-time reputation insights.
        </p>
      </div>
    </section>
  );
}

// Why RIVO9 Section
function WhyRIVO9Section() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          {/* Pre-header Badge */}
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              💡 Smarter Branding. Proven Results
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-4">
            One platform. Infinite brand intelligence.
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            RIVO9 is the modern brand radar built for marketers, researchers, founders, and curious users. Whether you're evaluating a brand, comparing competitors, or understanding your own brand perception — RIVO9 is your data-driven, review-backed command center.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 p-6 bg-white rounded-xl">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Brand Data Aggregation</h3>
              <p className="text-gray-600 text-sm">Comprehensive brand information from multiple sources</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-6 bg-white rounded-xl">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Real-Time Reputation Insights</h3>
              <p className="text-gray-600 text-sm">Live monitoring of brand perception and sentiment</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-6 bg-white rounded-xl">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Authentic Reviews + Sentiment</h3>
              <p className="text-gray-600 text-sm">Real user feedback with AI-powered analysis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Search Any Brand",
      description: "Enter a domain, company name, or industry. Get a detailed brand snapshot in seconds."
    },
    {
      number: "2", 
      title: "Analyze the Data",
      description: "View web presence, reviews, funding, traffic, sentiment, team size, and more."
    },
    {
      number: "3",
      title: "Compare Competitors", 
      description: "Add competitors side-by-side. RIVO9 gives you real-time advantage with smart comparison."
    },
    {
      number: "4",
      title: "Take Action",
      description: "Claim your brand profile, respond to reviews, or download insights to boost your brand."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          {/* Pre-header Badge */}
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              📋 Smarter Discovery Flow
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-4">
            Your Brand Discovery, Made Smarter
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-black">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



// Solutions Section
function SolutionsSection({ setCurrentPage }) {
  const solutions = [
    {
      icon: "🎯",
      title: "Brand Intelligence Engine",
      description: "Comprehensive brand analysis and competitive intelligence with real-time insights and market positioning data.",
      features: ["Real-time Analysis", "Market Intelligence", "Competitive Insights"],
      link: "brand-intelligence-engine",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      icon: "🤖",
      title: "AI-Powered Brand Assistant",
      description: "Instant AI-generated brand reports, summaries, and strategic recommendations powered by advanced machine learning.",
      features: ["AI Reports", "Smart Insights", "Auto Analysis"],
      link: "ai-powered-brand-assistant",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: "🎨",
      title: "Brand Asset Management Hub",
      description: "Centralized access to brand assets, logos, color palettes, and design elements from thousands of companies.",
      features: ["Asset Library", "Logo Downloads", "Brand Guidelines"],
      link: "brand-asset-management-hub",
      gradient: "from-green-500 to-teal-600"
    },
    {
      icon: "⭐",
      title: "Reviews & Rankings Platform",
      description: "Comprehensive review aggregation, sentiment analysis, and ranking systems for brand reputation management.",
      features: ["Review Analytics", "Sentiment Tracking", "Reputation Scores"],
      link: "reviews-rankings-platform",
      gradient: "from-orange-500 to-red-600"
    },
    {
      icon: "📊",
      title: "Brand Analytics Dashboard",
      description: "Advanced analytics and reporting tools with customizable dashboards for deep brand performance insights.",
      features: ["Custom Dashboards", "Advanced Analytics", "Performance Metrics"],
      link: "brand-comprehensive-analytics",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: "🔌",
      title: "Platform Partner Integrations",
      description: "Seamless integrations with popular tools and platforms to streamline your brand intelligence workflow.",
      features: ["API Integrations", "Workflow Automation", "Third-party Tools"],
      link: "platform-partner-integrations",
      gradient: "from-violet-500 to-purple-600"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              🚀 Comprehensive Solutions
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            Powerful Solutions for<br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Modern Brand Intelligence</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover our comprehensive suite of brand intelligence tools designed to transform how you understand, analyze, and manage brand performance in today's competitive landscape.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <Card key={index} className="group relative p-8 bg-white/90 backdrop-blur-sm border border-gray-200/60 transition-all duration-500 hover:-translate-y-3 hover:border-blue-300/50 rounded-2xl overflow-hidden">
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <CardContent className="p-0 relative z-10">
                {/* Icon */}
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                  {solution.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {solution.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {solution.features.map((feature, featureIndex) => (
                    <span 
                      key={featureIndex}
                      className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* CTA Button */}
                <Button 
                  onClick={() => setCurrentPage(solution.link)}
                  className="w-full bg-white border-2 border-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-medium"
                >
                  Explore Solution
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Ready to Transform Your Brand Intelligence?
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Explore our complete solutions ecosystem and discover how RIVO9 can revolutionize your brand strategy with 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold"> cutting-edge intelligence tools.</span>
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg"
                onClick={() => setCurrentPage('solutions')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-base font-medium"
              >
                🔍 View All Solutions
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setCurrentPage('book-demo')}
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-base font-medium"
              >
                📅 Book a Demo
              </Button>
            </div>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Trusted by 500+ Enterprises</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>99.9% Uptime Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>24/7 Expert Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// For Developers Section
function ForDevelopersSection({ setCurrentPage }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-800 via-gray-900 to-slate-800 text-white overflow-hidden">
      {/* Background Elements from FinalCTASection - Adapted for Dark Theme */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Background Elements - Same as FinalCTASection */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      {/* Grid Pattern Overlay - Same as FinalCTASection */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

      {/* Developer-specific additions - keeping existing code elements */}
      <div className="absolute inset-0">
        {/* Floating code snippets - improved visibility */}
        <div className="absolute top-1/4 left-1/2 text-blue-400/40 font-mono text-sm transform -translate-x-1/2 animate-float">{'{ "api": "rivo9" }'}</div>
        <div className="absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>console.log("success")</div>
        <div className="absolute top-1/3 left-1/4 text-blue-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>HTTP/200</div>
        <div className="absolute bottom-1/4 left-1/2 text-blue-500/40 font-mono text-sm animate-float" style={{ animationDelay: '3s' }}>fetch()</div>
        
        {/* Terminal cursor blink effect */}
        <div className="absolute top-40 right-1/2 w-2 h-4 bg-blue-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        {/* Pre-header Badge */}
        <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-white/20 to-gray-200/20 rounded-full mb-8 backdrop-blur-sm border border-white/30">
          <span className="text-sm font-semibold text-white uppercase tracking-wider">
            👨‍💻 Developer-First. Innovation-Ready
          </span>
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-5xl font-black mb-4">
          Built for Developers. Loved by Teams.
        </h2>
        <p className="text-xl mb-8 opacity-90 max-w-4xl mx-auto">
          Use our REST APIs, SDKs, and webhooks to bring brand intelligence into your stack. Whether you're building dashboards, marketing tools, or review apps — RIVO9 provides fast, scalable brand data.
        </p>
        <Button 
          size="lg" 
          onClick={() => setCurrentPage('developers')}
          className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-base font-medium"
        >
          📚 Explore Developer Docs
        </Button>
      </div>
    </section>
  );
}

// Pricing Card Component (from PricingPage)
function PricingCard({ plan, price, period, popular, description, features, buttonText, buttonVariant = "default", setCurrentPage }) {
  return (
    <Card className={`relative p-8 h-full ${popular ? 'border-blue-600 border-2' : 'border-gray-200'}`}>
      {popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1">
          Most Popular
        </Badge>
      )}
      <CardContent className="p-0 h-full flex flex-col">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan}</h3>
          <div className="mb-4">
            <span className="text-4xl font-black text-gray-900">${price}</span>
            {period && <span className="text-gray-600 ml-1">/{period}</span>}
          </div>
          <p className="text-gray-600">{description}</p>
        </div>
        
        <Button 
          size="lg" 
          onClick={() => setCurrentPage(plan === 'Business' ? 'pricing' : 'signup')}
          className={`w-full mb-8 text-base font-medium ${buttonVariant === 'outline' ? 'border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
          variant={buttonVariant}
        >
          {buttonText}
        </Button>
        
        <div className="space-y-4 flex-grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Pricing Plans Section
function PricingPlansSection({ setCurrentPage }) {
  const plans = [
    {
      plan: "Free",
      price: "0",
      period: "month",
      popular: false,
      description: "Perfect for getting started",
      buttonText: "Get Started",
      buttonVariant: "outline",
      features: [
        "1 claimed domain",
        "1 API key",
        "100 API calls/mo",
        "Domain health & overview",
        "Basic analytics",
        "Community support"
      ]
    },
    {
      plan: "Pro",
      price: "25",
      period: "month",
      popular: true,
      description: "Best for growing businesses",
      buttonText: "Start Scaling",
      buttonVariant: "default",
      features: [
        "5 claimed domains",
        "3 API keys",
        "1,000 API calls/mo",
        "Domain insights & summaries",
        "Priority support",
        "Advanced analytics",
        "Custom branding",
        "Team collaboration"
      ]
    },
    {
      plan: "Business",
      price: "Contact us",
      period: "",
      popular: false,
      description: "For enterprise needs",
      buttonText: "Talk to Sales",
      buttonVariant: "outline",
      features: [
        "Unlimited domains",
        "Unlimited API keys",
        "Unlimited API calls",
        "AI brand summaries",
        "Custom usage & SLA",
        "Dedicated account manager",
        "Custom integrations",
        "24/7 premium support",
        "Advanced security features"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          {/* Pre-header Badge */}
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              💳 Flexible Plans for Every Stage
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-4">
            Simple Pricing. Scalable Value.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} setCurrentPage={setCurrentPage} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            variant="outline"
            onClick={() => setCurrentPage('pricing')}
            className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-base font-medium"
          >
            💳 View All Pricing Details
          </Button>
        </div>
      </div>
    </section>
  );
}

// Enhanced Testimonials Section with Trusted Brands
function TestimonialsSection({ setCurrentPage }) {
  const testimonials = [
    {
      quote: "RIVO9 revolutionized how we analyze competitor landscapes and track market positioning. The AI-powered insights helped us identify gaps in our brand strategy that we never would have discovered otherwise.",
      author: "Sarah Chen",
      position: "VP of Marketing",
      company: "Palo Alto Networks",
      companyLogo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
      rating: 5
    },
    {
      quote: "The comprehensive brand intelligence platform has become indispensable for our competitive research. We use RIVO9 weekly to monitor industry trends and benchmark our digital presence against key competitors.",
      author: "Marcus Rodriguez",
      position: "Head of Business Intelligence", 
      company: "Nutanix",
      companyLogo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
      rating: 5
    },
    {
      quote: "RIVO9's real-time brand monitoring and sentiment analysis capabilities have transformed our customer experience strategy. The depth of insights and intuitive dashboard make it a game-changer for enterprise brand management.",
      author: "Jennifer Walsh",
      position: "Chief Customer Officer",
      company: "Nextiva", 
      companyLogo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
      rating: 5
    }
  ];

  const stats = [
    { number: "10K+", label: "Active Users", icon: "👥" },
    { number: "500+", label: "Enterprise Clients", icon: "🏢" },
    { number: "98%", label: "Customer Satisfaction", icon: "⭐" },
    { number: "24/7", label: "Support Availability", icon: "🛟" }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-purple-400/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-64 h-32 bg-indigo-400/10 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-8 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              ⭐ Customer Success Stories
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            Join a Growing Community of<br />
            <span className="text-blue-600">Brand Pioneers</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover how leading enterprises leverage RIVO9 for competitive intelligence, brand monitoring, and strategic decision-making.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-blue-300/50 transition-all duration-300">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-gray-900 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Enhanced Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative p-8 bg-white/90 backdrop-blur-sm border border-gray-200/60 transition-all duration-500 hover:-translate-y-3 group rounded-2xl">
              <CardContent className="p-0">
                {/* Decorative Quote Mark */}
                <div className="absolute top-6 left-6 text-6xl text-blue-100 font-serif select-none">"</div>
                
                {/* Star Rating */}
                <div className="flex items-center mb-6 relative z-10">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-gray-500 font-medium">{testimonial.rating}.0</span>
                </div>
                
                {/* Quote */}
                <blockquote className="text-gray-700 mb-8 leading-relaxed text-base relative z-10 font-medium">
                  {testimonial.quote}
                </blockquote>
                
                {/* Author Section with Enhanced Design */}
                <div className="border-t border-gray-100 pt-6 relative z-10">
                  <div className="flex items-center gap-4">
                    {/* Profile Picture */}
                    <div className="relative">
                      <img
                        src={testimonial.companyLogo}
                        alt={`${testimonial.author} profile`}
                        className="w-16 h-16 rounded-full object-cover border-3 border-blue-100 group-hover:border-blue-300 transition-all duration-300"
                      />
                      {/* Verified Badge on Profile Picture */}
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full border-2 border-white flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    
                    {/* Author Details */}
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">{testimonial.author}</div>
                      <div className="text-sm text-gray-600 mb-1">{testimonial.position}</div>
                      <div className="text-sm text-blue-600 font-medium">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>


      </div>
    </section>
  );
}

// Final CTA Section - Taken from Solutions Page
function FinalCTASection({ setCurrentPage }) {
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
          <ArrowRight className="w-4 h-4 mr-2" />
          Start Your Transformation Today
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Ready to Transform Your Brand Intelligence?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Join thousands of brands using RIVO9 to discover, analyze, automate, and scale their brand presence across every digital channel.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <Check className="w-5 h-5 mr-2" />
            Start Free Today
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            Schedule Demo
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('pricing')}
            className="bg-purple-600 text-white hover:bg-purple-700 px-10 py-4 text-base font-medium"
          >
            <Star className="w-5 h-5 mr-2" />
            View Pricing
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm opacity-75">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>14-Day Free Trial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Cancel Anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span>24/7 Expert Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Landing Page Component
export function LandingPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection setCurrentPage={setCurrentPage} />
      <TrustedBySection />
      <WhyRIVO9Section />
      <HowItWorksSection />

      <SolutionsSection setCurrentPage={setCurrentPage} />
      <ForDevelopersSection setCurrentPage={setCurrentPage} />
      <PricingPlansSection setCurrentPage={setCurrentPage} />
      <TestimonialsSection setCurrentPage={setCurrentPage} />
      <FinalCTASection setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}