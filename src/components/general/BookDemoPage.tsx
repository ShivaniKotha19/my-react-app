import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card } from "../ui/card";
import { Calendar, Clock, Users, CheckCircle, Target } from "lucide-react";
import { Footer } from "../Footer";

// Demo Booking Hero Section with Integrated Form
function DemoHeroWithForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    jobTitle: '',
    phone: '',
    employees: '',
    useCase: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const employeeSizes = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-1000', label: '201-1000 employees' },
    { value: '1000+', label: '1000+ employees' }
  ];

  const useCases = [
    { value: 'competitor-analysis', label: 'Competitor Analysis' },
    { value: 'brand-monitoring', label: 'Brand Monitoring' },
    { value: 'market-research', label: 'Market Research' },
    { value: 'partnership-discovery', label: 'Partnership Discovery' },
    { value: 'investment-research', label: 'Investment Research' },
    { value: 'other', label: 'Other' }
  ];

  const timeSlots = [
    { value: '9-10am', label: '9:00 - 10:00 AM' },
    { value: '10-11am', label: '10:00 - 11:00 AM' },
    { value: '11-12pm', label: '11:00 AM - 12:00 PM' },
    { value: '1-2pm', label: '1:00 - 2:00 PM' },
    { value: '2-3pm', label: '2:00 - 3:00 PM' },
    { value: '3-4pm', label: '3:00 - 4:00 PM' },
    { value: '4-5pm', label: '4:00 - 5:00 PM' }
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
        jobTitle: '',
        phone: '',
        employees: '',
        useCase: '',
        preferredDate: '',
        preferredTime: '',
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
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 py-12 md:py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="absolute top-10 left-10 w-24 h-24 bg-white/8 rounded-full animate-pulse" />
        <div className="absolute bottom-10 right-10 w-20 h-20 bg-white/5 rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-500" />
        <div className="absolute top-1/4 right-1/3 w-18 h-18 bg-white/6 rounded-full animate-pulse delay-700" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 text-white border border-white/30 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <Calendar className="w-4 h-4" />
              Book Your Demo
            </div>
            
            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              See RIVO9 in Action
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 block">
                Book Your Demo Today
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Get a personalized 30-minute demo and discover how RIVO9 can transform your brand intelligence strategy. 
              See real results and ask questions directly to our product experts.
            </p>
            
            {/* Demo Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-colors duration-200">
                <Clock className="w-6 h-6 text-white mb-2" />
                <div className="text-white font-medium text-sm mb-1">30 Minutes</div>
                <div className="text-white/80 text-xs">Free Demo Session</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-colors duration-200">
                <Users className="w-6 h-6 text-white mb-2" />
                <div className="text-white font-medium text-sm mb-1">Product Expert</div>
                <div className="text-white/80 text-xs">Personalized Walkthrough</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/15 transition-colors duration-200">
                <Target className="w-6 h-6 text-white mb-2" />
                <div className="text-white font-medium text-sm mb-1">Custom Use Cases</div>
                <div className="text-white/80 text-xs">Tailored to Your Needs</div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">What to Expect</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Product Walkthrough</div>
                    <div className="text-sm text-white/70">See RIVO9's key features and capabilities in action</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Custom Use Cases</div>
                    <div className="text-sm text-white/70">Explore how RIVO9 solves your specific challenges</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Live Q&A Session</div>
                    <div className="text-sm text-white/70">Ask questions and get expert answers</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-white">Implementation Guidance</div>
                    <div className="text-sm text-white/70">Learn about setup, integration, and best practices</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Demo Form */}
          <div className="lg:sticky lg:top-8">
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Demo Booked Successfully!</h3>
                  <p className="text-gray-600 mb-4">
                    Thank you for booking a demo. Our team will contact you within 2 hours to confirm your session.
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
                      Book Your Demo
                    </h2>
                    <p className="text-lg text-gray-600">
                      Schedule a 30-minute session with our experts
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
                          Work Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="Enter your work email"
                          className="h-10"
                        />
                      </div>
                    </div>

                    {/* Company Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="company" className="text-sm font-medium text-gray-900 mb-1 block">
                          Company *
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          placeholder="Your company name"
                          className="h-10"
                        />
                      </div>
                      <div>
                        <Label htmlFor="jobTitle" className="text-sm font-medium text-gray-900 mb-1 block">
                          Job Title *
                        </Label>
                        <Input
                          id="jobTitle"
                          name="jobTitle"
                          value={formData.jobTitle}
                          onChange={handleInputChange}
                          required
                          placeholder="Your job title"
                          className="h-10"
                        />
                      </div>
                    </div>

                    {/* Company Size */}
                    <div>
                      <Label htmlFor="employees" className="text-sm font-medium text-gray-900 mb-1 block">
                        Company Size *
                      </Label>
                      <select
                        id="employees"
                        name="employees"
                        value={formData.employees}
                        onChange={handleInputChange}
                        required
                        className="w-full h-10 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      >
                        <option value="">Select company size</option>
                        {employeeSizes.map((size) => (
                          <option key={size.value} value={size.value}>
                            {size.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Use Case */}
                    <div>
                      <Label htmlFor="useCase" className="text-sm font-medium text-gray-900 mb-1 block">
                        Primary Use Case *
                      </Label>
                      <select
                        id="useCase"
                        name="useCase"
                        value={formData.useCase}
                        onChange={handleInputChange}
                        required
                        className="w-full h-10 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      >
                        <option value="">Select your primary use case</option>
                        {useCases.map((useCase) => (
                          <option key={useCase.value} value={useCase.value}>
                            {useCase.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Schedule */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="preferredDate" className="text-sm font-medium text-gray-900 mb-1 block">
                          Preferred Date *
                        </Label>
                        <Input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={handleInputChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="h-10"
                        />
                      </div>
                      <div>
                        <Label htmlFor="preferredTime" className="text-sm font-medium text-gray-900 mb-1 block">
                          Preferred Time (PST) *
                        </Label>
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleInputChange}
                          required
                          className="w-full h-10 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        >
                          <option value="">Select preferred time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot.value} value={slot.value}>
                              {slot.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Additional Message */}
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-gray-900 mb-1 block">
                        Anything you'd like us to cover? (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Let us know specific features or use cases you'd like to explore..."
                        rows={3}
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
                          Booking Demo...
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 mr-2" />
                          Book Demo Session
                        </>
                      )}
                    </Button>

                    <div className="text-center">
                      <p className="text-xs text-gray-500">
                        By booking a demo, you agree to our{' '}
                        <a href="/privacy-policy" className="text-blue-600 hover:text-blue-700 cursor-pointer">
                          Privacy Policy
                        </a>. No spam, ever.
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



// Main Book Demo Page Component
export function BookDemoPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      <DemoHeroWithForm />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}