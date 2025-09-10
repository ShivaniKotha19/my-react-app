import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Card, CardContent } from "../ui/card";
import { Separator } from "../ui/separator";
import { Mail, Phone, MapPin, MessageCircle, Building, Facebook, Twitter, Linkedin, Instagram, Youtube, Send, Clock, CheckCircle, ArrowRight, Calendar, Zap, Target } from "lucide-react";
import { Footer } from "../Footer";

// Contact Hero Section with Integrated Form
function ContactHeroWithForm({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    category: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'sales', label: 'Sales & Pricing' },
    { value: 'demo', label: 'Request Demo' },
    { value: 'support', label: 'Technical Support' },
    { value: 'partnership', label: 'Partnership Opportunities' },
    { value: 'feedback', label: 'Feedback & Suggestions' },
    { value: 'media', label: 'Media & Press' },
    { value: 'other', label: 'Other' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        company: '',
        phone: '',
        subject: '',
        category: '',
        message: ''
      });
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 py-12 md:py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-green-500/10 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/10 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-orange-500/10 rounded-full animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 text-white border border-white/30 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <MessageCircle className="w-4 h-4" />
              Get in Touch
            </div>
            
            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Let's Start a Conversation Today
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Have questions about RIVO9? Want to explore partnership opportunities? Our team is here to help you discover 
              how brand intelligence can transform your business strategy.
            </p>
            
            {/* Contact Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-colors duration-200">
                <Mail className="w-6 h-6 text-white mb-2" />
                <div className="text-white font-medium text-sm mb-1">Email Support</div>
                <div className="text-white/80 text-xs">24/7 Response Time</div>
              </div>
              <Button 
                size="lg"
                onClick={() => setCurrentPage('book-demo')}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 text-white h-auto p-4 flex flex-col items-start gap-2 transition-colors duration-200"
              >
                <Calendar className="w-6 h-6 text-white" />
                <div className="text-white font-medium text-sm mb-1">Book Your Demo</div>
                <div className="text-white/80 text-xs">Schedule a Call</div>
              </Button>
            </div>

            {/* Why Contact Us */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Why Contact RIVO9?</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Expert Consultation</div>
                    <div className="text-sm text-white/70">Get personalized advice from our brand intelligence experts</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Custom Solutions</div>
                    <div className="text-sm text-white/70">Explore tailored solutions for your specific business needs</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Partnership Opportunities</div>
                    <div className="text-sm text-white/70">Discover collaboration possibilities and strategic partnerships</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Technical Support</div>
                    <div className="text-sm text-white/70">Get help with implementation, APIs, and technical questions</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:sticky lg:top-8">
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Message Sent Successfully!</h3>
                  <p className="text-gray-600 mb-4">
                    Thank you for contacting us. Our team will respond to your inquiry within 24 hours.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 text-sm font-medium">
                      ✅ Confirmation email sent to {formData.email}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-3">
                      Send Us a Message
                    </h2>
                    <p className="text-lg text-gray-600">
                      We'd love to hear from you. Let's start a conversation.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Personal Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName" className="text-sm font-medium text-gray-900 mb-1 block">
                          Full Name *
                        </Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          required
                          placeholder="Enter your full name"
                          className="h-10"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-gray-900 mb-1 block">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="Enter your email address"
                          className="h-10"
                        />
                      </div>
                    </div>

                    {/* Company and Phone */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="company" className="text-sm font-medium text-gray-900 mb-1 block">
                          Company (Optional)
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Your company name"
                          className="h-10"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-gray-900 mb-1 block">
                          Phone Number (Optional)
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Your phone number"
                          className="h-10"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium text-gray-900 mb-1 block">
                        Subject *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        placeholder="What is this regarding?"
                        className="h-10"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <Label htmlFor="category" className="text-sm font-medium text-gray-900 mb-1 block">
                        Inquiry Type *
                      </Label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        required
                        className="w-full h-10 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      >
                        <option value="">Select inquiry type</option>
                        {categories.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-gray-900 mb-1 block">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Please tell us more about your inquiry. We'd love to help you..."
                        rows={4}
                        className="resize-none text-sm"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 font-medium"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <div className="text-center">
                      <p className="text-xs text-gray-500">
                        By sending a message, you agree to our{' '}
                        <a href="/privacy-policy" className="text-blue-600 hover:text-blue-700 cursor-pointer">
                          Privacy Policy
                        </a>. We respect your privacy.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// Enhanced Contact Info Section
function ContactInfoSection() {
  const socialLinks = [
    { 
      name: "Facebook", 
      icon: Facebook, 
      url: "https://facebook.com/rivo9", 
      color: "hover:bg-blue-600 hover:text-white hover:scale-110",
      followers: "12K+"
    },
    { 
      name: "Twitter", 
      icon: Twitter, 
      url: "https://twitter.com/rivo9", 
      color: "hover:bg-blue-400 hover:text-white hover:scale-110",
      followers: "8.5K+"
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      url: "https://linkedin.com/company/rivo9", 
      color: "hover:bg-blue-700 hover:text-white hover:scale-110",
      followers: "15K+"
    },
    { 
      name: "Instagram", 
      icon: Instagram, 
      url: "https://instagram.com/rivo9", 
      color: "hover:bg-pink-600 hover:text-white hover:scale-110",
      followers: "5.2K+"
    },
    { 
      name: "YouTube", 
      icon: Youtube, 
      url: "https://youtube.com/@rivo9", 
      color: "hover:bg-red-600 hover:text-white hover:scale-110",
      followers: "3.8K+"
    }
  ];

  return (
    <section className="relative py-16 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-indigo-500/5 rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-purple-500/5 rounded-full animate-pulse delay-300"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Headquarters */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              Our Location
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              Visit Our Headquarters
            </h2>
            
            <Card className="bg-white/80 backdrop-blur-sm border border-white/50 p-6 hover:bg-white/90 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-900 mb-4">RIVO9 Headquarters</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-900">Fremont Business Park</p>
                        <p className="text-gray-700">42840 Christy St, Fremont, CA 94538</p>
                        <p className="text-gray-600">United States</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-blue-600" />
                      <a href="tel:+15104971079" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors cursor-pointer">
                        +1 510-497-1079
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <a href="mailto:hello@rivo9.com" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors cursor-pointer">
                        hello@rivo9.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="font-medium">Mon-Fri: 9:00 AM - 6:00 PM PST</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Social Media */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              Connect With Us
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              Stay Connected
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Follow us for the latest updates, brand insights, feature announcements, and industry trends.
            </p>
            
            <div className="grid grid-cols-5 gap-4 mb-8">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl flex items-center justify-center ${social.color} transition-all duration-300 group cursor-pointer`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <IconComponent className="w-5 h-5 text-gray-700 group-hover:text-current transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
            
            <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0 p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <h4 className="text-lg font-black text-white">Get Notified</h4>
              </div>
              <p className="text-white/90 leading-relaxed">
                Follow us on any platform to receive updates about new features, brand insights, 
                industry reports, and platform announcements delivered to your feed.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

// Enhanced Call-to-Action Section
function CallToActionSection({ setCurrentPage }) {
  const ctaOptions = [
    {
      title: "Start Free Trial",
      description: "Get instant access to RIVO9's powerful brand intelligence platform",
      icon: <Zap className="w-5 h-5" />,
      action: "Get Started Free",
      variant: "default" as const,
      gradient: "from-blue-500/20 to-indigo-500/20",
      onClick: () => setCurrentPage('signup')
    },
    {
      title: "Schedule Demo",
      description: "See RIVO9 in action with a personalized walkthrough session",
      icon: <Calendar className="w-5 h-5" />,
      action: "Book Demo",
      variant: "outline" as const,
      gradient: "from-indigo-500/20 to-purple-500/20",
      onClick: () => setCurrentPage('book-demo')
    }
  ];

  return (
    <section className="relative py-10 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-16 h-16 bg-white/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 bg-white/5 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/5 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/3 w-14 h-14 bg-white/5 rounded-full animate-pulse delay-700"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-white/5"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Header Section */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white border border-white/30 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            <Target className="w-4 h-4" />
            Take Action
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
            Join thousands of brands using RIVO9 for powerful intelligence insights. Start your journey today.
          </p>
        </div>

        {/* CTA Options Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {ctaOptions.map((option, index) => (
            <Card key={index} className={`bg-gradient-to-br ${option.gradient} backdrop-blur-sm border border-white/20 p-4 text-center hover:bg-white/20 transition-all duration-300 group hover:scale-105 cursor-pointer`}>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                <div className="text-white">
                  {option.icon}
                </div>
              </div>
              <h3 className="text-lg font-black text-white mb-2">{option.title}</h3>
              <p className="text-white/80 mb-4 leading-relaxed text-sm">{option.description}</p>
              <Button 
                variant={option.variant}
                onClick={option.onClick}
                className={option.variant === 'default' 
                  ? "bg-white text-blue-600 hover:bg-blue-50 border-0 w-full h-10 font-semibold" 
                  : "bg-transparent text-white border-white hover:bg-white/20 w-full h-10 font-semibold"
                }
              >
                {option.action}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-6">
          <p className="text-white/70 text-sm">
            No credit card required • Free 14-day trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}

// Main Contact Page Component
export function ContactPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <ContactHeroWithForm setCurrentPage={setCurrentPage} />
      <ContactInfoSection />
      <CallToActionSection setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}