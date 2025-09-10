import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Star, 
  TrendingUp, 
  BarChart3, 
  MessageSquare, 
  Award, 
  Target, 
  Globe, 
  Search, 
  CheckCircle, 
  ArrowRight, 
  Zap, 
  Shield,
  Eye,
  Users,
  ArrowLeft,
  Play,
  Clock,
  Briefcase,
  Building2,
  LineChart,
  Filter,
  Activity,
  Share2,
  Bot,
  Layers,
  Sparkles,
  Code,
  Settings,
  ExternalLink,
  ThumbsUp,
  AlertCircle,
  Calendar
} from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Footer } from '../Footer';

interface ReviewsRankingsPageProps {
  setCurrentPage: (page: string) => void;
}

export function ReviewsRankingsPage({ setCurrentPage }: ReviewsRankingsPageProps) {
  
  const features = [
    {
      id: 'review-aggregation',
      icon: MessageSquare,
      title: "Multi-Platform Review Aggregation",
      subtitle: "Centralized Review Management",
      description: "Collect and analyze reviews from Google, Yelp, Facebook, Amazon, App Stores, Trustpilot, and 100+ other review platforms in one unified dashboard.",
      highlights: [
        "100+ review platform integration",
        "Real-time review synchronization",
        "Centralized review dashboard",
        "Historical review data analysis",
        "Custom platform additions"
      ],
      benefit: "Never miss a review across any platform and manage your reputation from one central location."
    },
    {
      id: 'sentiment-analysis',
      icon: BarChart3,
      title: "AI-Powered Sentiment Analysis",
      subtitle: "Advanced Review Intelligence",
      description: "Automatically analyze review sentiment, emotion, and context using advanced NLP to understand customer feelings and identify improvement opportunities.",
      highlights: [
        "Multi-language sentiment analysis",
        "Emotion detection and categorization",
        "Context-aware review interpretation",
        "Automated sentiment scoring",
        "Trend analysis and forecasting"
      ],
      benefit: "Understand the true meaning behind reviews and identify patterns that drive customer satisfaction."
    },
    {
      id: 'ranking-monitoring',
      icon: TrendingUp,
      title: "Search Ranking & Visibility Tracking",
      subtitle: "SEO Performance Monitoring",
      description: "Track your brand's search rankings, local SEO performance, and online visibility across search engines and directories.",
      highlights: [
        "Search ranking position tracking",
        "Local SEO performance monitoring",
        "Visibility score calculations",
        "Competitor ranking comparisons",
        "SERP feature tracking"
      ],
      benefit: "Monitor your online visibility and optimize your presence for maximum discoverability."
    },
    {
      id: 'review-response',
      icon: Sparkles,
      title: "AI-Assisted Review Response Generator",
      subtitle: "Intelligent Response Management",
      description: "Generate personalized, professional review responses using AI that matches your brand voice and addresses specific customer concerns.",
      highlights: [
        "Brand voice-matched responses",
        "Personalized response generation",
        "Multi-language response support",
        "Response template library",
        "Automated response suggestions"
      ],
      benefit: "Respond to every review professionally and consistently while saving hours of manual writing."
    },
    {
      id: 'competitor-analysis',
      icon: Target,
      title: "Competitive Review Analysis",
      subtitle: "Market Intelligence",
      description: "Compare your review performance against competitors, identify their strengths and weaknesses, and discover opportunities for differentiation.",
      highlights: [
        "Competitor review monitoring",
        "Performance benchmarking",
        "Strength/weakness analysis",
        "Market positioning insights",
        "Competitive opportunity identification"
      ],
      benefit: "Understand your competitive position and identify opportunities to outperform competitors."
    },
    {
      id: 'review-insights',
      icon: Search,
      title: "Review Analytics & Insights Dashboard",
      subtitle: "Data-Driven Decision Making",
      description: "Comprehensive analytics dashboard with review trends, customer insights, improvement recommendations, and performance metrics.",
      highlights: [
        "Review trend analysis",
        "Customer insight reports",
        "Performance metric tracking",
        "Improvement recommendations",
        "Custom analytics dashboards"
      ],
      benefit: "Make data-driven decisions to improve customer experience and boost review ratings."
    }
  ];

  const personas = [
    {
      role: "Business Owners",
      description: "Monitor and improve customer satisfaction across all review platforms",
      icon: Building2,
      color: "from-blue-500 to-indigo-600"
    },
    {
      role: "Marketing Teams",
      description: "Leverage positive reviews for marketing and address negative feedback",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600"
    },
    {
      role: "Customer Success",
      description: "Understand customer pain points and improve service delivery",
      icon: Users,
      color: "from-purple-500 to-violet-600"
    },
    {
      role: "Local Businesses",
      description: "Improve local search rankings and attract more customers",
      icon: Globe,
      color: "from-orange-500 to-red-600"  
    }
  ];

  const useCases = [
    "Monitor and respond to customer reviews across all major platforms",
    "Track competitor review performance and identify market opportunities",
    "Improve local SEO rankings and online visibility",
    "Generate professional review responses using AI assistance", 
    "Analyze customer feedback to improve products and services"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Integrated Breadcrumb */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-16 lg:py-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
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
          
          <div className="absolute top-20 left-20 w-14 h-14 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-32 right-24 w-24 h-24 border border-purple-400/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-col sm:flex-row items-center gap-2 mb-8 justify-center">
            <Button 
              variant="outline"
              onClick={() => setCurrentPage('solutions')}
              className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-blue-600/80 hover:border-blue-400/50 hover:text-white backdrop-blur-sm transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Solutions
            </Button>
            <span className="text-white/60 hidden sm:inline">•</span>
            <Button 
              variant="outline"
              className="w-full sm:w-auto bg-blue-600/80 border-blue-400/50 text-white hover:bg-blue-700/80 hover:text-white backdrop-blur-sm cursor-default transition-all duration-200"
            >
              <Star className="w-4 h-4 mr-2" />
              Reviews & Rankings Platform
            </Button>
          </div>

          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Reviews & Rankings Platform
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Monitor, Analyze, and Optimize Your Online Reputation
            </p>

            <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Centralize review management across 100+ platforms, analyze customer sentiment with AI, track search rankings, and respond intelligently to build a stronger online reputation.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('signup')}
              >
                <Star className="w-5 h-5 mr-2" />
                Start Review Management
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-2 border-blue-400/50 text-blue-100 hover:bg-blue-500/20 bg-white/10 backdrop-blur-sm px-8 py-4 h-auto"
                onClick={() => setCurrentPage('contact')}
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 text-blue-700 px-4 py-2">
              <Eye className="w-4 h-4 mr-2" />
              Why It Matters
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Your Online Reputation Drives Business Success
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                90% of consumers read online reviews before making a purchase decision, and search rankings directly impact your visibility and credibility.
              </p>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our Reviews & Rankings Platform helps you monitor, analyze, and optimize your online reputation across all major review platforms while tracking your search visibility and competitive position.
              </p>

              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Transform customer feedback into business growth with intelligent review management and reputation optimization.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Multi-Platform Monitoring</p>
                    <p className="text-gray-600">Track reviews across 100+ platforms from one dashboard</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">AI-Powered Analysis</p>
                    <p className="text-gray-600">Understand sentiment and customer emotions automatically</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Intelligent Response Generation</p>
                    <p className="text-gray-600">Generate professional review responses that match your brand voice</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Complete Reputation Management</h3>
                <p className="text-gray-600">Reviews, rankings, and reputation optimization in one platform</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <MessageSquare className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Review Monitoring</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Ranking Tracking</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">AI Analysis</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Sparkles className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Smart Responses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-700 px-4 py-2">
              <Layers className="w-4 h-4 mr-2" />
              Key Features – Explained in Detail
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Complete Reputation Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to monitor, analyze, and optimize your online reputation across all review platforms and search engines
            </p>
          </div>

          {/* Features Grid - 2 per Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.id} className="border border-gray-200 bg-white hover:border-blue-200 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{feature.title}</h3>
                      <p className="text-blue-600 font-medium">{feature.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-600">
                    <p className="text-blue-800 font-medium text-sm">
                      💡 {feature.benefit}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is It For Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-purple-100 text-purple-700 px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              Who Is It For?
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Built for Every Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From local businesses to enterprise brands, our platform serves diverse reputation management needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {personas.map((persona, index) => (
              <Card key={index} className="group border border-gray-200 hover:border-blue-200 bg-white transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className={`w-14 h-14 bg-gradient-to-r ${persona.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <persona.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {persona.role}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {persona.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Use Cases */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-black text-gray-900 mb-8">Common Use Cases</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {useCases.map((useCase, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-200">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm leading-relaxed">{useCase}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
            <Star className="w-4 h-4 mr-2" />
            Reviews & Rankings Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready to Optimize Your Online Reputation?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Join thousands of businesses using our platform to monitor reviews, track rankings, and build stronger online reputations that drive growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <Star className="w-5 h-5 mr-2" />
              Start Review Management
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Play className="w-5 h-5 mr-2" />
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}