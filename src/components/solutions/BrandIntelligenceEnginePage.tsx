import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Brain, 
  Search, 
  BarChart3, 
  Target, 
  Zap, 
  Database, 
  Globe, 
  TrendingUp, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Shield,
  Eye,
  Users,
  ArrowLeft,
  Play,
  Clock,
  Briefcase,
  Award,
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
  ExternalLink
} from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Footer } from '../Footer';

interface BrandIntelligenceEnginePageProps {
  setCurrentPage: (page: string) => void;
}

export function BrandIntelligenceEnginePage({ setCurrentPage }: BrandIntelligenceEnginePageProps) {
  
  const features = [
    {
      id: 'real-time-monitoring',
      icon: Activity,
      title: "Real-Time Brand Monitoring",
      subtitle: "24/7 Brand Surveillance",
      description: "Monitor mentions, sentiment, and engagement across social media, news, blogs, and review platforms in real-time with instant alerts and notifications.",
      highlights: [
        "Cross-platform mention tracking",
        "Sentiment analysis and scoring",
        "Real-time alert notifications",
        "Historical trend analysis",
        "Competitor mention monitoring"
      ],
      benefit: "Never miss important brand conversations and respond quickly to both opportunities and threats."
    },
    {
      id: 'competitive-intelligence',
      icon: Target,
      title: "Competitive Intelligence Analysis",
      subtitle: "Strategic Market Insights",
      description: "Track competitors' brand performance, marketing campaigns, product launches, and market positioning to identify opportunities and threats.",
      highlights: [
        "Competitor brand tracking",
        "Market share analysis",
        "Campaign performance monitoring",
        "Product launch detection",
        "Pricing strategy insights"
      ],
      benefit: "Stay ahead of competitors with actionable intelligence that informs strategic business decisions."
    },
    {
      id: 'sentiment-analytics',
      icon: Brain,
      title: "Advanced Sentiment Analytics",
      subtitle: "AI-Powered Emotion Detection",
      description: "Understand customer emotions and opinions using advanced NLP to analyze sentiment, emotion, and context across all brand mentions.",
      highlights: [
        "Multi-language sentiment analysis",
        "Emotion detection (joy, anger, fear, etc.)",
        "Context-aware interpretation",
        "Sentiment trend tracking",
        "Automated sentiment scoring"
      ],
      benefit: "Gain deep insights into how customers truly feel about your brand and products."
    },
    {
      id: 'brand-health-scoring',
      icon: BarChart3,
      title: "Brand Health Scoring & KPIs",
      subtitle: "Comprehensive Brand Metrics",
      description: "Track key brand health indicators including awareness, perception, loyalty, and advocacy with comprehensive scoring and benchmarking.",
      highlights: [
        "Multi-factor health scoring",
        "Industry benchmarking",
        "Historical performance tracking",
        "Custom KPI configuration",
        "Automated reporting"
      ],
      benefit: "Quantify brand performance and track progress against goals with clear, actionable metrics."
    },
    {
      id: 'market-intelligence',
      icon: Globe,
      title: "Market Intelligence & Trends",
      subtitle: "Industry Trend Analysis",
      description: "Identify emerging trends, market opportunities, and consumer behavior patterns within your industry and adjacent markets.",
      highlights: [
        "Trend identification and forecasting",
        "Market opportunity analysis",
        "Consumer behavior insights",
        "Industry report generation",
        "Predictive market modeling"
      ],
      benefit: "Anticipate market changes and capitalize on emerging opportunities before competitors."
    },
    {
      id: 'crisis-detection',
      icon: Shield,
      title: "Crisis Detection & Management",
      subtitle: "Proactive Risk Management",
      description: "Early warning system for potential brand crises with automated escalation, response recommendations, and crisis communication templates.",
      highlights: [
        "Early crisis warning alerts",
        "Automated escalation protocols",
        "Response recommendation engine",
        "Crisis communication templates",
        "Stakeholder notification system"
      ],
      benefit: "Protect your brand reputation with proactive crisis detection and rapid response capabilities."
    }
  ];

  const personas = [
    {
      role: "Brand Managers",
      description: "Monitor brand health and competitor activities across all channels",
      icon: Target,
      color: "from-blue-500 to-indigo-600"
    },
    {
      role: "Marketing Teams",
      description: "Track campaign performance and market sentiment in real-time",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600"
    },
    {
      role: "PR Professionals",
      description: "Manage brand reputation and respond quickly to potential issues",
      icon: Shield,
      color: "from-purple-500 to-violet-600"
    },
    {
      role: "C-Suite Executives",
      description: "Access strategic insights and brand performance dashboards",
      icon: Building2,
      color: "from-orange-500 to-red-600"  
    }
  ];

  const useCases = [
    "Monitor brand mentions and sentiment across all digital channels",
    "Track competitor activities and market positioning strategies",
    "Identify potential brand crises before they escalate",
    "Analyze customer feedback and improve product development", 
    "Measure brand campaign effectiveness and ROI"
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
              <Brain className="w-4 h-4 mr-2" />
              Brand Intelligence Engine
            </Button>
          </div>

          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Brand Intelligence Engine
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Advanced Brand Monitoring & Intelligence
            </p>

            <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Harness the power of AI to monitor your brand across all digital channels, track competitor activities, and gain actionable insights that drive strategic decision-making.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('signup')}
              >
                <Brain className="w-5 h-5 mr-2" />
                Start Brand Intelligence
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
              Brand Intelligence is Business Intelligence
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                In today's digital landscape, your brand is constantly being discussed, reviewed, and compared across countless platforms and channels.
              </p>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The Brand Intelligence Engine provides real-time monitoring, sentiment analysis, and competitive intelligence to help you understand how your brand is perceived, identify opportunities, and respond quickly to threats.
              </p>

              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                From crisis prevention to competitive advantage — transform brand monitoring into strategic intelligence.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Real-Time Monitoring</p>
                    <p className="text-gray-600">Track brand mentions and sentiment across all digital channels</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Competitive Intelligence</p>
                    <p className="text-gray-600">Gain insights into competitor strategies and market positioning</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Crisis Prevention</p>
                    <p className="text-gray-600">Detect potential issues before they become major problems</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Intelligent Brand Monitoring</h3>
                <p className="text-gray-600">AI-powered brand intelligence and analytics</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Activity className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Real-Time</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Competitive</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Crisis Detection</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Analytics</p>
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
              Advanced Brand Intelligence Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive monitoring, analysis, and intelligence tools to understand and protect your brand across all digital channels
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
              Built for Brand Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From brand managers to executives, our intelligence platform serves diverse professional needs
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
            <Brain className="w-4 h-4 mr-2" />
            Brand Intelligence Engine
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready to Transform Your Brand Intelligence?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Join leading brands using our intelligence platform to monitor, analyze, and protect their brand reputation across all digital channels.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <Brain className="w-5 h-5 mr-2" />
              Start Brand Intelligence
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}