import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { AspectRatio } from "../ui/aspect-ratio";
import { Search, Calendar, User, ChevronLeft, ChevronRight, MapPin, Mail, Linkedin, Twitter, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import profilePicture from 'figma:asset/8df14af3464417e29cf868023d16de9421eb33dc.png';
import { Footer } from '../Footer';
import { generateSlug, generateAuthorSlug } from '../utils/seo';

// Author data structure - can be extended for multiple authors
// IMPORTANT: Author URL format should ALWAYS be firstnamelastname (no hyphens, no spaces)
// Example: "Siva Kumar Pilli" -> slug: "sivakumarpilli" -> URL: /blog/author/sivakumarpilli
const authorData = {
  'sivakumarpilli': {
    id: 1,
    name: "Siva Kumar Pilli",
    slug: "sivakumarpilli",
    title: "Founder & Brand Intelligence Expert",
    bio: "Siva is the visionary founder of RIVO9, bringing over a decade of experience in brand intelligence, digital marketing, and AI-powered analytics. With a passion for helping businesses understand and optimize their brand presence, he leads RIVO9's mission to democratize brand intelligence through cutting-edge technology.",
    longBio: "As the founder and CEO of RIVO9, Siva Kumar Pilli has dedicated his career to revolutionizing how businesses understand and leverage their brand intelligence. With extensive experience in digital marketing, data analytics, and artificial intelligence, Siva recognized the gap in accessible brand intelligence tools and set out to create a platform that empowers businesses of all sizes.\\n\\nBefore founding RIVO9, Siva worked with Fortune 500 companies, helping them navigate complex brand landscapes and optimize their digital presence. His expertise spans across brand analysis, competitive intelligence, market research, and AI-powered insights.\\n\\nSiva holds advanced degrees in Computer Science and Business Administration, and is a frequent speaker at industry conferences on topics related to brand intelligence, AI in marketing, and the future of digital branding.",
    profileImage: profilePicture,
    location: "San Francisco, CA",
    email: "siva@rivo9.com",
    socialLinks: {
      linkedin: "https://linkedin.com/in/sivakumarpilli",
      twitter: "https://twitter.com/sivakumarpilli"
    },
    joinedDate: "2023",
    expertise: ["Brand Intelligence", "AI & Machine Learning", "Digital Marketing", "Data Analytics", "Competitive Analysis", "API Development"],
    achievements: [
      "Founded RIVO9 - Leading Brand Intelligence Platform",
      "10+ Years in Digital Marketing & Analytics", 
      "Expert in AI-Powered Brand Analysis",
      "Helped 500+ Businesses Optimize Brand Presence"
    ]
  }
};

// Blog data - same as BlogPage but imported here for filtering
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

// Blog Card Component (same as BlogPage but smaller for author page)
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
            <Badge className="bg-blue-600 text-white hover:bg-blue-700">
              {post.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Calendar className="w-3 h-3" />
          <span>{post.publishDate}</span>
        </div>
        
        <Link 
          to={blogDetailUrl} 
          className="cursor-pointer block mb-2"
        >
          <h3 className="text-base font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 leading-relaxed mb-3 flex-1 line-clamp-2">
          {post.description}
        </p>
        
        <div className="flex flex-wrap gap-1 mt-auto">
          {post.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 mt-auto">
        <Button 
          variant="outline" 
          size="sm"
          className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300"
          onClick={() => onReadMore(post)}
        >
          Read More →
        </Button>
      </CardFooter>
    </Card>
  );
}

// Main Author Page Component
export function AuthorPage({ setCurrentPage }) {
  const { authorSlug } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPageNum] = useState(1);
  const postsPerPage = 6;

  // Get author data
  const author = authorData[authorSlug] || authorData['sivakumarpilli'];

  // Filter posts by author
  const authorPosts = useMemo(() => {
    return blogPosts.filter(post => 
      post.author === author.name &&
      (post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
       post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [searchQuery, author.name]);

  // Pagination logic
  const totalPages = Math.ceil(authorPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = authorPosts.slice(startIndex, startIndex + postsPerPage);

  const handleReadMore = (post) => {
    const slug = post.slug || generateSlug(post.title);
    navigate(`/blog/${slug}`);
  };

  const handlePageChange = (page) => {
    setCurrentPageNum(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SEO and meta data
  React.useEffect(() => {
    document.title = `${author.name} - Brand Intelligence Expert | RIVO9 Blog`;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', `Read articles by ${author.name}, ${author.title} at RIVO9. Expert insights on brand intelligence, AI, digital marketing, and more.`);
    }
  }, [author]);

  if (!author) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Author Not Found</h1>
          <Button onClick={() => navigate('/blog')}>← Back to Blog</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Author Profile */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
        {/* Grid Background Pattern - Second Layer */}
        <div 
          className="absolute inset-0 z-[1]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        ></div>

        {/* Animated Background Elements - Third Layer */}
        <div className="absolute inset-0 z-[2]">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full animate-pulse delay-500"></div>
          <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/8 rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
          {/* Back to Blog Link */}
          <div className="mb-6">
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
            {/* Author Profile Image */}
            <div className="lg:col-span-1 flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-white/20 backdrop-blur-sm p-2">
                  <img 
                    src={author.profileImage} 
                    alt={author.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/5 to-white/10 pointer-events-none"></div>
              </div>
            </div>

            {/* Author Info */}
            <div className="lg:col-span-2 text-center lg:text-left">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white border border-white/30 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
                  <User className="w-4 h-4" />
                  Author Profile
                </div>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
                  {author.name}
                </h1>
                
                <p className="text-xl md:text-2xl text-white/90 mb-6 font-medium">
                  {author.title}
                </p>
                
                <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
                  {author.bio}
                </p>
              </div>

              {/* Author Stats & Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">{authorPosts.length}</div>
                  <div className="text-white/80 text-sm">Articles Published</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">RIVO9</div>
                  <div className="text-white/80 text-sm">Platform Founded</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">{author.joinedDate}</div>
                  <div className="text-white/80 text-sm">Year Founded</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                {author.socialLinks.linkedin && (
                  <a
                    href={author.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors text-sm backdrop-blur-sm cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
                {author.socialLinks.twitter && (
                  <a
                    href={author.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors text-sm backdrop-blur-sm cursor-pointer"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </a>
                )}
                <a
                  href={`mailto:${author.email}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors text-sm backdrop-blur-sm cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Author Bio Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* About & Expertise */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 lg:p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About {author.name}</h2>
              <div className="prose prose-lg max-w-none">
                {author.longBio.split('\\n\\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar with Expertise & Achievements */}
          <div className="space-y-6">
            {/* Expertise */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {author.expertise.map((skill, index) => (
                  <Badge key={index} className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Key Achievements</h3>
              <ul className="space-y-3">
                {author.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Get in Touch</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700 text-sm">{author.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <a href={`mailto:${author.email}`} className="text-blue-600 hover:text-blue-700 text-sm cursor-pointer">
                    {author.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Articles by Author Section */}
      <div className="max-w-7xl mx-auto px-6 pb-8 lg:pb-12">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                Articles by {author.name}
              </h2>
              <p className="text-gray-600">
                {authorPosts.length} {authorPosts.length === 1 ? 'article' : 'articles'} published
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        {currentPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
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
            <h3 className="text-xl font-bold text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500">
              {searchQuery ? 'Try adjusting your search query.' : `${author.name} hasn't published any articles yet.`}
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
      </div>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}