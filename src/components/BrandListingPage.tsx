import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  TrendingUp, 
  ExternalLink,
  Star,
  Globe,
  Calendar,
  Building2,
  CheckCircle,
  Eye,
  Zap,
  Brain,
  BarChart3,
  Palette,
  Search,
  Target,
  Shield,
  Layers,
  Award,
  ChevronDown,
  Share2,
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  Copy,
  Check,
  Download,
  Clock,
  Activity,
  ArrowUp,
  ArrowDown,
  Percent,
  DollarSign,
  LineChart,
  PieChart,
  Monitor,
  Smartphone,
  Tablet,
  ChevronRight,
  Info,
  AlertTriangle,
  Lightbulb,
  Filter,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Heart,
  Bookmark,
  Bell
} from 'lucide-react';
import { Footer } from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StatusTooltip, QuickTooltip } from './ui/enhanced-tooltip';
import { toast } from "sonner@2.0.3";
import verifiedBadge from 'figma:asset/daea9d05f95e0e643eba97cbcfa7f429d1f4a063.png';
import exampleImage from 'figma:asset/06228ae13e599d4582024036ddaf6edf3bac3cdd.png';

interface BrandListingPageProps {
  setCurrentPage: (page: string) => void;
}

// Mock brand data - this will be dynamic based on the brand slug
const getBrandData = (brandSlug: string) => {
  const brandDatabase: Record<string, any> = {
    'apple': {
      id: 1,
      name: 'Apple Inc.',
      slug: 'apple',
      domain: 'apple.com',
      description: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world\'s largest technology company by revenue and the world\'s most valuable company.',
      fullDescription: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world\'s largest technology company by revenue and the world\'s most valuable company. Apple designs, develops, and sells consumer electronics, computer software, and online services. The company\'s hardware products include the iPhone smartphone, the iPad tablet computer, the Mac personal computer, the iPod portable media player, the Apple Watch smartwatch, the Apple TV digital media player, the AirPods wireless earbuds, and the HomePod smart speaker.',
      logo: 'https://logo.clearbit.com/apple.com',
      coverImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      rating: 4.8,
      reviews: 15432,
      traffic: '2.5B',
      employees: '164K',
      founded: '1976',
      headquarters: 'Cupertino, CA, USA',
      industry: 'Technology',
      website: 'https://apple.com',
      claimStatus: 'verified',
      socialProof: {
        monthlyVisits: '2.5B',
        globalRank: '#12',
        countryRank: '#8 in United States'
      },
      keyMetrics: [
        { label: 'Brand Value', value: '$355.1B', icon: TrendingUp },
        { label: 'Market Cap', value: '$3.0T', icon: Building2 },
        { label: 'Revenue (2023)', value: '$394.3B', icon: BarChart3 },
        { label: 'Global Presence', value: '175+ Countries', icon: Globe }
      ]
    }
  };
  
  console.log('🔍 getBrandData called with slug:', brandSlug);
  console.log('📦 Available brands in database:', Object.keys(brandDatabase));
  const result = brandDatabase[brandSlug] || null;
  console.log('📝 Returning brand data for slug "' + brandSlug + '":', result ? result.name : 'null');
  
  return result;
};

// Solution sections data
const solutionSections = [
  {
    id: 'intelligence-engine',
    title: 'Brand Intelligence Engine',
    description: 'Comprehensive brand analytics and insights platform',
    icon: Brain,
    color: 'from-blue-600 to-indigo-600',
    features: [
      'Real-time brand monitoring',
      'Competitive analysis',
      'Market positioning insights',
      'Brand sentiment tracking'
    ]
  },
  {
    id: 'ai-assistant',
    title: 'AI Brand Assistant',
    description: 'AI-powered brand analysis and recommendations',
    icon: Zap,
    color: 'from-purple-600 to-pink-600',
    features: [
      'Instant brand reports',
      'AI-driven insights',
      'Automated recommendations',
      'Smart brand comparisons'
    ]
  },
  {
    id: 'reviews-rankings',
    title: 'Reviews & Rankings',
    description: 'Comprehensive review aggregation and ranking system',
    icon: Award,
    color: 'from-green-600 to-emerald-600',
    features: [
      'Multi-platform reviews',
      'Ranking algorithms',
      'Review sentiment analysis',
      'Rating trends'
    ]
  },
  {
    id: 'asset-hub',
    title: 'Brand Asset Hub',
    description: 'Centralized brand assets and design resources',
    icon: Palette,
    color: 'from-orange-600 to-red-600',
    features: [
      'Logo collections',
      'Color palettes',
      'Typography guidelines',
      'Brand guidelines'
    ]
  }
];

