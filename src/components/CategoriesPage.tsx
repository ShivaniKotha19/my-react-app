import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

import { Search, Filter, Star, TrendingUp, ChevronRight, Building2, Code, Play, CheckCircle, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Footer } from "./Footer";

// Sample brand data for demonstration
const sampleBrands = {
  "Technology": [
    { name: "Apple", logo: "🍎", rating: 4.8, reviews: "2.3M", category: "Hardware" },
    { name: "Google", logo: "🟢", rating: 4.6, reviews: "1.8M", category: "Software" },
    { name: "Microsoft", logo: "🟦", rating: 4.5, reviews: "1.2M", category: "Software" },
    { name: "Meta", logo: "📘", rating: 4.2, reviews: "980K", category: "Social Media" },
  ],
  "E-commerce": [
    { name: "Amazon", logo: "📦", rating: 4.4, reviews: "3.1M", category: "Marketplace" },
    { name: "Shopify", logo: "🛒", rating: 4.7, reviews: "450K", category: "Platform" },
    { name: "eBay", logo: "🏷️", rating: 4.1, reviews: "1.5M", category: "Auctions" },
    { name: "Etsy", logo: "🎨", rating: 4.3, reviews: "800K", category: "Crafts" },
  ],
  "Finance": [
    { name: "PayPal", logo: "💳", rating: 4.2, reviews: "2.1M", category: "Payments" },
    { name: "Stripe", logo: "💰", rating: 4.8, reviews: "320K", category: "Fintech" },
    { name: "Square", logo: "⬜", rating: 4.4, reviews: "780K", category: "POS" },
    { name: "Robinhood", logo: "🏹", rating: 3.9, reviews: "1.2M", category: "Investing" },
  ]
};

// Industry Categories Data
const industryCategories = [
  {
    emoji: "🎨",
    title: "Arts and Entertainment",
    subtitle: "Animation, Comics, Music, Literature, Streaming, Performing Arts, Visual Design",
    brandCount: "2,450+",
    color: "from-pink-500 to-purple-600"
  },
  {
    emoji: "🧑‍💼",
    title: "Business & Consumer Services",
    subtitle: "Marketing, B2B, Real Estate, Publishing, Logistics, Services, Textiles",
    brandCount: "8,920+",
    color: "from-blue-500 to-indigo-600"
  },
  {
    emoji: "🌍",
    title: "Community and Society",
    subtitle: "Social Causes, Philanthropy, Events, Religion, Relationships",
    brandCount: "1,230+",
    color: "from-green-500 to-teal-600"
  },
  {
    emoji: "💻",
    title: "Computers & Technology",
    subtitle: "Hardware, Software, SaaS, Cloud, Dev Tools, AI, AR/VR, Networks",
    brandCount: "12,450+",
    color: "from-gray-600 to-gray-800"
  },
  {
    emoji: "🛒",
    title: "E-commerce and Shopping",
    subtitle: "Online Stores, Marketplaces, Auctions, Classifieds, Deals, Price Comparisons",
    brandCount: "15,680+",
    color: "from-orange-500 to-red-600"
  },
  {
    emoji: "🍽️",
    title: "Food and Drink",
    subtitle: "Beverages, Restaurants, Delivery, Recipes, Vegan, Groceries",
    brandCount: "6,780+",
    color: "from-yellow-500 to-orange-600"
  },
  {
    emoji: "🎮",
    title: "Games",
    subtitle: "Board Games, RPG, Puzzle, Game Consoles, Online Games",
    brandCount: "3,420+",
    color: "from-purple-500 to-pink-600"
  },
  {
    emoji: "💸",
    title: "Finance",
    subtitle: "Banking, Investments, Credit, Insurance, Planning, Fintech",
    brandCount: "4,890+",
    color: "from-emerald-500 to-green-600"
  },
  {
    emoji: "🎰",
    title: "Gambling",
    subtitle: "Casinos, Poker, Lottery, Online Gambling, Bingo",
    brandCount: "890+",
    color: "from-red-500 to-pink-600"
  },
  {
    emoji: "🧬",
    title: "Health",
    subtitle: "Biotech, Fitness, Nutrition, Mental Health, Pharmaceuticals, Healthcare",
    brandCount: "7,650+",
    color: "from-cyan-500 to-blue-600"
  },
  {
    emoji: "⚙️",
    title: "Heavy Industry & Engineering",
    subtitle: "Construction, Mining, Energy, Aerospace, Chemical, Architecture",
    brandCount: "3,210+",
    color: "from-slate-600 to-gray-700"
  },
  {
    emoji: "🏡",
    title: "Home and Garden",
    subtitle: "Furniture, Gardening, Home Maintenance, Interior Design",
    brandCount: "4,560+",
    color: "from-lime-500 to-green-600"
  },
  {
    emoji: "⚖️",
    title: "Law and Government",
    subtitle: "Govt Services, Legal, Visas, Law Enforcement, National Security",
    brandCount: "1,890+",
    color: "from-indigo-600 to-purple-700"
  },
  {
    emoji: "💎",
    title: "Luxury",
    subtitle: "Watches, Fashion, Lifestyle, Real Estate, Travel, Collectibles",
    brandCount: "2,340+",
    color: "from-amber-500 to-yellow-600"
  },
  {
    emoji: "🐾",
    title: "Pets and Animals",
    subtitle: "Pet Supplies, Birds, Horses, Aquatics, Animal Health",
    brandCount: "1,680+",
    color: "from-teal-500 to-cyan-600"
  },
  {
    emoji: "🧠",
    title: "Science and Education",
    subtitle: "Universities, Research, Science, Libraries, Environmental Science",
    brandCount: "5,430+",
    color: "from-violet-500 to-purple-600"
  },
  {
    emoji: "✈️",
    title: "Travel and Tourism",
    subtitle: "Hotels, Flights, Rentals, Attractions, Excursions, Ground Transport",
    brandCount: "4,920+",
    color: "from-sky-500 to-blue-600"
  },
  {
    emoji: "🧘",
    title: "Lifestyle",
    subtitle: "Wellness, Fashion, Skincare, Gifts, Weddings, Teen Products",
    brandCount: "8,760+",
    color: "from-rose-500 to-pink-600"
  },
  {
    emoji: "📰",
    title: "News and Media",
    subtitle: "Media Outlets, Broadcasting, Publications",
    brandCount: "2,130+",
    color: "from-gray-500 to-slate-600"
  },
  {
    emoji: "📚",
    title: "Reference Materials",
    subtitle: "Maps, Encyclopedias, Directories, Research Tools",
    brandCount: "780+",
    color: "from-emerald-600 to-teal-700"
  },
  {
    emoji: "🏀",
    title: "Sports",
    subtitle: "Football, Basketball, Cricket, Fantasy, Water Sports, Racing",
    brandCount: "3,640+",
    color: "from-orange-600 to-red-700"
  },
  {
    emoji: "🚗",
    title: "Vehicles",
    subtitle: "Automobiles, Aviation, Boats, Motorsports, Bikes, Electric Vehicles",
    brandCount: "5,290+",
    color: "from-blue-600 to-indigo-700"
  }
];



