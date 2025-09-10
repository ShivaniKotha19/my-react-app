import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Footer } from "../Footer";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { 
  Code2, 
  Zap, 
  Palette, 
  Search, 
  Brain, 
  Key, 
  BarChart3, 
  Globe, 
  Puzzle, 
  Copy,
  ExternalLink,
  Github,
  MessageCircle,
  Book,
  Bug,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Terminal,
  Database,
  Shield,
  Gauge,
  Layers,
  Workflow,
  Clock,
  Network,
  Play
} from "lucide-react";

// Main DevelopersPage Component
export function DevelopersPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection setCurrentPage={setCurrentPage} />
      <APIFeaturesSection setCurrentPage={setCurrentPage} />
      <QuickStartSection setCurrentPage={setCurrentPage} />
      <SDKsSection />
      <AuthSection />
      <IntegrationsSection />
      <APIExamplesSection />
      <SupportSection setCurrentPage={setCurrentPage} />
      <FinalCTASection setCurrentPage={setCurrentPage} />
      <Footer />
    </div>
  );
}

// Hero Section Component
function HeroSection({ setCurrentPage }) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-slate-800 overflow-hidden flex items-center">
      {/* Landing Page Style Background Elements - Dark Theme */}
      <div className="absolute inset-0">
        {/* Base gradient blobs - adapted from Landing Page */}
        <div className="absolute top-32 left-32 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-32 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-64 w-96 h-48 bg-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-64 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl"></div>
        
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
        
        {/* Animated tech elements - adapted from Landing Page */}
        <div className="absolute top-20 left-20 w-14 h-14 border border-blue-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-32 right-24 w-24 h-24 border border-cyan-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 rounded-full blur-sm"></div>

        
        {/* Geometric shapes - adapted from Landing Page */}
        <div className="absolute top-2/3 right-20 w-8 h-8 bg-purple-400/20 rounded-full animate-pulse"></div>
        
        {/* Subtle decorative elements - adapted from Landing Page */}
        <div className="absolute top-1/2 right-12 w-6 h-6 bg-blue-500/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-8 w-4 h-4 bg-purple-500/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/4 right-1/3 w-5 h-5 bg-pink-500/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Developer-specific additions - minimal */}
        {/* Floating code snippets - improved visibility */}
        <div className="absolute top-1/4 left-1/2 text-blue-400/40 font-mono text-sm transform -translate-x-1/2 animate-float">{'{ "api": "rivo9" }'}</div>
        <div className="absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>console.log("success")</div>
        <div className="absolute top-1/3 left-1/4 text-blue-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>HTTP/200</div>
        <div className="absolute bottom-1/4 left-1/2 text-blue-500/40 font-mono text-sm animate-float" style={{ animationDelay: '3s' }}>fetch()</div>
        
        {/* Terminal cursor blink effect */}
        <div className="absolute top-40 right-1/2 w-2 h-4 bg-blue-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="grid lg:grid-cols-5 gap-12 items-center w-full py-20">
          {/* Left Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-6">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                <Code2 className="w-4 h-4 mr-2" />
                Developer-First API
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                Developer <span className="text-blue-400">Platform</span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                Build with Brand Intelligence. Integrate AI-Native Protocols.
              </p>
              
              <p className="text-lg text-gray-400 leading-relaxed">
                Access powerful brand data through our REST API or connect with AI agents using the MCP Protocol. Two complete solutions for modern developers.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => setCurrentPage('mcp-protocol-docs')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium"
              >
                <Brain className="w-5 h-5 mr-2" />
                MCP Protocol Docs
              </Button>
              <Button 
                size="lg" 
                onClick={() => setCurrentPage('developer-api-docs')}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-200 px-8 py-4 text-lg font-medium"
              >
                <Book className="w-5 h-5 mr-2" />
                View API Docs
              </Button>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-400" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-400" />
                200 free API calls
              </div>
            </div>
          </div>
          
          {/* Right Content - Code Preview */}
          <div className="lg:col-span-2 lg:order-last">
            <Card className="bg-gray-900 border-0 shadow-2xl">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                    <Terminal className="w-3 h-3 mr-1" />
                    API Call
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <div className="space-y-2">
                  <div className="text-gray-400"># Get brand logo and data</div>
                  <div className="text-blue-400">GET <span className="text-indigo-400">https://api.rivo9.com/v1/brands/logo</span></div>
                  <div className="text-gray-300">?domain=<span className="text-yellow-400">apple.com</span></div>
                  <div className="mt-4 p-4 bg-gray-800 rounded-lg">
                    <div className="text-gray-400 mb-2">// Response</div>
                    <div className="text-gray-300">
                      {`{
  "logo": "https://cdn.rivo9.com/apple.svg",
  "colors": ["#007AFF", "#000000"],
  "name": "Apple Inc.",
  "category": "technology"
}`}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// API Features Section
function APIFeaturesSection({ setCurrentPage }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-4">
            <Code2 className="w-4 h-4 mr-2" />
            Two Complete Developer Solutions
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Choose Your Integration Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you need direct API access or AI-native protocol integration, we have the perfect solution for your development needs.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* REST API Solution */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200">
            <CardContent className="p-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                  <Terminal className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">REST API</h3>
                  <p className="text-gray-600">Traditional HTTP-based integration</p>
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Brand Data Extraction</p>
                    <p className="text-sm text-gray-600">Logos, colors, fonts, and metadata</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Fast Performance</p>
                    <p className="text-sm text-gray-600">Average response time under 3 seconds</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Multiple Languages</p>
                    <p className="text-sm text-gray-600">JavaScript, Python, Node.js SDKs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Simple Authentication</p>
                    <p className="text-sm text-gray-600">API key-based secure access</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <code className="text-green-400 text-sm">
                  {`GET /api/v1/secure/rivofetch
{
  "url": "https://apple.com"
}`}
                </code>
              </div>

              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setCurrentPage('developer-api-docs')}
              >
                <Book className="w-4 h-4 mr-2" />
                Explore REST API Docs
              </Button>
            </CardContent>
          </Card>

          {/* MCP Protocol Solution */}
          <Card className="p-8 hover:shadow-lg transition-all duration-300 border-2 hover:border-purple-200">
            <CardContent className="p-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">MCP Protocol</h3>
                  <p className="text-gray-600">AI-native multi-agent integration</p>
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Multi-Agent Routing</p>
                    <p className="text-sm text-gray-600">Contacts, Partners, Insights agents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">AI-First Integration</p>
                    <p className="text-sm text-gray-600">Claude, Cursor, VS Code compatible</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Context Sharing</p>
                    <p className="text-sm text-gray-600">Cross-application intelligence</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Extensible Protocol</p>
                    <p className="text-sm text-gray-600">Add new agents seamlessly</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <code className="text-purple-400 text-sm">
                  {`{
  "protocol": "MCP-1.0",
  "agent": "fetchBrandDetails",
  "payload": { "url": "apple.com" }
}`}
                </code>
              </div>

              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => setCurrentPage('mcp-protocol-docs')}
              >
                <Brain className="w-4 h-4 mr-2" />
                Explore MCP Protocol
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Table */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Which Solution is Right for You?</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900"></th>
                  <th className="text-center py-3 px-4 font-medium text-blue-900">REST API</th>
                  <th className="text-center py-3 px-4 font-medium text-purple-900">MCP Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3 px-4 font-medium text-gray-900">Best for</td>
                  <td className="py-3 px-4 text-center text-gray-600">Web apps, mobile apps, services</td>
                  <td className="py-3 px-4 text-center text-gray-600">AI tools, agents, smart applications</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-gray-900">Integration effort</td>
                  <td className="py-3 px-4 text-center text-gray-600">Simple HTTP requests</td>
                  <td className="py-3 px-4 text-center text-gray-600">Protocol implementation</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-gray-900">Data intelligence</td>
                  <td className="py-3 px-4 text-center text-gray-600">Brand data extraction</td>
                  <td className="py-3 px-4 text-center text-gray-600">Multi-agent AI insights</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-gray-900">Use cases</td>
                  <td className="py-3 px-4 text-center text-gray-600">SaaS branding, lead enrichment</td>
                  <td className="py-3 px-4 text-center text-gray-600">AI assistants, smart workflows</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quick Start Section
