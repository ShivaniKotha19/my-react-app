import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { 
  Search, 
  Filter, 
  ArrowLeft, 
  Star, 
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Grid3x3,
  TrendingUp,
  Building2,
  Zap,
  Brain,
  BarChart3,
  Users,
  Target,
  Layers,
  ChevronDown,
  SlidersHorizontal,
  Globe,
  Eye,
  Award,
  MapPin,
  List,
  Palette,
  Briefcase,
  Heart,
  Laptop,
  ShoppingCart,
  Coffee,
  Gamepad2,
  DollarSign,
  Dice1,
  Stethoscope,
  Wrench,
  Home,
  Scale,
  Gem,
  PawPrint,
  GraduationCap,
  Plane,
  Flower2,
  Newspaper,
  BookOpen,
  Trophy,
  Car
} from 'lucide-react';
import { Footer } from './Footer';
import { 
  categories, 
  categoryGroups, 
  getCategoriesByGroup, 
  getCategoryStats,
  getCategoryGroupBySlug,
  getCategoryBySlug,
  getCategoryGroupSlug,
  getCategorySlug,
  getCategoryGroup,
  createCategorySlug
} from './utils/categories';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StatusTooltip, InfoTooltip, QuickTooltip } from './ui/enhanced-tooltip';
import claimedBadge from 'figma:asset/976985daf41396c9707e760acfd3e7c27b3fe335.png';
import verifiedBadge from 'figma:asset/daea9d05f95e0e643eba97cbcfa7f429d1f4a063.png';

interface BrandsPageProps {
  setCurrentPage: (page: string) => void;
}

