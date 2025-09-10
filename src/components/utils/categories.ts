import { 
  Brush, Palette, BookOpen, Smile, Music, Theater, Tv, Building, Target, Globe, FileText, Home,
  Package, Shirt, Truck, Church, Gift, HandHeart, Heart, Users, HardDrive, Cloud, Code, Server,
  Lock, Bot, Glasses, Newspaper, Wifi, TreePine, Video, Gavel, Tag, Ticket, ShoppingCart,
  ShoppingBag, TrendingUp, Coffee, ChefHat, Utensils, Leaf, Dice1, Dice6, Puzzle, Monitor,
  Gamepad2, Calculator, CreditCard, PiggyBank, DollarSign, Shield, Medal, Coins, Pill, Activity,
  Apple, Brain, Stethoscope, Circle, UserCheck, Rocket, Wheat, Hammer, Beaker, Fuel, Pickaxe,
  Droplets, Sofa, Flower, Drill, MapPin, Crown, Gem, Diamond, Watch, Bird, Fish, PawPrint, Bone,
  GraduationCap, Microscope, School, Telescope, Library, Bed, Plane, Key, Car, Mountain, Sparkles,
  Baby, Radio, Map, Folder, BarChart3, Trophy, Waves, Footprints, Crosshair, Swords, Flag, Timer,
  Ship, Bike, Briefcase, Wrench, Zap
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  count: number;
  group: string;
}

// Comprehensive category structure for RIVO9 Brand Intelligence Platform
// Main Categories: 24
// Sub-Categories: 167  
// Grand Total: 191

