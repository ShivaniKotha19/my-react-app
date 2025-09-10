import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Footer } from "../Footer";
import profilePicture from 'figma:asset/8df14af3464417e29cf868023d16de9421eb33dc.png';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Facebook, 
  Twitter, 
  Linkedin,
  ChevronLeft,
  ChevronRight,
  User,
  Tag,
  Filter,
  Folder
} from "lucide-react";
import { BlogPost, generateSEOData, updatePageSEO, cleanupSEO, BLOG_CATEGORIES } from "../utils/seo";

// Helper function to get category-specific image IDs from Unsplash
function getImageIdForCategory(category: string): string {
  const imageMap: Record<string, string> = {
    'AI & Automation': '1677442136019-21780ecad995',
    'Brand Intelligence': '1460925895917-afdab827c52f',
    'Marketing & Branding': '1556742049-0cfed4f6a45d',
    'Developer & API Guides': '1516321318423-f06f85e504b3',
    'Industry Spotlights': '1553028826-f4804a6dfd3f',
    'Product Updates': '1551288049-bebda4e38f71',
    'Case Studies & Stories': '1552664730-d307ca884978',
    'SEO & Digital Visibility': '1432888622747-4eb9a8efeb07',
    'Design & Brand Assets': '1558655146-9f40138edfeb',
    'Platform Tutorials': '1517077304055-6e89abbf09b0'
  };
  
  return imageMap[category] || '1486312338813-ffd9c5d55738'; // default tech image
}

// First blog post data (seed content) - Updated to match BlogPage exactly
const FIRST_BLOG_POST: BlogPost = {
  id: "1",
  title: "How AI is Revolutionizing Brand Intelligence in 2025",
  slug: "how-ai-is-revolutionizing-brand-intelligence-in-2025",
  excerpt: "Explore how artificial intelligence is transforming brand analysis, from sentiment detection to predictive insights, using platforms like RIVO9.",
  contentHtml: `
    <h2>The Dawn of AI-Powered Brand Intelligence</h2>
    <p>The landscape of brand intelligence is undergoing a seismic shift in 2025. Artificial intelligence has moved from the realm of futuristic speculation to become the backbone of how businesses understand, analyze, and respond to brand dynamics in real-time.</p>
    
    <p>Traditional brand monitoring relied on manual processes, delayed insights, and reactive strategies. Today's AI-powered systems are rewriting the rules, offering predictive capabilities that help brands stay ahead of trends, crises, and opportunities.</p>
    
    <h2>Real-Time Analytics: The New Standard</h2>
    <p>Gone are the days of waiting weeks for brand sentiment reports. AI algorithms now process millions of data points across social media, news outlets, review platforms, and digital channels in milliseconds. This real-time processing capability means brands can:</p>
    
    <ul>
      <li><strong>Detect emerging trends</strong> before they become mainstream</li>
      <li><strong>Identify potential PR crises</strong> in their infancy</li>
      <li><strong>Monitor competitor movements</strong> as they happen</li>
      <li><strong>Track campaign performance</strong> with unprecedented granularity</li>
    </ul>
    
    <h2>Predictive Insights That Drive Strategy</h2>
    <p>The most revolutionary aspect of AI in brand intelligence isn't just what it can see, but what it can predict. Machine learning models trained on vast datasets can now forecast:</p>
    
    <h3>Market Response Patterns</h3>
    <p>AI systems analyze historical data, current market conditions, and consumer behavior patterns to predict how audiences will respond to new campaigns, product launches, or brand positioning changes.</p>
    
    <h3>Crisis Prevention</h3>
    <p>By identifying subtle shifts in sentiment and conversation patterns, AI can alert brands to potential issues before they escalate into full-blown crises, allowing for proactive intervention rather than reactive damage control.</p>
    
    <h3>Competitive Intelligence</h3>
    <p>Advanced algorithms track competitor activities, pricing strategies, and market positioning to provide strategic recommendations for maintaining competitive advantage.</p>
    
    <h2>The Human-AI Partnership</h2>
    <p>While AI provides unprecedented analytical power, the most successful brand intelligence strategies in 2025 combine AI capabilities with human insight and creativity. This partnership allows for:</p>
    
    <ul>
      <li>AI handling data processing and pattern recognition</li>
      <li>Humans providing strategic context and creative interpretation</li>
      <li>Collaborative decision-making that leverages both computational power and human intuition</li>
    </ul>
    
    <h2>Implementing AI Brand Intelligence</h2>
    <p>Organizations looking to harness AI for brand intelligence should focus on:</p>
    
    <h3>Data Quality and Integration</h3>
    <p>AI is only as good as the data it processes. Successful implementations prioritize clean, comprehensive data from multiple sources including social media, traditional media, customer feedback, and market research.</p>
    
    <h3>Clear Objectives and KPIs</h3>
    <p>Define specific goals for your AI brand intelligence initiatives, whether it's improving brand sentiment, increasing share of voice, or reducing crisis response time.</p>
    
    <h3>Continuous Learning and Adaptation</h3>
    <p>AI models improve over time with more data and feedback. Establish processes for continuous model training and refinement based on real-world outcomes.</p>
    
    <h2>The Future is Now</h2>
    <p>As we move deeper into 2025, AI-powered brand intelligence isn't just a competitive advantage—it's becoming a business necessity. Organizations that embrace these technologies today will be better positioned to navigate the increasingly complex and fast-moving brand landscape of tomorrow.</p>
    
    <p>The revolution is here, and it's transforming not just how we measure brand performance, but how we think about brand strategy, customer relationships, and market dynamics. The question isn't whether AI will change brand intelligence—it's whether your organization is ready to lead that change.</p>
  `,
  author: {
    name: "Siva Kumar Pilli",
    avatarUrl: "https://cdn.rivo9.com/avatars/siva-kumar-pilli.jpg"
  },
  category: "AI & Automation",
  tags: ["AI", "Brand Intelligence", "Technology"],
  coverImage: {
    url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&h=900&fit=crop&crop=entropy&auto=format&q=80",
    alt: "AI brand intelligence dashboard with data visualization and analytics",
    width: 1600,
    height: 900
  },
  publishedAt: "2025-04-22T09:00:00Z",
  updatedAt: "2025-04-22T09:00:00Z",
  readTimeMinutes: 7,
  ogImageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=630&fit=crop&crop=entropy&auto=format&q=80",
  related: [
    { title: "AI for Competitive Analysis", slug: "ai-for-competitive-analysis", category: "AI & Automation" },
    { title: "The Future of Brand Monitoring", slug: "future-of-brand-monitoring", category: "Brand Intelligence" },
    { title: "Data-Driven Brand Strategy", slug: "data-driven-brand-strategy", category: "Marketing & Branding" }
  ]
};

