import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Bot, 
  Brain, 
  Sparkles,
  Target,
  Search,
  Tag,
  Globe,
  BarChart3,
  RefreshCw,
  CheckCircle, 
  Star, 
  ArrowRight, 
  Zap, 
  Shield,
  Eye,
  Users,
  ArrowLeft,
  Play,
  TrendingUp,
  Clock,
  Briefcase,
  Award,
  Building2,
  LineChart,
  Filter,
  Activity,
  Database,
  Share2,
  Layers,
  Code,
  Palette,
  FileText,
  Settings,
  ExternalLink
} from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Footer } from '../Footer';

interface AIPoweredBrandAssistantPageProps {
  setCurrentPage: (page: string) => void;
}

export function AIPoweredBrandAssistantPage({ setCurrentPage }: AIPoweredBrandAssistantPageProps) {
  
  const features = [
    {
      id: 'ai-descriptions',
      icon: Brain,
      title: "AI-Generated Brand Descriptions",
      subtitle: "Intelligent Content Creation",
      description: "Uses your brand name, domain, and online presence to automatically write a short, engaging summary that captures your brand's essence and value proposition.",
      highlights: [
        "Automated content generation from brand data",
        "Professional tone and messaging consistency", 
        "Multiple description variants for different uses",
        "SEO-optimized copy creation",
        "Brand voice analysis and adaptation"
      ],
      benefit: "Saves hours of copywriting while ensuring every brand has a clear and professional introduction."
    },
    {
      id: 'auto-categorization',
      icon: Tag,
      title: "Auto-Categorization (Industry, Sub-sector, Geography)",
      subtitle: "Intelligent Brand Classification",
      description: "Automatically classifies each brand into its correct industry, sector, and region using AI classifiers and training data for precise brand positioning.",
      highlights: [
        "Industry and sector classification accuracy",
        "Geographic region identification",
        "Sub-category and niche detection",
        "Competitive landscape mapping",
        "Market positioning analysis"
      ],
      benefit: "Enables structured search, relevant filtering, and targeted exposure across the platform."
    },
    {
      id: 'seo-metadata',
      icon: Search,
      title: "SEO Metadata Generator (Title, Description, OG Tags)",
      subtitle: "Complete SEO Optimization",
      description: "Automatically generates meta titles & descriptions, Open Graph tags for social media previews, and alt text for logos/images to boost search visibility.",
      highlights: [
        "Meta title and description generation",
        "Open Graph social media tags",
        "Twitter Card optimization",
        "Alt text for images and logos",
        "Schema markup suggestions"
      ],
      benefit: "Boosts SEO visibility and helps with consistent presentation on external platforms."
    },
    {
      id: 'keyword-assistant',
      icon: Target,
      title: "Keyword Assistant for Discoverability",
      subtitle: "Strategic SEO Keywords",
      description: "Suggests relevant SEO keywords and long-tail phrases based on brand content and industry benchmarks to maximize search visibility.",
      highlights: [
        "Industry-specific keyword research",
        "Long-tail phrase identification",
        "Search volume and competition analysis",
        "Semantic keyword clustering",
        "Content gap identification"
      ],
      benefit: "Increases the chances of the brand showing up in search and suggestion tools on RIVO9 and beyond."
    },
    {
      id: 'tone-analyzer',
      icon: Activity,
      title: "Brand Tone Analyzer Based on Public Content",
      subtitle: "Brand Voice Intelligence",
      description: "Scans public brand copy (website, tagline, social bios) and determines tone characteristics like Friendly, Professional, Bold, Innovative, etc.",
      highlights: [
        "Website content tone analysis",
        "Social media voice detection",
        "Brand personality mapping",
        "Communication style assessment",
        "Tone consistency scoring"
      ],
      benefit: "Gives users insight into how a brand communicates, aiding compatibility decisions."
    },
    {
      id: 'health-score',
      icon: BarChart3,
      title: "Brand Health Score",
      subtitle: "Comprehensive Brand Assessment",
      description: "Aggregates various visibility, completeness, and sentiment metrics into a single score (0-100) for quick brand evaluation.",
      highlights: [
        "Multi-factor scoring algorithm",
        "Visibility and reach metrics",
        "Content completeness assessment",
        "Sentiment analysis integration",
        "Historical score tracking"
      ],
      benefit: "Quickly tells how 'complete' and well-presented a brand is across the internet."
    },
    {
      id: 'multilingual',
      icon: Globe,
      title: "Multilingual Summaries",
      subtitle: "Global Reach Optimization",
      description: "Generates brand summaries in multiple languages (e.g., Spanish, French, Hindi) based on your locale settings for global accessibility.",
      highlights: [
        "Multi-language content generation",
        "Cultural adaptation and localization",
        "Regional market targeting",
        "Global accessibility compliance",
        "Language-specific SEO optimization"
      ],
      benefit: "Improves reach and accessibility for global users and audiences."
    },
    {
      id: 'auto-update',
      icon: RefreshCw,
      title: "Auto-Update from Site Changes",
      subtitle: "Dynamic Content Synchronization",
      description: "Re-scans brand domains periodically to detect new metadata, design changes, and content updates, keeping profiles fresh automatically.",
      highlights: [
        "Automated content monitoring",
        "Real-time change detection",
        "Metadata synchronization",
        "Content freshness tracking",
        "Update notification system"
      ],
      benefit: "Keeps profiles fresh without manual intervention."
    },
    {
      id: 'usp-tags',
      icon: Sparkles,
      title: "USP and AI-Generated Brand Tags",
      subtitle: "Unique Value Proposition Mining",
      description: "Identifies and suggests key unique selling propositions (USPs) and taglines using NLP to help brands stand out in the marketplace.",
      highlights: [
        "USP extraction from content",
        "Competitive advantage identification",
        "Brand differentiation analysis",
        "Tagline generation and optimization",
        "Value proposition refinement"
      ],
      benefit: "Helps brands differentiate themselves and get discovered via tag-based search or filters."
    },
    {
      id: 'metadata-checker',
      icon: CheckCircle,
      title: "Metadata Completeness Checker with Fix Suggestions",
      subtitle: "Optimization Recommendations",
      description: "Audits brand metadata for gaps like missing logo, favicon, title, incomplete social profiles, and outdated descriptions with actionable fixes.",
      highlights: [
        "Comprehensive metadata auditing",
        "Missing element identification",
        "Social profile completeness check",
        "SEO optimization recommendations",
        "Step-by-step fix guidance"
      ],
      benefit: "Shows what's missing and recommends fixes — ensuring every brand profile is 100% optimized."
    }
  ];

  const personas = [
    {
      role: "Startups & SMBs",
      description: "Instant brand setup without hiring a content team",
      icon: Building2,
      color: "from-blue-500 to-indigo-600"
    },
    {
      role: "SEO Teams",
      description: "Clean metadata, keyword recommendations, and scoring",
      icon: Search,
      color: "from-green-500 to-emerald-600"
    },
    {
      role: "Brand Managers",
      description: "Maintain consistency across all listings and updates",
      icon: Target,
      color: "from-purple-500 to-violet-600"
    },
    {
      role: "Developers",
      description: "API endpoints for metadata generation and summaries",
      icon: Code,
      color: "from-orange-500 to-red-600"  
    }
  ];

  const useCases = [
    "Automate brand profile creation for new businesses and products",
    "Generate SEO-optimized content for brand directories and listings",
    "Maintain consistent brand messaging across multiple platforms", 
    "Create multilingual brand content for global market expansion",
    "Monitor and update brand information automatically across channels"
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
              <Bot className="w-4 h-4 mr-2" />
              AI-Powered Brand Assistant
            </Button>
          </div>

          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              AI-Powered Brand Assistant
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Smarter Branding Starts Here
            </p>

            <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Say goodbye to manual data entry. Say hello to intelligent automation. The AI-Powered Brand Assistant helps you generate, structure, and optimize brand profiles in seconds — making your brand more discoverable, consistent, and ready for the spotlight.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('signup')}
              >
                <Bot className="w-5 h-5 mr-2" />
                Use the AI Brand Assistant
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
              Manual Branding is Time-Consuming & Inconsistent
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Creating compelling brand content, optimizing for SEO, and maintaining consistency across platforms traditionally requires extensive manual work and specialized expertise.
              </p>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our AI-Powered Brand Assistant automates the entire process — from generating professional descriptions to optimizing metadata for search engines, ensuring every brand profile is complete, consistent, and compelling.
              </p>

              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                From startup founders to global brand managers — we make professional brand building accessible to everyone.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Intelligent Content Generation</p>
                    <p className="text-gray-600">Create professional brand descriptions and metadata in seconds</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">SEO Optimization</p>
                    <p className="text-gray-600">Automatically generate search-optimized content and metadata</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Global Accessibility</p>
                    <p className="text-gray-600">Multilingual content generation for worldwide reach</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Automated Brand Intelligence</h3>
                <p className="text-gray-600">AI-powered content generation and optimization</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Brain className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">AI Content</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Search className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">SEO Metadata</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Globe className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Multilingual</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <RefreshCw className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Auto-Update</p>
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
              Complete AI-Powered Brand Automation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every tool you need to automate brand content creation, optimization, and maintenance across all digital channels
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
              Built for Every Brand Professional
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're a startup founder or managing enterprise brands, our AI assistant serves diverse professional needs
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
            <Bot className="w-4 h-4 mr-2" />
            AI-Powered Brand Assistant
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready to Automate Your Brand Building?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Join thousands of businesses using AI to create professional brand profiles, generate SEO-optimized content, and maintain consistent messaging across all platforms.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <Bot className="w-5 h-5 mr-2" />
              Start Using AI Assistant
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