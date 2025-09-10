import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Package, 
  Upload, 
  Download, 
  Code, 
  Globe, 
  Figma, 
  Palette, 
  FileText, 
  Star, 
  CheckCircle, 
  ArrowRight, 
  Zap, 
  Shield,
  Eye,
  Users,
  Target,
  BarChart3,
  Link as LinkIcon,
  ArrowLeft,
  Search,
  Folder,
  Cloud,
  Settings,
  Sparkles,
  Brain,
  Gauge,
  ExternalLink,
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
  Bot,
  Layers
} from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Footer } from '../Footer';

interface BrandAssetManagementHubPageProps {
  setCurrentPage: (page: string) => void;
}

export function BrandAssetManagementHubPage({ setCurrentPage }: BrandAssetManagementHubPageProps) {
  
  const features = [
    {
      id: 'auto-fetch',
      icon: Search,
      title: "Logo & Color Palette Auto-Fetch via Domain",
      subtitle: "Automated Asset Discovery",
      description: "Simply enter your brand's domain and our system will automatically extract primary & secondary logos, dominant color palette, and brand fonts (if embedded or referenced).",
      highlights: [
        "Automated logo detection and extraction",
        "Color palette analysis from brand sites",
        "Font identification and cataloging",
        "Metadata extraction and organization",
        "Brand consistency verification"
      ],
      benefit: "Speeds up onboarding and ensures instant brand consistency from Day 1"
    },
    {
      id: 'manual-uploads',
      icon: Upload,
      title: "Manual Uploads for Fonts, PDFs, Images, Guidelines",
      subtitle: "Complete Asset Control",
      description: "Let brand teams upload fonts (TTF, OTF, WOFF), PDFs (brand books, pitch decks, legal docs), SVGs, PNGs, JPGs, typography specs, and UI assets.",
      highlights: [
        "Multi-format file support (TTF, OTF, WOFF)",
        "PDF brand book management",
        "High-resolution image storage",
        "Typography specification uploads",
        "Version control and history tracking"
      ],
      benefit: "Keeps everything in one place — easy to update, access, and share. Version control and usage analytics supported."
    },
    {
      id: 'public-brand-kits',
      icon: Globe,
      title: "Public Brand Kits with Vanity URLs or Subdomains",
      subtitle: "Professional Brand Distribution",
      description: "Generate public-facing brand pages with your brand's logo, color codes, fonts, guidelines, download buttons, usage instructions, and optional custom domain.",
      highlights: [
        "Custom domain and subdomain support",
        "Professional brand page generation",
        "Download buttons and usage guidelines",
        "Access control and permissions",
        "Analytics and download tracking"
      ],
      benefit: "Makes it easy for partners, media, or internal teams to find and use the right brand assets — no more email chains or outdated decks."
    },
    {
      id: 'multi-format',
      icon: Figma,
      title: "Figma, Sketch, PNG, SVG, and PDF Downloads",
      subtitle: "Designer-Ready Formats",
      description: "Converts and organizes uploaded assets into designer-friendly formats like Figma link exports, Sketch templates, optimized SVGs, ready-to-use PNGs, and brand books as PDFs.",
      highlights: [
        "Figma link exports and integration",
        "Sketch template generation",
        "Optimized SVG conversion",
        "Multiple PNG size variants",
        "Professional PDF compilation"
      ],
      benefit: "Provides instant access to production-ready files, reducing back-and-forth between teams."
    },
    {
      id: 'cdn-delivery',
      icon: Cloud,
      title: "CDN Delivery for Real-Time Asset Use",
      subtitle: "Global Asset Distribution",
      description: "Assets are automatically hosted on a secure CDN with public access URLs for embedding in websites and apps, email templates, and sales and marketing portals.",
      highlights: [
        "Global CDN hosting and delivery",
        "Public access URLs for embedding",
        "Performance monitoring and analytics",
        "Automatic optimization and compression",
        "99.9% uptime guarantee"
      ],
      benefit: "Ensures fast, global access to your assets with uptime, versioning, and performance monitoring."
    },
    {
      id: 'developer-api',
      icon: Code,
      title: "Developer-Friendly Brand Asset API",
      subtitle: "API-First Architecture",
      description: "Provides RESTful access to key brand assets via GET /logos, GET /colors, GET /fonts, GET /assets, and GET /brand-kits endpoints.",
      highlights: [
        "RESTful API endpoints for all assets",
        "API key management and quotas",
        "Comprehensive developer documentation",
        "Webhook support for real-time updates",
        "SDK availability for popular frameworks"
      ],
      benefit: "Enables seamless integration into websites, apps, onboarding tools, and marketing workflows. APIs are secured with keys and usage quotas."
    }
  ];

  const personas = [
    {
      role: "Brand Managers",
      description: "Ensure consistency across campaigns and partner usage",
      icon: Target,
      color: "from-blue-500 to-indigo-600"
    },
    {
      role: "Designers",
      description: "Access organized, downloadable brand kits with flexible formats",
      icon: Palette,
      color: "from-green-500 to-emerald-600"
    },
    {
      role: "Developers",
      description: "Pull brand assets directly into websites, apps, and style guides",
      icon: Code,
      color: "from-purple-500 to-violet-600"
    },
    {
      role: "Agencies",
      description: "Share approved assets with clients and external partners",
      icon: Users,
      color: "from-orange-500 to-red-600"  
    },
    {
      role: "Marketing Teams",
      description: "Maintain brand consistency across all marketing channels",
      icon: Building2,
      color: "from-cyan-500 to-blue-600"
    }
  ];

  const useCases = [
    "Centralize all brand assets for easy team access and distribution",
    "Create professional brand kits for media and partner usage",
    "Integrate brand assets directly into websites and applications via API",
    "Maintain brand consistency across multiple marketing campaigns", 
    "Streamline onboarding for new team members and external partners"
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
              <Package className="w-4 h-4 mr-2" />
              Brand Asset Management Hub
            </Button>
          </div>

          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Brand Asset Management Hub
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Centralize. Organize. Distribute.
            </p>

            <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Deliver your brand consistently with one unified hub for logos, colors, fonts, guidelines, and developer access — built for scale, speed, and simplicity.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('signup')}
              >
                <Package className="w-5 h-5 mr-2" />
                Start Managing Assets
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
              Your Brand Identity is Critical
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Your brand identity is more than a logo — it's a collection of critical assets that drive recognition, trust, and consistency.
              </p>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The Brand Asset Management Hub provides a central place for brands to upload, auto-fetch, organize, and share these assets across teams, partners, and platforms — with API-first access, live CDN delivery, and custom public brand kits.
              </p>

              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                From automated asset discovery to global CDN distribution — we make brand consistency effortless at scale.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Automated Asset Management</p>
                    <p className="text-gray-600">Auto-fetch logos and brand elements from your website instantly</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">API-First Distribution</p>
                    <p className="text-gray-600">Integrate brand assets directly into websites, apps, and workflows</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Global CDN Delivery</p>
                    <p className="text-gray-600">Ensure fast, reliable access to your brand assets worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Package className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Complete Asset Hub</h3>
                <p className="text-gray-600">Centralized brand asset management and distribution</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Search className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Auto-Fetch</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Cloud className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">CDN Delivery</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Code className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Developer API</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Globe className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-900 text-sm">Public Kits</p>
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
              Complete Asset Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage, organize, and distribute your brand assets across every channel and touchpoint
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
              Built for Every Brand Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're managing assets internally or distributing to partners, our platform serves diverse professional needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
            <Package className="w-4 h-4 mr-2" />
            Brand Asset Management Hub
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready to Centralize Your Brand Assets?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Join thousands of brands using our platform to organize, distribute, and maintain consistency across all their brand assets and touchpoints.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <Package className="w-5 h-5 mr-2" />
              Start Managing Assets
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