// Mock blog posts for categories (based on BlogPage data)
const MOCK_POSTS = [
  { id: "1", title: "How AI is Revolutionizing Brand Intelligence in 2025", category: "AI & Automation", slug: "how-ai-is-revolutionizing-brand-intelligence-in-2025" },
  { id: "2", title: "Top 10 Factors That Define a Strong Digital Brand", category: "Marketing & Branding", slug: "top-10-factors-digital-brand" },
  { id: "3", title: "Integrating the RIVO9 Brand API: A Step-by-Step Guide", category: "Developer & API Guides", slug: "rivo9-brand-api-guide" },
  { id: "4", title: "Why Visual Consistency is Non-Negotiable for Brand Trust", category: "Design & Brand Assets", slug: "visual-consistency-brand-trust" },
  { id: "5", title: "From Data to Decisions: How RIVO9 Helps Founders Build Better Brands", category: "Case Studies & Stories", slug: "data-decisions-founders-brands" },
  { id: "6", title: "RIVO9 April Update: Smarter Brand Cards, Enhanced Analytics", category: "Product Updates", slug: "rivo9-april-update" },
  { id: "7", title: "The Science Behind Brand Ratings: What Our Score Really Means", category: "Brand Intelligence", slug: "science-brand-ratings" },
  { id: "8", title: "Top E-commerce Brands by Public Sentiment – Q1 2025 Report", category: "Industry Spotlights", slug: "ecommerce-sentiment-q1-2025" },
  { id: "9", title: "Boosting Your SEO with Brand Metadata & Structured Data", category: "SEO & Digital Visibility", slug: "seo-brand-metadata" },
  { id: "10", title: "How to Claim and Customize Your Brand Profile on RIVO9", category: "Platform Tutorials", slug: "claim-customize-brand-profile" }
];

// Error component
function BlogNotFound() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Blog Post Not Found</h1>
        <p className="text-xl text-gray-600 mb-8">
          Sorry, we couldn't find the blog post you're looking for.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => navigate('/blog')} className="bg-blue-600 hover:bg-blue-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
          <Button variant="outline" onClick={() => navigate('/')}>
            Go to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

