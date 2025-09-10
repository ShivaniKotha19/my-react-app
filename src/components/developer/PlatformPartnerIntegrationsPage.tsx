import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Zap, 
  Palette,
  Globe,
  MessageSquare,
  Database,
  Settings,
  Webhook,
  Cloud,
  Star,
  Code,
  Building2,
  Target,
  Users,
  CheckCircle, 
  ArrowRight, 
  Shield,
  Eye,
  ArrowLeft,
  Play,
  TrendingUp,
  Clock,
  Briefcase,
  Award,
  LineChart,
  Filter,
  Activity,
  Share2,
  Bot,
  Layers,
  FileText,
  ExternalLink,
  Brain,
  Search,
  Figma,
  Slack,
  Link as LinkIcon,
  BarChart3,
  Sparkles,
  Monitor,
  Smartphone,
  Tablet,
  Plus,
  Minus,
  ArrowUpRight,
  GitBranch,
  Network,
  Cpu,
  HardDrive,
  Wifi,
  Download,
  Upload,
  Boxes,
  Grid3X3,
  Workflow
} from "lucide-react";
import { Footer } from '../Footer';

interface PlatformPartnerIntegrationsPageProps {
  setCurrentPage: (page: string) => void;
}

export function PlatformPartnerIntegrationsPage({ setCurrentPage }: PlatformPartnerIntegrationsPageProps) {

  const integrationFlow = [
    {
      step: 1,
      title: "Connect",
      description: "Choose your platform and authenticate",
      icon: LinkIcon,
      connections: ["API Key", "OAuth", "Webhook"]
    },
    {
      step: 2,
      title: "Configure", 
      description: "Select data sources and sync preferences",
      icon: Settings,
      connections: ["Brand Data", "Assets", "Reviews"]
    },
    {
      step: 3,
      title: "Sync",
      description: "Real-time data flows to your tools",
      icon: Zap,
      connections: ["Live Updates", "Automation", "Notifications"]
    },
    {
      step: 4,
      title: "Scale",
      description: "Expand across your entire workflow",
      icon: TrendingUp,
      connections: ["Team Access", "Bulk Operations", "Enterprise"]
    }
  ];

  const platforms = [
    {
      category: "Design Tools",
      color: "from-purple-500 to-pink-500",
      icon: Palette,
      tools: [
        { name: "Figma", icon: "🎨", status: "Live", users: "2.1M+" },
        { name: "Canva", icon: "📐", status: "Live", users: "1.8M+" },
        { name: "Webflow", icon: "🌐", status: "Live", users: "890K+" },
        { name: "Adobe XD", icon: "✨", status: "Beta", users: "Coming Soon" }
      ]
    },
    {
      category: "Collaboration",
      color: "from-blue-500 to-cyan-500", 
      icon: Users,
      tools: [
        { name: "Slack", icon: "💬", status: "Live", users: "3.2M+" },
        { name: "Notion", icon: "📋", status: "Live", users: "1.5M+" },
        { name: "Airtable", icon: "📊", status: "Live", users: "920K+" },
        { name: "Teams", icon: "🎯", status: "Beta", users: "Coming Soon" }
      ]
    },
    {
      category: "Automation",
      color: "from-green-500 to-emerald-500",
      icon: Zap,
      tools: [
        { name: "Zapier", icon: "⚡", status: "Live", users: "2.8M+" },
        { name: "Make.com", icon: "🔗", status: "Live", users: "750K+" },
        { name: "GitHub", icon: "🐙", status: "Live", users: "1.1M+" },
        { name: "Webhooks", icon: "🔌", status: "Live", users: "Active" }
      ]
    },
    {
      category: "Development",
      color: "from-orange-500 to-red-500",
      icon: Code,
      tools: [
        { name: "REST API", icon: "🚀", status: "Live", users: "Open" },
        { name: "GraphQL", icon: "⚡", status: "Live", users: "Open" },
        { name: "SDKs", icon: "📦", status: "Live", users: "8 Languages" },
        { name: "CLI Tools", icon: "⌨️", status: "Beta", users: "Preview" }
      ]
    }
  ];

  const architectureDiagram = [
    {
      layer: "Applications",
      items: ["Figma", "Slack", "Notion", "Canva", "Your App"],
      color: "bg-blue-100 text-blue-800"
    },
    {
      layer: "Integration Layer", 
      items: ["REST API", "GraphQL", "Webhooks", "SDKs"],
      color: "bg-green-100 text-green-800"
    },
    {
      layer: "RIVO9 Core",
      items: ["Brand Engine", "Asset Manager", "Intelligence Hub"],
      color: "bg-purple-100 text-purple-800"
    },
    {
      layer: "Data Sources",
      items: ["Brand Database", "Asset Library", "Review Systems"],
      color: "bg-orange-100 text-orange-800"
    }
  ];

  const featureShowcase = [
    {
      title: "Visual Brand Kit Sync",
      description: "Automatically sync brand colors, logos, and typography across design tools",
      demo: {
        input: "Brand Update",
        process: "AI Processing", 
        output: "Live Sync"
      },
      tools: ["Figma", "Canva", "Webflow"],
      metrics: ["99.9% Uptime", "< 2s Sync", "Real-time"]
    },
    {
      title: "Smart Workflow Automation",
      description: "Trigger actions based on brand events and changes",
      demo: {
        input: "Brand Event",
        process: "Rule Engine",
        output: "Auto Action"  
      },
      tools: ["Zapier", "Slack", "Teams"],
      metrics: ["50+ Triggers", "Custom Rules", "No Code"]
    },
    {
      title: "Developer-First APIs",
      description: "Comprehensive APIs with detailed documentation and SDKs",
      demo: {
        input: "API Call",
        process: "Validation",
        output: "JSON Response"
      },
      tools: ["REST", "GraphQL", "SDKs"],
      metrics: ["8 Languages", "OpenAPI", "Rate Limits"]
    }
  ];



  const useCaseGrid = [
    {
      title: "Design Workflow",
      scenario: "Designer needs latest brand assets",
      solution: "Auto-sync to Figma libraries",
      benefit: "Always current assets",
      icon: Palette,
      color: "bg-purple-50 border-purple-200"
    },
    {
      title: "Marketing Campaign",
      scenario: "Campaign needs brand compliance",
      solution: "Real-time brand validation",
      benefit: "100% brand consistency",
      icon: Target,
      color: "bg-blue-50 border-blue-200"
    },
    {
      title: "Developer Integration",
      scenario: "App needs brand intelligence",
      solution: "REST API with real-time data",
      benefit: "Live brand insights",
      icon: Code,
      color: "bg-green-50 border-green-200"
    },
    {
      title: "Team Collaboration",
      scenario: "Team needs brand updates",
      solution: "Slack notifications & sharing",
      benefit: "Instant team alignment",
      icon: Users,
      color: "bg-orange-50 border-orange-200"
    },
    {
      title: "Asset Management",
      scenario: "Multiple teams need assets",
      solution: "CDN with global distribution",
      benefit: "Fast worldwide access",
      icon: Database,
      color: "bg-pink-50 border-pink-200"
    },
    {
      title: "Workflow Automation",
      scenario: "Manual processes slow teams",
      solution: "Zapier triggers & actions",
      benefit: "Zero manual work",
      icon: Workflow,
      color: "bg-indigo-50 border-indigo-200"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-slate-800 text-white py-16 lg:py-24 overflow-hidden">
        {/* Background Elements - Developer API Docs Style */}
        <div className="absolute inset-0">
          {/* Base gradient blobs - responsive positioning */}
          <div className="absolute top-16 sm:top-24 md:top-32 left-8 sm:left-16 md:left-32 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute top-8 sm:top-12 md:top-20 right-8 sm:right-16 md:right-32 w-40 sm:w-60 md:w-80 h-40 sm:h-60 md:h-80 bg-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-16 sm:left-32 md:left-64 w-48 sm:w-72 md:w-96 h-24 sm:h-36 md:h-48 bg-pink-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-8 sm:bottom-12 md:bottom-20 right-16 sm:right-32 md:right-64 w-24 sm:w-36 md:w-48 h-24 sm:h-36 md:h-48 bg-indigo-400/20 rounded-full blur-3xl"></div>
          
          {/* Tech Grid pattern - lighter opacity */}
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          ></div>
          
          {/* Animated tech elements - responsive sizing */}
          <div className="absolute top-12 sm:top-16 md:top-20 left-8 sm:left-12 md:left-20 w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 border border-blue-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-16 sm:top-24 md:top-32 right-8 sm:right-16 md:right-24 w-12 sm:w-18 md:w-24 h-12 sm:h-18 md:h-24 border border-cyan-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-20 sm:bottom-30 md:bottom-40 left-1/4 w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 rounded-full blur-sm"></div>

          
          {/* Geometric shapes - responsive sizing */}
          <div className="absolute top-2/3 right-8 sm:right-12 md:right-20 w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 bg-purple-400/20 rounded-full animate-pulse"></div>
          
          {/* Subtle decorative elements - responsive positioning */}
          <div className="absolute top-1/2 right-6 sm:right-8 md:right-12 w-3 sm:w-4 md:w-6 h-3 sm:h-4 md:h-6 bg-blue-500/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-4 sm:left-6 md:left-8 w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 bg-purple-500/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/4 right-1/3 w-3 sm:w-4 md:w-5 h-3 sm:h-4 md:h-5 bg-pink-500/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
          
          {/* Integration-specific floating elements - hidden on mobile for clarity */}
          <div className="hidden sm:block absolute top-1/4 left-1/2 text-blue-400/40 font-mono text-xs sm:text-sm transform -translate-x-1/2 animate-float">{'{ "platform": "zapier" }'}</div>
          <div className="hidden md:block absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>webhook://</div>
          <div className="hidden sm:block absolute top-1/3 left-1/4 text-blue-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>sync.connect</div>
          <div className="hidden md:block absolute bottom-1/4 left-1/2 text-blue-500/40 font-mono text-xs sm:text-sm animate-float" style={{ animationDelay: '3s' }}>OAuth 2.0</div>
          <div className="hidden lg:block absolute top-1/2 left-1/3 text-cyan-400/40 font-mono text-xs animate-float" style={{ animationDelay: '4s' }}>REST API</div>
          
          {/* Integration-specific elements - responsive positioning */}
          <div className="hidden sm:block absolute top-4 sm:top-6 md:top-10 right-4 sm:right-6 md:right-10 text-blue-400/20 font-mono text-xs leading-none animate-pulse">
            Figma<br/>Slack<br/>Zapier<br/>GitHub
          </div>
          <div className="hidden sm:block absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 text-green-400/20 font-mono text-xs leading-none animate-pulse" style={{ animationDelay: '2s' }}>
            Live<br/>Sync<br/>Auto<br/>Scale
          </div>
          
          {/* Terminal cursor blink effect - responsive sizing */}
          <div className="hidden md:block absolute top-20 sm:top-30 md:top-40 right-1/2 w-1 sm:w-1.5 md:w-2 h-2 sm:h-3 md:h-4 bg-blue-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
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
              <LinkIcon className="w-4 h-4 mr-2" />
              Platform & Partner Integrations
            </Button>
          </div>

          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Platform & Partner Integrations
            </h1>
            
            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-purple-100 max-w-4xl mx-auto mb-10 leading-relaxed">
              Plug into your favorite tools. Expand your workflows.
            </p>

            <p className="text-xl text-purple-200 max-w-4xl mx-auto mb-12 leading-relaxed">
              Seamlessly integrate RIVO9 with the design, productivity, and automation tools your team already relies on — making brand data accessible anywhere you work.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white px-8 py-4 h-auto"
                onClick={() => setCurrentPage('signup')}
              >
                <LinkIcon className="w-5 h-5 mr-2" />
                View Integrations
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-2 border-purple-400/50 text-purple-100 hover:bg-purple-500/20 bg-white/10 backdrop-blur-sm px-8 py-4 h-auto"
                onClick={() => setCurrentPage('contact')}
              >
                <Play className="w-5 h-5 mr-2" />
                Request Integration
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How Integration Works - Visual Flow */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-blue-100 text-blue-700 px-4 py-2">
              <Workflow className="w-4 h-4 mr-2" />
              How It Works
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Simple Integration Flow
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect RIVO9 to your tools in minutes with our streamlined process
            </p>
          </div>

          {/* Visual Flow Chart */}
          <div className="relative">
            <div className="grid md:grid-cols-4 gap-8">
              {integrationFlow.map((step, index) => (
                <div key={step.step} className="relative">
                  {/* Connection Line */}
                  {index < integrationFlow.length - 1 && (
                    <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-300 to-blue-400 z-10">
                      <ArrowRight className="absolute -right-2 -top-2 w-4 h-4 text-blue-400" />
                    </div>
                  )}
                  
                  <Card className="border-2 border-blue-100 bg-white hover:border-blue-300 transition-all duration-300 relative overflow-hidden">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
                        <step.icon className="w-10 h-10 text-white" />
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-sm">
                          {step.step}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-black text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6">
                        {step.description}
                      </p>

                      <div className="space-y-2">
                        {step.connections.map((connection, idx) => (
                          <div key={idx} className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg py-2 px-3">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            {connection}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Ecosystem */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-700 px-4 py-2">
              <Grid3X3 className="w-4 h-4 mr-2" />
              Platform Ecosystem
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              50+ Platform Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect RIVO9 to the tools your team uses every day
            </p>
          </div>

          <div className="space-y-12">
            {platforms.map((platform, index) => (
              <div key={platform.category} className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${platform.color} rounded-2xl flex items-center justify-center`}>
                    <platform.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">{platform.category}</h3>
                    <p className="text-gray-600">Professional integrations with seamless workflows</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                  {platform.tools.map((tool, toolIndex) => (
                    <Card key={tool.name} className="border border-gray-200 hover:border-blue-200 transition-all duration-300 bg-gray-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-2xl">{tool.icon}</span>
                          <div>
                            <h4 className="font-bold text-gray-900">{tool.name}</h4>
                            <Badge className={`text-xs ${
                              tool.status === 'Live' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {tool.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="text-center p-3 bg-white rounded-lg">
                          <div className="text-lg font-black text-gray-900">{tool.users}</div>
                          <div className="text-xs text-gray-600">Active Users</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
        {/* Background Pattern Elements from LandingPage ForDevelopersSection */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Animated Background Elements */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

        {/* Developer-specific additions */}
        <div className="absolute inset-0">
          {/* Floating code snippets */}
          <div className="absolute top-1/4 left-1/2 text-blue-400/40 font-mono text-sm transform -translate-x-1/2 animate-float">{'{ "api": "rivo9" }'}</div>
          <div className="absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>console.log("success")</div>
          <div className="absolute top-1/3 left-1/4 text-blue-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>HTTP/200</div>
          <div className="absolute bottom-1/4 left-1/2 text-blue-500/40 font-mono text-sm animate-float" style={{ animationDelay: '3s' }}>fetch()</div>
          
          {/* Terminal cursor blink effect */}
          <div className="absolute top-40 right-1/2 w-2 h-4 bg-blue-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 border border-white/20 text-white px-4 py-2">
              <Network className="w-4 h-4 mr-2" />
              Technical Architecture
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Enterprise-Grade Integration Layer
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Built for scale, security, and reliability with modern architecture patterns
            </p>
          </div>

          <div className="bg-gray-800/60 border border-gray-700/50 rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-6">
                {architectureDiagram.map((layer, index) => (
                  <div key={layer.layer} className="relative">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="md:w-48 text-right">
                        <h3 className="font-black text-white text-lg">{layer.layer}</h3>
                      </div>
                      
                      <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                        {layer.items.map((item, itemIndex) => (
                          <div key={item} className={`${layer.color.replace('bg-blue-100 text-blue-800', 'bg-blue-600/20 text-blue-300 border border-blue-500/30').replace('bg-green-100 text-green-800', 'bg-green-600/20 text-green-300 border border-green-500/30').replace('bg-purple-100 text-purple-800', 'bg-purple-600/20 text-purple-300 border border-purple-500/30').replace('bg-orange-100 text-orange-800', 'bg-orange-600/20 text-orange-300 border border-orange-500/30')} rounded-lg px-4 py-3 text-center font-medium text-sm backdrop-blur-sm`}>
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Connection arrows */}
                    {index < architectureDiagram.length - 1 && (
                      <div className="flex justify-center mt-4">
                        <div className="w-0.5 h-6 bg-gray-600"></div>
                        <ArrowRight className="absolute mt-8 w-4 h-4 text-gray-500 transform rotate-90" />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-orange-100 text-orange-700 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              Feature Showcase
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              See Integration Features in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real examples of how RIVO9 integrations transform your workflow
            </p>
          </div>

          <div className="space-y-12">
            {featureShowcase.map((feature, index) => (
              <Card key={feature.title} className="border border-gray-200 bg-white">
                <CardContent className="p-8">
                  <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {feature.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-3 mb-6">
                        {feature.tools.map((tool, toolIndex) => (
                          <Badge key={tool} className="bg-blue-100 text-blue-700">
                            {tool}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {feature.metrics.map((metric, metricIndex) => (
                          <div key={metric} className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="font-bold text-blue-600 text-sm">{metric}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-6 text-center">
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-green-500 rounded-lg px-3 py-2 text-white text-sm font-medium">
                          {feature.demo.input}
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                        <div className="bg-blue-500 rounded-lg px-3 py-2 text-white text-sm font-medium">
                          {feature.demo.process}
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                        <div className="bg-purple-500 rounded-lg px-3 py-2 text-white text-sm font-medium">
                          {feature.demo.output}
                        </div>
                      </div>
                      
                      <div className="bg-gray-800 rounded-lg p-4">
                        <div className="text-green-400 font-mono text-sm">
                          ✓ Integration Active
                        </div>
                        <div className="text-gray-400 font-mono text-xs mt-1">
                          Real-time sync enabled
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-purple-100 text-purple-700 px-4 py-2">
              <Target className="w-4 h-4 mr-2" />
              Real-World Use Cases
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              How Teams Use RIVO9 Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From design to marketing to development — see how different teams solve real problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCaseGrid.map((useCase, index) => (
              <Card key={useCase.title} className={`${useCase.color} border-2 p-6 hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                      <useCase.icon className="w-6 h-6 text-gray-700" />
                    </div>
                    <h3 className="font-black text-gray-900">{useCase.title}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-medium text-gray-600 mb-1">SCENARIO</div>
                      <div className="text-sm text-gray-800">{useCase.scenario}</div>
                    </div>
                    
                    <div>
                      <div className="text-xs font-medium text-gray-600 mb-1">SOLUTION</div>
                      <div className="text-sm text-gray-800">{useCase.solution}</div>
                    </div>
                    
                    <div>
                      <div className="text-xs font-medium text-gray-600 mb-1">BENEFIT</div>
                      <div className="text-sm font-medium text-gray-900">{useCase.benefit}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise & Custom Integrations */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-white/10 border border-white/20 text-white px-4 py-2">
              <Building2 className="w-4 h-4 mr-2" />
              Enterprise Solutions
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Custom & Enterprise Integrations
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Need something specific? We build custom integrations for enterprise clients.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-black text-white mb-6">What We Can Build</h3>
              <div className="space-y-4">
                {[
                  { icon: Database, title: "Custom Data Connectors", desc: "Connect to proprietary systems" },
                  { icon: Webhook, title: "Enterprise Webhooks", desc: "Real-time data streams" },
                  { icon: Shield, title: "SSO Integration", desc: "Enterprise authentication" },
                  { icon: Cloud, title: "Private Cloud", desc: "Dedicated infrastructure" },
                  { icon: Bot, title: "AI-Powered Workflows", desc: "Intelligent automation" },
                  { icon: Network, title: "Multi-Tenant Systems", desc: "Complex organizational structures" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-white mb-6">Enterprise Support</h3>
              <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-500/30 rounded-xl p-8">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-black text-blue-400 mb-2">99.9%</div>
                    <div className="text-white text-sm">SLA Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-purple-400 mb-2">24/7</div>
                    <div className="text-white text-sm">Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-green-400 mb-2">SOC2</div>
                    <div className="text-white text-sm">Compliant</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-yellow-400 mb-2">Custom</div>
                    <div className="text-white text-sm">Solutions</div>
                  </div>
                </div>
                
                <div className="text-center">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4"
                    onClick={() => setCurrentPage('contact')}
                  >
                    <Briefcase className="w-5 h-5 mr-2" />
                    Talk to Enterprise Sales
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
            <Zap className="w-4 h-4 mr-2" />
            Ready to Integrate?
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Start Building Better Workflows Today
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
            Connect RIVO9 to your tools and transform how your team works with brand data.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('developer-api-docs')}
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Code className="w-5 h-5 mr-2" />
              View API Docs
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
            >
              <Users className="w-5 h-5 mr-2" />
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}