export const categories: Category[] = [
  // 🎨 Arts and Entertainment (8 sub-categories)
  { id: 'animation-and-comics', name: 'Animation and Comics', icon: Brush, count: 0, group: 'Arts and Entertainment' },
  { id: 'arts-and-entertainment', name: 'Arts and Entertainment', icon: Palette, count: 0, group: 'Arts and Entertainment' },
  { id: 'books-and-literature', name: 'Books and Literature', icon: BookOpen, count: 0, group: 'Arts and Entertainment' },
  { id: 'humor', name: 'Humor', icon: Smile, count: 0, group: 'Arts and Entertainment' },
  { id: 'music', name: 'Music', icon: Music, count: 1, group: 'Arts and Entertainment' },
  { id: 'performing-arts', name: 'Performing Arts', icon: Theater, count: 0, group: 'Arts and Entertainment' },
  { id: 'tv-movies-streaming', name: 'TV, Movies and Streaming', icon: Tv, count: 1, group: 'Arts and Entertainment' },
  { id: 'visual-arts-design', name: 'Visual Arts and Design', icon: Palette, count: 0, group: 'Arts and Entertainment' },

  // 🏢 Business & Consumer Services (8 sub-categories)
  { id: 'business-services', name: 'Business Services', icon: Building, count: 3, group: 'Business & Consumer Services' },
  { id: 'marketing-advertising', name: 'Marketing and Advertising', icon: Target, count: 0, group: 'Business & Consumer Services' },
  { id: 'online-marketing', name: 'Online Marketing', icon: Globe, count: 0, group: 'Business & Consumer Services' },
  { id: 'publishing-printing', name: 'Publishing and Printing', icon: FileText, count: 0, group: 'Business & Consumer Services' },
  { id: 'real-estate', name: 'Real Estate', icon: Home, count: 0, group: 'Business & Consumer Services' },
  { id: 'logistics', name: 'Logistics', icon: Package, count: 0, group: 'Business & Consumer Services' },
  { id: 'textiles', name: 'Textiles', icon: Shirt, count: 0, group: 'Business & Consumer Services' },
  { id: 'relocation-moving', name: 'Relocation and Moving', icon: Truck, count: 0, group: 'Business & Consumer Services' },

  // 🌍 Community and Society (6 sub-categories)
  { id: 'faith-beliefs', name: 'Faith and Beliefs', icon: Church, count: 0, group: 'Community and Society' },
  { id: 'holidays-events', name: 'Holidays and Events', icon: Gift, count: 0, group: 'Community and Society' },
  { id: 'philanthropy', name: 'Philanthropy', icon: HandHeart, count: 0, group: 'Community and Society' },
  { id: 'romance-relationships', name: 'Romance and Relationships', icon: Heart, count: 0, group: 'Community and Society' },
  { id: 'social-causes', name: 'Social Causes', icon: Users, count: 0, group: 'Community and Society' },
  { id: 'community-society', name: 'Community and Society', icon: Users, count: 0, group: 'Community and Society' },

  // 💻 Computers & Technology (13 sub-categories)
  { id: 'software-hardware', name: 'Software & Hardware', icon: HardDrive, count: 1, group: 'Computers & Technology' },
  { id: 'saas', name: 'SaaS', icon: Cloud, count: 0, group: 'Computers & Technology' },
  { id: 'developer-tools', name: 'Developer Tools', icon: Code, count: 3, group: 'Computers & Technology' },
  { id: 'cloud-computing', name: 'Cloud Computing', icon: Server, count: 0, group: 'Computers & Technology' },
  { id: 'cybersecurity', name: 'Cybersecurity', icon: Lock, count: 0, group: 'Computers & Technology' },
  { id: 'ai-machine-learning', name: 'AI & Machine Learning', icon: Bot, count: 0, group: 'Computers & Technology' },
  { id: 'ar-vr', name: 'AR/VR', icon: Glasses, count: 0, group: 'Computers & Technology' },
  { id: 'file-sharing-hosting', name: 'File Sharing & Hosting', icon: Cloud, count: 1, group: 'Computers & Technology' },
  { id: 'tech-news', name: 'Tech News', icon: Newspaper, count: 0, group: 'Computers & Technology' },
  { id: 'telecommunication', name: 'Telecommunication', icon: Wifi, count: 0, group: 'Computers & Technology' },
  { id: 'green-tech', name: 'Green Tech', icon: TreePine, count: 0, group: 'Computers & Technology' },
  { id: 'video-conferencing', name: 'Video Conferencing', icon: Video, count: 1, group: 'Computers & Technology' },
  { id: 'social-networks', name: 'Social Networks', icon: Users, count: 3, group: 'Computers & Technology' },

  // 🛒 E-commerce and Shopping (7 sub-categories)
  { id: 'auctions', name: 'Auctions', icon: Gavel, count: 0, group: 'E-commerce and Shopping' },
  { id: 'classifieds', name: 'Classifieds', icon: Tag, count: 0, group: 'E-commerce and Shopping' },
  { id: 'coupons-deals', name: 'Coupons and Deals', icon: Ticket, count: 0, group: 'E-commerce and Shopping' },
  { id: 'online-stores', name: 'Online Stores', icon: ShoppingCart, count: 2, group: 'E-commerce and Shopping' },
  { id: 'marketplaces', name: 'Marketplaces', icon: ShoppingBag, count: 0, group: 'E-commerce and Shopping' },
  { id: 'price-comparison', name: 'Price Comparison', icon: TrendingUp, count: 0, group: 'E-commerce and Shopping' },
  { id: 'tickets', name: 'Tickets', icon: Ticket, count: 0, group: 'E-commerce and Shopping' },

  // 🍔 Food and Drink (6 sub-categories)
  { id: 'beverages', name: 'Beverages', icon: Coffee, count: 1, group: 'Food and Drink' },
  { id: 'cooking-recipes', name: 'Cooking & Recipes', icon: ChefHat, count: 0, group: 'Food and Drink' },
  { id: 'delivery-restaurants', name: 'Delivery & Restaurants', icon: Utensils, count: 1, group: 'Food and Drink' },
  { id: 'groceries', name: 'Groceries', icon: ShoppingBag, count: 0, group: 'Food and Drink' },
  { id: 'vegan-vegetarian', name: 'Vegan & Vegetarian', icon: Leaf, count: 0, group: 'Food and Drink' },
  { id: 'food-drink', name: 'Food and Drink', icon: Utensils, count: 0, group: 'Food and Drink' },

  // 🎮 Games (6 sub-categories)
  { id: 'board-games', name: 'Board Games', icon: Dice1, count: 0, group: 'Games' },
  { id: 'rpg', name: 'RPG', icon: Dice6, count: 0, group: 'Games' },
  { id: 'puzzles-brainteasers', name: 'Puzzles & Brainteasers', icon: Puzzle, count: 0, group: 'Games' },
  { id: 'game-consoles-accessories', name: 'Game Consoles & Accessories', icon: Monitor, count: 0, group: 'Games' },
  { id: 'roleplaying-games', name: 'Roleplaying Games', icon: Dice6, count: 0, group: 'Games' },
  { id: 'video-games', name: 'Video Games', icon: Gamepad2, count: 0, group: 'Games' },

  // 💰 Finance (6 sub-categories)
  { id: 'accounting-auditing', name: 'Accounting & Auditing', icon: Calculator, count: 0, group: 'Finance' },
  { id: 'banking', name: 'Banking', icon: Building, count: 0, group: 'Finance' },
  { id: 'credit-lending', name: 'Credit & Lending', icon: CreditCard, count: 0, group: 'Finance' },
  { id: 'insurance', name: 'Insurance', icon: Shield, count: 0, group: 'Finance' },
  { id: 'investment-planning', name: 'Investment & Planning', icon: PiggyBank, count: 0, group: 'Finance' },
  { id: 'finance', name: 'Finance', icon: DollarSign, count: 2, group: 'Finance' },

  // 🎲 Gambling (5 sub-categories)
  { id: 'bingo', name: 'Bingo', icon: Target, count: 0, group: 'Gambling' },
  { id: 'casinos', name: 'Casinos', icon: Dice1, count: 0, group: 'Gambling' },
  { id: 'lottery', name: 'Lottery', icon: Medal, count: 0, group: 'Gambling' },
  { id: 'poker', name: 'Poker', icon: Coins, count: 0, group: 'Gambling' },
  { id: 'online-gambling', name: 'Online Gambling', icon: Dice6, count: 0, group: 'Gambling' },

  // 🧬 Health (9 sub-categories)
  { id: 'biotechnology-pharma', name: 'Biotechnology & Pharma', icon: Pill, count: 0, group: 'Health' },
  { id: 'fitness-wellness', name: 'Fitness & Wellness', icon: Activity, count: 0, group: 'Health' },
  { id: 'nutrition', name: 'Nutrition', icon: Apple, count: 0, group: 'Health' },
  { id: 'mental-health', name: 'Mental Health', icon: Brain, count: 0, group: 'Health' },
  { id: 'addiction-recovery', name: 'Addiction & Recovery', icon: Stethoscope, count: 0, group: 'Health' },
  { id: 'dentistry', name: 'Dentistry', icon: Circle, count: 0, group: 'Health' },
  { id: 'elderly-aging-care', name: 'Elderly & Aging Care', icon: Users, count: 0, group: 'Health' },
  { id: 'womens-mens-health', name: 'Women\'s and Men\'s Health', icon: UserCheck, count: 0, group: 'Health' },
  { id: 'alternative-medicine', name: 'Alternative Medicine', icon: Leaf, count: 0, group: 'Health' },

  // 🛠️ Heavy Industry and Engineering (8 sub-categories)
  { id: 'aerospace', name: 'Aerospace', icon: Rocket, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'agriculture', name: 'Agriculture', icon: Wheat, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'architecture', name: 'Architecture', icon: Building, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'construction', name: 'Construction', icon: Hammer, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'chemicals', name: 'Chemicals', icon: Beaker, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'energy', name: 'Energy', icon: Fuel, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'materials-mining', name: 'Materials & Mining', icon: Pickaxe, count: 0, group: 'Heavy Industry and Engineering' },
  { id: 'water-environmental-tech', name: 'Water & Environmental Tech', icon: Droplets, count: 0, group: 'Heavy Industry and Engineering' },

  // 🏡 Home and Garden (5 sub-categories)
  { id: 'furniture', name: 'Furniture', icon: Sofa, count: 0, group: 'Home and Garden' },
  { id: 'gardening', name: 'Gardening', icon: Flower, count: 0, group: 'Home and Garden' },
  { id: 'interior-design', name: 'Interior Design', icon: Palette, count: 0, group: 'Home and Garden' },
  { id: 'home-maintenance', name: 'Home Maintenance', icon: Drill, count: 0, group: 'Home and Garden' },
  { id: 'home-improvement', name: 'Home Improvement', icon: Hammer, count: 0, group: 'Home and Garden' },

  // ⚖️ Law and Government (5 sub-categories)
  { id: 'immigration-visas', name: 'Immigration & Visas', icon: MapPin, count: 0, group: 'Law and Government' },
  { id: 'legal-services', name: 'Legal Services', icon: Gavel, count: 0, group: 'Law and Government' },
  { id: 'law-enforcement', name: 'Law Enforcement', icon: Shield, count: 0, group: 'Law and Government' },
  { id: 'government-bodies', name: 'Government Bodies', icon: Building, count: 0, group: 'Law and Government' },
  { id: 'national-security', name: 'National Security', icon: Shield, count: 0, group: 'Law and Government' },

  // 💎 Luxury (8 sub-categories)
  { id: 'luxury-fashion', name: 'Luxury Fashion', icon: Crown, count: 0, group: 'Luxury' },
  { id: 'luxury-real-estate', name: 'Real Estate', icon: MapPin, count: 0, group: 'Luxury' },
  { id: 'fine-dining', name: 'Fine Dining', icon: Utensils, count: 0, group: 'Luxury' },
  { id: 'collectibles', name: 'Collectibles', icon: Palette, count: 0, group: 'Luxury' },
  { id: 'luxury-cars', name: 'Luxury Cars', icon: Car, count: 1, group: 'Luxury' },
  { id: 'travel-experiences', name: 'Travel Experiences', icon: Plane, count: 0, group: 'Luxury' },
  { id: 'watches-jewelry', name: 'Watches & Jewelry', icon: Watch, count: 0, group: 'Luxury' },
  { id: 'lifestyle-services', name: 'Lifestyle Services', icon: Diamond, count: 0, group: 'Luxury' },

  // 🐾 Pets and Animals (6 sub-categories)
  { id: 'pets', name: 'Pets', icon: Heart, count: 0, group: 'Pets and Animals' },
  { id: 'birds', name: 'Birds', icon: Bird, count: 0, group: 'Pets and Animals' },
  { id: 'fish-aquaria', name: 'Fish & Aquaria', icon: Fish, count: 0, group: 'Pets and Animals' },
  { id: 'horses', name: 'Horses', icon: Car, count: 0, group: 'Pets and Animals' },
  { id: 'animal-supplies', name: 'Animal Supplies', icon: Bone, count: 0, group: 'Pets and Animals' },
  { id: 'pet-care-health', name: 'Pet Care & Health', icon: PawPrint, count: 0, group: 'Pets and Animals' },

  // 📚 Science and Education (10 sub-categories)
  { id: 'universities', name: 'Universities', icon: GraduationCap, count: 0, group: 'Science and Education' },
  { id: 'research', name: 'Research', icon: Microscope, count: 0, group: 'Science and Education' },
  { id: 'education-platforms', name: 'Education Platforms', icon: School, count: 0, group: 'Science and Education' },
  { id: 'environmental-science', name: 'Environmental Science', icon: TreePine, count: 0, group: 'Science and Education' },
  { id: 'astronomy-physics', name: 'Astronomy & Physics', icon: Telescope, count: 0, group: 'Science and Education' },
  { id: 'biology-chemistry', name: 'Biology & Chemistry', icon: Beaker, count: 0, group: 'Science and Education' },
  { id: 'literature-philosophy', name: 'Literature & Philosophy', icon: BookOpen, count: 0, group: 'Science and Education' },
  { id: 'public-records', name: 'Public Records', icon: FileText, count: 0, group: 'Science and Education' },
  { id: 'social-sciences', name: 'Social Sciences', icon: Users, count: 0, group: 'Science and Education' },
  { id: 'libraries-museums', name: 'Libraries and Museums', icon: Library, count: 0, group: 'Science and Education' },

  // ✈️ Travel and Tourism (7 sub-categories)
  { id: 'hotels-accommodations', name: 'Hotels & Accommodations', icon: Bed, count: 1, group: 'Travel and Tourism' },
  { id: 'air-travel', name: 'Air Travel', icon: Plane, count: 0, group: 'Travel and Tourism' },
  { id: 'car-rentals', name: 'Car Rentals', icon: Key, count: 0, group: 'Travel and Tourism' },
  { id: 'ground-transport', name: 'Ground Transport', icon: Car, count: 1, group: 'Travel and Tourism' },
  { id: 'tourist-attractions', name: 'Tourist Attractions', icon: MapPin, count: 0, group: 'Travel and Tourism' },
  { id: 'travel-agencies', name: 'Travel Agencies', icon: Globe, count: 0, group: 'Travel and Tourism' },
  { id: 'excursions', name: 'Excursions', icon: Mountain, count: 0, group: 'Travel and Tourism' },

  // 🧘 Lifestyle (7 sub-categories)
  { id: 'wellness', name: 'Wellness', icon: Activity, count: 0, group: 'Lifestyle' },
  { id: 'beauty-skincare', name: 'Beauty & Skincare', icon: Sparkles, count: 0, group: 'Lifestyle' },
  { id: 'fashion-apparel', name: 'Fashion & Apparel', icon: Shirt, count: 1, group: 'Lifestyle' },
  { id: 'gifts-flowers', name: 'Gifts & Flowers', icon: Gift, count: 0, group: 'Lifestyle' },
  { id: 'teenagers', name: 'Teenagers', icon: Users, count: 0, group: 'Lifestyle' },
  { id: 'weddings', name: 'Weddings', icon: Heart, count: 0, group: 'Lifestyle' },
  { id: 'childrens-lifestyle', name: 'Children\'s Lifestyle', icon: Baby, count: 0, group: 'Lifestyle' },

  // 📰 News and Media (3 sub-categories)
  { id: 'media-outlets', name: 'Media Outlets', icon: Newspaper, count: 0, group: 'News and Media' },
  { id: 'publishing', name: 'Publishing', icon: BookOpen, count: 0, group: 'News and Media' },
  { id: 'broadcasting', name: 'Broadcasting', icon: Radio, count: 0, group: 'News and Media' },

  // 📖 Reference Materials (5 sub-categories)
  { id: 'maps', name: 'Maps', icon: Map, count: 0, group: 'Reference Materials' },
  { id: 'encyclopedias', name: 'Encyclopedias', icon: BookOpen, count: 0, group: 'Reference Materials' },
  { id: 'directories', name: 'Directories', icon: Folder, count: 0, group: 'Reference Materials' },
  { id: 'public-records-ref', name: 'Public Records', icon: FileText, count: 0, group: 'Reference Materials' },
  { id: 'reference-data', name: 'Reference Data', icon: BarChart3, count: 0, group: 'Reference Materials' },

  // 🏀 Sports (10 sub-categories)
  { id: 'basketball', name: 'Basketball', icon: Circle, count: 0, group: 'Sports' },
  { id: 'football', name: 'Football', icon: Trophy, count: 0, group: 'Sports' },
  { id: 'baseball', name: 'Baseball', icon: Circle, count: 0, group: 'Sports' },
  { id: 'climbing-cycling', name: 'Climbing & Cycling', icon: Bike, count: 0, group: 'Sports' },
  { id: 'martial-arts', name: 'Martial Arts', icon: Swords, count: 0, group: 'Sports' },
  { id: 'racing-motorsports', name: 'Racing & Motorsports', icon: Car, count: 0, group: 'Sports' },
  { id: 'golf-tennis', name: 'Golf & Tennis', icon: Flag, count: 0, group: 'Sports' },
  { id: 'fantasy-sports', name: 'Fantasy Sports', icon: Trophy, count: 0, group: 'Sports' },
  { id: 'water-winter-sports', name: 'Water & Winter Sports', icon: Waves, count: 0, group: 'Sports' },
  { id: 'hunting-shooting', name: 'Hunting & Shooting', icon: Crosshair, count: 0, group: 'Sports' },

  // 🚗 Vehicles (7 sub-categories)
  { id: 'automotive-industry', name: 'Automotive Industry', icon: Car, count: 0, group: 'Vehicles' },
  { id: 'aviation', name: 'Aviation', icon: Plane, count: 0, group: 'Vehicles' },
  { id: 'boats', name: 'Boats', icon: Ship, count: 0, group: 'Vehicles' },
  { id: 'motorcycles', name: 'Motorcycles', icon: Bike, count: 0, group: 'Vehicles' },
  { id: 'makes-models', name: 'Makes & Models', icon: Car, count: 0, group: 'Vehicles' },
  { id: 'electric-vehicles', name: 'Electric Vehicles', icon: Zap, count: 0, group: 'Vehicles' },
  { id: 'motorsports', name: 'Motorsports', icon: Flag, count: 0, group: 'Vehicles' },

  // 👩‍💼 Jobs and Career (4 sub-categories)
  { id: 'human-resources', name: 'Human Resources', icon: Users, count: 0, group: 'Jobs and Career' },
  { id: 'job-boards', name: 'Job Boards', icon: Briefcase, count: 0, group: 'Jobs and Career' },
  { id: 'employment-tools', name: 'Employment Tools', icon: Wrench, count: 0, group: 'Jobs and Career' },
  { id: 'career-growth-platforms', name: 'Career Growth Platforms', icon: TrendingUp, count: 0, group: 'Jobs and Career' },

  // 🏠 Real Estate (4 sub-categories)
  { id: 'property-listings', name: 'Property Listings', icon: Home, count: 0, group: 'Real Estate' },
  { id: 'commercial-real-estate', name: 'Commercial Real Estate', icon: Building, count: 0, group: 'Real Estate' },
  { id: 'rental-platforms', name: 'Rental Platforms', icon: Key, count: 0, group: 'Real Estate' },
  { id: 'housing-market', name: 'Housing Market', icon: TrendingUp, count: 0, group: 'Real Estate' }
];

