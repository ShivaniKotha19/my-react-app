import React from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Footer } from "../Footer";
import { ArrowRight, Network, Book, Zap, Play, Code2, AlertTriangle, Shield, TrendingUp, CheckCircle } from 'lucide-react';

interface MCPProtocolDocsPageProps {
  setCurrentPage: (page: string) => void;
}

// Code block component with copy functionality
function CodeBlock({ children, language = 'javascript' }: { children: string; language?: string }) {
  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
      <pre className="p-4 text-sm text-gray-100 overflow-x-auto">
        <code className={`language-${language}`}>{children}</code>
      </pre>
    </div>
  );
}

// Final CTA Section - Consistent with other pages
function FinalCTASection({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 text-white overflow-hidden">
      {/* Animated Background Elements - Same as SolutionsPage Final CTA */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      {/* Grid Pattern Overlay - Same as SolutionsPage Final CTA */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)]"></div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 inline-flex items-center backdrop-blur-sm">
          <Network className="w-4 h-4 mr-2" />
          MCP Protocol Ready
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Ready to Connect with MCP?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Start building intelligent multi-agent applications with RIVO9's MCP Protocol. Connect your AI tools seamlessly and unlock powerful brand intelligence capabilities.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Get MCP Access
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('developers')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            Back to Developer Hub
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <Play className="w-5 h-5 mr-2" />
            See MCP Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

export function MCPProtocolDocsPage({ setCurrentPage }: MCPProtocolDocsPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative min-h-[60vh] sm:min-h-[65vh] md:min-h-[70vh] lg:min-h-[77vh] xl:min-h-[77vh] bg-gradient-to-br from-gray-800 via-gray-900 to-slate-800 text-white overflow-hidden flex items-center">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-16 sm:top-24 md:top-32 left-8 sm:left-16 md:left-32 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute top-8 sm:top-12 md:top-20 right-8 sm:right-16 md:right-32 w-40 sm:w-60 md:w-80 h-40 sm:h-60 md:h-80 bg-indigo-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-16 sm:left-32 md:left-64 w-48 sm:w-72 md:w-96 h-24 sm:h-36 md:h-48 bg-cyan-400/20 rounded-full blur-3xl"></div>
          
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
          <div className="absolute top-12 sm:top-16 md:top-20 left-8 sm:left-12 md:left-20 w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 border border-purple-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-16 sm:top-24 md:top-32 right-8 sm:right-16 md:right-24 w-12 sm:w-18 md:w-24 h-12 sm:h-18 md:h-24 border border-indigo-400/40 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-20 sm:bottom-30 md:bottom-40 left-1/4 w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 bg-gradient-to-r from-purple-500/15 to-indigo-500/15 rounded-full blur-sm"></div>
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 right-8 sm:right-16 md:right-32 w-8 sm:w-12 md:w-16 h-8 sm:h-12 md:h-16 border-2 border-purple-400/30 rotate-12" style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}></div>
          
          {/* Geometric shapes - responsive sizing */}
          <div className="absolute top-2/3 right-8 sm:right-12 md:right-20 w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 bg-purple-400/20 rounded-full animate-pulse"></div>
          
          {/* Subtle decorative elements - responsive positioning */}
          <div className="absolute top-1/2 right-6 sm:right-8 md:right-12 w-3 sm:w-4 md:w-6 h-3 sm:h-4 md:h-6 bg-purple-500/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-4 sm:left-6 md:left-8 w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 bg-indigo-500/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/4 right-1/3 w-3 sm:w-4 md:w-5 h-3 sm:h-4 md:h-5 bg-cyan-500/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
          
          {/* MCP-specific floating elements */}
          <div className="hidden sm:block absolute top-1/4 left-1/2 text-purple-400/40 font-mono text-xs sm:text-sm transform -translate-x-1/2 animate-float">{'MCP-1.0'}</div>
          <div className="hidden md:block absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>{'agent:router'}</div>
          <div className="hidden sm:block absolute top-1/3 left-1/4 text-purple-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>{'protocol'}</div>
          <div className="hidden md:block absolute bottom-1/4 left-1/2 text-indigo-500/40 font-mono text-xs sm:text-sm animate-float" style={{ animationDelay: '3s' }}>{'context'}</div>
          <div className="hidden lg:block absolute top-1/2 left-1/3 text-cyan-400/40 font-mono text-xs animate-float" style={{ animationDelay: '4s' }}>{'brandData'}</div>
          
          {/* Terminal cursor blink effect - responsive sizing */}
          <div className="hidden md:block absolute top-20 sm:top-30 md:top-40 right-1/2 w-1 sm:w-1.5 md:w-2 h-2 sm:h-3 md:h-4 bg-purple-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
          
          {/* MCP elements */}
          <div className="hidden sm:block absolute top-4 sm:top-6 md:top-10 right-4 sm:right-6 md:right-10 text-purple-400/20 font-mono text-xs leading-none animate-pulse">
            CONTACTS<br/>PARTNERS<br/>INSIGHTS<br/>BRANDS
          </div>
          <div className="hidden sm:block absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 text-indigo-400/20 font-mono text-xs leading-none animate-pulse" style={{ animationDelay: '2s' }}>
            ROUTE<br/>CALL<br/>CONTEXT<br/>RESPONSE
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-20 w-full">
          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {/* Breadcrumb Navigation */}
            <div className="flex flex-col sm:flex-row items-center gap-2 justify-center">
              <Button 
                variant="outline"
                onClick={() => setCurrentPage('developers')}
                className="bg-white/10 border-white/20 text-white hover:bg-purple-600/80 hover:border-purple-400/50 hover:text-white backdrop-blur-sm transition-all duration-200 w-full sm:w-auto text-sm sm:text-base"
              >
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-2 rotate-180" />
                Back to Developers
              </Button>
              <span className="hidden sm:block text-white/60">•</span>
              <Button 
                variant="outline"
                className="bg-purple-600/80 border-purple-400/50 text-white hover:bg-purple-700/80 hover:text-white backdrop-blur-sm cursor-default transition-all duration-200 w-full sm:w-auto text-sm sm:text-base"
              >
                <Network className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                MCP Protocol Documentation
              </Button>
            </div>

            <div className="text-center space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Network className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-400 flex-shrink-0" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                  MCP <span className="text-purple-400">Protocol</span> Documentation
                </h1>
              </div>
              
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
                Seamlessly integrate multi-agent intelligence into your applications with MCP
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm max-w-5xl mx-auto px-4 sm:px-0">
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span className="text-gray-300">Connect in minutes</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Shield className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span className="text-gray-300">Secure authentication</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Network className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <span className="text-gray-300">Multi-agent routing</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Code2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-300">AI-native protocol</span>
                </div>
              </div>
            </div>

            {/* What You'll Build - Compact */}
            <div className="max-w-4xl mx-auto px-4 sm:px-0">
              <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/40 rounded-lg p-4 sm:p-5">
                <div className="text-center mb-4">
                  <h3 className="text-white flex items-center justify-center gap-2 text-base sm:text-lg font-semibold">
                    <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    What You'll Build with MCP
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">MCP client setup</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Agent routing</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Brand data fetch</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Multi-app integration</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Context sharing</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">AI-powered insights</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* What is MCP? */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Book className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">📘 What is MCP?</h2>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 mb-6">
            <p className="text-lg text-gray-700 mb-4">
              The <strong>Model Context Protocol (MCP)</strong> is the backbone of RIVO9's multi-agent ecosystem.
              It standardizes how your application communicates with specialized agents (Contacts, Partners, Insights, and more), 
              making prompt routing, function calls, and context-sharing reliable and scalable.
            </p>
            <p className="text-base text-gray-600">
              Unlike standard API calls, MCP allows AI-native integration — enabling any MCP-aware app 
              (Claude, Cursor, VS Code agents, or your own clients) to connect directly with RIVO9.
            </p>
          </div>
        </div>

        {/* What You Can Do with MCP */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">🚀 What You Can Do with MCP</h2>
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Fetch brand details instantly (logos, colors, fonts, metadata).</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Route prompts across agents (Contacts, Partners, Insights).</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Summarize documents and generate executive reports.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Access CRM/Partner data without manual queries.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Power Global Chat with agent routing logic.</span>
            </li>
          </ul>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">🛠️ Key Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Multi-Agent Router →</h4>
              <p className="text-gray-600">Directs queries to the right RIVO9 agent.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Unified JSON Schema →</h4>
              <p className="text-gray-600">Standardized request/response across tools.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Extensible →</h4>
              <p className="text-gray-600">Add new agents with zero breaking changes.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">AI-First →</h4>
              <p className="text-gray-600">Designed to work with Claude, Cursor, VS Code, and RIVO9 SDKs.</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Secure →</h4>
              <p className="text-gray-600">Authenticated via RIVO9 API keys.</p>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Play className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">📋 Getting Started</h2>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>1. Get Your API Key</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Log in to [RIVO9 Developer Dashboard]. Generate an API key under MCP Access.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Install the SDK (optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock language="bash">
{`npm install @rivo9/mcp-sdk`}
                </CodeBlock>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Configure MCP Client</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Claude Desktop (example):</p>
                <CodeBlock language="json">
{`{
  "mcpServers": {
    "brandService": {
      "command": "node",
      "args": ["./mcp-brand-service.js"],
      "env": {
        "API_KEY": "xxxx-xxxx-xxxx"
      }
    }
  }
}`}
                </CodeBlock>
                <p className="text-gray-600 mt-4">
                  Save and restart your MCP-enabled app (Claude, Cursor, etc.).
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Example */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">🔀 Example: Fetching Brand Details</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Request</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock language="json">
{`{
  "protocol": "MCP-1.0",
  "agent": "fetchBrandDetails",
  "payload": {
    "url": "https://akclinics.com"
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Response</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock language="json">
{`{
  "status": "success",
  "data": {
    "Logo": {
      "Logo": "https://.../main_logo.png",
      "Icon": "https://.../favicon.ico"
    },
    "Colors": [{ 
      "hex": "#ffffff", 
      "name": "button_text" 
    }],
    "Fonts": [{ 
      "name": "Cabin", 
      "type": "heading" 
    }],
    "Company": { 
      "Name": "AK Clinics", 
      "Website": "https://akclinics.com" 
    }
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Error Handling */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">⚠️ Error Handling</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold mb-1">Code 401</h4>
              <p className="text-sm text-gray-600 mb-1">Invalid API key</p>
              <p className="text-xs text-gray-500">Regenerate key from dashboard</p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold mb-1">Code 404</h4>
              <p className="text-sm text-gray-600 mb-1">Agent not found</p>
              <p className="text-xs text-gray-500">Check agent name</p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold mb-1">Code 422</h4>
              <p className="text-sm text-gray-600 mb-1">Invalid payload</p>
              <p className="text-xs text-gray-500">Validate JSON schema</p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold mb-1">Code 500</h4>
              <p className="text-sm text-gray-600 mb-1">Server error</p>
              <p className="text-xs text-gray-500">Retry or contact support</p>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">🔒 Best Practices</h2>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Always use HTTPS for MCP services.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Rotate API keys regularly.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Validate payloads against schemas.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-purple-600">•</span>
              <span>Enable agent whitelisting in production.</span>
            </li>
          </ul>
        </div>

        {/* Use Cases */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">📚 Use Cases</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">CRM Automation →</h4>
              <p className="text-gray-600">Contact Agent for user records.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Partner Insights →</h4>
              <p className="text-gray-600">Partner Agent for deals and campaigns.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Document Summaries →</h4>
              <p className="text-gray-600">Insights Agent for quick overviews.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Brand Data Fetch →</h4>
              <p className="text-gray-600">Instant access to logos, fonts, and colors.</p>
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">🧩 Roadmap</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800">Custom agent registration</h4>
            </div>
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800">Streaming responses</h4>
            </div>
            <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800">Cross-app context sharing</h4>
            </div>
            <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
              <h4 className="font-semibold text-orange-800">Enhanced analytics</h4>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              👉 Next Step: Explore the RIVO9 MCP SDK on GitHub
            </h3>
            <p className="text-purple-100 mb-6">
              Get started with our comprehensive SDK and example implementations
            </p>
            <Button 
              onClick={() => setCurrentPage('signup')}
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3"
            >
              Get Your API Key
            </Button>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <FinalCTASection setCurrentPage={setCurrentPage} />

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}