// Enhanced brands data with 60 brands, Clearbit logo integration, and claim status system
const brands = [
  { id: 1, name: 'Apple', domain: 'apple.com', logo: 'https://logo.clearbit.com/apple.com', rating: 4.8, reviews: 15432, category: 'software-hardware', claimStatus: 'verified', description: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California. Apple is the world\'s largest technology company by revenue and the world\'s most valuable company.', traffic: '2.5B', employees: '164K', founded: '1976', headquarters: 'Cupertino, CA', slug: 'apple' },
  { id: 2, name: 'Google', domain: 'google.com', logo: '', rating: 4.6, reviews: 23891, category: 'social-networks', claimStatus: 'verified', description: 'Search engine and technology services', traffic: '89.3B', employees: '156K', founded: '1998', headquarters: 'Mountain View, CA' },
  { id: 3, name: 'Microsoft', domain: 'microsoft.com', logo: '', rating: 4.5, reviews: 18234, category: 'developer-tools', claimStatus: 'verified', description: 'Software and cloud computing services', traffic: '1.7B', employees: '221K', founded: '1975', headquarters: 'Redmond, WA' },
  { id: 4, name: 'Amazon', domain: 'amazon.com', logo: '', rating: 4.4, reviews: 45123, category: 'online-stores', claimStatus: 'verified', description: 'E-commerce and cloud computing platform', traffic: '5.2B', employees: '1.5M', founded: '1994', headquarters: 'Seattle, WA' },
  { id: 5, name: 'Netflix', domain: 'netflix.com', logo: '', rating: 4.3, reviews: 12543, category: 'tv-movies-streaming', claimStatus: 'verified', description: 'Streaming entertainment service', traffic: '871M', employees: '12.8K', founded: '1997', headquarters: 'Los Gatos, CA' },
  { id: 6, name: 'Tesla', domain: 'tesla.com', logo: '', rating: 4.7, reviews: 8765, category: 'luxury-cars', claimStatus: 'verified', description: 'Electric vehicles and clean energy', traffic: '142M', employees: '127K', founded: '2003', headquarters: 'Austin, TX' },
  { id: 7, name: 'Meta', domain: 'meta.com', logo: '', rating: 4.1, reviews: 19876, category: 'social-networks', claimStatus: 'verified', description: 'Social media and VR technology', traffic: '3.8B', employees: '77K', founded: '2004', headquarters: 'Menlo Park, CA' },
  { id: 8, name: 'Nike', domain: 'nike.com', logo: '', rating: 4.6, reviews: 14325, category: 'fashion-apparel', claimStatus: 'verified', description: 'Athletic footwear and apparel', traffic: '204M', employees: '83K', founded: '1964', headquarters: 'Beaverton, OR' },
  { id: 9, name: 'Coca-Cola', domain: 'coca-cola.com', logo: '', rating: 4.2, reviews: 22134, category: 'beverages', claimStatus: 'verified', description: 'Beverages and refreshments', traffic: '89M', employees: '82K', founded: '1886', headquarters: 'Atlanta, GA' },
  { id: 10, name: 'McDonald\'s', domain: 'mcdonalds.com', logo: '', rating: 3.9, reviews: 31245, category: 'delivery-restaurants', claimStatus: 'verified', description: 'Fast food restaurant chain', traffic: '156M', employees: '200K', founded: '1940', headquarters: 'Chicago, IL' },
  { id: 11, name: 'Samsung', domain: 'samsung.com', logo: '', rating: 4.4, reviews: 16789, category: 'software-hardware', claimStatus: 'verified', description: 'Consumer electronics and technology', traffic: '432M', employees: '267K', founded: '1938', headquarters: 'Seoul, South Korea' },
  { id: 12, name: 'Spotify', domain: 'spotify.com', logo: '', rating: 4.5, reviews: 9876, category: 'music', claimStatus: 'verified', description: 'Music streaming platform', traffic: '345M', employees: '9.2K', founded: '2006', headquarters: 'Stockholm, Sweden' },
  { id: 13, name: 'Airbnb', domain: 'airbnb.com', logo: '', rating: 4.3, reviews: 7532, category: 'hotels-accommodations', claimStatus: 'verified', description: 'Online marketplace for lodging', traffic: '672M', employees: '6.4K', founded: '2008', headquarters: 'San Francisco, CA' },
  { id: 14, name: 'Uber', domain: 'uber.com', logo: '', rating: 4.1, reviews: 24681, category: 'ground-transport', claimStatus: 'verified', description: 'Ridesharing and delivery services', traffic: '198M', employees: '32K', founded: '2009', headquarters: 'San Francisco, CA' },
  { id: 15, name: 'Adobe', domain: 'adobe.com', logo: '', rating: 4.6, reviews: 5432, category: 'developer-tools', claimStatus: 'verified', description: 'Creative software and digital media', traffic: '287M', employees: '28K', founded: '1982', headquarters: 'San Jose, CA' },
  { id: 16, name: 'PayPal', domain: 'paypal.com', logo: '', rating: 4.3, reviews: 18765, category: 'finance', claimStatus: 'verified', description: 'Digital payments platform', traffic: '1.2B', employees: '30K', founded: '1998', headquarters: 'San Jose, CA' },
  { id: 17, name: 'Intel', domain: 'intel.com', logo: '', rating: 4.4, reviews: 6789, category: 'software-hardware', claimStatus: 'claimed', description: 'Semiconductor and computing technology', traffic: '89M', employees: '124K', founded: '1968', headquarters: 'Santa Clara, CA' },
  { id: 18, name: 'LinkedIn', domain: 'linkedin.com', logo: '', rating: 4.2, reviews: 11234, category: 'social-networks', claimStatus: 'verified', description: 'Professional networking platform', traffic: '1.1B', employees: '20K', founded: '2003', headquarters: 'Sunnyvale, CA' },
  { id: 19, name: 'Twitter', domain: 'twitter.com', logo: '', rating: 3.8, reviews: 15678, category: 'social-networks', claimStatus: 'claimed', description: 'Social media and microblogging', traffic: '1.7B', employees: '7.5K', founded: '2006', headquarters: 'San Francisco, CA' },
  { id: 20, name: 'IBM', domain: 'ibm.com', logo: '', rating: 4.3, reviews: 8901, category: 'business-services', claimStatus: 'claimed', description: 'Technology and consulting services', traffic: '234M', employees: '288K', founded: '1911', headquarters: 'Armonk, NY' },
  { id: 21, name: 'Oracle', domain: 'oracle.com', logo: '', rating: 4.1, reviews: 5234, category: 'developer-tools', claimStatus: 'claimed', description: 'Enterprise software and database technology', traffic: '145M', employees: '143K', founded: '1977', headquarters: 'Austin, TX' },
  { id: 22, name: 'Salesforce', domain: 'salesforce.com', logo: '', rating: 4.5, reviews: 7890, category: 'business-services', claimStatus: 'verified', description: 'Customer relationship management', traffic: '178M', employees: '73K', founded: '1999', headquarters: 'San Francisco, CA' },
  { id: 23, name: 'Zoom', domain: 'zoom.us', logo: '', rating: 4.4, reviews: 9123, category: 'video-conferencing', claimStatus: 'claimed', description: 'Video conferencing and communications', traffic: '234M', employees: '8.5K', founded: '2011', headquarters: 'San Jose, CA' },
  { id: 24, name: 'Slack', domain: 'slack.com', logo: '', rating: 4.3, reviews: 6456, category: 'business-services', claimStatus: 'claimed', description: 'Business communication platform', traffic: '89M', employees: '2.5K', founded: '2009', headquarters: 'San Francisco, CA' },
  { id: 25, name: 'Dropbox', domain: 'dropbox.com', logo: '', rating: 4.2, reviews: 4789, category: 'file-sharing-hosting', claimStatus: 'claim-now', description: 'Cloud storage and file sharing', traffic: '156M', employees: '3.2K', founded: '2007', headquarters: 'San Francisco, CA' },
  { id: 26, name: 'GitHub', domain: 'github.com', logo: '', rating: 4.6, reviews: 3210, category: 'developer-tools', claimStatus: 'verified', description: 'Software development platform', traffic: '567M', employees: '3K', founded: '2008', headquarters: 'San Francisco, CA' },
  { id: 27, name: 'Stripe', domain: 'stripe.com', logo: '', rating: 4.5, reviews: 2345, category: 'finance', claimStatus: 'verified', description: 'Online payment processing', traffic: '67M', employees: '8K', founded: '2010', headquarters: 'San Francisco, CA' },
  { id: 28, name: 'Shopify', domain: 'shopify.com', logo: '', rating: 4.4, reviews: 5678, category: 'online-stores', claimStatus: 'verified', description: 'E-commerce platform and services', traffic: '234M', employees: '12K', founded: '2006', headquarters: 'Ottawa, Canada' },
  { id: 29, name: 'Walmart', domain: 'walmart.com', logo: '', rating: 4.0, reviews: 89234, category: 'online-stores', claimStatus: 'verified', description: 'Global retail corporation and e-commerce', traffic: '410M', employees: '2.3M', founded: '1962', headquarters: 'Bentonville, AR' },
  { id: 30, name: 'Disney', domain: 'disney.com', logo: '', rating: 4.6, reviews: 45678, category: 'tv-movies-streaming', claimStatus: 'verified', description: 'Entertainment and media conglomerate', traffic: '167M', employees: '190K', founded: '1923', headquarters: 'Burbank, CA' },
  // Additional 30 brands  
  { id: 31, name: 'Sony', domain: 'sony.com', logo: '', rating: 4.3, reviews: 23456, category: 'software-hardware', claimStatus: 'verified', description: 'Electronics and entertainment technology', traffic: '78M', employees: '109K', founded: '1946', headquarters: 'Tokyo, Japan' },
  { id: 32, name: 'BMW', domain: 'bmw.com', logo: '', rating: 4.5, reviews: 18765, category: 'luxury-cars', claimStatus: 'verified', description: 'Luxury automotive manufacturer', traffic: '45M', employees: '118K', founded: '1916', headquarters: 'Munich, Germany' },
  { id: 33, name: 'Adidas', domain: 'adidas.com', logo: '', rating: 4.4, reviews: 34567, category: 'fashion-apparel', claimStatus: 'verified', description: 'Athletic footwear and apparel', traffic: '89M', employees: '62K', founded: '1949', headquarters: 'Herzogenaurach, Germany' },
  { id: 34, name: 'Starbucks', domain: 'starbucks.com', logo: '', rating: 4.2, reviews: 67890, category: 'beverages', claimStatus: 'claimed', description: 'Coffee company and coffeehouse chain', traffic: '98M', employees: '383K', founded: '1971', headquarters: 'Seattle, WA' },
  { id: 35, name: 'IKEA', domain: 'ikea.com', logo: '', rating: 4.1, reviews: 45123, category: 'furniture', claimStatus: 'claimed', description: 'Furniture and home accessories retailer', traffic: '156M', employees: '217K', founded: '1943', headquarters: 'Delft, Netherlands' },
  { id: 36, name: 'Toyota', domain: 'toyota.com', logo: '', rating: 4.4, reviews: 56789, category: 'automotive-industry', claimStatus: 'verified', description: 'Automotive manufacturer', traffic: '67M', employees: '366K', founded: '1937', headquarters: 'Toyota City, Japan' },
  { id: 37, name: 'Mastercard', domain: 'mastercard.com', logo: '', rating: 4.3, reviews: 12345, category: 'finance', claimStatus: 'verified', description: 'Financial services and payment technology', traffic: '23M', employees: '24K', founded: '1966', headquarters: 'Purchase, NY' },
  { id: 38, name: 'Visa', domain: 'visa.com', logo: '', rating: 4.5, reviews: 15678, category: 'finance', claimStatus: 'verified', description: 'Financial services and digital payments', traffic: '34M', employees: '26K', founded: '1958', headquarters: 'San Francisco, CA' },
  { id: 39, name: 'Mercedes-Benz', domain: 'mercedes-benz.com', logo: '', rating: 4.6, reviews: 21234, category: 'luxury-cars', claimStatus: 'verified', description: 'Luxury automotive manufacturer', traffic: '78M', employees: '172K', founded: '1926', headquarters: 'Stuttgart, Germany' },
  { id: 40, name: 'Louis Vuitton', domain: 'louisvuitton.com', logo: '', rating: 4.7, reviews: 8765, category: 'luxury-fashion', claimStatus: 'verified', description: 'Luxury fashion and leather goods', traffic: '45M', employees: '175K', founded: '1854', headquarters: 'Paris, France' },
  { id: 41, name: 'H&M', domain: 'hm.com', logo: '', rating: 4.0, reviews: 67890, category: 'fashion-apparel', claimStatus: 'claim-now', description: 'Fashion retail company', traffic: '123M', employees: '104K', founded: '1947', headquarters: 'Stockholm, Sweden' },
  { id: 42, name: 'Pepsi', domain: 'pepsi.com', logo: '', rating: 4.1, reviews: 34567, category: 'beverages', claimStatus: 'claimed', description: 'Beverage and snack food company', traffic: '45M', employees: '267K', founded: '1893', headquarters: 'Purchase, NY' },
  { id: 43, name: 'Canon', domain: 'canon.com', logo: '', rating: 4.4, reviews: 15432, category: 'software-hardware', claimStatus: 'claimed', description: 'Imaging and optical products', traffic: '56M', employees: '180K', founded: '1937', headquarters: 'Tokyo, Japan' },
  { id: 44, name: 'TikTok', domain: 'tiktok.com', logo: '', rating: 4.2, reviews: 234567, category: 'social-networks', claimStatus: 'verified', description: 'Short-form video platform', traffic: '1.2B', employees: '150K', founded: '2016', headquarters: 'Singapore' },
  { id: 45, name: 'Snapchat', domain: 'snapchat.com', logo: '', rating: 4.0, reviews: 98765, category: 'social-networks', claimStatus: 'claim-now', description: 'Multimedia messaging platform', traffic: '347M', employees: '5.7K', founded: '2011', headquarters: 'Santa Monica, CA' },
  { id: 46, name: 'Twitch', domain: 'twitch.tv', logo: '', rating: 4.3, reviews: 45678, category: 'tv-movies-streaming', claimStatus: 'claimed', description: 'Live streaming platform for gamers', traffic: '2.8B', employees: '1.5K', founded: '2011', headquarters: 'San Francisco, CA' },
  { id: 47, name: 'Pinterest', domain: 'pinterest.com', logo: '', rating: 4.1, reviews: 67890, category: 'social-networks', claimStatus: 'claim-now', description: 'Visual discovery and idea platform', traffic: '445M', employees: '4.2K', founded: '2010', headquarters: 'San Francisco, CA' },
  { id: 48, name: 'Reddit', domain: 'reddit.com', logo: '', rating: 4.2, reviews: 123456, category: 'social-networks', claimStatus: 'claimed', description: 'Social news aggregation and discussion', traffic: '1.7B', employees: '2K', founded: '2005', headquarters: 'San Francisco, CA' },
  { id: 49, name: 'WhatsApp', domain: 'whatsapp.com', logo: '', rating: 4.4, reviews: 456789, category: 'business-services', claimStatus: 'verified', description: 'Messaging and communication platform', traffic: '2B', employees: '55', founded: '2009', headquarters: 'Menlo Park, CA' },
  { id: 50, name: 'Telegram', domain: 'telegram.org', logo: '', rating: 4.5, reviews: 234567, category: 'business-services', claimStatus: 'claim-now', description: 'Cloud-based messaging platform', traffic: '700M', employees: '30', founded: '2013', headquarters: 'Dubai, UAE' },
  { id: 51, name: 'Discord', domain: 'discord.com', logo: '', rating: 4.3, reviews: 345678, category: 'business-services', claimStatus: 'claimed', description: 'Voice and text communication platform', traffic: '150M', employees: '600', founded: '2015', headquarters: 'San Francisco, CA' },
  { id: 52, name: 'Roblox', domain: 'roblox.com', logo: '', rating: 4.0, reviews: 567890, category: 'video-games', claimStatus: 'claim-now', description: 'Online game platform and creation system', traffic: '202M', employees: '2.1K', founded: '2004', headquarters: 'San Mateo, CA' },
  { id: 53, name: 'Epic Games', domain: 'epicgames.com', logo: '', rating: 4.4, reviews: 123456, category: 'video-games', claimStatus: 'claimed', description: 'Video game and software developer', traffic: '31M', employees: '4.5K', founded: '1991', headquarters: 'Cary, NC' },
  { id: 54, name: 'Unity', domain: 'unity.com', logo: '', rating: 4.2, reviews: 45678, category: 'developer-tools', claimStatus: 'claim-now', description: 'Game development platform', traffic: '98M', employees: '7.7K', founded: '2004', headquarters: 'San Francisco, CA' },
  { id: 55, name: 'Canva', domain: 'canva.com', logo: '', rating: 4.6, reviews: 234567, category: 'developer-tools', claimStatus: 'verified', description: 'Graphic design platform', traffic: '750M', employees: '4K', founded: '2012', headquarters: 'Sydney, Australia' },
  { id: 56, name: 'Figma', domain: 'figma.com', logo: '', rating: 4.7, reviews: 89012, category: 'developer-tools', claimStatus: 'claimed', description: 'Collaborative design platform', traffic: '4M', employees: '1.4K', founded: '2012', headquarters: 'San Francisco, CA' },
  { id: 57, name: 'Notion', domain: 'notion.so', logo: '', rating: 4.5, reviews: 123456, category: 'business-services', claimStatus: 'claimed', description: 'Productivity and note-taking platform', traffic: '100M', employees: '500', founded: '2016', headquarters: 'San Francisco, CA' },
  { id: 58, name: 'Atlassian', domain: 'atlassian.com', logo: '', rating: 4.3, reviews: 67890, category: 'developer-tools', claimStatus: 'claim-now', description: 'Software development and collaboration tools', traffic: '45M', employees: '10K', founded: '2002', headquarters: 'Sydney, Australia' },
  { id: 59, name: 'DocuSign', domain: 'docusign.com', logo: '', rating: 4.4, reviews: 34567, category: 'business-services', claimStatus: 'claim-now', description: 'Electronic signature and document management', traffic: '12M', employees: '7.3K', founded: '2003', headquarters: 'San Francisco, CA' },
  { id: 60, name: 'HubSpot', domain: 'hubspot.com', logo: '', rating: 4.5, reviews: 89012, category: 'business-services', claimStatus: 'claimed', description: 'Customer relationship management platform', traffic: '65M', employees: '7.2K', founded: '2006', headquarters: 'Cambridge, MA' }
];

