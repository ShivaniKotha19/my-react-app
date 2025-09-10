import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { 
  Cookie, 
  Shield, 
  BarChart3, 
  Settings, 
  Target, 
  Clock, 
  Download,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Mail,
  Smartphone,
  Monitor,
  Globe,
  Eye,
  UserCheck,
  Database,
  Zap,
  PieChart,
  MousePointer,
  FileText,
  Info,
  ToggleLeft,
  ToggleRight,
  Trash2,
  Calendar,
  ExternalLink
} from "lucide-react";
import { Footer } from "../Footer";

// Hero Section
function CookiesHero({ setCurrentPage }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-orange-50 via-amber-50/70 to-yellow-50/60 overflow-hidden border-b border-gray-200">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/40 via-amber-100/30 to-yellow-100/40"></div>
        
        {/* Cookie-themed geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-orange-200/50 rounded-full rotate-12 opacity-60"></div>
        <div className="absolute top-40 right-32 w-24 h-40 border-2 border-amber-200/40 rounded-2xl rotate-45 opacity-50"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 border-2 border-yellow-200/60 rounded-lg opacity-70"></div>
        <div className="absolute bottom-20 right-1/4 w-36 h-20 border-2 border-orange-200/50 rounded-full rotate-12 opacity-60"></div>
        
        {/* Cookie icons floating */}
        <div className="absolute top-1/4 right-1/5">
          <div className="w-12 h-12 bg-orange-100/80 rounded-full flex items-center justify-center opacity-70">
            <Cookie className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-1/6">
          <div className="w-10 h-10 bg-amber-100/80 rounded-full flex items-center justify-center opacity-60">
            <Settings className="w-5 h-5 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-orange-100 text-orange-800 border-orange-200 px-4 py-2 rounded-full">
          <Clock className="w-4 h-4 mr-2" />
          Last updated: August 4, 2025
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
          Cookies Policy
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          This Cookies Policy explains how RIVO9 uses cookies and similar technologies to recognize you 
          when you visit our website. Learn what these technologies are, why we use them, and your rights to control their use.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Support
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => window.print()}
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3"
          >
            <Download className="w-5 h-5 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>
    </section>
  );
}