export function BrandListingPageFixed({ setCurrentPage }: BrandListingPageProps) {
  const params = useParams<{ brandSlug: string }>();
  const [activeTab, setActiveTab] = useState('overview');
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  // Copy color function with fallback
  const copyColor = async (colorCode: string, colorName: string) => {
    try {
      // Try modern Clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(colorCode);
      } else {
        // Fallback method for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = colorCode;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (!successful) {
          throw new Error('Copy command was unsuccessful');
        }
      }
      
      setCopiedColor(colorCode);
      toast.success(`${colorName} (${colorCode}) copied to clipboard!`);
      
      // Reset copied state after 2 seconds
      setTimeout(() => {
        setCopiedColor(null);
      }, 2000);
    } catch (err) {
      console.error('Failed to copy color:', err);
      // Try one more fallback method
      try {
        const textArea = document.createElement('textarea');
        textArea.value = colorCode;
        textArea.style.position = 'absolute';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        textArea.setSelectionRange(0, 99999); // For mobile devices
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          setCopiedColor(colorCode);
          toast.success(`${colorName} (${colorCode}) copied to clipboard!`);
          setTimeout(() => {
            setCopiedColor(null);
          }, 2000);
        } else {
          toast.error('Failed to copy color code. Please copy manually: ' + colorCode);
        }
      } catch (fallbackErr) {
        console.error('All copy methods failed:', fallbackErr);
        toast.error('Copy not supported. Color code: ' + colorCode);
      }
    }
  };

  // Download logo function
  const downloadLogo = async (logoUrl: string, fileName: string, format: string) => {
    try {
      // For SVG logos, create an SVG data URI
      if (format === 'SVG') {
        const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>`;
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${fileName}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success(`${fileName}.svg downloaded successfully!`);
      } else {
        // For other formats (PNG, JPG), try to fetch and download
        try {
          const response = await fetch(logoUrl);
          const blob = await response.blob();
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${fileName}.${format.toLowerCase()}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          
          toast.success(`${fileName}.${format.toLowerCase()} downloaded successfully!`);
        } catch (fetchError) {
          // Fallback: open in new tab
          window.open(logoUrl, '_blank');
          toast.success(`${fileName} opened in new tab for download`);
        }
      }
    } catch (err) {
      console.error('Failed to download logo:', err);
      toast.error(`Failed to download ${fileName}. Please try again.`);
    }
  };

  // Download all logos function
  const downloadAllLogos = async () => {
    try {
      const logos = [
        { name: 'Apple-Logo-Main', format: 'SVG', url: 'https://logo.clearbit.com/apple.com' },
        { name: 'Apple-Logo-White', format: 'SVG', url: '' },
        { name: 'Apple-Icon', format: 'PNG', url: '' }
      ];

      for (const logo of logos) {
        await downloadLogo(logo.url, logo.name, logo.format);
        // Small delay between downloads
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      toast.success('All Apple logos download initiated!');
    } catch (err) {
      console.error('Failed to download all logos:', err);
      toast.error('Failed to download all logos. Please try individual downloads.');
    }
  };

  // Download image function
  const downloadImage = async (imageUrl: string, fileName: string, format: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${fileName}.${format.toLowerCase()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success(`${fileName}.${format.toLowerCase()} downloaded successfully!`);
    } catch (err) {
      console.error('Failed to download image:', err);
      // Fallback: open in new tab
      try {
        window.open(imageUrl, '_blank');
        toast.success(`${fileName} opened in new tab for download`);
      } catch (fallbackErr) {
        toast.error(`Failed to download ${fileName}. Please try again.`);
      }
    }
  };

  // Download all images function
  const downloadAllImages = async () => {
    try {
      const images = [
        { 
          name: 'Apple-iPhone-Product', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1656150229308-4a633ded9338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyMGlQaG9uZSUyMHByb2R1Y3R8ZW58MXx8fHwxNzU2ODE4MTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        },
        { 
          name: 'Apple-MacBook-Product', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1667940903819-9319fe82949f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyME1hY0Jvb2slMjBsYXB0b3B8ZW58MXx8fHwxNzU2ODE4MTU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        },
        { 
          name: 'Apple-iPad-Product', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1589739900869-082b93d8f224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyMGlQYWQlMjB0YWJsZXR8ZW58MXx8fHwxNzU2ODE4MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        },
        { 
          name: 'Apple-Store-Interior', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1723896805379-eac629d0b001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyMHN0b3JlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU2ODE4MTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        },
        { 
          name: 'Apple-Marketing-Campaign', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1618568949779-895d81686151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyMG1hcmtldGluZyUyMGNhbXBhaWdufGVufDF8fHx8MTc1NjgxODE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        },
        { 
          name: 'Apple-Workspace-Office', 
          format: 'JPG', 
          url: 'https://images.unsplash.com/photo-1634803828978-24dabef75a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcHBsZSUyMHdvcmtzcGFjZSUyMG9mZmljZXxlbnwxfHx8fDE3NTY4MTgxNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' 
        }
      ];

      for (const image of images) {
        await downloadImage(image.url, image.name, image.format);
        // Small delay between downloads
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      toast.success('All Apple images download initiated!');
    } catch (err) {
      console.error('Failed to download all images:', err);
      toast.error('Failed to download all images. Please try individual downloads.');
    }
  };
  
  // MORE ROBUST PARAMETER EXTRACTION - FORCE APPLE FOR DESIGN PREVIEW
  let brandSlug = params.brandSlug || window.location.pathname.replace('/', '') || '';
  
  // Force apple slug if URL contains apple or for design preview
  if (window.location.pathname.includes('apple') || !brandSlug) {
    brandSlug = 'apple';
  }
  
  console.log('🍎 FORCED brandSlug for design preview:', brandSlug);
  
  // Add debugging and error handling
  let brandData = null;
  try {
    brandData = getBrandData(brandSlug);
    console.log('🍎 Apple Brand Page loaded successfully:', brandData?.name);
  } catch (err) {
    console.error('❌ Error getting brand data:', err);
  }

  // FORCE APPLE DATA FOR DESIGN PREVIEW - Always show Apple data
  if (!brandData) {
    console.log('🍎 No brand data found, forcing Apple data for design preview');
    brandData = getBrandData('apple'); // Force Apple data if nothing found
  }
  
  // ABSOLUTE FALLBACK - Hard-coded Apple data if all else fails
  if (!brandData) {
    console.log('🍎 Creating fallback Apple data for design preview');
    brandData = {
      id: 1,
      name: 'Apple Inc.',
      slug: 'apple',
      domain: 'apple.com',
      description: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world\'s largest technology company by revenue and the world\'s most valuable company.',
      fullDescription: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world\'s largest technology company by revenue and the world\'s most valuable company. Apple designs, develops, and sells consumer electronics, computer software, and online services.',
      logo: 'https://logo.clearbit.com/apple.com',
      coverImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      rating: 4.8,
      reviews: 15432,
      traffic: '2.5B',
      employees: '164K',
      founded: '1976',
      headquarters: 'Cupertino, CA, USA',
      industry: 'Technology',
      website: 'https://apple.com',
      claimStatus: 'verified',
      socialProof: {
        monthlyVisits: '2.5B',
        globalRank: '#12',
        countryRank: '#8 in United States'
      },
      keyMetrics: [
        { label: 'Brand Value', value: '$355.1B', icon: TrendingUp },
        { label: 'Market Cap', value: '$3.0T', icon: Building2 },
        { label: 'Revenue (2023)', value: '$394.3B', icon: BarChart3 },
        { label: 'Global Presence', value: '175+ Countries', icon: Globe }
      ]
    };
  }

  const renderOverviewTab = () => (
    <div className="space-y-12">
      {/* Enhanced Key Metrics */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl">
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Key Performance Metrics</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandData.keyMetrics.map((metric: any, index: number) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50 rounded-2xl overflow-hidden relative">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <metric.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  </div>
                </div>
                {/* Decorative gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Enhanced Solutions Grid */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
            <Layers className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Available Solutions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutionSections.map((solution) => (
            <Card key={solution.id} className="overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer border-0 bg-gradient-to-br from-white to-gray-50/30 rounded-3xl">
              <div className={`h-1 bg-gradient-to-r ${solution.color}`} />
              <CardContent className="p-8">
                <div className="flex items-start gap-5">
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${solution.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <solution.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {solution.title}
                    </h4>
                    <p className="text-gray-600 text-base mb-6 leading-relaxed">{solution.description}</p>
                    <ul className="space-y-3">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-center gap-3">
                          <div className="p-1 bg-green-100 rounded-full">
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Enhanced Social Proof Section */}
      <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-10 overflow-hidden border border-blue-100">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 bg-grid-white/5" />
        
        <div className="relative">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">Traffic & Engagement Insights</h3>
            </div>
            <p className="text-gray-600 text-lg">Real-time analytics and performance metrics</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                {brandData.socialProof.monthlyVisits}
              </div>
              <div className="text-gray-600 font-medium">Monthly Visits</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8 text-indigo-600" />
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {brandData.socialProof.globalRank}
              </div>
              <div className="text-gray-600 font-medium">Global Rank</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="p-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl mb-4 mx-auto w-fit group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {brandData.socialProof.countryRank}
              </div>
              <div className="text-gray-600 font-medium">Country Rank</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFeatureTab = (sectionId: string) => {
    const section = solutionSections.find(s => s.id === sectionId);
    if (!section) return null;

    // Special handling for Intelligence Engine section
    if (sectionId === 'intelligence-engine') {
      return (
        <div className="space-y-8">
          {/* Feature Header */}
          <div className={`bg-gradient-to-r ${section.color} rounded-2xl p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <section.icon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="text-white/90 mt-1">{section.description}</p>
              </div>
            </div>
          </div>

          {/* Brand Intelligence Dashboard */}
          <div className="space-y-8">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">+12.5%</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">4.8</p>
                  <p className="text-sm text-gray-600">Brand Score</p>
                  <p className="text-xs text-green-600">↑ vs last month</p>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Eye className="w-5 h-5 text-blue-600" />
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">+8.3%</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">2.5B</p>
                  <p className="text-sm text-gray-600">Monthly Reach</p>
                  <p className="text-xs text-blue-600">↑ vs last month</p>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">+15.2%</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">89%</p>
                  <p className="text-sm text-gray-600">Sentiment Score</p>
                  <p className="text-xs text-purple-600">↑ vs last month</p>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Award className="w-5 h-5 text-orange-600" />
                  </div>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">#12</Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">95%</p>
                  <p className="text-sm text-gray-600">Brand Recognition</p>
                  <p className="text-xs text-orange-600">Global ranking</p>
                </div>
              </Card>
            </div>

            {/* Brand Performance Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Brand Performance Over Time</h3>
                  <p className="text-sm text-gray-600">Track your brand metrics and trends</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>
              
              {/* Chart Placeholder */}
              <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
                <div className="text-center">
                  <LineChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Brand Performance Chart</p>
                  <p className="text-xs text-gray-400">Interactive performance visualization</p>
                </div>
              </div>
            </Card>

            {/* Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* AI Insights */}
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">AI-Powered Insights</h3>
                    <p className="text-sm text-gray-600">Latest brand intelligence findings</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-3">
                      <div className="p-1 bg-green-100 rounded-full mt-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-900">Positive Trend Detected</p>
                        <p className="text-xs text-green-700 mt-1">Brand sentiment has improved by 15% this month, driven by positive product reviews and social media engagement.</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <div className="p-1 bg-blue-100 rounded-full mt-1">
                        <Info className="w-3 h-3 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-blue-900">Market Opportunity</p>
                        <p className="text-xs text-blue-700 mt-1">Emerging discussion around sustainability could be leveraged for brand positioning in tech industry.</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-start gap-3">
                      <div className="p-1 bg-orange-100 rounded-full mt-1">
                        <AlertTriangle className="w-3 h-3 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-orange-900">Monitor Competitor Activity</p>
                        <p className="text-xs text-orange-700 mt-1">Increased competitive messaging around privacy features. Consider highlighting Apple's privacy advantages.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full mt-4">
                  View All Insights
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>

              {/* Audience Demographics */}
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Audience Demographics</h3>
                    <p className="text-sm text-gray-600">Who's engaging with your brand</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Age Groups */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Age Groups</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">18-24</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div className="w-3/5 h-full bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500 w-8">18%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">25-34</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div className="w-4/5 h-full bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500 w-8">32%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">35-44</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div className="w-3/4 h-full bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500 w-8">28%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">45+</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div className="w-1/2 h-full bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500 w-8">22%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Device Usage */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">Device Usage</p>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center">
                        <div className="p-3 bg-blue-50 rounded-lg mb-2">
                          <Smartphone className="w-5 h-5 text-blue-600 mx-auto" />
                        </div>
                        <p className="text-xs font-medium text-gray-900">65%</p>
                        <p className="text-xs text-gray-500">Mobile</p>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-purple-50 rounded-lg mb-2">
                          <Monitor className="w-5 h-5 text-purple-600 mx-auto" />
                        </div>
                        <p className="text-xs font-medium text-gray-900">28%</p>
                        <p className="text-xs text-gray-500">Desktop</p>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-green-50 rounded-lg mb-2">
                          <Tablet className="w-5 h-5 text-green-600 mx-auto" />
                        </div>
                        <p className="text-xs font-medium text-gray-900">7%</p>
                        <p className="text-xs text-gray-500">Tablet</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sentiment Analysis */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Heart className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Brand Sentiment Analysis</h3>
                  <p className="text-sm text-gray-600">Real-time sentiment tracking across platforms</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-full h-full rounded-full border-8 border-gray-200">
                      <div className="w-full h-full rounded-full border-8 border-green-500 border-t-transparent transform rotate-45"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-lg font-bold text-green-600">74%</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-900">Positive</span>
                    </div>
                    <p className="text-xs text-gray-500">+5% vs last month</p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-full h-full rounded-full border-8 border-gray-200">
                      <div className="w-full h-full rounded-full border-8 border-yellow-500 border-t-transparent transform rotate-12"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-lg font-bold text-yellow-600">21%</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-900">Neutral</span>
                    </div>
                    <p className="text-xs text-gray-500">-2% vs last month</p>
                  </div>
                </div>

                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-full h-full rounded-full border-8 border-gray-200">
                      <div className="w-full h-full rounded-full border-8 border-red-500 border-t-transparent transform rotate-6"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-lg font-bold text-red-600">5%</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center gap-2">
                      <ThumbsDown className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium text-gray-900">Negative</span>
                    </div>
                    <p className="text-xs text-gray-500">-3% vs last month</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Competition Analysis */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Target className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Competitive Analysis</h3>
                    <p className="text-sm text-gray-600">Compare against key competitors</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Report</Button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                      <span className="text-xs font-semibold">🍎</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Apple Inc.</p>
                      <p className="text-xs text-gray-500">You</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">4.8</p>
                    <p className="text-xs text-gray-500">Brand Score</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-semibold">MS</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Microsoft</p>
                      <p className="text-xs text-gray-500">Competitor</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">4.5</p>
                    <p className="text-xs text-gray-500">Brand Score</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-semibold">G</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Google</p>
                      <p className="text-xs text-gray-500">Competitor</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">4.6</p>
                    <p className="text-xs text-gray-500">Brand Score</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Items */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Recommended Actions</h3>
                  <p className="text-sm text-gray-600">AI-suggested improvements for your brand</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="p-1 bg-blue-100 rounded-full mt-1">
                    <CheckCircle className="w-3 h-3 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-blue-900">Increase social media engagement</p>
                    <p className="text-xs text-blue-700 mt-1">Post more interactive content to boost engagement rates by an estimated 23%</p>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">High Impact</Badge>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="p-1 bg-green-100 rounded-full mt-1">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-900">Leverage sustainability messaging</p>
                    <p className="text-xs text-green-700 mt-1">Capitalize on the 34% increase in sustainability-related conversations</p>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Medium Impact</Badge>
                </div>

                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="p-1 bg-purple-100 rounded-full mt-1">
                    <CheckCircle className="w-3 h-3 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-purple-900">Monitor competitor pricing</p>
                    <p className="text-xs text-purple-700 mt-1">Set up alerts for competitive pricing changes in premium segment</p>
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">Low Impact</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      );
    }

    // Special handling for Reviews & Rankings section
    if (sectionId === 'reviews-rankings') {
      return (
        <div className="space-y-8">
          {/* Feature Header */}
          <div className={`bg-gradient-to-r ${section.color} rounded-2xl p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <section.icon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="text-white/90 mt-1">{section.description}</p>
              </div>
            </div>
          </div>

          {/* Reviews & Rankings Dashboard */}
          <div className="space-y-8">
            {/* Rating Summary Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Overall Rating Summary */}
              <Card className="p-6 bg-gradient-to-br from-white to-gray-50/50">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900">Overall Brand Rating</h3>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                      4.8
                    </div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {[1,2,3,4,5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-6 h-6 ${star <= 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">Based on 127K+ reviews</p>
                  </div>

                  {/* Rating Breakdown */}
                  <div className="space-y-3">
                    {[
                      { stars: 5, percentage: 73, count: '92.8K' },
                      { stars: 4, percentage: 18, count: '22.9K' },
                      { stars: 3, percentage: 6, count: '7.6K' },
                      { stars: 2, percentage: 2, count: '2.5K' },
                      { stars: 1, percentage: 1, count: '1.3K' }
                    ].map((rating) => (
                      <div key={rating.stars} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-16">
                          <span className="text-sm text-gray-700">{rating.stars}</span>
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        </div>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${rating.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-12 text-right">{rating.count}</span>
                      </div>
                    ))}
                  </div>

                  {/* Additional Metrics */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/70 rounded-lg backdrop-blur-sm">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Avg Rating</span>
                      </div>
                      <p className="text-2xl font-bold text-green-600">4.8/5</p>
                      <p className="text-xs text-green-600">+0.2 this month</p>
                    </div>
                    <div className="p-4 bg-white/70 rounded-lg backdrop-blur-sm">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <MessageCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">Total Reviews</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">127K+</p>
                      <p className="text-xs text-green-600">+12% this month</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* RIVO9 User Reviews */}
              <Card className="p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg">
                      <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                        <span className="text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">R9</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900">RIVO9 User Reviews</h3>
                  </div>
                  
                  <div className="flex items-center justify-center gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                        4.9
                      </div>
                      <div className="flex items-center justify-center gap-1 mb-1">
                        {[1,2,3,4,5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-6 h-6 ${star <= 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                      <p className="text-gray-600">From 8,742 RIVO9 users</p>
                    </div>
                  </div>

                  {/* RIVO9 Rating Breakdown */}
                  <div className="max-w-md mx-auto space-y-3">
                    {[
                      { stars: 5, percentage: 82, count: '7.2K' },
                      { stars: 4, percentage: 14, count: '1.2K' },
                      { stars: 3, percentage: 3, count: '262' },
                      { stars: 2, percentage: 1, count: '87' },
                      { stars: 1, percentage: 0, count: '12' }
                    ].map((rating) => (
                      <div key={rating.stars} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-16">
                          <span className="text-sm text-gray-700">{rating.stars}</span>
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        </div>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                            style={{ width: `${rating.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-12 text-right">{rating.count}</span>
                      </div>
                    ))}
                  </div>

                  {/* RIVO9 Platform Metrics */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/70 rounded-lg backdrop-blur-sm">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">Active Users</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">15.3K</p>
                      <p className="text-xs text-green-600">+18% this month</p>
                    </div>
                    <div className="p-4 bg-white/70 rounded-lg backdrop-blur-sm">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <MessageCircle className="w-4 h-4 text-indigo-600" />
                        <span className="text-sm font-medium text-gray-900">New Reviews</span>
                      </div>
                      <p className="text-2xl font-bold text-indigo-600">1,247</p>
                      <p className="text-xs text-green-600">+25% this week</p>
                    </div>
                  </div>

                  {/* Recent RIVO9 Reviews */}
                  <div className="mt-8 text-left">
                    <h4 className="text-sm font-medium text-gray-900 mb-4 text-center">Recent RIVO9 User Reviews</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-blue-100">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">SK</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">Sarah K.</span>
                              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">RIVO9 Pro</Badge>
                              <div className="flex items-center gap-1">
                                {[1,2,3,4,5].map((star) => (
                                  <Star key={star} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">Marketing Director • 3 days ago</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">"Apple's brand intelligence data on RIVO9 is incredibly comprehensive. The insights help us make better strategic decisions."</p>
                      </div>

                      <div className="p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-indigo-100">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">ML</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">Mike L.</span>
                              <Badge variant="secondary" className="text-xs bg-indigo-100 text-indigo-700">RIVO9 Team</Badge>
                              <div className="flex items-center gap-1">
                                {[1,2,3,4,5].map((star) => (
                                  <Star key={star} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">Brand Analyst • 1 week ago</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">"The competitive analysis features for Apple are outstanding. RIVO9's data accuracy is unmatched in the industry."</p>
                      </div>

                      <div className="p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-purple-100">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">AJ</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm text-gray-900">Alex J.</span>
                              <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">RIVO9 Enterprise</Badge>
                              <div className="flex items-center gap-1">
                                {[1,2,3,4].map((star) => (
                                  <Star key={star} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                ))}
                                <Star className="w-3 h-3 text-gray-300" />
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">Research Lead • 2 weeks ago</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">"Great platform for Apple brand research. Could use more real-time social sentiment updates, but overall excellent service."</p>
                      </div>
                    </div>

                    {/* RIVO9 Workplace Breakdown */}
                    <div className="mt-8 space-y-4">
                      <h4 className="text-sm font-medium text-gray-900 text-center">RIVO9 Platform Experience Breakdown</h4>
                      
                      <div className="space-y-3">
                        {[
                          { category: 'Data Accuracy', rating: 4.8, color: 'from-blue-500 to-blue-600' },
                          { category: 'Platform Usability', rating: 4.7, color: 'from-indigo-500 to-indigo-600' },
                          { category: 'Customer Support', rating: 4.9, color: 'from-purple-500 to-purple-600' },
                          { category: 'Feature Completeness', rating: 4.6, color: 'from-cyan-500 to-cyan-600' },
                          { category: 'Value for Money', rating: 4.8, color: 'from-teal-500 to-teal-600' }
                        ].map((item) => (
                          <div key={item.category} className="flex items-center justify-between">
                            <span className="text-sm text-gray-700 w-32">{item.category}</span>
                            <div className="flex items-center gap-2 flex-1 mx-3">
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                  style={{ width: `${(item.rating / 5) * 100}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 w-8 text-right">{item.rating}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="w-full mt-6 bg-white/50 border-blue-200 text-blue-600 hover:bg-blue-50">
                      View All RIVO9 Reviews
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Review Platform Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Google Reviews Card */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">G</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Google Reviews</h3>
                    <p className="text-sm text-gray-600">Customer experiences & feedback</p>
                  </div>
                  <div className="ml-auto">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +12.3%
                    </Badge>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Google Rating Summary */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl font-bold text-gray-900">4.7</span>
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-4 h-4 ${star <= 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">89,432 Google reviews</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">Response Rate</p>
                      <p className="text-sm text-green-600">94%</p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full">
                    View All Google Reviews
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>

              {/* Glassdoor Reviews Card */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Glassdoor Reviews</h3>
                    <p className="text-sm text-gray-600">Employee experiences & workplace culture</p>
                  </div>
                  <div className="ml-auto">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +8.7%
                    </Badge>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Glassdoor Rating Summary */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl font-bold text-gray-900">4.5</span>
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : star === 5 ? 'text-yellow-400 fill-yellow-400/50' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">34,789 employee reviews</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">Recommend to Friend</p>
                      <p className="text-sm text-green-600">89%</p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full">
                    View All Glassdoor Reviews
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </div>

            {/* Additional Review Platforms */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Trustpilot */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Trustpilot</h4>
                    <p className="text-xs text-gray-600">Consumer reviews</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-gray-900">4.3</span>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4].map((star) => (
                        <Star key={star} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      ))}
                      <Star className="w-3 h-3 text-gray-300" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">18,542 reviews</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">Excellent</Badge>
                </div>
              </Card>

              {/* Better Business Bureau */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">BBB Rating</h4>
                    <p className="text-xs text-gray-600">Business accreditation</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-gray-900">A+</span>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">Accredited</Badge>
                  </div>
                  <p className="text-sm text-gray-600">Since 1984</p>
                  <p className="text-xs text-gray-500">729 customer reviews</p>
                </div>
              </Card>

              {/* App Store Rating */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">App Store</h4>
                    <p className="text-xs text-gray-600">Mobile app ratings</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-gray-900">4.8</span>
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map((star) => (
                        <Star key={star} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">2.1M ratings</p>
                  <p className="text-xs text-gray-500">Apple Store app</p>
                </div>
              </Card>
            </div>

            {/* Review Trends */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Review Trends & Analytics</h3>
                    <p className="text-sm text-gray-600">Sentiment analysis and rating trends over time</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <ThumbsUp className="w-5 h-5 text-green-600" />
                    <span className="text-lg font-bold text-green-600">82%</span>
                  </div>
                  <p className="text-sm text-gray-700">Positive Reviews</p>
                  <p className="text-xs text-green-600">+5% this month</p>
                </div>

                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <MessageCircle className="w-5 h-5 text-blue-600" />
                    <span className="text-lg font-bold text-blue-600">94%</span>
                  </div>
                  <p className="text-sm text-gray-700">Response Rate</p>
                  <p className="text-xs text-blue-600">+2% this month</p>
                </div>

                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span className="text-lg font-bold text-purple-600">2.4h</span>
                  </div>
                  <p className="text-sm text-gray-700">Avg Response Time</p>
                  <p className="text-xs text-purple-600">-0.5h this month</p>
                </div>

                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Heart className="w-5 h-5 text-orange-600" />
                    <span className="text-lg font-bold text-orange-600">91%</span>
                  </div>
                  <p className="text-sm text-gray-700">Customer Satisfaction</p>
                  <p className="text-xs text-orange-600">+3% this month</p>
                </div>
              </div>

              {/* Chart Placeholder */}
              <div className="mt-8 h-48 bg-gray-50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
                <div className="text-center">
                  <LineChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Review Trends Chart</p>
                  <p className="text-xs text-gray-400">Interactive rating trends over time</p>
                </div>
              </div>
            </Card>

            {/* Review Management Tools */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Shield className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Review Management Tools</h3>
                  <p className="text-sm text-gray-600">Monitor, respond, and analyze customer feedback</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <Bell className="w-5 h-5 text-blue-600" />
                    <h4 className="font-medium text-blue-900">Smart Alerts</h4>
                  </div>
                  <p className="text-sm text-blue-700 mb-3">Get notified of new reviews, rating changes, and negative feedback requiring immediate attention.</p>
                  <Button variant="outline" size="sm" className="text-blue-600 border-blue-200">
                    Set Up Alerts
                  </Button>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <h4 className="font-medium text-green-900">Response Templates</h4>
                  </div>
                  <p className="text-sm text-green-700 mb-3">Use AI-powered response templates to maintain consistent, professional communication with reviewers.</p>
                  <Button variant="outline" size="sm" className="text-green-600 border-green-200">
                    View Templates
                  </Button>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    <h4 className="font-medium text-purple-900">Sentiment Analysis</h4>
                  </div>
                  <p className="text-sm text-purple-700 mb-3">Advanced AI analysis of review sentiment, topics, and trends to improve customer experience.</p>
                  <Button variant="outline" size="sm" className="text-purple-600 border-purple-200">
                    View Analysis
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      );
    }

    // Special handling for Asset Hub section
    if (sectionId === 'asset-hub') {
      return (
        <div className="space-y-8">
          {/* Feature Header */}
          <div className={`bg-gradient-to-r ${section.color} rounded-2xl p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <section.icon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <p className="text-white/90 mt-1">{section.description}</p>
              </div>
            </div>
          </div>

          {/* Apple's Recent Logos Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold text-gray-900">Apple's Recent Logos</h3>
                <Badge variant="secondary" className="bg-gray-100 text-gray-600">3</Badge>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                onClick={downloadAllLogos}
              >
                Download all
                <Download className="w-4 h-4 ml-2" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Logo 1 */}
              <Card className="p-6 hover:shadow-lg transition-shadow group">
                <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <ImageWithFallback 
                    src="https://logo.clearbit.com/apple.com" 
                    alt="Apple Logo"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">Logo</p>
                    <p className="text-sm text-gray-600">SVG</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => downloadLogo('https://logo.clearbit.com/apple.com', 'Apple-Logo-Main', 'SVG')}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              {/* Logo 2 - White version */}
              <Card className="p-6 hover:shadow-lg transition-shadow group">
                <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">Logo</p>
                    <p className="text-sm text-gray-600">SVG</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => downloadLogo('', 'Apple-Logo-White', 'SVG')}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              {/* Icon */}
              <Card className="p-6 hover:shadow-lg transition-shadow group">
                <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">Icon</p>
                    <p className="text-sm text-gray-600">PNG</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => downloadLogo('', 'Apple-Icon', 'PNG')}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Apple's Brand Colors Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Apple's Brand Colors</h3>
            
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hex Code</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Color name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RGB</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">HSL</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CMYK</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {/* Science Blue */}
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-600 border border-gray-200"></div>
                          <span className="text-sm font-medium text-gray-900">#0066CC</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Science Blue</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">0, 102, 204</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">210, 100, 40</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">100, 50, 0, 20</td>
                    </tr>
                    {/* Athens Gray */}
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-200"></div>
                          <span className="text-sm font-medium text-gray-900">#F5F5F7</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Athens Gray</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">245, 245, 247</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">240, 11, 96</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">1, 1, 0, 3</td>
                    </tr>
                    {/* White */}
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 shadow-sm"></div>
                          <span className="text-sm font-medium text-gray-900">#FFFFFF</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">White</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">255, 255, 255</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">0, 0, 100</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">0, 0, 0, 0</td>
                    </tr>
                    {/* Shark */}
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-200"></div>
                          <span className="text-sm font-medium text-gray-900">#1D1D1F</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Shark</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">29, 29, 31</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">240, 3, 12</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">6, 6, 0, 88</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Colors Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold text-gray-900">Colors</h3>
                <Badge variant="secondary" className="bg-gray-100 text-gray-600">4</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Science Blue */}
              <Card className="p-4 hover:shadow-lg transition-shadow group cursor-pointer relative" onClick={() => copyColor('#0066CC', 'Science Blue')}>
                <div className="aspect-square bg-blue-600 rounded-xl mb-3"></div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900 text-sm">Science Blue</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">#0066CC</p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedColor === '#0066CC' ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-gray-400 hover:text-blue-600" />
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Shark */}
              <Card className="p-4 hover:shadow-lg transition-shadow group cursor-pointer relative" onClick={() => copyColor('#1D1D1F', 'Shark')}>
                <div className="aspect-square bg-gray-900 rounded-xl mb-3"></div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900 text-sm">Shark</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">#1D1D1F</p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedColor === '#1D1D1F' ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-gray-400 hover:text-gray-900" />
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Athens Gray */}
              <Card className="p-4 hover:shadow-lg transition-shadow group cursor-pointer relative" onClick={() => copyColor('#F5F5F7', 'Athens Gray')}>
                <div className="aspect-square bg-gray-100 rounded-xl mb-3 border border-gray-200"></div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900 text-sm">Athens Gray</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">#F5F5F7</p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedColor === '#F5F5F7' ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-gray-400 hover:text-gray-600" />
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              {/* White */}
              <Card className="p-4 hover:shadow-lg transition-shadow group cursor-pointer relative" onClick={() => copyColor('#FFFFFF', 'White')}>
                <div className="aspect-square bg-white rounded-xl mb-3 border border-gray-200 shadow-sm"></div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900 text-sm">White</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">#FFFFFF</p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedColor === '#FFFFFF' ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-gray-400 hover:text-gray-600" />
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Fonts Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold text-gray-900">Fonts</h3>
                <Badge variant="secondary" className="bg-gray-100 text-gray-600">2</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* SF Pro Display */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-gray-900 mb-2">Custom</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900">SF Pro Display</p>
                  <p className="text-sm text-gray-600">Headline</p>
                </div>
              </Card>

              {/* SF Pro Text */}
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-normal text-gray-900 mb-2">Custom</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900">SF Pro Text</p>
                  <p className="text-sm text-gray-600">Body</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold text-gray-900">Images</h3>
                <Badge variant="secondary" className="bg-gray-100 text-gray-600">1</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Banner Image */}
              <Card className="p-4 hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden mb-3">
                  <ImageWithFallback 
                    src={exampleImage} 
                    alt="Apple WWDC Banner"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-gray-900 text-sm">Banner</p>
                  <p className="text-xs text-gray-600">JPEG</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      );
    }

    // Default feature tab for other sections
    return (
      <div className="space-y-8">
        {/* Feature Header */}
        <div className={`bg-gradient-to-r ${section.color} rounded-2xl p-8 text-white`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <section.icon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <p className="text-white/90 mt-1">{section.description}</p>
            </div>
          </div>
        </div>

        {/* Feature Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Features List */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Key Features</h3>
            <div className="space-y-4">
              {section.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">{feature}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Advanced capabilities for {feature.toLowerCase()} with real-time insights and analytics.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Demo/Preview */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Preview</h3>
            <Card className="p-6">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <section.icon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Interactive demo coming soon</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">Experience {section.title}</h4>
                <p className="text-sm text-gray-600">
                  Get comprehensive insights for {brandData.name} using our advanced {section.title.toLowerCase()} platform.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/brands" className="hover:text-gray-900 transition-colors">
              Brands
            </Link>
            <span>/</span>
            <span className="text-gray-900">{brandData.name}</span>
          </div>
        </div>
      </div>

      {/* Brand Header - Compact Modern Tech-Forward Style */}
      <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden py-8" style={{ borderBottom: '1px solid #e5e7eb', borderColor: 'var(--color-gray-200)' }}>
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column - Brand Identity */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Brand Logo & Status */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 bg-white rounded-2xl p-3 shadow-lg border border-gray-100 relative z-10">
                    <ImageWithFallback 
                      src={brandData.logo} 
                      alt={`${brandData.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {/* Floating accent */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-80"></div>
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-60"></div>
                </div>
                
                {brandData.claimStatus === 'verified' && (
                  <StatusTooltip status="verified" brandName={brandData.name}>
                    <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 hover:border-emerald-300 transition-colors">
                      <img 
                        src={verifiedBadge} 
                        alt="Verified" 
                        className="w-4 h-4 cursor-help"
                      />
                      <span className="text-emerald-700 font-medium text-sm">Verified</span>
                    </div>
                  </StatusTooltip>
                )}
              </div>

              {/* Brand Name */}
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-none">
                  {brandData.name}
                </h1>
                
                {/* About Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-5 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                    <h2 className="text-xl font-light text-gray-800">About Apple Inc.</h2>
                  </div>
                  <p className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl">
                    {brandData.description}
                  </p>
                </div>
              </div>

              {/* Meta Information Pills */}
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 text-sm">
                  <Globe className="w-3.5 h-3.5" />
                  <span className="font-medium">{brandData.domain}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-xl border border-green-200 text-sm">
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="font-medium">{brandData.industry}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-purple-50 text-purple-700 px-3 py-1.5 rounded-xl border border-purple-200 text-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="font-medium">Est. {brandData.founded}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-xl border border-orange-200 text-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="font-medium">{brandData.headquarters}</span>
                </div>
              </div>

              {/* Action Buttons & Social Media Links */}
              <div className="flex items-center gap-4 pt-2 flex-wrap">
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all">
                    <a href={brandData.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit Website
                    </a>
                  </Button>
                  <QuickTooltip content="Share brand profile">
                    <Button variant="outline" size="lg" className="border-gray-200 hover:border-gray-300 hover:bg-gray-50 font-medium px-6 py-3 rounded-xl">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Profile
                    </Button>
                  </QuickTooltip>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-gray-200"></div>

                {/* Social Media Links */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-600">Follow:</span>
                  <div className="flex gap-2">
                    <QuickTooltip content="LinkedIn">
                      <a 
                        href="https://linkedin.com/company/apple" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl flex items-center justify-center transition-all duration-200 group"
                      >
                        <Linkedin className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
                      </a>
                    </QuickTooltip>
                    <QuickTooltip content="X (Twitter)">
                      <a 
                        href="https://x.com/apple" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-white border border-gray-200 hover:border-gray-400 hover:bg-gray-50 rounded-xl flex items-center justify-center transition-all duration-200 group"
                      >
                        <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                    </QuickTooltip>
                    <QuickTooltip content="Instagram">
                      <a 
                        href="https://instagram.com/apple" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-white border border-gray-200 hover:border-purple-300 hover:bg-purple-50 rounded-xl flex items-center justify-center transition-all duration-200 group"
                      >
                        <Instagram className="w-4 h-4 text-gray-600 group-hover:text-purple-600 transition-colors" />
                      </a>
                    </QuickTooltip>
                    <QuickTooltip content="YouTube">
                      <a 
                        href="https://youtube.com/apple" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-white border border-gray-200 hover:border-red-300 hover:bg-red-50 rounded-xl flex items-center justify-center transition-all duration-200 group"
                      >
                        <Youtube className="w-4 h-4 text-gray-600 group-hover:text-red-600 transition-colors" />
                      </a>
                    </QuickTooltip>
                    <QuickTooltip content="Facebook">
                      <a 
                        href="https://facebook.com/apple" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl flex items-center justify-center transition-all duration-200 group"
                      >
                        <Facebook className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
                      </a>
                    </QuickTooltip>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Compact Stats Cards */}
            <div className="lg:col-span-5 relative">
              
              {/* Background Elements */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-200 to-indigo-300 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full blur-3xl"></div>
              </div>
              
              {/* Stats Grid */}
              <div className="relative z-10 grid grid-cols-2 gap-3">
                
                {/* Primary Stats Row */}
                <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mx-auto">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-light text-gray-900">{brandData.rating}</div>
                      <div className="text-xs font-medium text-gray-500">Rating</div>
                      <div className="text-xs text-gray-400 mt-0.5">({brandData.reviews.toLocaleString()})</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-light text-gray-900">{brandData.traffic}</div>
                      <div className="text-xs font-medium text-gray-500">Monthly Visits</div>
                      <div className="text-xs text-gray-400 mt-0.5">Global reach</div>
                    </div>
                  </div>
                </div>

                {/* Secondary Stats Row */}
                <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xl font-light text-gray-900">{brandData.employees}</div>
                      <div className="text-xs font-medium text-gray-500">Employees</div>
                      <div className="text-xs text-gray-400 mt-0.5">Worldwide</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center space-y-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xl font-light text-gray-900">$3.0T</div>
                      <div className="text-xs font-medium text-gray-500">Market Cap</div>
                      <div className="text-xs text-gray-400 mt-0.5">NASDAQ</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Highlight Card */}
              <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-200/50 to-indigo-300/50 rounded-full blur-2xl"></div>
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">Market Leader</h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    World's most valuable company by market cap and tech innovation pioneer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Intelligence Tabs Section */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Tab Navigation */}
            <TabsList className="!grid !w-full !grid-cols-5 !mb-[22px] !bg-white !rounded-2xl !p-2 !shadow-lg !border !border-gray-200 !h-auto !items-center !justify-center">
              <TabsTrigger 
                value="overview" 
                className="!flex !items-center !gap-2 !px-4 !py-3 !rounded-xl !text-sm !font-medium !whitespace-nowrap !transition-all !duration-200 !border-0 !h-auto data-[state=active]:!bg-blue-600 data-[state=active]:!text-white data-[state=active]:!border-blue-600 !text-gray-600 hover:!text-gray-900 hover:!bg-gray-50"
              >
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="intelligence-engine" 
                className="!flex !items-center !gap-2 !px-4 !py-3 !rounded-xl !text-sm !font-medium !whitespace-nowrap !transition-all !duration-200 !border-0 !h-auto data-[state=active]:!bg-blue-600 data-[state=active]:!text-white data-[state=active]:!border-blue-600 !text-gray-600 hover:!text-gray-900 hover:!bg-gray-50"
              >
                <Brain className="w-4 h-4" />
                Intelligence Engine
              </TabsTrigger>
              <TabsTrigger 
                value="ai-assistant" 
                className="!flex !items-center !gap-2 !px-4 !py-3 !rounded-xl !text-sm !font-medium !whitespace-nowrap !transition-all !duration-200 !border-0 !h-auto data-[state=active]:!bg-purple-600 data-[state=active]:!text-white data-[state=active]:!border-purple-600 !text-gray-600 hover:!text-gray-900 hover:!bg-gray-50"
              >
                <Zap className="w-4 h-4" />
                AI Assistant
              </TabsTrigger>
              <TabsTrigger 
                value="reviews-rankings" 
                className="!flex !items-center !gap-2 !px-4 !py-3 !rounded-xl !text-sm !font-medium !whitespace-nowrap !transition-all !duration-200 !border-0 !h-auto data-[state=active]:!bg-green-600 data-[state=active]:!text-white data-[state=active]:!border-green-600 !text-gray-600 hover:!text-gray-900 hover:!bg-gray-50"
              >
                <Award className="w-4 h-4" />
                Reviews & Rankings
              </TabsTrigger>
              <TabsTrigger 
                value="asset-hub" 
                className="!flex !items-center !gap-2 !px-4 !py-3 !rounded-xl !text-sm !font-medium !whitespace-nowrap !transition-all !duration-200 !border-0 !h-auto data-[state=active]:!bg-orange-600 data-[state=active]:!text-white data-[state=active]:!border-orange-600 !text-gray-600 hover:!text-gray-900 hover:!bg-gray-50"
              >
                <Palette className="w-4 h-4" />
                Asset Hub
              </TabsTrigger>
            </TabsList>

            {/* Tab Content */}
            <TabsContent value="overview" className="mt-0">
              {renderOverviewTab()}
            </TabsContent>

            <TabsContent value="intelligence-engine" className="mt-0">
              {renderFeatureTab('intelligence-engine')}
            </TabsContent>

            <TabsContent value="ai-assistant" className="mt-0">
              {renderFeatureTab('ai-assistant')}
            </TabsContent>

            <TabsContent value="reviews-rankings" className="mt-0">
              {renderFeatureTab('reviews-rankings')}
            </TabsContent>

            <TabsContent value="asset-hub" className="mt-0">
              {renderFeatureTab('asset-hub')}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}