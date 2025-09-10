import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Alert, AlertDescription } from "../ui/alert";
import { Separator } from "../ui/separator";
import { Footer } from "../Footer";
import { 
  Copy, 
  Check, 
  Terminal, 
  Code2, 
  Shield, 
  Zap, 
  Clock, 
  Globe, 
  Database,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Lock,
  Play,
  ArrowRight,
  Palette,
  Building2,
  Smartphone,
  TrendingUp,
  Book
} from 'lucide-react';

interface DeveloperApiDocsPageProps {
  setCurrentPage: (page: string) => void;
}

// Code block component with copy functionality
function CodeBlock({ children, language = 'javascript', title }: { children: string; language?: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
      {title && (
        <div className="px-4 py-2 bg-gray-800 text-gray-300 text-sm border-b border-gray-700">
          {title}
        </div>
      )}
      <div className="relative">
        <button
          onClick={copyToClipboard}
          className="absolute top-3 right-3 p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-blue-400" />
          ) : (
            <Copy className="w-4 h-4 text-gray-400" />
          )}
        </button>
        <pre className="p-4 text-sm text-gray-100 overflow-x-auto">
          <code className={`language-${language}`}>{children}</code>
        </pre>
      </div>
    </div>
  );
}

// Feature highlight component
function FeatureHighlight({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
      <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

// Status badge component
function StatusBadge({ status, label }: { status: 'success' | 'error' | 'warning'; label: string }) {
  const colors = {
    success: 'bg-green-100 text-green-800 border-green-200',
    error: 'bg-red-100 text-red-800 border-red-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };

  const icons = {
    success: <CheckCircle className="w-3 h-3" />,
    error: <XCircle className="w-3 h-3" />,
    warning: <AlertTriangle className="w-3 h-3" />
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${colors[status]}`}>
      {icons[status]}
      {label}
    </span>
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
          <Terminal className="w-4 h-4 mr-2" />
          Start Building Today
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Ready to Integrate Our API?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Get your API key and start extracting brand data in minutes. Join thousands of developers using RIVO9's powerful brand intelligence API with comprehensive documentation and examples.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Get API Key Free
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
            Live Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

export function DeveloperApiDocsPage({ setCurrentPage }: DeveloperApiDocsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative min-h-[60vh] sm:min-h-[65vh] md:min-h-[70vh] lg:min-h-[77vh] xl:min-h-[77vh] bg-gradient-to-br from-gray-800 via-gray-900 to-slate-800 text-white overflow-hidden flex items-center">
        {/* Landing Page Style Background Elements - Dark Theme (Same as DevelopersPage) */}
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
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 right-8 sm:right-16 md:right-32 w-8 sm:w-12 md:w-16 h-8 sm:h-12 md:h-16 border-2 border-cyan-400/30 rotate-12" style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}></div>
          
          {/* Geometric shapes - responsive sizing */}
          <div className="absolute top-2/3 right-8 sm:right-12 md:right-20 w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 bg-purple-400/20 rounded-full animate-pulse"></div>
          
          {/* Subtle decorative elements - responsive positioning */}
          <div className="absolute top-1/2 right-6 sm:right-8 md:right-12 w-3 sm:w-4 md:w-6 h-3 sm:h-4 md:h-6 bg-blue-500/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-4 sm:left-6 md:left-8 w-2 sm:w-3 md:w-4 h-2 sm:h-3 md:h-4 bg-purple-500/25 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/4 right-1/3 w-3 sm:w-4 md:w-5 h-3 sm:h-4 md:h-5 bg-pink-500/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
          
          {/* Developer-specific additions - responsive floating code snippets */}
          {/* Floating code snippets - hidden on mobile for clarity */}
          <div className="hidden sm:block absolute top-1/4 left-1/2 text-blue-400/40 font-mono text-xs sm:text-sm transform -translate-x-1/2 animate-float">{'{ "api": "rivo9" }'}</div>
          <div className="hidden md:block absolute bottom-1/3 right-1/4 text-indigo-400/40 font-mono text-xs animate-float" style={{ animationDelay: '1s' }}>POST /api/v1</div>
          <div className="hidden sm:block absolute top-1/3 left-1/4 text-blue-400/40 font-mono text-xs animate-float" style={{ animationDelay: '2s' }}>HTTP/200</div>
          <div className="hidden md:block absolute bottom-1/4 left-1/2 text-blue-500/40 font-mono text-xs sm:text-sm animate-float" style={{ animationDelay: '3s' }}>fetch()</div>
          <div className="hidden lg:block absolute top-1/2 left-1/3 text-cyan-400/40 font-mono text-xs animate-float" style={{ animationDelay: '4s' }}>Bearer token</div>
          
          {/* API-specific elements - responsive positioning */}
          <div className="hidden sm:block absolute top-4 sm:top-6 md:top-10 right-4 sm:right-6 md:right-10 text-blue-400/20 font-mono text-xs leading-none animate-pulse">
            GET<br/>POST<br/>PUT<br/>DELETE
          </div>
          <div className="hidden sm:block absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-10 text-green-400/20 font-mono text-xs leading-none animate-pulse" style={{ animationDelay: '2s' }}>
            200<br/>201<br/>400<br/>401<br/>429
          </div>
          
          {/* Terminal cursor blink effect - responsive sizing */}
          <div className="hidden md:block absolute top-20 sm:top-30 md:top-40 right-1/2 w-1 sm:w-1.5 md:w-2 h-2 sm:h-3 md:h-4 bg-blue-400/60 animate-pulse" style={{ animationDuration: '1s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-20 w-full">
          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {/* Breadcrumb Navigation - Shows Parent-Child Relationship */}
            <div className="flex flex-col sm:flex-row items-center gap-2 justify-center">
              <Button 
                variant="outline"
                onClick={() => setCurrentPage('developers')}
                className="bg-white/10 border-white/20 text-white hover:bg-blue-600/80 hover:border-blue-400/50 hover:text-white backdrop-blur-sm transition-all duration-200 w-full sm:w-auto text-sm sm:text-base"
              >
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-2 rotate-180" />
                Back to Developers
              </Button>
              <span className="hidden sm:block text-white/60">•</span>
              <Button 
                variant="outline"
                className="bg-blue-600/80 border-blue-400/50 text-white hover:bg-blue-700/80 hover:text-white backdrop-blur-sm cursor-default transition-all duration-200 w-full sm:w-auto text-sm sm:text-base"
              >
                <Book className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                API Documentation
              </Button>
            </div>

            <div className="text-center space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Terminal className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-400 flex-shrink-0" />
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                  Developer <span className="text-blue-400">API Docs</span>
                </h1>
              </div>
              
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
                Complete integration guide for the RIVO9 Brand Intelligence API
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm max-w-5xl mx-auto px-4 sm:px-0">
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300">Setup in under 5 minutes</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Shield className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300">Secure authentication</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span className="text-gray-300">99.9% uptime SLA</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                  <Code2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">5+ language examples</span>
                </div>
              </div>
            </div>

            {/* What You'll Build - Compact */}
            <div className="max-w-4xl mx-auto px-4 sm:px-0">
              <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/40 rounded-lg p-4 sm:p-5">
                <div className="text-center mb-4">
                  <h3 className="text-white flex items-center justify-center gap-2 text-base sm:text-lg font-semibold">
                    <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    What You'll Build
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Working API key</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Brand extraction</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Error handling</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">5+ code examples</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Real-time monitoring</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                    <span className="text-gray-300 text-xs sm:text-sm">Analytics insights</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* API Overview */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">What This API Does</h2>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            The Rivo9Fetch API extracts brand data from any valid website URL:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <FeatureHighlight
              icon={<Palette className="w-4 h-4" />}
              title="Visual Assets"
              description="Logos, icons, banners, colors"
            />
            <FeatureHighlight
              icon={<Building2 className="w-4 h-4" />}
              title="Company Data"
              description="Name, description, social profiles"
            />
            <FeatureHighlight
              icon={<Smartphone className="w-4 h-4" />}
              title="Design Elements"
              description="Fonts, images, palettes"
            />
            <FeatureHighlight
              icon={<Zap className="w-4 h-4" />}
              title="Performance"
              description="Average extraction time under 3 seconds"
            />
          </div>
        </div>

        {/* Common Use Cases */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Common Use Cases</h2>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              <TabsTrigger value="overview">SaaS Auto-Branding</TabsTrigger>
              <TabsTrigger value="enrichment">Sales Lead Enrichment</TabsTrigger>
              <TabsTrigger value="monitoring">Brand Compliance</TabsTrigger>
              <TabsTrigger value="database">Company Database</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-blue-600" />
                    SaaS Auto-Branding
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Automatically customize your SaaS application with your users' brand colors, logos, and design elements.
                  </p>
                  <CodeBlock language="javascript">
{`const setupUserBranding = async (companyDomain) => {
  const brandData = await rivo9fetch(\`https://\${companyDomain}\`);
  return {
    logo: brandData.Logo?.Logo,
    primaryColor: brandData.Colors?.[0]?.hex,
    companyName: brandData.Company?.Name
  };
};`}
                  </CodeBlock>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="enrichment" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Sales Lead Enrichment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Enrich prospect data with comprehensive company information and social media presence.
                  </p>
                  <CodeBlock language="javascript">
{`const enrichProspect = async (prospectDomain) => {
  const brandData = await rivo9fetch(\`https://\${prospectDomain}\`);
  return {
    companyInfo: brandData.Company,
    socialLinks: brandData.Company?.SocialLinks,
    industry: brandData.Company?.Industry,
    employeeCount: brandData.Company?.Employees
  };
};`}
                  </CodeBlock>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="monitoring" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Brand Compliance Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Monitor brand consistency across multiple digital touchpoints and social media profiles.
                  </p>
                  <CodeBlock language="javascript">
{`const monitorBrandConsistency = async (mainSite, socialProfiles) => {
  const mainBrand = await rivo9fetch(mainSite);
  const socialBrands = await Promise.all(
    socialProfiles.map(profile => rivo9fetch(profile))
  );
  return analyzeBrandConsistency(mainBrand, socialBrands);
};`}
                  </CodeBlock>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="database" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-600" />
                    Company Database Building
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Build comprehensive company profiles with branding and corporate information.
                  </p>
                  <CodeBlock language="javascript">
{`const buildCompanyProfile = async (domains) => {
  const companyProfiles = await Promise.all(
    domains.map(async (domain) => {
      const brandData = await rivo9fetch(domain);
      return {
        domain,
        company: brandData.Company,
        branding: {
          logo: brandData.Logo?.Logo,
          colors: brandData.Colors?.slice(0, 3),
          fonts: brandData.Fonts
        }
      };
    })
  );
  return companyProfiles;
};`}
                  </CodeBlock>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* API Information */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">API Information</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-blue-600" />
                  API Base URL
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-sm bg-gray-100 px-3 py-2 rounded block">
                  http://202.65.155.125:8080/myapp
                </code>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Web Application
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-sm bg-gray-100 px-3 py-2 rounded block">
                  http://202.65.155.117
                </code>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Fetch Endpoint
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-sm bg-gray-100 px-3 py-2 rounded block">
                  /api/v1/secure/rivofetch
                </code>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Getting Your API Key */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Getting Your API Key</h2>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1</span>
                <div>
                  <strong>Visit:</strong> <a href="http://202.65.155.117" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">http://202.65.155.117</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">2</span>
                <div>Create or log into your account</div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">3</span>
                <div>Navigate to API Keys in your dashboard</div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">4</span>
                <div>Create a key & bind your domain</div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">5</span>
                <div>Copy the key (sk-xxxxxxxxxx...)</div>
              </li>
            </ol>
          </div>
        </div>

        {/* Complete Example */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Play className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Complete JavaScript Example</h2>
          </div>
          
          <CodeBlock language="javascript" title="Complete Brand Extraction Example">
{`// Complete Example: Brand Data Extraction
const API_KEY = 'sk-your-api-key-here'; // Replace with your actual API key
const BASE_URL = 'http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch';

async function extractBrandData(url) {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${API_KEY}\`,
        'Accept': 'application/json',
        'User-Agent': 'RIVO9-API-Client/1.0'
      },
      body: JSON.stringify({
        url: url,
        options: {
          extractLogo: true,
          extractColors: true,
          extractFonts: true,
          extractCompanyInfo: true
        }
      })
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    const data = await response.json();
    
    if (data.success) {
      return {
        brandName: data.Company?.Name || 'Unknown',
        logo: data.Logo?.Logo || null,
        colors: data.Colors || [],
        fonts: data.Fonts || [],
        description: data.Company?.Description || '',
        socialLinks: data.Company?.SocialLinks || {}
      };
    } else {
      throw new Error(data.message || 'Failed to extract brand data');
    }
    
  } catch (error) {
    console.error('Brand extraction failed:', error);
    throw error;
  }
}

// Usage Example
async function main() {
  try {
    const brandData = await extractBrandData('https://apple.com');
    
    console.log('Brand extracted successfully:', {
      name: brandData.brandName,
      hasLogo: !!brandData.logo,
      colorCount: brandData.colors.length,
      fontCount: brandData.fonts.length
    });
    
    // Use the brand data in your application
    updateUIWithBrandData(brandData);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

function updateUIWithBrandData(brandData) {
  // Example: Update your UI with extracted brand data
  if (brandData.logo) {
    document.getElementById('brand-logo').src = brandData.logo;
  }
  
  if (brandData.colors.length > 0) {
    document.documentElement.style.setProperty('--brand-color', brandData.colors[0].hex);
  }
  
  document.getElementById('brand-name').textContent = brandData.brandName;
}

// Run the example
main();`}
          </CodeBlock>
        </div>

        {/* Response Format */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Response Format</h2>
          </div>

          <CodeBlock language="json" title="Sample API Response">
{`{
  "success": true,
  "message": "Data extracted successfully",
  "data": {
    "Company": {
      "Name": "Apple Inc.",
      "Description": "Apple designs and creates iPod and iTunes, Mac laptop and desktop computers, iPhone, and iPad.",
      "Industry": "Technology",
      "Website": "https://www.apple.com",
      "SocialLinks": {
        "Twitter": "https://twitter.com/apple",
        "Facebook": "https://www.facebook.com/Apple",
        "LinkedIn": "https://www.linkedin.com/company/apple"
      },
      "Employees": "147,000+",
      "Founded": "1976"
    },
    "Logo": {
      "Logo": "https://www.apple.com/ac/structured-data/images/knowledge_graph_logo.png",
      "Type": "image/png",
      "Size": "400x400",
      "AltText": "Apple Inc. Logo"
    },
    "Colors": [
      {
        "hex": "#000000",
        "rgb": "rgb(0, 0, 0)",
        "usage": "primary"
      },
      {
        "hex": "#FFFFFF", 
        "rgb": "rgb(255, 255, 255)",
        "usage": "background"
      },
      {
        "hex": "#007AFF",
        "rgb": "rgb(0, 122, 255)",
        "usage": "accent"
      }
    ],
    "Fonts": [
      {
        "family": "SF Pro Display",
        "type": "system",
        "weight": "400",
        "usage": "body"
      }
    ],
    "Images": [
      {
        "url": "https://www.apple.com/home/images/hero_iphone15pro_avail__c8gnyoj8a8ai_large.jpg",
        "alt": "iPhone 15 Pro",
        "type": "hero"
      }
    ]
  },
  "requestId": "req_abc123",
  "timestamp": "2024-01-15T10:30:00Z",
  "processingTime": "2.1s"
}`}
          </CodeBlock>
        </div>

        {/* Error Handling */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h2 className="text-2xl font-black text-gray-900">Error Handling</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StatusBadge status="error" label="400" />
                  Bad Request
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Invalid URL or missing parameters</p>
                <CodeBlock language="json">
{`{
  "success": false,
  "error": {
    "code": "INVALID_URL",
    "message": "The provided URL is invalid"
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StatusBadge status="error" label="401" />
                  Unauthorized
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Invalid or missing API key</p>
                <CodeBlock language="json">
{`{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid API key"
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StatusBadge status="warning" label="429" />
                  Rate Limited
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Too many requests - rate limit exceeded</p>
                <CodeBlock language="json">
{`{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit exceeded"
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StatusBadge status="error" label="500" />
                  Server Error
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Internal server error</p>
                <CodeBlock language="json">
{`{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Internal server error"
  }
}`}
                </CodeBlock>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Always check the <code>success</code> field in the response before processing the data. Implement proper error handling to gracefully handle API failures and rate limiting.
            </AlertDescription>
          </Alert>
        </div>

        {/* Rate Limits */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Rate Limits & Usage</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Free Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 200 requests/month</li>
                  <li>• 5 requests/minute</li>
                  <li>• Basic support</li>
                  <li>• Standard response time</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pro Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• 10,000 requests/month</li>
                  <li>• 50 requests/minute</li>
                  <li>• Priority support</li>
                  <li>• Faster response time</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enterprise Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Unlimited requests</li>
                  <li>• Custom rate limits</li>
                  <li>• Dedicated support</li>
                  <li>• SLA guarantee</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Advanced Examples */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Advanced Examples</h2>
          </div>

          <Tabs defaultValue="python" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="node">Node.js</TabsTrigger>
              <TabsTrigger value="php">PHP</TabsTrigger>
              <TabsTrigger value="curl">cURL</TabsTrigger>
            </TabsList>

            <TabsContent value="python">
              <CodeBlock language="python" title="Python Implementation">
{`import requests
import json
from typing import Optional, Dict, Any

class RIVO9API:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch"
        self.headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
            "Accept": "application/json",
            "User-Agent": "RIVO9-Python-Client/1.0"
        }
    
    def extract_brand_data(self, url: str) -> Optional[Dict[Any, Any]]:
        """Extract brand data from a given URL"""
        try:
            payload = {
                "url": url,
                "options": {
                    "extractLogo": True,
                    "extractColors": True,
                    "extractFonts": True,
                    "extractCompanyInfo": True
                }
            }
            
            response = requests.post(
                self.base_url,
                headers=self.headers,
                json=payload,
                timeout=30
            )
            
            response.raise_for_status()
            data = response.json()
            
            if data.get("success"):
                return data.get("data")
            else:
                raise Exception(f"API Error: {data.get('message', 'Unknown error')}")
                
        except requests.RequestException as e:
            print(f"Request failed: {e}")
            return None
        except Exception as e:
            print(f"Error: {e}")
            return None

# Usage Example
if __name__ == "__main__":
    api = RIVO9API("sk-your-api-key-here")
    
    brand_data = api.extract_brand_data("https://apple.com")
    if brand_data:
        print(f"Brand: {brand_data.get('Company', {}).get('Name', 'Unknown')}")
        print(f"Logo: {brand_data.get('Logo', {}).get('Logo', 'Not found')}")
        print(f"Colors: {len(brand_data.get('Colors', []))} found")
    else:
        print("Failed to extract brand data")`}
              </CodeBlock>
            </TabsContent>

            <TabsContent value="node">
              <CodeBlock language="javascript" title="Node.js Implementation">
{`const axios = require('axios');

class RIVO9API {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch';
    this.headers = {
      'Content-Type': 'application/json',
      'Authorization': \`Bearer \${apiKey}\`,
      'Accept': 'application/json',
      'User-Agent': 'RIVO9-Node-Client/1.0'
    };
  }

  async extractBrandData(url) {
    try {
      const payload = {
        url: url,
        options: {
          extractLogo: true,
          extractColors: true,
          extractFonts: true,
          extractCompanyInfo: true
        }
      };

      const response = await axios.post(this.baseURL, payload, {
        headers: this.headers,
        timeout: 30000
      });

      if (response.data.success) {
        return response.data.data;
      } else {
        throw new Error(response.data.message || 'API request failed');
      }
    } catch (error) {
      console.error('Brand extraction failed:', error.message);
      return null;
    }
  }

  async batchExtract(urls) {
    const results = await Promise.allSettled(
      urls.map(url => this.extractBrandData(url))
    );
    
    return results.map((result, index) => ({
      url: urls[index],
      success: result.status === 'fulfilled',
      data: result.status === 'fulfilled' ? result.value : null,
      error: result.status === 'rejected' ? result.reason.message : null
    }));
  }
}

// Usage Example
const api = new RIVO9API('sk-your-api-key-here');

async function main() {
  try {
    // Single extraction
    const brandData = await api.extractBrandData('https://apple.com');
    if (brandData) {
      console.log('Brand extracted:', {
        name: brandData.Company?.Name,
        logo: brandData.Logo?.Logo
      });
    }

    // Batch extraction
    const urls = ['https://apple.com', 'https://google.com', 'https://microsoft.com'];
    const batchResults = await api.batchExtract(urls);
    console.log('Batch results:', batchResults);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();`}
              </CodeBlock>
            </TabsContent>

            <TabsContent value="php">
              <CodeBlock language="php" title="PHP Implementation">
{`<?php

class RIVO9API {
    private $apiKey;
    private $baseURL;
    private $headers;
    
    public function __construct($apiKey) {
        $this->apiKey = $apiKey;
        $this->baseURL = 'http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch';
        $this->headers = [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $apiKey,
            'Accept: application/json',
            'User-Agent: RIVO9-PHP-Client/1.0'
        ];
    }
    
    public function extractBrandData($url) {
        $payload = json_encode([
            'url' => $url,
            'options' => [
                'extractLogo' => true,
                'extractColors' => true,
                'extractFonts' => true,
                'extractCompanyInfo' => true
            ]
        ]);
        
        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL => $this->baseURL,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_HTTPHEADER => $this->headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_SSL_VERIFYPEER => false
        ]);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($httpCode === 200) {
            $data = json_decode($response, true);
            if ($data['success']) {
                return $data['data'];
            } else {
                throw new Exception($data['message'] ?? 'API request failed');
            }
        } else {
            throw new Exception("HTTP Error: " . $httpCode);
        }
    }
}

// Usage Example
try {
    $api = new RIVO9API('sk-your-api-key-here');
    $brandData = $api->extractBrandData('https://apple.com');
    
    if ($brandData) {
        echo "Brand Name: " . ($brandData['Company']['Name'] ?? 'Unknown') . "\\n";
        echo "Logo: " . ($brandData['Logo']['Logo'] ?? 'Not found') . "\\n";
        echo "Colors Found: " . count($brandData['Colors'] ?? []) . "\\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\\n";
}

?>`}
              </CodeBlock>
            </TabsContent>

            <TabsContent value="curl">
              <CodeBlock language="bash" title="cURL Command">
{`#!/bin/bash

# Basic cURL request
curl -X POST "http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key-here" \\
  -H "Accept: application/json" \\
  -H "User-Agent: RIVO9-cURL-Client/1.0" \\
  -d '{
    "url": "https://apple.com",
    "options": {
      "extractLogo": true,
      "extractColors": true,
      "extractFonts": true,
      "extractCompanyInfo": true
    }
  }' \\
  --timeout 30

# With error handling and formatted output
API_KEY="sk-your-api-key-here"
URL="https://apple.com"

response=$(curl -s -X POST "http://202.65.155.125:8080/myapp/api/v1/secure/rivofetch" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $API_KEY" \\
  -H "Accept: application/json" \\
  -w "HTTPSTATUS:%{http_code}" \\
  -d "{
    \\"url\\": \\"$URL\\",
    \\"options\\": {
      \\"extractLogo\\": true,
      \\"extractColors\\": true,
      \\"extractFonts\\": true,
      \\"extractCompanyInfo\\": true
    }
  }")

# Extract HTTP status and body
http_code=$(echo $response | tr -d '\\n' | sed -e 's/.*HTTPSTATUS://')
body=$(echo $response | sed -e 's/HTTPSTATUS:.*//g')

if [ $http_code -eq 200 ]; then
    echo "Success! Brand data extracted:"
    echo $body | jq '.'
else
    echo "Error: HTTP $http_code"
    echo $body | jq '.'
fi`}
              </CodeBlock>
            </TabsContent>
          </Tabs>
        </div>

        {/* Support & Resources */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-gray-900">Support & Resources</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Book className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">Documentation</h4>
                <p className="text-sm text-gray-600">Complete API reference and guides</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Activity className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">Status Page</h4>
                <p className="text-sm text-gray-600">Real-time API status and uptime</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Terminal className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">API Explorer</h4>
                <p className="text-sm text-gray-600">Interactive API testing tool</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">Support</h4>
                <p className="text-sm text-gray-600">Get help from our team</p>
              </CardContent>
            </Card>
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