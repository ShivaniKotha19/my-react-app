import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { AspectRatio } from "../ui/aspect-ratio";
import { Search, Calendar, User, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import profilePicture from 'figma:asset/8df14af3464417e29cf868023d16de9421eb33dc.png';
import { Footer } from '../Footer';
import { generateSlug } from '../utils/seo';

// Blog data
const blogPosts = [
  {
    id: 1,
    title: "How AI is Revolutionizing Brand Intelligence in 2025",
    description: "Explore how artificial intelligence is transforming brand analysis, from sentiment detection to predictive insights, using platforms like RIVO9.",
    author: "Siva Kumar Pilli",
    publishDate: "April 22, 2025",
    category: "AI & Automation",
    tags: ["AI", "Brand Intelligence", "Technology"],
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    slug: "how-ai-is-revolutionizing-brand-intelligence-in-2025"
  },
  {
    id: 2,
    title: "Top 10 Factors That Define a Strong Digital Brand",
    description: "Uncover the key traits that make modern brands stand out—clarity, consistency, authenticity, and more.",
    author: "Siva Kumar Pilli",
    publishDate: "March 15, 2025",
    category: "Marketing & Branding",
    tags: ["Branding", "Digital Marketing", "Strategy"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    slug: "top-10-factors-that-define-strong-digital-brand"
  },
  {
    id: 3,
    title: "Integrating the RIVO9 Brand API: A Step-by-Step Guide",
    description: "A technical walkthrough for developers on how to connect to RIVO9's Brand API and retrieve logos, metadata, and brand scores.",
    author: "Siva Kumar Pilli",
    publishDate: "February 27, 2025",
    category: "Developer & API Guides",
    tags: ["API", "Development", "Integration"],
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    slug: "integrating-rivo9-brand-api-step-by-step-guide"
  },
  {
    id: 4,
    title: "Why Visual Consistency is Non-Negotiable for Brand Trust",
    description: "Learn why cohesive logos, colors, and typography across platforms can elevate brand perception and recognition.",
    author: "Siva Kumar Pilli",
    publishDate: "May 10, 2025",
    category: "Design & Brand Assets",
    tags: ["Design", "Branding", "Visual Identity"],
    imageUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
    slug: "why-visual-consistency-non-negotiable-brand-trust"
  },
  {
    id: 5,
    title: "From Data to Decisions: How RIVO9 Helps Founders Build Better Brands",
    description: "See how startup founders use RIVO9 data and insights to validate positioning, improve assets, and gain competitive advantage.",
    author: "Siva Kumar Pilli",
    publishDate: "January 30, 2025",
    category: "Case Studies & Stories",
    tags: ["Startups", "Data", "Brand Strategy"],
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    slug: "from-data-to-decisions-rivo9-helps-founders-build-better-brands"
  },
  {
    id: 6,
    title: "RIVO9 April Update: Smarter Brand Cards, Enhanced Analytics",
    description: "A feature release post covering UI updates, analytics upgrades, and integration improvements in the RIVO9 platform.",
    author: "Siva Kumar Pilli",
    publishDate: "April 2, 2025",
    category: "Product Updates",
    tags: ["Product", "Updates", "Features"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    slug: "rivo9-april-update-smarter-brand-cards-enhanced-analytics"
  },
  {
    id: 7,
    title: "The Science Behind Brand Ratings: What Our Score Really Means",
    description: "We explain the metrics and models that power the RIVO9 Brand Score—and what businesses can do to improve theirs.",
    author: "Siva Kumar Pilli",
    publishDate: "June 14, 2025",
    category: "Brand Intelligence",
    tags: ["Brand Score", "Analytics", "Metrics"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    slug: "science-behind-brand-ratings-what-our-score-really-means"
  },
  {
    id: 8,
    title: "Top E-commerce Brands by Public Sentiment – Q1 2025 Report",
    description: "A quarterly industry spotlight analyzing sentiment trends, visibility, and ranking of top e-commerce brands.",
    author: "Siva Kumar Pilli",
    publishDate: "March 28, 2025",
    category: "Industry Spotlights",
    tags: ["E-commerce", "Research", "Industry"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    slug: "top-ecommerce-brands-public-sentiment-q1-2025-report"
  },
  {
    id: 9,
    title: "Boosting Your SEO with Brand Metadata & Structured Data",
    description: "How structured data like logos, social profiles, and organization schema can improve your search performance.",
    author: "Siva Kumar Pilli",
    publishDate: "May 25, 2025",
    category: "SEO & Digital Visibility",
    tags: ["SEO", "Metadata", "Search"],
    imageUrl: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop",
    slug: "boosting-your-seo-brand-metadata-structured-data"
  },
  {
    id: 10,
    title: "How to Claim and Customize Your Brand Profile on RIVO9",
    description: "A practical guide for businesses to take ownership of their brand profile, add assets, and manage public visibility on RIVO9.",
    author: "Siva Kumar Pilli",
    publishDate: "February 8, 2025",
    category: "Platform Tutorials",
    tags: ["Tutorial", "Profile", "Setup"],
    imageUrl: "https://images.unsplash.com/photo-1553028826-f4804a6dfd3f?w=600&h=400&fit=crop",
    slug: "how-to-claim-customize-your-brand-profile-rivo9"
  }
];

const categories = [
  "All Categories",
  "Brand Intelligence",
  "Marketing & Branding",
  "Developer & API Guides",
  "Industry Spotlights",
  "Product Updates",
  "Case Studies & Stories",
  "SEO & Digital Visibility",
  "Design & Brand Assets",
  "AI & Automation",
  "Platform Tutorials"
];

// Blog Card Component
function BlogCard({ post, onReadMore }) {
  const blogDetailUrl = `/blog/${post.slug}`;
  
  return (
    <Card className="h-full bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group flex flex-col">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <AspectRatio ratio={16/9}>
            <Link to={blogDetailUrl} className="block w-full h-full cursor-pointer">
              <ImageWithFallback
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
          </AspectRatio>
          <div className="absolute top-4 left-4">
            <Badge className="bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
              {post.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-4 text-xs md:text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{post.publishDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <img 
              src={profilePicture} 
              alt="Author profile" 
              className="w-6 h-6 rounded-full object-cover" 
            />
            <Link 
              to={`/blog/author/${post.author.toLowerCase().replace(/\s+/g, '')}`}
              className="hover:text-blue-600 transition-colors cursor-pointer"
            >
              {post.author}
            </Link>
          </div>
        </div>
        
        <Link 
          to={blogDetailUrl} 
          className="cursor-pointer block mb-3"
        >
          <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-3">
          {post.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {post.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0 mt-auto">
        <Button 
          variant="outline" 
          className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 font-medium"
          onClick={() => onReadMore(post)}
        >
          Read More →
        </Button>
      </CardFooter>
    </Card>
  );
}

// Category Sidebar Component
function CategorySidebar({ selectedCategory, onCategoryChange, isMobile, isOpen, onToggle, categoryCounts }) {
  const sidebarClasses = isMobile 
    ? `fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
    : 'w-64 bg-white border border-gray-200 rounded-lg p-6 h-fit sticky top-24';

  return (
    <>
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onToggle}
        />
      )}
      <div className={sidebarClasses}>
        <div className={isMobile ? 'p-6' : ''}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg md:text-xl font-bold text-gray-900">Categories</h3>
            {isMobile && (
              <Button variant="ghost" size="sm" onClick={onToggle}>
                ×
              </Button>
            )}
          </div>
          <ul className="space-y-2">
            {categories.map((category) => {
              const count = categoryCounts[category] || 0;
              return (
                <li key={category}>
                  <button
                    onClick={() => {
                      onCategoryChange(category);
                      if (isMobile) onToggle();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm md:text-base flex items-center justify-between group ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="flex-1 truncate">{category}</span>
                    <Badge 
                      variant="secondary" 
                      className={`ml-2 text-xs font-medium min-w-0 flex-shrink-0 ${
                        selectedCategory === category
                          ? 'bg-white/20 text-white border-white/30'
                          : 'bg-gray-200 text-gray-600 group-hover:bg-gray-300'
                      }`}
                    >
                      {count}
                    </Badge>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

// Newsletter CTA Component
function NewsletterCTA() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-center text-white">
      <h3 className="text-xl md:text-2xl font-bold mb-3">
        Want to stay ahead of brand trends?
      </h3>
      <p className="text-sm md:text-base text-blue-100 mb-6">
        Subscribe for updates and get the latest insights delivered to your inbox.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <Input 
          placeholder="Enter your email"
          className="bg-white/10 border-white/20 text-white placeholder:text-blue-200"
        />
        <Button className="bg-white text-blue-600 hover:bg-blue-50">
          Subscribe
        </Button>
      </div>
    </div>
  );
}

// Main Blog Page Component
export function BlogPage({ setCurrentPage }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [currentPage, setCurrentPageNum] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const postsPerPage = 6;

  // Calculate category counts
  const categoryCounts = useMemo(() => {
    const counts = {};
    
    // Count all posts for "All Categories"
    counts['All Categories'] = blogPosts.length;
    
    // Count posts for each specific category
    categories.slice(1).forEach(category => {
      counts[category] = blogPosts.filter(post => post.category === category).length;
    });
    
    return counts;
  }, []);

  // Filter and search logic
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All Categories' || post.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  const handleReadMore = (post) => {
    // Navigate to the blog detail page using the post's slug
    const slug = post.slug || generateSlug(post.title);
    navigate(`/blog/${slug}`);
  };

  const handlePageChange = (page) => {
    setCurrentPageNum(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPageNum(1); // Reset to first page when changing category
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Solutions Page Style Hero Section Background with Original Colors */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900">
        {/* Background Elements - Solutions Page patterns with original colors */}
        <div className="absolute inset-0 z-0">
          {/* Tech Grid pattern - enhanced visibility like Solutions Page */}
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          ></div>
          
          {/* Animated tech elements - adapted for blue theme */}
          <div className="absolute top-20 left-20 w-14 h-14 border border-blue-300/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-32 right-24 w-24 h-24 border border-blue-300/25 rounded-lg rotate-45 animate-ping" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-32 right-32 w-16 h-16 border-2 border-cyan-300/20 rotate-12" style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}></div>
        </div>



        {/* Reduced Height Container */}
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
          <div className="text-center">
            {/* Enhanced typography with better hierarchy */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white border border-white/30 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                Latest insights & trends
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Discover the Future of
                <span className="block bg-gradient-to-r from-blue-100 to-white bg-clip-text text-transparent">
                  Brand Intelligence
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-white max-w-3xl mx-auto mb-8 leading-relaxed">
                Dive deep into expert insights, cutting-edge trends, and actionable strategies 
                that are shaping the future of brand intelligence and digital marketing.
              </p>
            </div>
            
            {/* Enhanced Search Bar with glassmorphism - Theme-based */}
            <div className="max-w-md mx-auto relative">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" />
                <Input
                  placeholder="Search articles, authors, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-base bg-white/30 border-white/40 text-white placeholder:text-white/90 focus:bg-white/40 focus:border-white/60 focus:ring-2 focus:ring-white/30 backdrop-blur-sm transition-all duration-300 rounded-xl hover:shadow-xl shadow-lg"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/5 to-white/10 pointer-events-none"></div>
              </div>
              
              {/* Search suggestions hint - Theme-based */}
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-white/80">
                <span>Popular:</span>
                <button 
                  onClick={() => setSearchQuery('AI')}
                  className="px-3 py-1 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors cursor-pointer backdrop-blur-sm"
                >
                  AI
                </button>
                <button 
                  onClick={() => setSearchQuery('branding')}
                  className="px-3 py-1 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors cursor-pointer backdrop-blur-sm"
                >
                  Branding
                </button>
                <button 
                  onClick={() => setSearchQuery('Siva')}
                  className="px-3 py-1 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors cursor-pointer backdrop-blur-sm"
                >
                  Siva
                </button>
                <button 
                  onClick={() => setSearchQuery('API')}
                  className="px-3 py-1 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors cursor-pointer backdrop-blur-sm"
                >
                  API
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <Button 
              variant="outline" 
              onClick={() => setIsSidebarOpen(true)}
              className="flex items-center gap-2 mb-6"
            >
              <Filter className="w-4 h-4" />
              Categories
            </Button>
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block">
            <CategorySidebar
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              isMobile={false}
              isOpen={false}
              onToggle={() => {}}
              categoryCounts={categoryCounts}
            />
          </div>

          {/* Mobile Sidebar */}
          <CategorySidebar
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            isMobile={true}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(false)}
            categoryCounts={categoryCounts}
          />

          {/* Blog Posts Grid */}
          <div className="flex-1 min-w-0">
            {/* Results Info */}
            <div className="flex items-center justify-between mb-6 lg:mb-8">
              <p className="text-sm lg:text-base text-gray-600">
                Showing {startIndex + 1}-{Math.min(startIndex + postsPerPage, filteredPosts.length)} of {filteredPosts.length} posts
                {selectedCategory !== 'All Categories' && (
                  <span className="ml-1">in <strong>{selectedCategory}</strong></span>
                )}
              </p>
            </div>

            {/* Blog Cards Grid */}
            {currentPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
                {currentPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onReadMore={handleReadMore}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-2">No posts found</h3>
                <p className="text-sm md:text-base text-gray-500">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 text-sm"
                  size="sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </Button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 p-0 text-sm ${currentPage === page ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                      size="sm"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 text-sm"
                  size="sm"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Newsletter CTA */}
            <div className="mt-16">
              <NewsletterCTA />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}