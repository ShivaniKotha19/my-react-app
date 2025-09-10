import React, { useState } from 'react';
import svgPaths3 from "../../imports/svg-sxvdabfvk5";
import svgPaths4 from "../../imports/svg-rdlgr7ohn6";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { ChevronRight, Check, Shield, Clock, Lock } from "lucide-react";
import { Switch } from "../ui/switch";
import { Footer } from "../Footer";

// Hero Section
function PricingHero({ setCurrentPage }) {
  return (
    <section className="relative pt-20 pb-0 bg-white overflow-hidden border-b border-gray-200">
      {/* Clean Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-[0.015]">
          <div className="absolute top-20 left-20 w-32 h-32 border border-blue-200 rounded-2xl rotate-12"></div>
          <div className="absolute top-40 right-32 w-24 h-24 border border-slate-300 rounded-full"></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 border border-blue-300 rounded-lg rotate-45"></div>
          <div className="absolute bottom-40 right-1/4 w-28 h-28 border border-slate-200 rounded-2xl -rotate-12"></div>
        </div>
        
        {/* Simple pricing elements */}
        <div className="absolute top-24 right-24 opacity-[0.025]">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-blue-100 shadow-sm">
            <div className="space-y-2">
              <div className="w-16 h-3 bg-blue-200 rounded-full"></div>
              <div className="w-12 h-2 bg-slate-300 rounded-full"></div>
              <div className="w-20 h-2 bg-blue-100 rounded-full"></div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-28 left-24 opacity-[0.02]">
          <div className="flex items-end space-x-1">
            <div className="w-2 h-8 bg-blue-200 rounded-sm"></div>
            <div className="w-2 h-12 bg-blue-300 rounded-sm"></div>
            <div className="w-2 h-6 bg-slate-300 rounded-sm"></div>
            <div className="w-2 h-10 bg-blue-200 rounded-sm"></div>
          </div>
        </div>
        
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(59,130,246,0.04)_1px,transparent_0)] bg-[length:32px_32px] opacity-20"></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-black text-gray-900 mb-6">
          Flexible pricing for every stage of growth
        </h1>
        <p className="text-xl text-gray-600 mb-12">
          Start free. Scale with confidence. No hidden fees. Cancel anytime.
        </p>
        
        {/* Promotional Banner */}
        <div className="bg-blue-600 rounded-xl p-6 text-white mb-16">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3" />
              </div>
              <span className="text-lg">Claim your first domain for free. No credit card required.</span>
            </div>
            <Button 
              onClick={() => setCurrentPage('signup')}
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
            >
              Get Started →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pricing Card Component