function QuickStartSection({ setCurrentPage }) {
  const [copiedStep, setCopiedStep] = useState(null);

  const copyToClipboard = (text, step) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  const steps = [
    {
      number: "1",
      title: "Get Your API Key",
      description: "Sign up for a free RIVO9 account and generate your key in seconds.",
      code: "# Sign up at rivo9.com/signup\n# Get your API key from dashboard",
      action: () => setCurrentPage('signup')
    },
    {
      number: "2", 
      title: "Make Your First Call",
      description: "Start retrieving brand data with a simple HTTP request.",
      code: `GET https://api.rivo9.com/v1/brands/logo?domain=apple.com\nAuthorization: Bearer YOUR_API_KEY`,
      copyable: true
    },
    {
      number: "3",
      title: "Integrate Anywhere", 
      description: "Use in apps, websites, design tools, or internal systems.",
      code: `// JavaScript Example
const response = await fetch(
  'https://api.rivo9.com/v1/brands/logo?domain=apple.com',
  { headers: { 'Authorization': 'Bearer YOUR_API_KEY' }}
);`,
      copyable: true
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 mb-4">
            <Zap className="w-4 h-4 mr-2" />
            Quick Start
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three simple steps to start building with the RIVO9 Brand API.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-gray-900">{step.title}</CardTitle>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="relative">
                  <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre className="text-gray-300 whitespace-pre-wrap">{step.code}</pre>
                  </div>
                  
                  {step.copyable && (
                    <button
                      onClick={() => copyToClipboard(step.code, index)}
                      className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 hover:text-white transition-colors"
                    >
                      {copiedStep === index ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                
                {step.action && (
                  <Button 
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
                    onClick={step.action}
                  >
                    Get Started Free
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline" 
            className="mr-4 text-base font-medium"
            onClick={() => setCurrentPage('developer-api-docs')}
          >
            <Book className="w-5 h-5 mr-2" />
            View API Documentation
          </Button>
          <Button size="lg" variant="outline" className="text-base font-medium">
            <Terminal className="w-5 h-5 mr-2" />
            Try Live API Playground
          </Button>
        </div>
      </div>
    </section>
  );
}

// SDKs and Tools Section
function SDKsSection() {
  const sdks = [
    { name: "JavaScript / TypeScript", status: "Available", icon: "🟨" },
    { name: "Python", status: "Available", icon: "🐍" },
    { name: "Node.js", status: "Available", icon: "🟢" },
    { name: "Web Components", status: "Coming Soon", icon: "🧩" },
    { name: "WordPress Plugin", status: "Coming Soon", icon: "📝" },
    { name: "Figma Integration", status: "Coming Soon", icon: "🎨" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 mb-4">
            <Puzzle className="w-4 h-4 mr-2" />
            SDKs & Tools
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Built for Your Stack
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Official SDKs and integrations for popular languages and platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sdks.map((sdk, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{sdk.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{sdk.name}</h3>
                      <Badge 
                        variant={sdk.status === "Available" ? "default" : "secondary"}
                        className={sdk.status === "Available" ? "bg-green-100 text-green-700" : ""}
                      >
                        {sdk.status}
                      </Badge>
                    </div>
                  </div>
                  {sdk.status === "Available" && (
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gray-50 border-gray-200">
            <CardContent className="p-0">
              <div className="flex items-center gap-3">
                <Github className="w-6 h-6 text-gray-700" />
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">Open Source</h3>
                  <p className="text-sm text-gray-600">Contribute or request SDKs on GitHub</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 ml-4" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Authentication & Limits Section
function AuthSection() {
  const plans = [
    { name: "Free Tier", calls: "200 calls/month", price: "Free" },
    { name: "Pro Plan", calls: "Up to 10K calls", price: "$29/month" },
    { name: "Business Plan", calls: "Up to 50K calls", price: "$99/month" },
    { name: "Enterprise", calls: "Custom limits", price: "Contact us" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Authentication */}
          <div>
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100 mb-4">
              <Key className="w-4 h-4 mr-2" />
              Authentication & Rate Limits
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Secure & Scalable Access
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Token-based Authentication</h3>
                  <p className="text-gray-600">Secure API access via API keys with fine-grained permissions and access control.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Gauge className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Smart Rate Limiting</h3>
                  <p className="text-gray-600">Flexible rate limits that scale with your usage patterns and business needs.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Network className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Global Infrastructure</h3>
                  <p className="text-gray-600">Edge caching and redundant systems ensure high availability worldwide.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Usage Plans */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Usage Plans</h3>
            <div className="space-y-4">
              {plans.map((plan, index) => (
                <Card key={index} className="p-4 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{plan.name}</h4>
                        <p className="text-sm text-gray-600">{plan.calls}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900">{plan.price}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Platform Integrations Section
function IntegrationsSection() {
  const integrations = [
    { name: "Figma", status: "Available", icon: "🎨", description: "Design system integration" },
    { name: "Webflow", status: "Available", icon: "💫", description: "Dynamic brand imports" },
    { name: "Zapier", status: "Available", icon: "⚡", description: "Workflow automation" },
    { name: "Make.com", status: "Available", icon: "🔧", description: "Visual automation" },
    { name: "WordPress", status: "Coming Soon", icon: "📝", description: "Content management" },
    { name: "Notion", status: "Coming Soon", icon: "📋", description: "Brand documentation" },
    { name: "Slack", status: "Coming Soon", icon: "💬", description: "Team notifications" },
    { name: "Discord", status: "Coming Soon", icon: "🎮", description: "Community integration" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100 mb-4">
            <Workflow className="w-4 h-4 mr-2" />
            Platform Integrations
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Connect with Your Workflow
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Seamlessly integrate brand intelligence into the tools your team already uses every day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardContent className="p-0">
                <div className="text-center">
                  <div className="text-3xl mb-3">{integration.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{integration.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{integration.description}</p>
                  <Badge 
                    variant={integration.status === "Available" ? "default" : "secondary"}
                    className={integration.status === "Available" ? "bg-green-100 text-green-700" : ""}
                  >
                    {integration.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// API Examples Section
function APIExamplesSection() {
  const [activeTab, setActiveTab] = useState("logo");

  const examples = {
    logo: {
      title: "Brand Logo Extraction",
      description: "Get high-quality brand logos from any domain",
      request: `GET /api/v1/brands/logo?domain=apple.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`,
      response: `{
  "success": true,
  "data": {
    "logo": "https://cdn.rivo9.com/logos/apple-logo.svg",
    "logoHigh": "https://cdn.rivo9.com/logos/apple-logo-hd.png",
    "brandName": "Apple Inc.",
    "domain": "apple.com",
    "verified": true,
    "lastUpdated": "2024-01-15T10:30:00Z"
  }
}`
    },
    colors: {
      title: "Brand Color Palette",
      description: "Extract brand colors and styling information",
      request: `GET /api/v1/brands/colors?domain=apple.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`,
      response: `{
  "success": true,
  "data": {
    "primaryColors": ["#007AFF", "#000000", "#FFFFFF"],
    "secondaryColors": ["#F2F2F7", "#8E8E93"],
    "gradients": [
      {
        "type": "linear",
        "colors": ["#007AFF", "#005CE6"],
        "direction": "135deg"
      }
    ],
    "usage": {
      "primary": "#007AFF",
      "text": "#000000",
      "background": "#FFFFFF"
    }
  }
}`
    },
    comprehensive: {
      title: "Complete Brand Data",
      description: "Get comprehensive brand information in one call",
      request: `GET /api/v1/brands/complete?domain=apple.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`,
      response: `{
  "success": true,
  "data": {
    "brandName": "Apple Inc.",
    "domain": "apple.com",
    "logo": "https://cdn.rivo9.com/logos/apple-logo.svg",
    "colors": ["#007AFF", "#000000"],
    "category": "Technology",
    "description": "Innovative technology company...",
    "socialMedia": {
      "twitter": "@apple",
      "linkedin": "/company/apple",
      "instagram": "@apple"
    },
    "metrics": {
      "trustScore": 95,
      "popularityRank": 1,
      "brandValue": "355.1B"
    }
  }
}`
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 mb-4">
            <Code2 className="w-4 h-4 mr-2" />
            API Examples
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            See It In Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real API calls and responses to help you get started quickly.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="logo">Brand Logo</TabsTrigger>
            <TabsTrigger value="colors">Brand Colors</TabsTrigger>
            <TabsTrigger value="comprehensive">Complete Data</TabsTrigger>
          </TabsList>

          {Object.entries(examples).map(([key, example]) => (
            <TabsContent key={key} value={key}>
              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">REQUEST</Badge>
                      <div>
                        <CardTitle className="text-lg">{example.title}</CardTitle>
                      </div>
                    </div>
                    <p className="text-gray-600">{example.description}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="text-gray-300">{example.request}</pre>
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-700">RESPONSE</Badge>
                      <div>
                        <CardTitle className="text-lg">JSON Response</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                      <pre className="text-gray-300">{example.response}</pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

// Support Section
function SupportSection({ setCurrentPage }) {
  const supportOptions = [
    {
      icon: Book,
      title: "Comprehensive Documentation",
      description: "Detailed guides, API reference, and code examples",
      action: () => setCurrentPage('developer-api-docs')
    },
    {
      icon: MessageCircle,
      title: "Developer Community",
      description: "Connect with other developers and get help from our team",
      action: () => window.open('https://discord.gg/rivo9', '_blank')
    },
    {
      icon: Bug,
      title: "Issue Reporting",
      description: "Report bugs and request features on GitHub",
      action: () => window.open('https://github.com/rivo9/api-issues', '_blank')
    },
    {
      icon: Lightbulb,
      title: "Direct Support",
      description: "Get personalized help from our developer success team",
      action: () => setCurrentPage('contact')
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100 mb-4">
            <MessageCircle className="w-4 h-4 mr-2" />
            Developer Support
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            We're Here to Help
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get the support you need to build amazing products with RIVO9.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportOptions.map((option, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer border-gray-200" onClick={option.action}>
              <CardContent className="p-0 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <option.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-sm text-gray-600">{option.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTASection({ setCurrentPage }) {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
          <Code2 className="w-4 h-4 mr-2" />
          Ready to Build?
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Start Building with RIVO9 Today
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Join thousands of developers using RIVO9 to power their applications with intelligent brand data.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <Play className="w-5 h-5 mr-2" />
            Get Started Free
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('developer-api-docs')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <Book className="w-5 h-5 mr-2" />
            View Documentation
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Talk to Sales
          </Button>
        </div>
      </div>
    </section>
  );
}