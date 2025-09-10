import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  FileText, 
  UserCheck, 
  Shield, 
  Users, 
  Code, 
  CreditCard, 
  Copyright, 
  XCircle,
  AlertTriangle,
  Scale,
  RefreshCw,
  Mail,
  CheckCircle,
  Clock,
  Download,
  ArrowRight,
  ExternalLink,
  Gavel,
  BookOpen,
  Settings,
  Key,
  DollarSign
} from "lucide-react";
import { Footer } from "../Footer";

// Hero Section
function TermsHero({ setCurrentPage }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-green-50 via-emerald-50/70 to-teal-50/60 overflow-hidden border-b border-gray-200">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100/40 via-emerald-100/30 to-teal-100/40"></div>
        
        {/* Terms-themed geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-green-200/50 rounded-lg rotate-12 opacity-60"></div>
        <div className="absolute top-40 right-32 w-24 h-40 border-2 border-emerald-200/40 rounded-2xl rotate-45 opacity-50"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 border-2 border-teal-200/60 rounded-full opacity-70"></div>
        <div className="absolute bottom-20 right-1/4 w-36 h-20 border-2 border-green-200/50 rounded-xl rotate-12 opacity-60"></div>
        
        {/* Legal icons floating */}
        <div className="absolute top-1/4 right-1/5">
          <div className="w-12 h-12 bg-green-100/80 rounded-full flex items-center justify-center opacity-70">
            <Scale className="w-6 h-6 text-green-600" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-1/6">
          <div className="w-10 h-10 bg-emerald-100/80 rounded-full flex items-center justify-center opacity-60">
            <FileText className="w-5 h-5 text-emerald-600" />
          </div>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-green-100 text-green-800 border-green-200 px-4 py-2 rounded-full">
          <Clock className="w-4 h-4 mr-2" />
          Last updated: August 4, 2025
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
          Terms of Service
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          Welcome to RIVO9. These Terms of Service govern your use of our website, products, 
          services, APIs, and applications. By accessing or using RIVO9, you agree to be bound by these Terms.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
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
    { id: "eligibility", title: "Eligibility", icon: UserCheck },
    { id: "account-registration", title: "Account Registration", icon: Users },
    { id: "use-of-services", title: "Use of Services", icon: Shield },
    { id: "api-usage", title: "API Usage", icon: Code },
    { id: "paid-plans", title: "Paid Plans & Billing", icon: CreditCard },
    { id: "intellectual-property", title: "Intellectual Property", icon: Copyright },
    { id: "termination", title: "Termination", icon: XCircle },
    { id: "disclaimers", title: "Disclaimers", icon: AlertTriangle },
    { id: "limitation-liability", title: "Limitation of Liability", icon: Shield },
    { id: "changes", title: "Changes to Terms", icon: RefreshCw },
    { id: "governing-law", title: "Governing Law", icon: Scale },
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
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-sm transition-all duration-200 group"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <IconComponent className="w-4 h-4 text-green-600" />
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
function TermsSection({ id, icon: Icon, title, children, highlight = false }) {
  return (
    <section id={id} className={`py-12 ${highlight ? 'bg-green-50' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-green-600" />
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

// Requirements Card Component
function RequirementCard({ icon: Icon, title, description }) {
  return (
    <Card className="p-6 h-full hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
}

// Prohibited Activities Component
function ProhibitedActivity({ icon: Icon, title, description }) {
  return (
    <Card className="p-6 bg-gradient-to-br from-red-50 to-pink-50 border-red-200">
      <CardContent className="p-0">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-700">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Feature Card Component
function FeatureCard({ icon: Icon, title, items }) {
  return (
    <Card className="p-6 h-full hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Main Terms of Service Page Component
export function TermsOfServicePage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <TermsHero setCurrentPage={setCurrentPage} />
      <QuickNavigation />
      
      {/* 1. Eligibility */}
      <TermsSection id="eligibility" icon={UserCheck} title="1. Eligibility">
        <p className="text-lg text-gray-700 mb-8">
          To use RIVO9, you must meet the following requirements:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RequirementCard 
            icon={Clock}
            title="Age Requirement"
            description="Be at least 16 years old (or the legal age in your country)"
          />
          
          <RequirementCard 
            icon={FileText}
            title="Legal Authority"
            description="Have the legal authority to enter into a binding contract"
          />
          
          <RequirementCard 
            icon={Scale}
            title="Legal Compliance"
            description="Use the service in compliance with all applicable laws and regulations"
          />
        </div>
      </TermsSection>

      <Separator />

      {/* 2. Account Registration */}
      <TermsSection id="account-registration" icon={Users} title="2. Account Registration" highlight={true}>
        <p className="text-lg text-gray-700 mb-8">
          You may need to create an account to access certain features. When you do, you agree to:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <FeatureCard 
            icon={CheckCircle}
            title="Your Responsibilities"
            items={[
              "Provide accurate and complete information",
              "Keep your login credentials confidential",
              "Be responsible for all activities under your account",
              "Update information when it changes"
            ]}
          />
          
          <FeatureCard 
            icon={Shield}
            title="Our Rights"
            items={[
              "Suspend accounts for Terms violations",
              "Terminate accounts involved in fraud",
              "Monitor for abusive activities",
              "Require additional verification"
            ]}
          />
        </div>
        
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            <h3 className="text-lg font-bold text-amber-800">Account Security</h3>
          </div>
          <p className="text-amber-700">
            RIVO9 reserves the right to suspend or terminate accounts found to be in violation of these terms 
            or involved in fraudulent or abusive activities.
          </p>
        </div>
      </TermsSection>

      <Separator />

      {/* 3. Use of Services */}
      <TermsSection id="use-of-services" icon={Shield} title="3. Use of Services">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-bold text-green-800">Use RIVO9 for lawful purposes only</h3>
          </div>
          <p className="text-green-700">
            Our platform is designed to help you explore brand data, reviews, and insights responsibly.
          </p>
        </div>
        
        <p className="text-lg text-gray-700 mb-6">You must not engage in the following prohibited activities:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ProhibitedActivity 
            icon={Key}
            title="Unauthorized Access"
            description="Access or attempt to access our systems without authorization"
          />
          
          <ProhibitedActivity 
            icon={Code}
            title="System Interference"
            description="Scrape, copy, or reverse-engineer our services or data"
          />
          
          <ProhibitedActivity 
            icon={Mail}
            title="Harmful Content"
            description="Use our services to transmit spam or harmful content"
          />
          
          <ProhibitedActivity 
            icon={Copyright}
            title="Rights Infringement"
            description="Infringe upon the rights of others, including intellectual property"
          />
        </div>
        
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800">
            <strong>Monitoring:</strong> RIVO9 may monitor usage to enforce these policies and ensure platform integrity.
          </p>
        </div>
      </TermsSection>

      <Separator />

      {/* 4. API Usage */}
      <TermsSection id="api-usage" icon={Code} title="4. API Usage" highlight={true}>
        <p className="text-lg text-gray-700 mb-8">
          If you use our developer APIs, you must comply with additional requirements:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Rate Limits</h3>
              <p className="text-gray-600">Respect all applicable rate limits and usage restrictions</p>
            </CardContent>
          </Card>
          
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Guidelines</h3>
              <p className="text-gray-600">Follow branding and attribution guidelines</p>
            </CardContent>
          </Card>
          
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">License Agreement</h3>
              <p className="text-gray-600">Comply with our separate API License Agreement</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <XCircle className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-bold text-red-800">API Abuse Policy</h3>
          </div>
          <p className="text-red-700">
            Abuse of APIs may result in suspension or permanent termination of access to protect our infrastructure and other users.
          </p>
        </div>
      </TermsSection>

      <Separator />

      {/* 5. Paid Plans & Billing */}
      <TermsSection id="paid-plans" icon={CreditCard} title="5. Paid Plans & Billing">
        <p className="text-lg text-gray-700 mb-8">
          Some features require a subscription or one-time payment. By purchasing, you agree to:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <FeatureCard 
            icon={DollarSign}
            title="Payment Terms"
            items={[
              "Pay all applicable fees, including taxes",
              "Authorize RIVO9 to charge your payment method",
              "Accept automatic renewals for subscriptions",
              "Provide accurate billing information"
            ]}
          />
          
          <FeatureCard 
            icon={AlertTriangle}
            title="Important Notes"
            items={[
              "Failure to pay may result in service suspension",
              "Refunds subject to our Refund Policy",
              "Price changes will be communicated in advance",
              "Cancel anytime through your account dashboard"
            ]}
          />
        </div>
        
        <div className="p-6 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg text-white">
          <h3 className="text-xl font-bold mb-3">Need Help with Billing?</h3>
          <p className="mb-4">For cancellation, upgrades, or refunds, please refer to our Refund Policy or contact support.</p>
          <Button 
            onClick={() => setCurrentPage('contact')}
            className="bg-white text-indigo-600 hover:bg-gray-100"
          >
            <Mail className="w-4 h-4 mr-2" />
            Contact Billing Support
          </Button>
        </div>
      </TermsSection>

      <Separator />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-4">
            Questions About Our Terms?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Our legal team is here to help clarify any questions about our terms of service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Legal Team
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('landing')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 transition-colors duration-200"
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