// Hero Section Component
function HeroSection({ setCurrentPage }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const suggestions = ['Apple', 'Google', 'Nike', 'Microsoft', 'Amazon', 'Tesla', 'Netflix', 'Spotify'];
  
  // Featured brands with authentic logos for visual showcase
  const featuredBrands = [
    { name: 'Apple', logo: 'https://logo.clearbit.com/apple.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Google', logo: 'https://logo.clearbit.com/google.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Nike', logo: 'https://logo.clearbit.com/nike.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Tesla', logo: 'https://logo.clearbit.com/tesla.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Netflix', logo: 'https://logo.clearbit.com/netflix.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Spotify', logo: 'https://logo.clearbit.com/spotify.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Amazon', logo: 'https://logo.clearbit.com/amazon.com', color: 'from-gray-50 to-gray-100' },
    { name: 'Microsoft', logo: 'https://logo.clearbit.com/microsoft.com', color: 'from-gray-50 to-gray-100' }
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 overflow-hidden border-b border-gray-200">
      {/* Modern Mesh Background */}
      <div className="absolute inset-0">
        {/* Main mesh gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-indigo-100/20 to-purple-100/30"></div>
        
        {/* Geometric grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3b82f6" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-blue-200/40 rounded-lg rotate-45 opacity-60"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border-2 border-indigo-200/40 rounded-full opacity-50"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border-2 border-purple-200/40 rotate-12 opacity-40"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 border-2 border-blue-200/50 rounded-lg -rotate-12 opacity-60"></div>
        
        {/* Network connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 600">
          <path
            d="M100,100 Q200,50 300,100 T500,100 T700,150"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="5,5"
          >
            <animate attributeName="stroke-dashoffset" values="0;10" dur="2s" repeatCount="indefinite"/>
          </path>
          <path
            d="M150,300 Q250,250 350,300 T550,350 T750,300"
            fill="none"
            stroke="url(#lineGradient2)"
            strokeWidth="2"
            strokeDasharray="3,7"
          >
            <animate attributeName="stroke-dashoffset" values="0;10" dur="3s" repeatCount="indefinite"/>
          </path>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0"/>
              <stop offset="50%" stopColor="#6366f1" stopOpacity="1"/>
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0"/>
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="1"/>
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
        
        {/* Data nodes */}
        <div className="absolute top-24 right-1/4 w-3 h-3 bg-blue-400 rounded-full opacity-70 animate-pulse"></div>
        <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-indigo-400 rounded-full opacity-60 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-purple-400 rounded-full opacity-50 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/5 w-2 h-2 bg-blue-500 rounded-full opacity-80 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-left lg:pr-8">
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200 px-4 py-2 inline-flex items-center">
              25+ Industries • 150,000+ Verified Brands
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
              The World's Brand<br />
              <span className="text-blue-600">
                Intelligence Hub
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Discover, analyze, and compare brands across every industry. Get instant access to brand 
              data, user reviews, performance metrics, and competitive insights.
            </p>
            
            {/* Search Bar */}
            <div className="relative mb-8">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search by brand name or domain"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                  }}
                  onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full text-lg rounded-2xl border-2 border-gray-200 focus:border-blue-500 pr-16 shadow-lg"
                  style={{ 
                    background: '#fff',
                    padding: '20px 20px'
                  }}
                />
                <button 
                  type="button"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 text-gray-500 hover:text-blue-600 transition-colors"
                  onClick={() => console.log('Search clicked')}
                >
                  <Search className="w-6 h-6" />
                </button>
              </div>
              
              {/* Search Suggestions */}
              {showSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto">
                  {suggestions
                    .filter(brand => brand.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((brand, index) => (
                      <button
                        key={index}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                        onClick={() => {
                          setSearchQuery(brand);
                          setShowSuggestions(false);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{brand}</div>
                            <div className="text-sm text-gray-500">Technology Company</div>
                          </div>
                        </div>
                      </button>
                    ))
                  }
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => setCurrentPage('brands')}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg font-medium rounded-xl"
              >
                🎯 Explore Brands Now
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setCurrentPage('signup')}
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg font-medium rounded-xl"
              >
                🏢 Claim Your Brand
              </Button>
            </div>
          </div>
          
          {/* Right Column - Visual Brand Grid */}
          <div className="relative lg:pl-8">
            <div className="grid grid-cols-3 gap-4">
              {featuredBrands.slice(0, 6).map((brand, index) => (
                <Card key={index} className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-4 text-center">
                    <div className={`w-16 h-16 mx-auto mb-3 bg-gradient-to-br ${brand.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 p-3`}>
                      <ImageWithFallback
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                      {brand.name}
                    </h4>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-500">4.{Math.floor(Math.random() * 5) + 3}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Stats overlay */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-900">Live Brand Data</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Updated in real-time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Industry Category Card Component
function IndustryCategoryCard({ category, onClick }) {
  return (
    <Card className="group cursor-pointer overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <CardContent className="p-0">
        <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="text-3xl mb-2">{category.emoji}</div>
            <Badge variant="secondary" className="bg-gray-100 text-gray-600">
              {category.brandCount}
            </Badge>
          </div>
          
          <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {category.title}
          </h3>
          
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {category.subtitle}
          </p>
          
          <div className="flex items-center text-blue-600 font-medium">
            <span className="text-sm">Explore brands</span>
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Brand Card Component
function BrandCard({ brand }) {
  return (
    <Card className="group cursor-pointer border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200">
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
            {brand.logo}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
              {brand.name}
            </h4>
            <p className="text-xs text-gray-500">{brand.category}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-900">{brand.rating}</span>
            <span className="text-xs text-gray-500">({brand.reviews})</span>
          </div>
          <TrendingUp className="w-4 h-4 text-green-500" />
        </div>
      </CardContent>
    </Card>
  );
}

// Browse by Industry Section
function BrowseByIndustrySection() {
  const [selectedCategory, setSelectedCategory] = useState('Technology');
  
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-50 text-blue-700 border-blue-200">
            <Filter className="w-4 h-4 mr-2" />
            Browse by Industry
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Organized Intelligence Across 25+ Industries
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            200+ categories with verified brand data. Use filters to explore top-rated brands, 
            claim yours, or benchmark against competitors.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {industryCategories.map((category, index) => (
            <IndustryCategoryCard 
              key={index} 
              category={category}
              onClick={() => setSelectedCategory(category.title)}
            />
          ))}
        </div>
        
        {/* Featured Brands Section */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Featured Brands in {selectedCategory}
              </h3>
              <p className="text-gray-600">
                Discover top-rated brands and emerging leaders in this category
              </p>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0 text-base font-medium">
              View All Brands
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sampleBrands[selectedCategory]?.map((brand, index) => (
              <BrandCard key={index} brand={brand} />
            )) || sampleBrands.Technology.map((brand, index) => (
              <BrandCard key={index} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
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
          <Building2 className="w-4 h-4 mr-2" />
          Discover & List Brands
        </Badge>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Ready to Explore Brand Intelligence?
        </h2>
        <p className="text-xl mb-12 opacity-90 max-w-4xl mx-auto">
          Join thousands of businesses discovering competitive insights, listing their brands, and accessing comprehensive market intelligence across 25+ industries.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            size="lg"
            onClick={() => setCurrentPage('signup')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-base font-medium"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            List Your Brand Free
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('solutions')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <ArrowRight className="w-5 h-5 mr-2" />
            Explore Solutions
          </Button>
          <Button 
            size="lg"
            onClick={() => setCurrentPage('contact')}
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 px-10 py-4 text-base font-medium"
          >
            <Play className="w-5 h-5 mr-2" />
            See Live Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

// Main Categories Page Component
export function CategoriesPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection setCurrentPage={setCurrentPage} />
      
      <BrowseByIndustrySection />
      
      <FinalCTASection setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}