// Loading skeleton component
function BlogDetailSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar skeleton */}
          <div className="hidden lg:block w-64">
            <Card className="p-6">
              <Skeleton className="h-6 w-24 mb-4" />
              <div className="space-y-2">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="h-8 w-full" />
                ))}
              </div>
            </Card>
          </div>

          {/* Main content skeleton */}
          <div className="flex-1 min-w-0">
            {/* Breadcrumbs skeleton */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-32" />
            </div>

            {/* Cover image skeleton */}
            <Skeleton className="w-full h-64 md:h-96 rounded-2xl mb-8" />

            {/* Article header skeleton */}
            <div className="mb-8">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-6 w-full mb-2" />
              <Skeleton className="h-6 w-2/3 mb-6" />
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-8 h-8 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>

            {/* Content skeleton */}
            <div className="space-y-4 mb-12">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Categories sidebar component
function CategoriesSidebar({ selectedCategory, onCategoryChange, isMobile, isOpen, onToggle }: {
  selectedCategory?: string;
  onCategoryChange: (category: string) => void;
  isMobile: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  // Calculate category counts from mock posts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    
    // Count all posts for "All Categories"
    counts['All Categories'] = MOCK_POSTS.length;
    
    // Count posts for each specific category
    BLOG_CATEGORIES.slice(1).forEach(category => {
      counts[category] = MOCK_POSTS.filter(post => post.category === category).length;
    });
    
    return counts;
  }, []);

  const sidebarClasses = isMobile 
    ? `fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
    : 'w-64';

  return (
    <>
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30"
          onClick={onToggle}
        />
      )}
      <div className={sidebarClasses}>
        <Card className={`${isMobile ? 'h-full rounded-none border-0' : 'sticky top-20'} p-6`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Folder className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-gray-900">Categories</h3>
            </div>
            {isMobile && (
              <Button variant="ghost" size="sm" onClick={onToggle}>
                ×
              </Button>
            )}
          </div>
          <ul className="space-y-2">
            {BLOG_CATEGORIES.map((category) => {
              const count = categoryCounts[category] || 0;
              return (
                <li key={category}>
                  <Link
                    to={`/blog${category === 'All Categories' ? '' : `?category=${encodeURIComponent(category)}`}`}
                    onClick={() => {
                      onCategoryChange(category);
                      if (isMobile) onToggle();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm flex items-center justify-between group cursor-pointer ${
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
                  </Link>
                </li>
              );
            })}
          </ul>
          
          {/* Quick navigation to main blog */}
          <Separator className="my-6" />
          <Link
            to="/blog"
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Blog Posts
          </Link>
        </Card>
      </div>
    </>
  );
}

// Share buttons component
function ShareButtons({ post }: { post: BlogPost }) {
  const url = `https://rivo9.com/blog/${post.slug}`;
  const text = `Check out this article: ${post.title}`;
  
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    // You could add a toast notification here
  };
  
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 font-medium">Share:</span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(shareLinks.facebook, '_blank')}
          className="w-9 h-9 p-0"
          aria-label="Share on Facebook"
        >
          <Facebook className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(shareLinks.twitter, '_blank')}
          className="w-9 h-9 p-0"
          aria-label="Share on Twitter"
        >
          <Twitter className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(shareLinks.linkedin, '_blank')}
          className="w-9 h-9 p-0"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={copyToClipboard}
          className="w-9 h-9 p-0"
          aria-label="Copy link"
        >
          <Share2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

// Table of contents component
function TableOfContents({ content }: { content: string }) {
  const [headings, setHeadings] = useState<Array<{ id: string; text: string; level: number }>>([]);
  
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');
    const headingElements = doc.querySelectorAll('h2, h3');
    
    const extractedHeadings = Array.from(headingElements).map((heading, index) => ({
      id: `heading-${index}`,
      text: heading.textContent || '',
      level: parseInt(heading.tagName.charAt(1))
    }));
    
    setHeadings(extractedHeadings);
  }, [content]);
  
  if (headings.length < 3) return null;
  
  return (
    <Card className="p-6 mb-8 bg-gray-50 border-gray-200">
      <h3 className="font-bold text-gray-900 mb-4">Table of Contents</h3>
      <nav className="space-y-2">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            className={`block text-sm hover:text-blue-600 transition-colors cursor-pointer ${
              heading.level === 2 ? 'font-medium' : 'text-gray-600 ml-4'
            }`}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </Card>
  );
}