// Category group information with emojis and icons
export const categoryGroups = [
  { name: 'Arts and Entertainment', emoji: '🎨', icon: Palette, subcategoryCount: 8 },
  { name: 'Business & Consumer Services', emoji: '🏢', icon: Building, subcategoryCount: 8 },
  { name: 'Community and Society', emoji: '🌍', icon: Users, subcategoryCount: 6 },
  { name: 'Computers & Technology', emoji: '💻', icon: Monitor, subcategoryCount: 13 },
  { name: 'E-commerce and Shopping', emoji: '🛒', icon: ShoppingCart, subcategoryCount: 7 },
  { name: 'Food and Drink', emoji: '🍔', icon: Utensils, subcategoryCount: 6 },
  { name: 'Games', emoji: '🎮', icon: Gamepad2, subcategoryCount: 6 },
  { name: 'Finance', emoji: '💰', icon: DollarSign, subcategoryCount: 6 },
  { name: 'Gambling', emoji: '🎲', icon: Dice1, subcategoryCount: 5 },
  { name: 'Health', emoji: '🧬', icon: Activity, subcategoryCount: 9 },
  { name: 'Heavy Industry and Engineering', emoji: '🛠️', icon: Hammer, subcategoryCount: 8 },
  { name: 'Home and Garden', emoji: '🏡', icon: Home, subcategoryCount: 5 },
  { name: 'Law and Government', emoji: '⚖️', icon: Gavel, subcategoryCount: 5 },
  { name: 'Luxury', emoji: '💎', icon: Crown, subcategoryCount: 8 },
  { name: 'Pets and Animals', emoji: '🐾', icon: Heart, subcategoryCount: 6 },
  { name: 'Science and Education', emoji: '📚', icon: GraduationCap, subcategoryCount: 10 },
  { name: 'Travel and Tourism', emoji: '✈️', icon: Plane, subcategoryCount: 7 },
  { name: 'Lifestyle', emoji: '🧘', icon: Sparkles, subcategoryCount: 7 },
  { name: 'News and Media', emoji: '📰', icon: Newspaper, subcategoryCount: 3 },
  { name: 'Reference Materials', emoji: '📖', icon: BookOpen, subcategoryCount: 5 },
  { name: 'Sports', emoji: '🏀', icon: Trophy, subcategoryCount: 10 },
  { name: 'Vehicles', emoji: '🚗', icon: Car, subcategoryCount: 7 },
  { name: 'Jobs and Career', emoji: '👩‍💼', icon: Briefcase, subcategoryCount: 4 },
  { name: 'Real Estate', emoji: '🏠', icon: Home, subcategoryCount: 4 }
];

