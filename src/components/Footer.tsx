import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { getCategoryGroupSlug } from './utils/categories';

export function Footer({ setCurrentPage }) {
  const navigate = useNavigate();
  const brandCategories1 = [
    { name: "Computers & Technology", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Computers & Technology")}`) },
    { name: "Finance", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Finance")}`) },
    { name: "E-commerce and Shopping", onClick: () => navigate(`/brands/${getCategoryGroupSlug("E-commerce and Shopping")}`) },
    { name: "Food and Drink", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Food and Drink")}`) },
    { name: "Health", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Health")}`) },
    { name: "Arts and Entertainment", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Arts and Entertainment")}`) }
  ];

  const brandCategories2 = [
    { name: "Business & Consumer Services", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Business & Consumer Services")}`) },
    { name: "Luxury", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Luxury")}`) },
    { name: "Travel and Tourism", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Travel and Tourism")}`) },
    { name: "Games", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Games")}`) },
    { name: "Science and Education", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Science and Education")}`) },
    { name: "Sports", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Sports")}`) }
  ];

  const brandCategories3 = [
    { name: "Vehicles", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Vehicles")}`) },
    { name: "Law and Government", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Law and Government")}`) },
    { name: "Home and Garden", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Home and Garden")}`) },
    { name: "Lifestyle", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Lifestyle")}`) },
    { name: "Community and Society", onClick: () => navigate(`/brands/${getCategoryGroupSlug("Community and Society")}`) }
  ];

  const solutions = [
    { name: "Reviews & Rankings Platform", onClick: () => navigate('/reviews-rankings-platform') },
    { name: "Brand Intelligence Engine", onClick: () => navigate('/brand-intelligence-engine') },
    { name: "Brand Asset Management Hub", onClick: () => navigate('/brand-asset-management-hub') },
    { name: "AI-Powered Brand Assistant", onClick: () => navigate('/ai-powered-brand-assistant') },
    { name: "Developer Tools for Brands", onClick: () => navigate('/developers') },
    { name: "Platform & Partner Integrations", onClick: () => navigate('/platform-partner-integrations') }
  ];

  const company = [
    { name: "Brands", onClick: () => navigate('/brands') },
    { name: "Solutions", onClick: () => navigate('/solutions') },
    { name: "Pricing", onClick: () => navigate('/pricing') },
    { name: "About", onClick: () => navigate('/about') },
    { name: "Blog", onClick: () => navigate('/blog') },
    { name: "Contact", onClick: () => navigate('/contact') }
  ];

  const socialLinks = [
    { 
      name: "Facebook", 
      icon: Facebook, 
      url: "https://facebook.com/rivo9", 
      color: "hover:text-blue-600" 
    },
    { 
      name: "Twitter", 
      icon: Twitter, 
      url: "https://twitter.com/rivo9", 
      color: "hover:text-blue-400" 
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      url: "https://linkedin.com/company/rivo9", 
      color: "hover:text-blue-700" 
    },
    { 
      name: "Instagram", 
      icon: Instagram, 
      url: "https://instagram.com/rivo9", 
      color: "hover:text-pink-600" 
    },
    { 
      name: "YouTube", 
      icon: Youtube, 
      url: "https://youtube.com/@rivo9", 
      color: "hover:text-red-600" 
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1: Main Navigation (5 Columns) */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Column 1: Top Brand Categories */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">
                Top Brand Categories
              </h3>
              <div className="space-y-3">
                {brandCategories1.map((category, index) => (
                  <button
                    key={index}
                    onClick={category.onClick}
                    className="block text-gray-600 hover:text-blue-600 transition-colors duration-200 text-left text-sm leading-relaxed"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: More Categories */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 opacity-0">
                Categories
              </h3>
              <div className="space-y-3">
                {brandCategories2.map((category, index) => (
                  <button
                    key={index}
                    onClick={category.onClick}
                    className="block text-gray-600 hover:text-blue-600 transition-colors duration-200 text-left text-sm leading-relaxed"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: More Categories + View All Link */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 opacity-0">
                Categories
              </h3>
              <div className="space-y-3">
                {brandCategories3.map((category, index) => (
                  <button
                    key={index}
                    onClick={category.onClick}
                    className="block text-gray-600 hover:text-blue-600 transition-colors duration-200 text-left text-sm leading-relaxed"
                  >
                    {category.name}
                  </button>
                ))}
                <button
                  onClick={() => navigate('/brands/categories')}
                  className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm mt-4 group transition-colors duration-200"
                >
                  <span>View all categories</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>

            {/* Column 4: Solutions */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">
                Solutions
              </h3>
              <div className="space-y-3">
                {solutions.map((solution, index) => (
                  <button
                    key={index}
                    onClick={solution.onClick}
                    className="block text-gray-600 hover:text-blue-600 transition-colors duration-200 text-left text-sm leading-relaxed"
                  >
                    {solution.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 5: Company */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">
                Company
              </h3>
              <div className="space-y-3">
                {company.map((item, index) => (
                  <button
                    key={index}
                    onClick={item.onClick}
                    className="block text-gray-600 hover:text-blue-600 transition-colors duration-200 text-left text-sm leading-relaxed"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-300" />

        {/* Row 2: Social Icons */}
        <div className="py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                Follow RIVO9
              </h4>
              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-full bg-white shadow-sm border border-gray-200 flex items-center justify-center text-gray-600 ${social.color} transition-all duration-200 hover:shadow-md hover:scale-105`}
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="text-center sm:text-right">
              <h4 className="text-lg font-bold text-gray-900 mb-2">
                Stay Updated
              </h4>
              <p className="text-sm text-gray-600 mb-4 max-w-xs">
                Get the latest brand intelligence insights and platform updates.
              </p>
              <Button 
                onClick={() => navigate('/signup')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm"
              >
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-300" />

        {/* Row 3: Footer Bottom */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-600">
              <span>© 2024 RIVO9. All rights reserved.</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => navigate('/privacy-policy')}
                  className="hover:text-gray-900 transition-colors duration-200"
                >
                  Privacy Policy
                </button>
                <span className="text-gray-400">|</span>
                <button 
                  onClick={() => navigate('/terms-of-service')}
                  className="hover:text-gray-900 transition-colors duration-200"
                >
                  Terms of Service
                </button>
                <span className="text-gray-400">|</span>
                <button 
                  onClick={() => navigate('/cookies-policy')}
                  className="hover:text-gray-900 transition-colors duration-200"
                >
                  Cookies Policy
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Made with</span>
              <span className="text-red-500">♥</span>
              <span>for brands worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}