// Using centralized category data
const stats = getCategoryStats();

export function BrandsPage({ setCurrentPage }: BrandsPageProps) {
  const navigate = useNavigate();
  const { categoryGroup: categoryGroupSlug, category: categorySlug } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [filterBy, setFilterBy] = useState<string>('all');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // FIXED: Custom styling for toggle buttons to prevent white-on-white issue
  const getToggleButtonStyle = (isActive: boolean) => {
    return `px-3 py-1.5 transition-all duration-200 ${
      isActive 
        ? 'bg-blue-600 text-white hover:bg-blue-700 !important' 
        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 !important'
    }`;
  };

  const getToggleIconStyle = (isActive: boolean) => {
    return `w-4 h-4 mr-1 ${isActive ? 'text-white !important' : 'text-gray-600 !important'}`;
  };
  const [selectedCategoryGroup, setSelectedCategoryGroup] = useState<string>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  // Filter and sort brands
  const filteredBrands = useMemo(() => {
    let filtered = brands;

    // Filter by selected category or category group
    if (selectedCategoryId) {
      // Filter by specific subcategory
      filtered = filtered.filter(brand => brand.category === selectedCategoryId);
    } else if (selectedCategoryGroup && selectedCategoryGroup !== 'all') {
      // Filter by all categories in the selected group
      const groupCategories = getCategoriesByGroup(selectedCategoryGroup);
      const categoryIds = groupCategories.map(cat => cat.id);
      filtered = filtered.filter(brand => categoryIds.includes(brand.category));
    }

    // Filter by selected industries
    if (selectedIndustries.length > 0) {
      filtered = filtered.filter(brand => selectedIndustries.includes(brand.category));
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(brand =>
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.domain.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by verification status
    if (filterBy === 'verified') {
      filtered = filtered.filter(brand => brand.verified);
    } else if (filterBy === 'trending') {
      // Sort by review count for trending
      filtered = filtered.filter(brand => brand.reviews > 10000);
    }

    // Sort brands
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviews - a.reviews;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'traffic':
          const aTraffic = parseFloat(a.traffic.replace(/[^\d.]/g, ''));
          const bTraffic = parseFloat(b.traffic.replace(/[^\d.]/g, ''));
          return bTraffic - aTraffic;
        default:
          return 0;
      }
    });

    return filtered;
  }, [selectedCategoryId, selectedCategoryGroup, searchQuery, sortBy, filterBy, selectedIndustries]);

  // Get current category info
  const currentCategory = selectedCategoryId ? categories.find(cat => cat.id === selectedCategoryId) : null;
  
  // Get current category group info
  const currentCategoryGroup = (selectedCategoryGroup && selectedCategoryGroup !== 'all') 
    ? categoryGroups.find(group => group.name === selectedCategoryGroup) 
    : null;

  // Toggle industry filter
  const toggleIndustryFilter = (industryId: string) => {
    setSelectedIndustries(prev =>
      prev.includes(industryId)
        ? prev.filter(id => id !== industryId)
        : [...prev, industryId]
    );
  };

  // Toggle category group
  const toggleCategoryGroup = (groupName: string) => {
    if (selectedCategoryGroup === groupName) {
      // If clicking the same group, clear all selections
      setSelectedCategoryGroup('all');
      setSelectedCategoryId(null);
      navigate('/brands');
    } else {
      // Select the category group and clear any subcategory selection
      const groupSlug = getCategoryGroupSlug(groupName);
      setSelectedCategoryGroup(groupName);
      setSelectedCategoryId(null);
      navigate(`/brands/${groupSlug}`);
    }
  };

  // Handle category selection
  const handleCategorySelect = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    if (category) {
      const groupSlug = getCategoryGroupSlug(category.group);
      const categorySlug = getCategorySlug(categoryId);
      setSelectedCategoryId(categoryId);
      navigate(`/brands/${groupSlug}/${categorySlug}`);
    }
  };

  // Clear category selection to show all categories
  const clearCategorySelection = () => {
    setSelectedCategoryId(null);
    setSelectedCategoryGroup('all');
    navigate('/brands');
  };

  // Get icon for category group
  const getCategoryGroupIcon = (groupName: string) => {
    const iconMap: Record<string, React.ComponentType<any>> = {
      'Arts and Entertainment': Palette,
      'Business & Consumer Services': Briefcase,
      'Community and Society': Heart,
      'Computers & Technology': Laptop,
      'E-commerce and Shopping': ShoppingCart,
      'Food and Drink': Coffee,
      'Games': Gamepad2,
      'Finance': DollarSign,
      'Gambling': Dice1,
      'Health': Stethoscope,
      'Heavy Industry and Engineering': Wrench,
      'Home and Garden': Home,
      'Law and Government': Scale,
      'Luxury': Gem,
      'Pets and Animals': PawPrint,
      'Science and Education': GraduationCap,
      'Travel and Tourism': Plane,
      'Lifestyle': Flower2,
      'News and Media': Newspaper,
      'Reference Materials': BookOpen,
      'Sports': Trophy,
      'Vehicles': Car
    };
    
    const IconComponent = iconMap[groupName] || Building2;
    return IconComponent;
  };

  // Calculate brand counts for each category and group
  const brandCounts = useMemo(() => {
    const categoryCounts: Record<string, number> = {};
    const groupCounts: Record<string, number> = {};
    
    // Initialize counts
    categories.forEach(cat => {
      categoryCounts[cat.id] = 0;
    });
    
    categoryGroups.forEach(group => {
      groupCounts[group.name] = 0;
    });
    
    // Count brands for each category
    brands.forEach(brand => {
      if (categoryCounts.hasOwnProperty(brand.category)) {
        categoryCounts[brand.category]++;
        
        // Find the category to get its group
        const category = categories.find(cat => cat.id === brand.category);
        if (category && groupCounts.hasOwnProperty(category.group)) {
          groupCounts[category.group]++;
        }
      }
    });
    
    return { categoryCounts, groupCounts };
  }, [brands]);

  // Get categories for selected group
  const categoriesToShow = useMemo(() => {
    if (selectedCategoryGroup === 'all') {
      return categories;
    }
    return getCategoriesByGroup(selectedCategoryGroup);
  }, [selectedCategoryGroup]);

  // Get Clearbit logo URL for a brand
  const getBrandLogoUrl = (domain: string) => {
    return `https://logo.clearbit.com/${domain}`;
  };

  // Get brand slug for URL
  const getBrandSlug = (brandName: string) => {
    return brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };

  // Render brand action button
  const renderBrandActionButton = (brand: any) => {
    // For brands with slug property, make the button link to their listing page
    if (brand.slug) {
      return (
        <Button 
          asChild
          size="sm"
          className="bg-blue-600 hover:bg-blue-700 text-white transition-colors"
        >
          <Link to={`/${brand.slug}`}>
            <Brain className="w-4 h-4 mr-2" />
            Unlock AI Intelligence
          </Link>
        </Button>
      );
    }
    
    // Default button without link
    return (
      <Button 
        size="sm"
        className="bg-blue-600 hover:bg-blue-700 text-white transition-colors"
      >
        <Brain className="w-4 h-4 mr-2" />
        Unlock AI Intelligence
      </Button>
    );
  };

  // Render brand name with optional link
  const renderBrandName = (brand: any) => {
    if (brand.slug) {
      return (
        <Link 
          to={`/${brand.slug}`}
          className="hover:text-blue-600 transition-colors"
        >
          {brand.name}
        </Link>
      );
    }
    return brand.name;
  };

  // Render inline status icon/badge after brand name
  const renderInlineStatusIcon = (brand: any) => {
    switch (brand.claimStatus) {
      case 'verified':
        return (
          <StatusTooltip status="verified" brandName={brand.name}>
            <img 
              src={verifiedBadge} 
              alt="Verified" 
              className="w-4 h-4 flex-shrink-0 cursor-help"
            />
          </StatusTooltip>
        );
      case 'claimed':
        return (
          <StatusTooltip status="claimed" brandName={brand.name}>
            <img 
              src={claimedBadge} 
              alt="Claimed" 
              className="w-4 h-4 flex-shrink-0 cursor-help"
            />
          </StatusTooltip>
        );
      case 'claim-now':
        return (
          <StatusTooltip status="claim-now" brandName={brand.name}>
            <Badge 
              onClick={() => navigate('/login')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200 text-xs px-2 py-1 cursor-pointer transition-colors flex-shrink-0"
            >
              Claim Now
            </Badge>
          </StatusTooltip>
        );
      default:
        return null;
    }
  };

  // Generate dynamic H1 title based on selected category/group
  const getPageTitle = () => {
    if (currentCategory) {
      return currentCategory.name;
    } else if (currentCategoryGroup) {
      return currentCategoryGroup.name;
    } else {
      return 'Discover Top-Rated Brands';
    }
  };

  // Initialize based on URL parameters
  useEffect(() => {
    if (categoryGroupSlug) {
      // Get category group from URL slug
      const group = getCategoryGroupBySlug(categoryGroupSlug);
      if (group) {
        setSelectedCategoryGroup(group.name);
        
        if (categorySlug) {
          // Get specific category from URL slug
          const category = getCategoryBySlug(categorySlug);
          if (category && category.group === group.name) {
            setSelectedCategoryId(category.id);
          } else {
            // Invalid category for this group, redirect to group
            navigate(`/brands/${categoryGroupSlug}`, { replace: true });
          }
        } else {
          // Just group selected
          setSelectedCategoryId(null);
        }
      } else {
        // Invalid category group, redirect to main brands page
        navigate('/brands', { replace: true });
      }
    } else {
      // No URL params, show all categories
      setSelectedCategoryGroup('all');
      setSelectedCategoryId(null);
    }
  }, [categoryGroupSlug, categorySlug, navigate]);

  return (
    <div className="min-h-screen bg-white">
      {/* Categories-Style Header Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 overflow-hidden border-b border-gray-200">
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
          <div className="absolute top-8 left-8 sm:left-20 w-16 h-16 sm:w-20 sm:h-20 border-2 border-blue-200/40 rounded-lg rotate-45 opacity-60"></div>
          <div className="absolute top-12 right-16 sm:right-32 w-12 h-12 sm:w-16 sm:h-16 border-2 border-indigo-200/40 rounded-full opacity-50"></div>
          <div className="absolute bottom-8 left-1/4 w-10 h-10 sm:w-14 sm:h-14 border-2 border-purple-200/40 rotate-12 opacity-40"></div>
          <div className="absolute bottom-4 right-8 sm:right-20 w-14 h-14 sm:w-18 sm:h-18 border-2 border-blue-200/50 rounded-lg -rotate-12 opacity-60"></div>
          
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
          <div className="absolute top-12 right-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full opacity-70 animate-pulse"></div>
          <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-indigo-400 rounded-full opacity-60 animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-1/3 right-1/3 w-2.5 h-2.5 sm:w-4 sm:h-4 bg-purple-400 rounded-full opacity-50 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-8 left-1/5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full opacity-80 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8">
            <Button 
              variant="outline"
              size="sm"
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900 border-gray-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            
            {/* Category Breadcrumbs */}
            {currentCategory && (
              <>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedCategoryGroup(currentCategory.group);
                    setSelectedCategoryId(null);
                  }}
                  className="text-gray-600 hover:text-gray-900 border-gray-300"
                >
                  {currentCategory.group}
                </Button>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <Button 
                  variant="outline"
                  size="sm"
                  className="bg-blue-600 border-blue-600 text-white hover:bg-blue-700 cursor-default"
                >
                  {currentCategory.name}
                </Button>
              </>
            )}
            
            {!currentCategory && currentCategoryGroup && (
              <>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <Button 
                  variant="outline"
                  size="sm"
                  className="bg-blue-600 border-blue-600 text-white hover:bg-blue-700 cursor-default"
                >
                  {currentCategoryGroup.name}
                </Button>
              </>
            )}
            
            {!currentCategory && !currentCategoryGroup && (
              <>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <Button 
                  variant="outline"
                  size="sm"
                  className="bg-blue-600 border-blue-600 text-white hover:bg-blue-700 cursor-default"
                >
                  All Brands
                </Button>
              </>
            )}
          </div>

          {/* Header Text */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              {getPageTitle()}
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore {filteredBrands.length.toLocaleString()} verified brands across 25+ industries with real user reviews and comprehensive analytics.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Sidebar - Categories */}
            <div className="lg:col-span-3">
              {/* Desktop Sidebar */}
              <div className="hidden lg:block bg-white rounded-xl p-6 border border-gray-200 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Browse Categories
                </h3>
                
                {/* Category Groups */}
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategoryGroup('all');
                      setSelectedCategoryId(null);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                      selectedCategoryGroup === 'all' 
                        ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <Building2 className="w-4 h-4 flex-shrink-0" />
                    <div className="flex-1 text-left">
                      <div className="font-medium">All Categories</div>
                      <div className="text-xs text-gray-500">{brands.length} brands</div>
                    </div>
                  </button>
                  
                  {categoryGroups.map((group) => {
                    const IconComponent = getCategoryGroupIcon(group.name);
                    return (
                      <div key={group.name}>
                        <button
                          onClick={() => toggleCategoryGroup(group.name)}
                          className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                            selectedCategoryGroup === group.name && !selectedCategoryId
                              ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                              : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                          }`}
                        >
                          <IconComponent className="w-4 h-4 flex-shrink-0" />
                          <div className="flex-1 text-left">
                            <div className="font-medium">{group.name}</div>
                            <div className="text-xs text-gray-500">{brandCounts.groupCounts[group.name] || 0} brands</div>
                          </div>
                          <ChevronRight className={`w-4 h-4 transition-transform ${
                            selectedCategoryGroup === group.name ? 'rotate-90' : ''
                          }`} />
                        </button>
                        
                        {/* Show subcategories when group is selected */}
                        {(selectedCategoryGroup === group.name) && (
                          <div className="ml-7 mt-2 space-y-1">
                            {getCategoriesByGroup(group.name).map((category) => (
                              <button
                                key={category.id}
                                onClick={() => handleCategorySelect(category.id)}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                  selectedCategoryId === category.id
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                                    : 'text-gray-500 hover:bg-gray-50 border border-transparent'
                                }`}
                              >
                                <div className="font-medium">{category.name}</div>
                                <div className="text-xs text-gray-400">{brandCounts.categoryCounts[category.id] || 0} brands</div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <Button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  variant="outline"
                  className="w-full border-gray-300"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Categories
                </Button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-9">
              {/* Search and Controls */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  {/* Search */}
                  <div className="relative flex-1 w-full sm:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search by brand name or domain"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-full border-gray-300"
                    />
                  </div>

                  {/* View Mode Toggle */}
                  <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                    <Button
                      size="sm"
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      onClick={() => setViewMode('grid')}
                      className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                    >
                      <Grid3x3 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      onClick={() => setViewMode('list')}
                      className={`px-3 py-2 ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="reviews">Most Reviews</option>
                    <option value="name">Name A-Z</option>
                    <option value="traffic">Most Traffic</option>
                  </select>
                </div>

                {/* Filter badges */}
                {(selectedCategoryGroup !== 'all' || selectedCategoryId || searchQuery || selectedIndustries.length > 0) && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {selectedCategoryId && (
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                        {categories.find(cat => cat.id === selectedCategoryId)?.name}
                        <button
                          onClick={() => setSelectedCategoryId(null)}
                          className="ml-1 hover:text-blue-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    )}
                    {selectedCategoryGroup !== 'all' && !selectedCategoryId && (
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                        {selectedCategoryGroup}
                        <button
                          onClick={() => setSelectedCategoryGroup('all')}
                          className="ml-1 hover:text-blue-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    )}
                    {searchQuery && (
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                        Search: "{searchQuery}"
                        <button
                          onClick={() => setSearchQuery('')}
                          className="ml-1 hover:text-gray-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    )}
                  </div>
                )}
              </div>

              {/* Results */}
              <div className="mb-4">
                <p className="text-gray-600">
                  Showing {filteredBrands.length} of {brands.length} brands
                  {(selectedCategoryGroup !== 'all' || selectedCategoryId) && (
                    <button
                      onClick={clearCategorySelection}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      Clear filters
                    </button>
                  )}
                </p>
              </div>

              {/* Brands Display */}
              {filteredBrands.length > 0 ? (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}>
                  {filteredBrands.map((brand) => (
                    <Card 
                      key={brand.id} 
                      className="group border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-200"
                    >
                      <CardContent className={viewMode === 'grid' ? 'p-6 h-full' : 'p-4'}>
                        {viewMode === 'grid' ? (
                          // Enhanced Grid View Layout
                          <div className="relative h-full flex flex-col">
                            {/* Brand Header */}
                            <div className="flex items-start gap-4 mb-4">
                              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                                <ImageWithFallback
                                  src={getBrandLogoUrl(brand.domain)}
                                  alt={`${brand.name} logo`}
                                  className="w-10 h-10 object-contain"
                                  fallback={
                                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                      <Building2 className="w-4 h-4 text-blue-600" />
                                    </div>
                                  }
                                />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                                    {brand.name}
                                  </h3>
                                  {renderInlineStatusIcon(brand)}
                                </div>
                                <p className="text-sm text-gray-500 truncate">{brand.domain}</p>
                              </div>
                            </div>

                            {/* Description */}
                            <div className="flex-1 mb-4">
                              <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                                {brand.description}
                              </p>
                            </div>

                            {/* Stats Section */}
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                  <span className="font-semibold text-gray-900">{brand.rating}</span>
                                </div>
                                <div className="text-xs text-gray-500">{brand.reviews.toLocaleString()} reviews</div>
                              </div>

                              <div className="bg-gray-50 rounded-lg p-3 text-center">
                                <div className="font-semibold text-gray-900 mb-1">{brand.traffic}</div>
                                <div className="text-xs text-gray-500">Monthly visits</div>
                              </div>
                            </div>

                            {/* Additional Info */}
                            <div className="text-xs text-gray-500 mb-4 space-y-1">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{brand.headquarters}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Building2 className="w-3 h-3" />
                                <span>Founded {brand.founded}</span>
                              </div>
                            </div>

                            {/* Action Button */}
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white group-hover:shadow-lg transition-all duration-300">
                              <Brain className="w-4 h-4 mr-2" />
                              Unlock AI Intelligence
                            </Button>
                          </div>
                        ) : (
                          // Clean List View Layout
                          <div className="relative flex items-center gap-4">
                            {/* Brand Logo */}
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                              <ImageWithFallback
                                src={getBrandLogoUrl(brand.domain)}
                                alt={`${brand.name} logo`}
                                className="w-8 h-8 object-contain"
                                fallback={
                                  <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                                    <Building2 className="w-3 h-3 text-blue-600" />
                                  </div>
                                }
                              />
                            </div>
                            
                            {/* Brand Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-gray-900 truncate">
                                  {brand.name}
                                </h3>
                                {renderInlineStatusIcon(brand)}
                              </div>
                              <p className="text-sm text-gray-500 mb-1">{brand.domain}</p>
                              <p className="text-sm text-gray-600 line-clamp-1">{brand.description}</p>
                            </div>

                            {/* Rating & Stats */}
                            <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
                              <div className="text-center">
                                <div className="flex items-center gap-1 mb-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                  <span className="font-semibold text-sm">{brand.rating}</span>
                                </div>
                                <div className="text-xs text-gray-500">{brand.reviews.toLocaleString()} reviews</div>
                              </div>
                              
                              <div className="text-center">
                                <div className="font-semibold text-sm text-gray-900">{brand.traffic}</div>
                                <div className="text-xs text-gray-500">traffic</div>
                              </div>
                            </div>

                            {/* Action Button */}
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white flex-shrink-0">
                              View
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No brands found</h3>
                  <p className="text-gray-500 mb-4">
                    Try adjusting your search terms or filters to find what you're looking for.
                  </p>
                  <Button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategoryId(null);
                      setSelectedCategoryGroup('all');
                      setSelectedIndustries([]);
                    }}
                    variant="outline"
                  >
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Filter Categories</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsMobileFiltersOpen(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setSelectedCategoryGroup('all');
                    setSelectedCategoryId(null);
                    setIsMobileFiltersOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCategoryGroup === 'all' 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                      : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  All Categories ({brands.length})
                </button>
                
                {categoryGroups.map((group) => (
                  <div key={group.name}>
                    <button
                      onClick={() => {
                        toggleCategoryGroup(group.name);
                        if (selectedCategoryGroup !== group.name) {
                          setIsMobileFiltersOpen(false);
                        }
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategoryGroup === group.name && !selectedCategoryId
                          ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                          : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      {group.name} ({brandCounts.groupCounts[group.name] || 0})
                    </button>
                    
                    {/* Show subcategories when group is selected */}
                    {(selectedCategoryGroup === group.name) && (
                      <div className="ml-4 mt-2 space-y-1">
                        {getCategoriesByGroup(group.name).map((category) => (
                          <button
                            key={category.id}
                            onClick={() => {
                              handleCategorySelect(category.id);
                              setIsMobileFiltersOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                              selectedCategoryId === category.id
                                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                                : 'text-gray-500 hover:bg-gray-50 border border-transparent'
                            }`}
                          >
                            {category.name} ({brandCounts.categoryCounts[category.id] || 0})
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}