import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createNavigationHandler } from '../utils/navigation';

// Import all page components
import { LandingPage } from "./LandingPage";
import { DevelopersPage } from "./developer/DevelopersPage";
import { PricingPage } from "./general/PricingPage";
import { SignUpPage } from "./auth/SignUpPage";
import { LoginPage } from "./auth/LoginPage";
import { ForgotPasswordPage } from "./auth/ForgotPasswordPage";
import { VerifyCodePage } from "./auth/VerifyCodePage";
import { SetNewPasswordPage } from "./auth/SetNewPasswordPage";
import { BrandsPage } from "./BrandsPage";
import { AboutPage } from "./general/AboutPage";
import { ContactPage } from "./general/ContactPage";
import { SolutionsPage } from "./solutions/SolutionsPage";
import { BlogPage } from "./blog/BlogPage";
import { BlogDetailPage } from "./blog/BlogDetailPage";
import { AuthorPage } from "./blog/AuthorPage";
import { PrivacyPolicyPage } from "./legal/PrivacyPolicyPage";
import { TermsOfServicePage } from "./legal/TermsOfServicePage";
import { CookiesPolicyPage } from "./legal/CookiesPolicyPage";
// Removed redundant BrandIntelligencePage wrapper - now using BrandIntelligenceEnginePage directly

import { DeveloperApiDocsPage } from "./developer/DeveloperApiDocsPage";
import { MCPProtocolDocsPage } from "./developer/MCPProtocolDocsPage";
import { BookDemoPage } from "./general/BookDemoPage";
import { PlatformPartnerIntegrationsPage } from "./developer/PlatformPartnerIntegrationsPage";
import { BrandAnalyticsDashboardPage } from "./solutions/BrandAnalyticsDashboardPage";
import { AIPoweredBrandAssistantPage } from "./solutions/AIPoweredBrandAssistantPage";
import { BrandAssetManagementHubPage } from "./solutions/BrandAssetManagementHubPage";
import { BrandIntelligenceEnginePage } from "./solutions/BrandIntelligenceEnginePage";
import { ReviewsRankingsPage } from "./solutions/ReviewsRankingsPage";
import { CategoriesPage } from "./CategoriesPage";
import { BrandListingPageFixed } from "./BrandListingPageFixed";

// Page wrapper components with enhanced error handling
export function LandingPageWrapper() {
  const navigate = useNavigate();
  return <LandingPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function DevelopersPageWrapper() {
  const navigate = useNavigate();
  return <DevelopersPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function PricingPageWrapper() {
  const navigate = useNavigate();
  return <PricingPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function SignUpPageWrapper() {
  const navigate = useNavigate();
  return <SignUpPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function LoginPageWrapper() {
  const navigate = useNavigate();
  return <LoginPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function ForgotPasswordPageWrapper() {
  const navigate = useNavigate();
  return <ForgotPasswordPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function VerifyCodePageWrapper() {
  const navigate = useNavigate();
  return <VerifyCodePage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function SetNewPasswordPageWrapper() {
  const navigate = useNavigate();
  return <SetNewPasswordPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BrandsPageWrapper() {
  const navigate = useNavigate();
  return <BrandsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function AboutPageWrapper() {
  const navigate = useNavigate();
  return <AboutPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function ContactPageWrapper() {
  const navigate = useNavigate();
  return <ContactPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function SolutionsPageWrapper() {
  const navigate = useNavigate();
  return <SolutionsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BlogPageWrapper() {
  const navigate = useNavigate();
  return <BlogPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BlogDetailPageWrapper() {
  return <BlogDetailPage />;
}

export function AuthorPageWrapper() {
  const navigate = useNavigate();
  return <AuthorPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function PrivacyPolicyPageWrapper() {
  const navigate = useNavigate();
  return <PrivacyPolicyPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function TermsOfServicePageWrapper() {
  const navigate = useNavigate();
  return <TermsOfServicePage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function CookiesPolicyPageWrapper() {
  const navigate = useNavigate();
  return <CookiesPolicyPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BrandIntelligencePageWrapper() {
  const navigate = useNavigate();
  return <BrandIntelligenceEnginePage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function DeveloperApiDocsPageWrapper() {
  const navigate = useNavigate();
  return <DeveloperApiDocsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function MCPProtocolDocsPageWrapper() {
  const navigate = useNavigate();
  return <MCPProtocolDocsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BookDemoPageWrapper() {
  const navigate = useNavigate();
  return <BookDemoPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function ReviewsRankingsPageWrapper() {
  const navigate = useNavigate();
  return <ReviewsRankingsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function AIPoweredBrandAssistantPageWrapper() {
  const navigate = useNavigate();
  return <AIPoweredBrandAssistantPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BrandAssetManagementHubPageWrapper() {
  const navigate = useNavigate();
  return <BrandAssetManagementHubPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BrandIntelligenceEnginePageWrapper() {
  const navigate = useNavigate();
  return <BrandIntelligenceEnginePage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function PlatformPartnerIntegrationsPageWrapper() {
  const navigate = useNavigate();
  return <PlatformPartnerIntegrationsPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function BrandComprehensiveAnalyticsPageWrapper() {
  const navigate = useNavigate();
  return <BrandAnalyticsDashboardPage setCurrentPage={createNavigationHandler(navigate)} />;
}

export function CategoriesPageWrapper() {
  const navigate = useNavigate();
  return <CategoriesPage setCurrentPage={createNavigationHandler(navigate)} />;
}

// COMPLETE APPLE BRAND PAGE - All redirect conditions are commented out in BrandListingPage.tsx
export function BrandListingPageWrapper() {
  const navigate = useNavigate();
  
  console.log('🍎 BrandListingPageWrapper called - URL:', window.location.pathname);
  
  // Create a dummy navigation handler that doesn't cause redirects
  const dummyNavigationHandler = (page: string) => {
    console.log('🍎 Navigation call intercepted (preventing redirects):', page);
    // Don't navigate anywhere - just log for debugging
  };
  
  // Use the fixed BrandListingPage component with working tabs
  return <BrandListingPageFixed setCurrentPage={dummyNavigationHandler} />;
}