// Main component
export function BlogDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    async function loadBlogPost() {
      if (!slug) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // First check if it's our seed post
        if (slug === FIRST_BLOG_POST.slug) {
          setPost(FIRST_BLOG_POST);
          setLoading(false);
          return;
        }
        
        // Otherwise try to fetch from API
        try {
          const response = await fetch(`https://api.rivo9.com/v1/blogs/${slug}`);
          
          if (response.ok) {
            const blogPost = await response.json();
            setPost(blogPost);
          } else if (response.status === 404) {
            setError(true);
          } else {
            throw new Error('Failed to fetch blog post');
          }
        } catch (apiError) {
          // If API fails, check if it matches our seed post
          if (slug === FIRST_BLOG_POST.slug) {
            setPost(FIRST_BLOG_POST);
          } else {
            setError(true);
          }
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadBlogPost();
  }, [slug]);

  // Update SEO when post loads
  useEffect(() => {
    if (post) {
      const seoData = generateSEOData(post);
      updatePageSEO(seoData);
    }

    // Cleanup on unmount
    return () => {
      cleanupSEO();
    };
  }, [post]);

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCategoryChange = (category: string) => {
    // This would typically navigate to filtered blog page
    console.log('Category selected:', category);
  };

  if (loading) {
    return <BlogDetailSkeleton />;
  }

  if (error || !post) {
    return <BlogNotFound />;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Mobile Categories Button */}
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

          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <CategoriesSidebar
              selectedCategory={post.category}
              onCategoryChange={handleCategoryChange}
              isMobile={false}
              isOpen={false}
              onToggle={() => {}}
            />
          </div>

          {/* Mobile Sidebar */}
          <CategoriesSidebar
            selectedCategory={post.category}
            onCategoryChange={handleCategoryChange}
            isMobile={true}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(false)}
          />

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-blue-600 transition-colors cursor-pointer">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/blog" className="hover:text-blue-600 transition-colors cursor-pointer">
                Blog
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 truncate">{post.title}</span>
            </nav>

            {/* Cover Image */}
            <div className="mb-8">
              <ImageWithFallback
                src={post.coverImage.url}
                alt={post.coverImage.alt}
                width={post.coverImage.width}
                height={post.coverImage.height}
                className="w-full h-64 md:h-96 object-cover rounded-2xl"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Article Header */}
            <article className="mb-12">
              <header className="mb-8">
                {/* Category Badge */}
                <div className="mb-4">
                  <Badge className="bg-blue-600 text-white hover:bg-blue-700">
                    {post.category}
                  </Badge>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
                  {post.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                
                {/* Article Meta */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  {/* Author */}
                  <div className="flex items-center gap-2">
                    <img 
                      src={profilePicture} 
                      alt={`${post.author.name} profile picture`}
                      className="w-8 h-8 rounded-full object-cover" 
                    />
                    <Link 
                      to={`/blog/author/${post.author.name.toLowerCase().replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {post.author.name}
                    </Link>
                  </div>
                  
                  {/* Published date */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </div>
                  
                  {/* Read time */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTimeMinutes} min read</span>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <Tag className="w-4 h-4 text-gray-500" />
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                {/* Share buttons */}
                <ShareButtons post={post} />
              </header>

              {/* Table of Contents */}
              <TableOfContents content={post.contentHtml} />

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-gray-700 prose-p:leading-relaxed prose-ul:my-4 prose-li:mb-2 prose-strong:text-gray-900"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            </article>

            <Separator className="my-12" />

            {/* CTA Section */}
            <Card className="p-8 text-center bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Brand Intelligence?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of brands using RIVO9 to get deeper insights, track competitors, and make smarter brand decisions with AI-powered intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/signup')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                >
                  Start Free Today
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate('/contact')}
                  className="border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                  Book a Demo
                </Button>
              </div>
            </Card>

            {/* Related Articles */}
            {post.related && post.related.length > 0 && (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {post.related.map((relatedPost, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <Badge className="mb-3 bg-blue-600 text-white">
                          {relatedPost.category}
                        </Badge>
                        <Link 
                          to={`/blog/${relatedPost.slug}`}
                          className="block cursor-pointer"
                        >
                          <h4 className="font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                            {relatedPost.title}
                          </h4>
                        </Link>
                        <Link 
                          to={`/blog/${relatedPost.slug}`}
                          className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                        >
                          Read More
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Button 
                variant="outline" 
                onClick={() => navigate('/blog')}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Blog
              </Button>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}