// Helper functions
export const getCategoriesByGroup = (groupName: string): Category[] => {
  return categories.filter(category => category.group === groupName);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(category => category.id === id);
};

export const getTotalCategories = (): number => {
  return categoryGroups.length; // 24 main categories
};

export const getTotalSubcategories = (): number => {
  return categories.length; // 167 sub-categories
};

export const getGrandTotal = (): number => {
  return getTotalCategories() + getTotalSubcategories(); // 191 total
};

export const getCategoryStats = () => ({
  totalBrands: '60',
  totalCategories: getTotalSubcategories(),
  avgRating: '4.3',
  verifiedBrands: '85'
});

// URL helper functions
export const createCategorySlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const getCategoryGroupBySlug = (slug: string) => {
  return categoryGroups.find(group => createCategorySlug(group.name) === slug);
};

export const getCategoryBySlug = (slug: string) => {
  return categories.find(category => createCategorySlug(category.id) === slug || category.id === slug);
};

export const getCategoryGroupSlug = (groupName: string): string => {
  return createCategorySlug(groupName);
};

export const getCategorySlug = (categoryId: string): string => {
  return categoryId; // Categories already have clean IDs
};

// Get category group for a specific category
export const getCategoryGroup = (categoryId: string) => {
  const category = categories.find(cat => cat.id === categoryId);
  if (!category) return null;
  return categoryGroups.find(group => group.name === category.group);
};