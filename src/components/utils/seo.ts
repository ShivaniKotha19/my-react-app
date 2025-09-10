// SEO utilities for blog detail pages
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  contentMarkdown?: string;
  author: {
    name: string;
    avatarUrl?: string;
  };
  category: string;
  tags: string[];
  coverImage: {
    url: string;
    alt: string;
    width: number;
    height: number;
  };
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  ogImageUrl: string;
  related?: Array<{
    title: string;
    slug: string;
    category: string;
  }>;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogType: string;
  ogUrl: string;
  ogImage: string;
  ogImageWidth: string;
  ogImageHeight: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  jsonLd: string;
}

// Blog categories from BlogPage
export const BLOG_CATEGORIES = [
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

const DOMAIN = 'rivo9.com';
const BRAND_NAME = 'RIVO9';
const BRAND_LOGO = `https://cdn.${DOMAIN}/logo.png`;

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove punctuation
    .replace(/\s+/g, '-') // Replace whitespace with hyphens
    .replace(/-+/g, '-') // Collapse multiple hyphens
    .trim()
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

// IMPORTANT: Author URL format should ALWAYS be firstnamelastname (no hyphens, no spaces)
// This function generates author slugs for URLs like /blog/author/sivakumarpilli
export function generateAuthorSlug(fullName: string): string {
  return fullName.toLowerCase().replace(/\s+/g, '');
}

export function generateSEOData(post: BlogPost): SEOData {
  const canonical = `https://${DOMAIN}/blog/${post.slug}`;
  
  // Truncate title to 60 characters for meta title
  const metaTitle = post.title.length > 47 
    ? `${post.title.substring(0, 47)}... | ${BRAND_NAME}`
    : `${post.title} | ${BRAND_NAME}`;
  
  // Ensure description is 150-160 characters
  let metaDescription = post.excerpt;
  if (metaDescription.length > 160) {
    metaDescription = metaDescription.substring(0, 157) + '...';
  } else if (metaDescription.length < 150) {
    metaDescription = metaDescription.padEnd(150, ' ').substring(0, 150);
  }
  
  const keywords = post.tags.join(', ');
  
  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": [post.coverImage.url],
    "datePublished": post.publishedAt,
    "dateModified": post.updatedAt,
    "author": {
      "@type": "Person",
      "name": post.author.name
    },
    "publisher": {
      "@type": "Organization",
      "name": BRAND_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": BRAND_LOGO
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonical
    },
    "keywords": keywords,
    "articleSection": post.category
  };
  
  return {
    title: metaTitle,
    description: metaDescription,
    keywords,
    canonical,
    ogTitle: post.title,
    ogDescription: post.excerpt,
    ogType: "article",
    ogUrl: canonical,
    ogImage: post.ogImageUrl || post.coverImage.url,
    ogImageWidth: post.coverImage.width.toString(),
    ogImageHeight: post.coverImage.height.toString(),
    twitterCard: "summary_large_image",
    twitterTitle: post.title,
    twitterDescription: post.excerpt,
    twitterImage: post.ogImageUrl || post.coverImage.url,
    jsonLd: JSON.stringify(jsonLd)
  };
}

export function updatePageSEO(seoData: SEOData) {
  // Update document title
  document.title = seoData.title;
  
  // Helper function to update or create meta tag
  const updateMetaTag = (property: string, content: string, useProperty = false) => {
    const selector = useProperty ? `meta[property="${property}"]` : `meta[name="${property}"]`;
    let tag = document.querySelector(selector) as HTMLMetaElement;
    
    if (!tag) {
      tag = document.createElement('meta');
      if (useProperty) {
        tag.setAttribute('property', property);
      } else {
        tag.setAttribute('name', property);
      }
      document.head.appendChild(tag);
    }
    
    tag.setAttribute('content', content);
  };
  
  // Basic meta tags
  updateMetaTag('description', seoData.description);
  updateMetaTag('keywords', seoData.keywords);
  
  // Open Graph tags
  updateMetaTag('og:title', seoData.ogTitle, true);
  updateMetaTag('og:description', seoData.ogDescription, true);
  updateMetaTag('og:type', seoData.ogType, true);
  updateMetaTag('og:url', seoData.ogUrl, true);
  updateMetaTag('og:image', seoData.ogImage, true);
  updateMetaTag('og:image:width', seoData.ogImageWidth, true);
  updateMetaTag('og:image:height', seoData.ogImageHeight, true);
  
  // Twitter Card tags
  updateMetaTag('twitter:card', seoData.twitterCard);
  updateMetaTag('twitter:title', seoData.twitterTitle);
  updateMetaTag('twitter:description', seoData.twitterDescription);
  updateMetaTag('twitter:image', seoData.twitterImage);
  
  // Canonical link
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', seoData.canonical);
  
  // JSON-LD structured data
  let jsonLdScript = document.querySelector('script[type="application/ld+json"][data-blog-post]') as HTMLScriptElement;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.setAttribute('type', 'application/ld+json');
    jsonLdScript.setAttribute('data-blog-post', 'true');
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = seoData.jsonLd;
}

export function cleanupSEO() {
  // Remove blog-specific JSON-LD when navigating away
  const jsonLdScript = document.querySelector('script[type="application/ld+json"][data-blog-post]');
  if (jsonLdScript) {
    jsonLdScript.remove();
  }
}