function PricingCard({ plan, price, period, popular, description, features, buttonText, buttonVariant = "default", setCurrentPage, yearlySubtext }) {
  return (
    <Card className={`relative p-8 h-full ${popular ? 'border-blue-600 border-2 shadow-xl' : 'border-gray-200'}`}>
      {popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1">
          Most Popular
        </Badge>
      )}
      <CardContent className="p-0 h-full flex flex-col">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan}</h3>
          <div className="mb-4">
            <span className="text-4xl font-black text-gray-900">${price}</span>
            {period && <span className="text-gray-600 ml-1">/{period}</span>}
            {yearlySubtext && (
              <div className="mt-2">
                <span className="text-sm text-blue-600 font-medium">{yearlySubtext}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">{description}</p>
        </div>
        
        <Button 
          size="lg" 
          onClick={() => setCurrentPage('signup')}
          className={`w-full mb-8 ${buttonVariant === 'outline' ? 'border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
          variant={buttonVariant}
        >
          {buttonText}
        </Button>
        
        <div className="space-y-4 flex-grow">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Pricing Section
function PricingSection({ setCurrentPage }) {
  const [isYearly, setIsYearly] = useState(false);

  const getProPlan = () => {
    if (isYearly) {
      return {
        plan: "Pro",
        price: "20",
        period: "mo",
        popular: true,
        description: "Best for growing businesses",
        buttonText: "Start Scaling",
        buttonVariant: "default",
        yearlySubtext: "Billed yearly at $240 — pay for 11 months, get 1 free",
        features: [
          "5 claimed domains",
          "3 API keys",
          "1,000 API calls/mo",
          "Domain insights & summaries",
          "Priority support",
          "Advanced analytics",
          "Custom branding",
          "Team collaboration"
        ]
      };
    }
    
    return {
      plan: "Pro",
      price: "25",
      period: "month",
      popular: true,
      description: "Best for growing businesses",
      buttonText: "Start Scaling",
      buttonVariant: "default",
      features: [
        "5 claimed domains",
        "3 API keys",
        "1,000 API calls/mo",
        "Domain insights & summaries",
        "Priority support",
        "Advanced analytics",
        "Custom branding",
        "Team collaboration"
      ]
    };
  };

  const plans = [
    {
      plan: "Free",
      price: "0",
      period: "month",
      popular: false,
      description: "Perfect for getting started",
      buttonText: "Get Started",
      buttonVariant: "outline",
      features: [
        "1 claimed domain",
        "1 API key",
        "100 API calls/mo",
        "Domain health & overview",
        "Basic analytics",
        "Community support"
      ]
    },
    getProPlan(),
    {
      plan: "Business",
      price: "Contact us",
      period: "",
      popular: false,
      description: "For enterprise needs",
      buttonText: "Talk to Sales",
      buttonVariant: "outline",
      features: [
        "Unlimited domains",
        "Unlimited API keys",
        "Unlimited API calls",
        "AI brand summaries",
        "Custom usage & SLA",
        "Dedicated account manager",
        "Custom integrations",
        "24/7 premium support",
        "Advanced security features"
      ]
    }
  ];

  return (
    <section className="pt-12 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Billing Toggle */}
        <div className="flex justify-center items-center mb-12">
          <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-200">
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-lg transition-all duration-200 ${!isYearly ? 'bg-blue-600 text-white font-medium' : 'text-gray-600'}`}>
                Monthly
              </span>
              <Switch 
                checked={isYearly}
                onCheckedChange={setIsYearly}
                className="data-[state=checked]:bg-blue-600"
              />
              <span className={`px-4 py-2 rounded-lg transition-all duration-200 ${isYearly ? 'bg-blue-600 text-white font-medium' : 'text-gray-600'}`}>
                Yearly
              </span>
              {isYearly && (
                <div className="ml-2">
                  <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                    Save 20%
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="transition-all duration-300 ease-in-out">
              <PricingCard {...plan} setCurrentPage={setCurrentPage} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqs = [
    {
      question: "What is an API call?",
      answer: "An API call is a single request made to our RIVO9 API to retrieve brand data, such as logos, colors, or metadata for a specific domain."
    },
    {
      question: "Can I change my plan later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle, and we'll prorate any differences."
    },
    {
      question: "What happens if I exceed my quota?",
      answer: "If you exceed your monthly API call limit, your requests will be temporarily throttled. You can upgrade your plan or purchase additional API calls to continue using the service."
    },
    {
      question: "Can I invite team members?",
      answer: "Yes, Pro and Business plans include team collaboration features. You can invite team members and manage their access to your RIVO9 workspace."
    },
    {
      question: "Do you offer custom integrations?",
      answer: "Yes, our Business plan includes custom integrations and dedicated support to help you integrate RIVO9 seamlessly with your existing workflow."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes, our Free plan allows you to start using RIVO9 immediately with no credit card required. You can upgrade to a paid plan as your needs grow."
    },
    {
      question: "What payment methods do you support?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and support automatic billing. Enterprise customers can also pay via invoice."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Frequently asked questions
          </h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Collapsible
              key={index}
              open={openItems[index]}
              onOpenChange={() => toggleItem(index)}
            >
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <span className="text-left font-medium text-gray-900">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-gray-600 transition-transform ${
                      openItems[index] ? 'rotate-90' : ''
                    }`} 
                  />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="px-6 py-4 text-gray-700 bg-gray-25">
                  {faq.answer}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </section>
  );
}

// Trust Indicators Section
function TrustSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">PCI Compliant Payments</h3>
            <p className="text-sm text-gray-600">Your payment information is secure and encrypted</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">99.9% uptime SLA</h3>
            <p className="text-sm text-gray-600">on Business</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Backed by secure</h3>
            <p className="text-sm text-gray-600">AWS Infrastructure</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection({ setCurrentPage }) {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-black mb-4">
          Ready to build the future?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of developers who are already leveraging RIVO9 to create groundbreaking applications.
        </p>
        <Button 
          size="lg" 
          onClick={() => setCurrentPage('signup')}
          className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
        >
          Get Started Free
        </Button>
      </div>
    </section>
  );
}

// Main Pricing Page Component
export function PricingPage({ setCurrentPage }) {
  return (
    <div>
      <PricingHero setCurrentPage={setCurrentPage} />
      <PricingSection setCurrentPage={setCurrentPage} />
      <FAQSection />
      <TrustSection />
      <CTASection setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}