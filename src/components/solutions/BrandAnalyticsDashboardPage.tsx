import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  Target,
  Zap,
  Calendar,
  Filter,
  Download,
  Share2,
  Settings,
  Bell,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  ArrowRight,
  CheckCircle,
  Star,
  Activity,
  PieChart,
  LineChart,
  FileText,
  Clock
} from "lucide-react";
import { Footer } from '../Footer';

interface BrandAnalyticsDashboardPageProps {
  setCurrentPage: (page: string) => void;
}

export function BrandAnalyticsDashboardPage({ setCurrentPage }: BrandAnalyticsDashboardPageProps) {

  const dashboardFeatures = [
    {
      title: "Real-Time Brand Monitoring",
      description: "Track brand mentions, sentiment, and engagement across all digital channels in real-time",
      icon: Activity,
      metrics: ["Live Updates", "Multi-Platform", "Instant Alerts"]
    },
    {
      title: "Competitive Intelligence",
      description: "Compare your brand performance against competitors with detailed analytics",
      icon: Target,
      metrics: ["Market Share", "Performance Gaps", "Opportunity Analysis"]
    },
    {
      title: "Customer Sentiment Analysis",
      description: "Understand customer feelings and opinions about your brand using AI-powered sentiment analysis",
      icon: Users,
      metrics: ["Sentiment Score", "Emotion Detection", "Trending Topics"]
    },
    {
      title: "Performance Metrics",
      description: "Comprehensive KPIs and metrics to measure brand health and growth",
      icon: TrendingUp,
      metrics: ["Growth Rate", "Engagement", "Reach Analysis"]
    },
    {
      title: "Custom Reporting",
      description: "Generate detailed reports with customizable charts, graphs, and insights",
      icon: BarChart3,
      metrics: ["Custom Charts", "Automated Reports", "Export Options"]
    },
    {
      title: "Multi-Device Analytics",
      description: "Track brand performance across desktop, mobile, and tablet devices",
      icon: Monitor,
      metrics: ["Device Breakdown", "Platform Analysis", "User Journey"]
    }
  ];

  const analyticsCapabilities = [
    {
      category: "Data Visualization",
      icon: PieChart,
      color: "bg-blue-500",
      items: [
        "Interactive Charts & Graphs",
        "Real-time Data Updates", 
        "Custom Dashboard Layouts",
        "Mobile-Responsive Design"
      ]
    },
    {
      category: "Reporting Tools",
      icon: FileText,
      color: "bg-green-500", 
      items: [
        "Automated Report Generation",
        "Scheduled Email Reports",
        "PDF & Excel Export",
        "White-label Reports"
      ]
    },
    {
      category: "Integration Hub",
      icon: Globe,
      color: "bg-purple-500",
      items: [
        "Google Analytics Integration",
        "Social Media APIs",
        "CRM System Sync",
        "Marketing Platform Connectors"
      ]
    }
  ];

  const comingSoonTimeline = [
    {
      quarter: "Q2 2026",
      title: "Beta Launch",
      description: "Limited beta access for enterprise customers",
      status: "In Progress"
    },
    {
      quarter: "Q3 2026", 
      title: "Public Release",
      description: "Full public launch with all core features",
      status: "Planned"
    },
    {
      quarter: "Q4 2026",
      title: "Advanced AI Features",
      description: "Predictive analytics and AI-powered insights",
      status: "Planned"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-16 lg:py-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          ></div>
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
              <BarChart3 className="w-4 h-4 mr-2" />
              Brand Comprehensive Analytics
            </Button>
          </div>

          <div className="text-center">
            {/* Coming Soon Badge */}
            <div className="flex justify-center mb-6">
              <Badge className="bg-orange-500/20 text-orange-200 border border-orange-400/30 px-6 py-2 text-lg">
                <Calendar className="w-4 h-4 mr-2" />
                Coming Soon - Q2 2026
              </Badge>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Brand Comprehensive Analytics
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Visualize your brand performance with advanced analytics and insights
            </p>

            <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Transform raw brand data into actionable insights with our comprehensive analytics dashboard featuring real-time monitoring, competitive intelligence, and custom reporting tools.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('contact')}
              >
                <Bell className="w-5 h-5 mr-2" />
                Get Early Access
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-2 border-blue-400/50 text-blue-100 hover:bg-blue-500/20 bg-white/10 backdrop-blur-sm px-8 py-4 h-auto"
                onClick={() => setCurrentPage('contact')}
              >
                <Eye className="w-5 h-5 mr-2" />
                View Preview
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-blue-100 text-blue-700 px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              Development Timeline
            </Badge>
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              Launch Roadmap
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Track our progress as we build the most comprehensive brand analytics platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {comingSoonTimeline.map((phase, index) => (
              <Card key={phase.quarter} className={`border-2 ${index === 0 ? 'border-blue-200 bg-blue-50' : 'border-gray-200'} transition-all duration-300`}>
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${index === 0 ? 'bg-blue-500' : 'bg-gray-300'} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <Calendar className={`w-8 h-8 ${index === 0 ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  
                  <div className="mb-4">
                    <Badge className={`${index === 0 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'} mb-2`}>
                      {phase.quarter}
                    </Badge>
                    <h3 className="text-xl font-black text-gray-900 mb-2">
                      {phase.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {phase.description}
                  </p>

                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    phase.status === 'In Progress' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {phase.status === 'In Progress' ? (
                      <Activity className="w-4 h-4" />
                    ) : (
                      <Clock className="w-4 h-4" />
                    )}
                    {phase.status}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Features Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-700 px-4 py-2">
              <BarChart3 className="w-4 h-4 mr-2" />
              Features Preview
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
              Powerful Analytics at Your Fingertips
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get a sneak peek at the advanced features coming to Brand Comprehensive Analytics
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dashboardFeatures.map((feature, index) => (
              <Card key={feature.title} className="border border-gray-200 hover:border-blue-200 transition-all duration-300 bg-white hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-black text-gray-900 mb-4 text-center">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 text-center leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="space-y-2">
                    {feature.metrics.map((metric, metricIndex) => (
                      <div key={metric} className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg py-2 px-3">
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                        {metric}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Capabilities */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-purple-100 text-purple-700 px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Core Capabilities
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
              Built for Enterprise Analytics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional-grade analytics tools designed for modern brand management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {analyticsCapabilities.map((capability, index) => (
              <Card key={capability.category} className="border-2 border-gray-200 bg-white">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${capability.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <capability.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-gray-900 mb-6 text-center">
                    {capability.category}
                  </h3>
                  
                  <div className="space-y-3">
                    {capability.items.map((item, itemIndex) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section - Same design as SolutionsPage */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white overflow-hidden">
        {/* Animated Background Elements - Same as SolutionsPage Final CTA */}
        <div className="absolute inset-0 pointer-events-none">
        </div>

        {/* Grid Pattern Overlay - Same as SolutionsPage Final CTA */}
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Advanced Analytics Coming Soon
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready for Next-Level Brand Analytics?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Join our early access program for Brand Comprehensive Analytics launching Q2 2026. Be among the first to experience advanced brand intelligence dashboards and reporting tools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <Bell className="w-5 h-5 mr-2" />
              Get Early Access
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('pricing')}
              className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Star className="w-5 h-5 mr-2" />
              View Pricing
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Eye className="w-5 h-5 mr-2" />
              Preview Dashboard
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}