import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  Shield, 
  Eye, 
  Lock, 
  Users, 
  Database, 
  Globe, 
  Mail, 
  Settings, 
  FileText, 
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Download,
  Trash2,
  Edit3,
  Share2
} from "lucide-react";
import { Footer } from "../Footer";

// Hero Section
function PrivacyHero({ setCurrentPage }) {
  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-50 via-indigo-50/70 to-purple-50/60 overflow-hidden border-b border-gray-200">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-indigo-100/30 to-purple-100/40"></div>
        
        {/* Privacy-themed geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-blue-200/50 rounded-full opacity-60"></div>
        <div className="absolute top-40 right-32 w-24 h-40 border-2 border-indigo-200/40 rounded-2xl rotate-12 opacity-50"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 border-2 border-purple-200/60 rounded-lg rotate-45 opacity-70"></div>
        <div className="absolute bottom-20 right-1/4 w-36 h-20 border-2 border-blue-200/50 rounded-full opacity-60"></div>
        
        {/* Shield and lock icons floating */}
        <div className="absolute top-1/4 right-1/5">
          <div className="w-12 h-12 bg-blue-100/80 rounded-full flex items-center justify-center opacity-70">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-1/6">
          <div className="w-10 h-10 bg-indigo-100/80 rounded-full flex items-center justify-center opacity-60">
            <Lock className="w-5 h-5 text-indigo-600" />
          </div>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200 px-4 py-2 rounded-full">
          <Shield className="w-4 h-4 mr-2" />
          Last updated: August 4, 2025
        </Badge>
        
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
          Privacy Policy
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          At RIVO9, we value your privacy and are committed to protecting your personal data. 
          This Privacy Policy outlines how we collect, use, disclose, and safeguard your information.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Privacy Team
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
    { id: "who-we-are", title: "Who We Are", icon: Users },
    { id: "information-collect", title: "Information We Collect", icon: Database },
    { id: "how-we-use", title: "How We Use Info", icon: Settings },
    { id: "sharing", title: "Sharing Information", icon: Share2 },
    { id: "your-rights", title: "Your Rights", icon: CheckCircle },
    { id: "cookies", title: "Cookies & Tracking", icon: Eye },
    { id: "data-retention", title: "Data Retention", icon: Clock },
    { id: "security", title: "Data Security", icon: Shield },
    { id: "international", title: "International Transfers", icon: Globe },
    { id: "children", title: "Children's Privacy", icon: AlertTriangle },
    { id: "changes", title: "Policy Changes", icon: Edit3 },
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
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all duration-200 group"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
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
function PolicySection({ id, icon: Icon, title, children, highlight = false }) {
  return (
    <section id={id} className={`py-12 ${highlight ? 'bg-blue-50' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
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

// Data Types Card Component
function DataTypeCard({ icon: Icon, title, description, examples }) {
  return (
    <Card className="p-6 h-full hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="space-y-2">
          {examples.map((example, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">{example}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Rights Card Component
function RightsCard({ icon: Icon, title, description }) {
  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <CardContent className="p-0">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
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

// Main Privacy Policy Page Component
export function PrivacyPolicyPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <PrivacyHero setCurrentPage={setCurrentPage} />
      <QuickNavigation />
      
      {/* 1. Who We Are */}
      <PolicySection id="who-we-are" icon={Users} title="1. Who We Are">
        <p className="text-lg text-gray-700 leading-relaxed">
          RIVO9 is a brand intelligence and visibility platform that helps users explore brand data, 
          reviews, comparisons, and insights. We also offer developer APIs for accessing brand information.
        </p>
      </PolicySection>

      <Separator />

      {/* 2. Information We Collect */}
      <PolicySection id="information-collect" icon={Database} title="2. Information We Collect" highlight={true}>
        <p className="text-lg text-gray-700 mb-8">
          We collect different types of information to provide and improve our services:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DataTypeCard 
            icon={Users}
            title="Information You Provide"
            description="Data you directly share with us"
            examples={[
              "Account Details: Name, email, password",
              "Company name (optional)",
              "Payment Information",
              "Support requests and feedback",
              "Survey responses"
            ]}
          />
          
          <DataTypeCard 
            icon={Eye}
            title="Automatically Collected"
            description="Technical data from your interactions"
            examples={[
              "IP address and browser type",
              "Device information",
              "Pages visited and features used",
              "API calls made",
              "Cookies and tracking data"
            ]}
          />
          
          <DataTypeCard 
            icon={Share2}
            title="Third-Party Information"
            description="Data from external services"
            examples={[
              "Google, Facebook, LinkedIn logins",
              "Social media profile information",
              "Analytics and advertising data",
              "Partner integrations"
            ]}
          />
        </div>
      </PolicySection>

      <Separator />

      {/* 3. How We Use Your Information */}
      <PolicySection id="how-we-use" icon={Settings} title="3. How We Use Your Information">
        <p className="text-lg text-gray-700 mb-6">
          We use the collected information to:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Provide and maintain RIVO9 services",
            "Manage your account and subscriptions",
            "Improve website performance and user experience",
            "Send important updates and newsletters (opt-in only)",
            "Monitor and secure our platform",
            "Comply with legal obligations"
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </PolicySection>

      <Separator />

      {/* 4. Sharing Your Information */}
      <PolicySection id="sharing" icon={Share2} title="4. Sharing Your Information" highlight={true}>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-bold text-green-800">We do not sell your personal data.</h3>
          </div>
          <p className="text-green-700">
            Your privacy is our priority. We only share information in specific, limited circumstances.
          </p>
        </div>
        
        <p className="text-lg text-gray-700 mb-6">We may share information with:</p>
        
        <div className="space-y-4">
          {[
            { 
              title: "Service Providers", 
              desc: "Cloud hosting, payment processors, analytics tools",
              icon: Database 
            },
            { 
              title: "Analytics Tools", 
              desc: "Google Analytics and similar services for performance insights",
              icon: Eye 
            },
            { 
              title: "Law Enforcement", 
              desc: "Only when required by law or to protect our users",
              icon: Shield 
            }
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800">
            <strong>Important:</strong> All third parties are bound by confidentiality and data protection agreements.
          </p>
        </div>
      </PolicySection>

      <Separator />

      {/* 5. Your Rights and Choices */}
      <PolicySection id="your-rights" icon={CheckCircle} title="5. Your Rights and Choices">
        <p className="text-lg text-gray-700 mb-8">
          Depending on your region, you may have the following rights:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RightsCard 
            icon={Eye}
            title="Access Your Data"
            description="Request a copy of all personal data we have about you"
          />
          
          <RightsCard 
            icon={Edit3}
            title="Update Information"
            description="Correct or update your personal information at any time"
          />
          
          <RightsCard 
            icon={Trash2}
            title="Delete Your Data"
            description="Request deletion of your personal data (with some exceptions)"
          />
          
          <RightsCard 
            icon={Settings}
            title="Control Processing"
            description="Object to or restrict certain types of data processing"
          />
          
          <RightsCard 
            icon={ArrowRight}
            title="Data Portability"
            description="Export your data to use with another service"
          />
          
          <RightsCard 
            icon={Shield}
            title="Withdraw Consent"
            description="Withdraw your consent for data processing at any time"
          />
        </div>
        
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-white">
          <h3 className="text-xl font-bold mb-3">Exercise Your Rights</h3>
          <p className="mb-4">To exercise any of these rights, contact our privacy team:</p>
          <Button 
            onClick={() => setCurrentPage('contact')}
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            <Mail className="w-4 h-4 mr-2" />
            privacy@rivo9.com
          </Button>
        </div>
      </PolicySection>

      <Separator />

      {/* Continue with remaining sections... */}
      <PolicySection id="cookies" icon={Eye} title="6. Cookies and Tracking Technologies" highlight={true}>
        <p className="text-lg text-gray-700 mb-6">
          We use cookies and similar tools to:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            "Analyze website traffic and usage patterns",
            "Remember your preferences and settings",
            "Improve site functionality and performance",
            "Provide personalized experiences"
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-amber-800">
            <strong>Cookie Control:</strong> You can manage your cookie preferences through your browser settings 
            or our cookie consent banner when you first visit our site.
          </p>
        </div>
      </PolicySection>

      <Separator />

      <PolicySection id="data-retention" icon={Clock} title="7. Data Retention">
        <p className="text-lg text-gray-700">
          We retain your data only as long as necessary for the purposes stated in this policy or to comply with legal obligations. 
          When data is no longer needed, we securely delete or anonymize it.
        </p>
      </PolicySection>

      <Separator />

      <PolicySection id="security" icon={Shield} title="8. Data Security" highlight={true}>
        <p className="text-lg text-gray-700 mb-6">
          We implement strong technical and organizational measures to protect your data:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Encryption</h3>
              <p className="text-gray-600">HTTPS and secure storage encryption</p>
            </CardContent>
          </Card>
          
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Access Control</h3>
              <p className="text-gray-600">Limited access on need-to-know basis</p>
            </CardContent>
          </Card>
          
          <Card className="p-6 text-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Monitoring</h3>
              <p className="text-gray-600">Regular audits and security monitoring</p>
            </CardContent>
          </Card>
        </div>
      </PolicySection>

      <Separator />

      <PolicySection id="international" icon={Globe} title="9. International Data Transfers">
        <p className="text-lg text-gray-700">
          Your data may be processed outside your home country. We ensure appropriate safeguards 
          (e.g., Standard Contractual Clauses) are in place for international transfers to protect your privacy rights.
        </p>
      </PolicySection>

      <Separator />

      <PolicySection id="children" icon={AlertTriangle} title="10. Children's Privacy" highlight={true}>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <h3 className="text-lg font-bold text-red-800">Age Restriction</h3>
          </div>
          <p className="text-red-700 text-lg">
            RIVO9 is not intended for users under the age of 16. We do not knowingly collect personal information from children.
          </p>
        </div>
      </PolicySection>

      <Separator />

      <PolicySection id="changes" icon={Edit3} title="11. Changes to This Policy">
        <p className="text-lg text-gray-700">
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated 
          "Last updated" date. We encourage you to review this policy periodically.
        </p>
      </PolicySection>

      <Separator />

      <PolicySection id="contact" icon={Mail} title="12. Contact Us" highlight={true}>
        <p className="text-lg text-gray-700 mb-6">
          If you have any questions or concerns regarding this Privacy Policy or our data practices, contact us:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Privacy Team</h3>
              </div>
              <p className="text-gray-600 mb-4">For privacy-related questions and requests</p>
              <a 
                href="mailto:privacy@rivo9.com" 
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                📩 privacy@rivo9.com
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
      </PolicySection>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-4">
            Questions About Your Privacy?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Our privacy team is here to help. Don't hesitate to reach out with any concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3"
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Privacy Team
            </Button>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('landing')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 transition-colors duration-200"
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