// Quick Navigation Section
function QuickNavigation() {
  const sections = [
    { id: "what-are-cookies", title: "What Are Cookies?", icon: Cookie },
    { id: "why-we-use", title: "Why We Use Cookies", icon: Info },
    { id: "essential-cookies", title: "Essential Cookies", icon: Shield },
    { id: "analytics-cookies", title: "Analytics Cookies", icon: BarChart3 },
    { id: "functional-cookies", title: "Functional Cookies", icon: Settings },
    { id: "advertising-cookies", title: "Advertising Cookies", icon: Target },
    { id: "managing-cookies", title: "Managing Cookies", icon: ToggleLeft },
    { id: "contact", title: "Contact Us", icon: Mail }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-gray-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Navigation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {sections.map((section, index) => {
            const IconComponent = section.icon;
            return (
              <button
                key={index}
                onClick={() => scrollToSection(section.id)}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-gray-200 hover:border-orange-300 hover:shadow-sm transition-all duration-200 group"
              >
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <IconComponent className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center leading-tight">
                  {section.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Section Component
function CookiesSection({ id, icon: Icon, title, children, highlight = false }) {
  return (
    <section id={id} className={`py-12 ${highlight ? 'bg-orange-50' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-3xl font-black text-gray-900">{title}</h2>
        </div>
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>
    </section>
  );
}

// Cookie Type Card Component
function CookieTypeCard({ icon: Icon, title, description, color = "blue" }) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    indigo: "bg-indigo-100 text-indigo-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600"
  };

  return (
    <Card className="p-6 h-full hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 ${colorClasses[color]} rounded-lg flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}

// Cookie Management Component
function CookieManagementCard({ title, description, defaultEnabled = false, essential = false }) {
  const [isEnabled, setIsEnabled] = useState(defaultEnabled);

  return (
    <Card className="p-6">
      <CardContent className="p-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              {essential && (
                <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">
                  Required
                </Badge>
              )}
            </div>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>
          <div className="flex items-center gap-2">
            <Switch 
              checked={essential ? true : isEnabled}
              onCheckedChange={essential ? undefined : setIsEnabled}
              disabled={essential}
            />
            <span className="text-sm text-gray-600">
              {essential ? 'Required' : (isEnabled ? 'Enabled' : 'Disabled')}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Main Cookies Policy Page Component
export function CookiesPolicyPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <CookiesHero setCurrentPage={setCurrentPage} />
      <QuickNavigation />
      
      {/* 1. What Are Cookies? */}
      <CookiesSection id="what-are-cookies" icon={Cookie} title="1. What Are Cookies?">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Cookie className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-bold text-orange-800">Understanding Cookies</h3>
          </div>
          <p className="text-orange-700 mb-4">
            Cookies are small data files stored on your device when you visit a website. They are widely used to make websites work efficiently, as well as to provide information to the site owners.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Session Cookies</h3>
              </div>
              <p className="text-gray-600 mb-3">
                Deleted when you close your browser
              </p>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Temporary storage</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Persistent Cookies</h3>
              </div>
              <p className="text-gray-600 mb-3">
                Remain until they expire or are deleted manually
              </p>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600">Long-term storage</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </CookiesSection>

      <Separator />

      {/* 2. Why We Use Cookies */}
      <CookiesSection id="why-we-use" icon={Info} title="2. Why We Use Cookies" highlight={true}>
        <p className="text-lg text-gray-700 mb-8">
          We use cookies for the following purposes to enhance your experience on RIVO9:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CookieTypeCard 
            icon={Shield}
            title="Essential Functionality"
            description="Enable core website features like user authentication, form submissions, and secure browsing."
            color="blue"
          />
          
          <CookieTypeCard 
            icon={BarChart3}
            title="Performance Analytics"
            description="Help us understand how users interact with RIVO9 to improve performance and user experience."
            color="indigo"
          />
          
          <CookieTypeCard 
            icon={Settings}
            title="User Preferences"
            description="Remember your settings, language preferences, and customization choices for a personalized experience."
            color="green"
          />
          
          <CookieTypeCard 
            icon={Target}
            title="Marketing & Advertising"
            description="Deliver personalized content and measure the effectiveness of our marketing campaigns."
            color="purple"
          />
        </div>
      </CookiesSection>

      <Separator />

      {/* 3. Essential Cookies */}
      <CookiesSection id="essential-cookies" icon={Shield} title="3. Essential Cookies">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-bold text-red-800">Required for Basic Functionality</h3>
          </div>
          <p className="text-red-700">
            These cookies are necessary for the site to function properly. They enable core features like login sessions, 
            form submissions, and security measures.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              icon: UserCheck, 
              title: "Authentication", 
              desc: "Keep you logged in during your session"
            },
            { 
              icon: Shield, 
              title: "Security", 
              desc: "Protect against cross-site request forgery (CSRF)"
            },
            { 
              icon: FileText, 
              title: "Form Data", 
              desc: "Remember form inputs to prevent data loss"
            }
          ].map((item, index) => (
            <Card key={index} className="p-6 text-center">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </CookiesSection>

      <Separator />

      {/* 4. Analytics Cookies */}
      <CookiesSection id="analytics-cookies" icon={BarChart3} title="4. Performance & Analytics Cookies" highlight={true}>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-bold text-orange-800">Understanding User Behavior</h3>
          </div>
          <p className="text-orange-700">
            These help us understand how users interact with RIVO9 through tools like Google Analytics to improve 
            performance and user experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">What We Track:</h3>
            <div className="space-y-3">
              {[
                "Page views and popular content",
                "User journey and navigation patterns",
                "Site performance and loading times",
                "Device and browser information"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Analytics Tools:</h3>
            <div className="space-y-3">
              {[
                { tool: "Google Analytics", desc: "Website traffic and user behavior" },
                { tool: "Hotjar", desc: "User session recordings and heatmaps" },
                { tool: "Mixpanel", desc: "Product analytics and user engagement" }
              ].map((item, index) => (
                <div key={index} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-2 mb-1">
                    <PieChart className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-gray-900">{item.tool}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CookiesSection>

      <Separator />

      {/* 5. Managing Cookies */}
      <CookiesSection id="managing-cookies" icon={ToggleLeft} title="5. Managing Your Cookie Preferences" highlight={true}>
        <p className="text-lg text-gray-700 mb-8">
          You have the right to accept or reject cookies. You can manage your preferences through several methods:
        </p>
        
        <div className="space-y-4 mb-8">
          <CookieManagementCard 
            title="Essential Cookies"
            description="Required for the website to function properly. Cannot be disabled."
            defaultEnabled={true}
            essential={true}
          />
          
          <CookieManagementCard 
            title="Performance & Analytics"
            description="Help us understand how you use our website to improve your experience."
            defaultEnabled={true}
          />
          
          <CookieManagementCard 
            title="Functional Cookies"
            description="Remember your preferences and settings for a personalized experience."
            defaultEnabled={true}
          />
          
          <CookieManagementCard 
            title="Advertising & Marketing"
            description="Used to deliver relevant advertisements and measure campaign effectiveness."
            defaultEnabled={false}
          />
        </div>
      </CookiesSection>

      <Separator />

      {/* Contact Section */}
      <CookiesSection id="contact" icon={Mail} title="Contact Us">
        <p className="text-lg text-gray-700 mb-6">
          If you have questions about our cookie usage or this policy, please contact us:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Support Team</h3>
              </div>
              <p className="text-gray-600 mb-4">For cookie and privacy questions</p>
              <a 
                href="mailto:privacy@rivo9.com" 
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                📧 privacy@rivo9.com
              </a>
            </CardContent>
          </Card>
          
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Website</h3>
              </div>
              <p className="text-gray-600 mb-4">Visit our main website</p>
              <a 
                href="https://www.rivo9.com" 
                className="text-blue-600 hover:text-blue-700 font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                🌐 www.rivo9.com
              </a>
            </CardContent>
          </Card>
        </div>
      </CookiesSection>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-4">
            Questions About Cookies?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Our team is here to help you understand and manage your cookie preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3"
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Support
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('landing')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 transition-colors duration-200"
            >
              Back to Home
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}