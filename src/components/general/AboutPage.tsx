import React from 'react';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Search, 
  BarChart3, 
  Palette, 
  Brain, 
  TrendingUp,
  Users,
  Building2,
  Code,
  Target,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Sparkles,
  Rocket,
  Heart,
  Star
} from 'lucide-react';
import { Footer } from "../Footer";

export function AboutPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-amber-50 via-orange-50/60 to-teal-50/80 overflow-hidden border-b border-gray-200">
        {/* Unique Background Effects - Corporate Story Theme */}
        <div className="absolute inset-0">
          {/* Warm mesh gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100/30 via-amber-100/40 to-teal-100/35"></div>
          
          {/* Hexagonal honeycomb pattern */}
          <div className="absolute inset-0 opacity-8">
            <svg width="100%" height="100%" className="absolute inset-0">
              <defs>
                <pattern id="hexPattern" width="80" height="70" patternUnits="userSpaceOnUse">
                  <path d="M20,5 L60,5 L80,35 L60,65 L20,65 L0,35 Z" fill="none" stroke="#ea580c" strokeWidth="1" opacity="0.4"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexPattern)" />
            </svg>
          </div>
          
          {/* Abstract corporate shapes - representing growth, connection, vision */}
          <div className="absolute top-24 left-16 w-28 h-28 border-2 border-amber-300/60 rounded-full opacity-75 transform rotate-45"></div>
          <div className="absolute top-40 right-20 w-32 h-20 border-2 border-orange-300/50 rounded-3xl opacity-65 transform -rotate-12"></div>
          <div className="absolute bottom-32 left-1/5 w-24 h-36 border-2 border-teal-300/55 rounded-2xl opacity-70 transform rotate-6"></div>
          <div className="absolute bottom-20 right-1/4 w-40 h-24 border-2 border-amber-300/65 rounded-full opacity-80 transform -rotate-6"></div>
          
          {/* Story nodes - representing company milestones */}
          <div className="absolute top-28 right-1/2 w-5 h-5 bg-amber-400 rounded-full opacity-75" style={{animation: 'pulse 4s ease-in-out infinite'}}></div>
          <div className="absolute top-2/3 left-1/3 w-4 h-4 bg-orange-400 rounded-full opacity-80" style={{animation: 'pulse 5s ease-in-out infinite', animationDelay: '1s'}}></div>
          <div className="absolute bottom-2/5 right-1/3 w-6 h-6 bg-teal-400 rounded-full opacity-70" style={{animation: 'pulse 6s ease-in-out infinite', animationDelay: '2.5s'}}></div>
          <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-amber-500 rounded-full opacity-85" style={{animation: 'pulse 4.5s ease-in-out infinite', animationDelay: '0.8s'}}></div>
          
          {/* Organic connection paths - company journey */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 600">
            <path
              d="M100,200 Q200,150 300,200 Q400,250 500,200 Q600,150 700,200"
              fill="none"
              stroke="url(#journeyGradient)"
              strokeWidth="3"
              strokeDasharray="6,4"
            >
              <animate attributeName="stroke-dashoffset" values="0;20" dur="5s" repeatCount="indefinite"/>
            </path>
            <path
              d="M150,400 Q250,350 350,400 Q450,450 550,400 Q650,350 750,400"
              fill="none"
              stroke="url(#journeyGradient2)"
              strokeWidth="2"
              strokeDasharray="4,8"
            >
              <animate attributeName="stroke-dashoffset" values="0;12" dur="6s" repeatCount="indefinite"/>
            </path>
            <defs>
              <linearGradient id="journeyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ea580c" stopOpacity="0"/>
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="1"/>
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0"/>
              </linearGradient>
              <linearGradient id="journeyGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="0"/>
                <stop offset="50%" stopColor="#ea580c" stopOpacity="1"/>
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
              </linearGradient>
            </defs>
          </svg>
          
          {/* Floating story elements */}
          <div className="absolute top-20 left-2/3 transform -translate-x-1/2">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-200 to-orange-200 rounded-2xl opacity-65 flex items-center justify-center" style={{animation: 'float 6s ease-in-out infinite'}}>
              <Heart className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <div className="absolute top-1/3 left-1/6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-200 to-teal-200 rounded-full opacity-55 flex items-center justify-center" style={{animation: 'float 7s ease-in-out infinite', animationDelay: '1.5s'}}>
              <Building2 className="w-6 h-6 text-teal-600" />
            </div>
          </div>
          <div className="absolute bottom-1/4 right-1/6">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-200 to-amber-200 rounded-3xl opacity-70 flex items-center justify-center" style={{animation: 'float 5s ease-in-out infinite', animationDelay: '3s'}}>
              <Rocket className="w-7 h-7 text-amber-600" />
            </div>
          </div>
          
          {/* Abstract shapes representing vision and growth */}
          <div className="absolute top-1/2 right-1/5 w-20 h-8 bg-gradient-to-r from-transparent via-orange-200/40 to-transparent rounded-full transform rotate-45 opacity-60"></div>
          <div className="absolute bottom-1/2 left-1/4 w-16 h-6 bg-gradient-to-r from-transparent via-teal-200/40 to-transparent rounded-full transform -rotate-30 opacity-50"></div>
        </div>
        
        {/* Floating animation keyframes */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-8px) rotate(2deg); }
            50% { transform: translateY(-12px) rotate(0deg); }
            75% { transform: translateY(-6px) rotate(-2deg); }
          }
        `}</style>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 mr-2" />
              About RIVO9
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              The Intelligence Behind
              <br />
              <span className="text-blue-600">Modern Brands</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At RIVO9, we believe brands are more than just logos and taglines—they are living entities shaped by data, perception, and trust.
            </p>
            
            <p className="text-lg text-gray-500 mb-12 leading-relaxed">
              Our platform exists to bring transparency, structure, and insight to how brands are discovered, analyzed, and experienced across the digital landscape.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => setCurrentPage('signup')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Get Started Today
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                onClick={() => setCurrentPage('developers')}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3"
              >
                <Code className="w-5 h-5 mr-2" />
                Explore Our APIs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-red-100 text-red-800 border-red-200 px-4 py-2 rounded-full">
              <Heart className="w-4 h-4 mr-2" />
              Our Mission
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Empowering the Future of
              <br />
              <span className="text-blue-600">Brand Intelligence</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              To empower businesses, marketers, developers, and consumers by delivering trusted brand data, 
              intelligent insights, and powerful tools that help brands grow and audiences make smarter decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Target, 
                title: "Clarity", 
                desc: "Clear data, clear positioning, and clear reputation signals for everyone.", 
                color: "bg-blue-100 text-blue-600",
                bgColor: "bg-blue-50" 
              },
              { 
                icon: Zap, 
                title: "Intelligence", 
                desc: "AI-powered insights that transform raw data into actionable brand intelligence.", 
                color: "bg-indigo-100 text-indigo-600",
                bgColor: "bg-indigo-50" 
              },
              { 
                icon: Shield, 
                title: "Trust", 
                desc: "Verified data and authentic insights you can rely on for critical decisions.", 
                color: "bg-purple-100 text-purple-600",
                bgColor: "bg-purple-50" 
              }
            ].map((item, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-800 border-green-200 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 mr-2" />
              What We Do
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Your Comprehensive
              <br />
              <span className="text-blue-600">Brand Intelligence Platform</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              RIVO9 delivers everything you need to understand, analyze, and optimize brand performance 
              in today's competitive digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Search, 
                title: "Brand Discovery & Ratings", 
                desc: "Explore and compare thousands of brands through verified data, AI-generated insights, and real-world reviews.",
                color: "bg-blue-100 text-blue-600"
              },
              { 
                icon: BarChart3, 
                title: "Data-Driven Brand Profiles", 
                desc: "From founding dates and traffic stats to sentiment analysis and funding details—profiles enriched with real-time data.",
                color: "bg-indigo-100 text-indigo-600"
              },
              { 
                icon: Code, 
                title: "Developer-first APIs", 
                desc: "Build powerful experiences using our suite of APIs—whether you need brand logos, metadata, or competitive comparisons.",
                color: "bg-purple-100 text-purple-600"
              },
              { 
                icon: Palette, 
                title: "Brand Asset Management", 
                desc: "Centralize logos, design kits, brand guidelines, and embeddable cards. Save time and ensure consistency.",
                color: "bg-pink-100 text-pink-600"
              },
              { 
                icon: Brain, 
                title: "AI + Automation", 
                desc: "Generate summaries, auto-categorize brands, and get intelligent branding recommendations—all powered by our AI engine.",
                color: "bg-red-100 text-red-600"
              },
              { 
                icon: TrendingUp, 
                title: "Competitive Analysis", 
                desc: "Compare your brand with peers using market intelligence and performance benchmarks. See how you stack up in real time.",
                color: "bg-orange-100 text-orange-600"
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-purple-100 text-purple-800 border-purple-200 px-4 py-2 rounded-full">
              <Users className="w-4 h-4 mr-2" />
              Who It's For
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Built for Everyone in the
              <br />
              <span className="text-blue-600">Brand Ecosystem</span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              RIVO9 serves everyone in the brand ecosystem—from startups to enterprises, 
              developers to consumers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: Building2, 
                title: "Startups & Enterprises", 
                desc: "Looking to enhance brand presence and market position.", 
                color: "bg-blue-100 text-blue-600" 
              },
              { 
                icon: TrendingUp, 
                title: "Marketers & Growth Teams", 
                desc: "Needing data and differentiation for strategic decisions.", 
                color: "bg-indigo-100 text-indigo-600" 
              },
              { 
                icon: Code, 
                title: "Developers & SaaS", 
                desc: "Platforms integrating with brand information APIs.", 
                color: "bg-purple-100 text-purple-600" 
              },
              { 
                icon: Users, 
                title: "Consumers", 
                desc: "Seeking trusted brand comparisons and reviews.", 
                color: "bg-pink-100 text-pink-600" 
              }
            ].map((audience, index) => (
              <Card key={index} className="text-center border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 ${audience.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <audience.icon className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {audience.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {audience.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 rounded-full">
            <Rocket className="w-4 h-4 mr-2" />
            Join the Movement
          </Badge>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Transform Your
            <br />
            Brand Intelligence?
          </h2>
          
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Whether you're a brand, developer, agency, or curious consumer—RIVO9 is where brands live, breathe, and grow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentPage('signup')}
              className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-3"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Explore. Embed. Elevate.
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              onClick={() => setCurrentPage('brands')}
              className="border-white/30 text-white hover:bg-white/10 px-8 py-3"
            >
              Browse Brands
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <p className="text-blue-200 mt-8 text-lg">
            Welcome to the future of brand intelligence.
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}