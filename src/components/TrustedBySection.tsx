import React from 'react';
import Slider from 'react-slick';
import abundantIotLogo from 'figma:asset/8cf0cccac46a41375b312dab39111ebb13347269.png';
import animalBiomeLogo from 'figma:asset/87119f1b98a72f018b94a0678c3f8d72b31c4176.png';
import humanizeItLogo from 'figma:asset/8d184afde2813bb22447d14d0a3184f59c45ce42.png';
import ltsSecureLogo from 'figma:asset/d044ea90b817f9c7c9c1bbcffa89b7b13f91bc93.png';
import nextivaLogo from 'figma:asset/50a980f449dd23b2588ee2bac25c7464bee71ba0.png';
import nutanixLogo from 'figma:asset/f13a81f85a317c03b8c3dcd3cfb4dc7a85861dfe.png';
import paloAltoLogo from 'figma:asset/f01b5515ad9f5ec45402096b4ad3809f2b21a284.png';
import peopleIoLogo from 'figma:asset/6e6efd7ba0cb75b942f99e602de0cd6f481c7e43.png';
import pitchItLogo from 'figma:asset/e8b16b11dc14bd656e5b5b997bf6d292cdf4512a.png';
import sureShieldLogo from 'figma:asset/aee84ee925232a0de0bd9461745101ffbb5772a1.png';
import talismaLogo from 'figma:asset/d2986a6f81a95e05c4c166010bbdf8cb42553d14.png';
import theComplianceAideLogo from 'figma:asset/44609b364572897eeee4ace176a111278ff96589.png';
import versaNetworksLogo from 'figma:asset/8c12a0df609a64655901ecd05e938c74f412ab29.png';
import xAmplifyLogo from 'figma:asset/e4e0f2bae1f3ac648be4799a86f3c52b91042840.png';
import stratAppsLogo from 'figma:asset/063760c421b71d97f4897ea50937cd8e2681a919.png';

export function TrustedBySection() {
  // Company logos data - all real company logos with mobile-optimized responsive sizing
  const companyLogos = [
    {
      name: "AbundantIoT",
      logo: abundantIotLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "AnimalBiome Veterinary",
      logo: animalBiomeLogo,
      width: "w-36 sm:w-44",
      height: "h-10 sm:h-12"
    },
    {
      name: "Humanize IT",
      logo: humanizeItLogo,
      width: "w-36 sm:w-44",
      height: "h-10 sm:h-12"
    },
    {
      name: "LTS Secure",
      logo: ltsSecureLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "Nextiva",
      logo: nextivaLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "Nutanix",
      logo: nutanixLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "Palo Alto Networks",
      logo: paloAltoLogo,
      width: "w-40 sm:w-48",
      height: "h-10 sm:h-12"
    },
    {
      name: "People.io",
      logo: peopleIoLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "PitchIT",
      logo: pitchItLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "SureShield",
      logo: sureShieldLogo,
      width: "w-36 sm:w-44",
      height: "h-10 sm:h-12"
    },
    {
      name: "Talisma",
      logo: talismaLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "StratApps",
      logo: stratAppsLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    },
    {
      name: "TheComplianceAide",
      logo: theComplianceAideLogo,
      width: "w-40 sm:w-48",
      height: "h-10 sm:h-12"
    },
    {
      name: "VERSA Networks",
      logo: versaNetworksLogo,
      width: "w-36 sm:w-44",
      height: "h-10 sm:h-12"
    },
    {
      name: "xAmplify",
      logo: xAmplifyLogo,
      width: "w-32 sm:w-40",
      height: "h-10 sm:h-12"
    }
  ];

  // Enhanced carousel settings for optimal performance and experience
  const carouselSettings = {
    dots: false,
    infinite: true,
    speed: 8000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    slidesToShow: 6,
    slidesToScroll: 1,
    pauseOnHover: true,
    pauseOnFocus: false,
    arrows: false,
    swipeToSlide: false,
    touchMove: false,
    draggable: false,
    accessibility: false,
    focusOnSelect: false,
    variableWidth: false,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 5,
          speed: 7000
        }
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          speed: 6000
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          speed: 5500
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          speed: 5000,
          pauseOnHover: false,
          centerMode: false,
          centerPadding: '0px'
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          speed: 4800,
          pauseOnHover: false,
          centerMode: false,
          centerPadding: '0px'
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          speed: 4500,
          pauseOnHover: false,
          centerMode: true,
          centerPadding: '40px'
        }
      }
    ]
  };

  return (
    <section className="relative py-16 md:py-24 bg-white border-b border-gray-200/50 overflow-hidden">
      {/* Subtle background elements for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-purple-400/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-48 bg-indigo-400/3 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        {/* Enhanced Header with Blue Highlighting */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wider">
              ✨ Trusted by companies worldwide
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
            Powering brand intelligence for<br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">industry leaders</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From enterprise giants to innovative startups, teams worldwide rely on RIVO9 for competitive insights and data-driven brand decisions.
          </p>
        </div>

        {/* Enhanced Logo Carousel with Glassmorphism Cards */}
        <div className="mb-16 companies-carousel relative">
          {/* Gradient overlays for smooth fade effect - Adjusted for mobile */}
          <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          
          <Slider {...carouselSettings}>
            {companyLogos.map((company, index) => (
              <div key={index} className="px-2 md:px-3">
                <div className="flex items-center justify-center h-24 md:h-24 mx-1 md:mx-2 bg-white border border-gray-200/60 rounded-xl md:rounded-2xl shadow-md hover:shadow-lg hover:border-blue-300/50 hover:bg-gray-50/50 transition-all duration-500 group relative overflow-hidden">
                  {/* Subtle gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <img
                    src={company.logo}
                    alt={`${company.name} - Trusted RIVO9 partner`}
                    className={`${company.width} ${company.height} object-contain mx-auto transition-all duration-500 group-hover:scale-110 relative z-10 filter brightness-90 group-hover:brightness-100 max-w-[95%] max-h-[80%] sm:max-w-[90%] sm:max-h-[70%]`}
                  />
                  
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-blue-400/0 group-hover:border-blue-400/30 transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Compact Stats and Trust Indicators */}
        <div className="text-center space-y-10">
          {/* Elegant Visual Divider */}
          <div className="flex items-center justify-center">
            <div className="h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent w-full max-w-md"></div>
            <div className="mx-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent w-full max-w-md"></div>
          </div>

          {/* Compact Horizontal Milestone Display */}
          <div className="max-w-5xl mx-auto">
            <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 rounded-2xl border border-blue-500/60 p-8 overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-8 left-8 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-8 right-8 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-16 bg-indigo-400/10 rounded-full blur-2xl"></div>
              </div>

              {/* Grid Pattern Overlay */}
              <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_70%)] rounded-2xl"></div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left Side - Main Stat */}
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center justify-center px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-4 border border-white/20">
                    <span className="text-xs font-semibold text-white uppercase tracking-wider">
                      🏆 Milestone Achievement
                    </span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
                    <div className="text-4xl md:text-5xl font-black text-white leading-none">
                      99,999
                    </div>
                    <div className="flex items-center gap-2 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-full px-3 py-1.5">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs font-semibold text-green-100 uppercase tracking-wider">LIVE</span>
                    </div>
                  </div>
                  <div className="text-lg md:text-xl text-white/90 font-semibold mb-3">
                    Brands Analyzed & Indexed
                  </div>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-white to-blue-100 mx-auto lg:mx-0 rounded-full"></div>
                </div>

                {/* Right Side - Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-2xl mb-1">🔍</div>
                    <div className="text-sm font-medium text-white mb-1">Comprehensive</div>
                    <div className="text-xs text-white/80">Deep Analysis</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-2xl mb-1">⚡</div>
                    <div className="text-sm font-medium text-white mb-1">Real-time</div>
                    <div className="text-xs text-white/80">Live Updates</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-2xl mb-1">🌍</div>
                    <div className="text-sm font-medium text-white mb-1">Global</div>
                    <div className="text-xs text-white/80">Worldwide Data</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Message and Industry Recognition */}
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Join the growing ecosystem of <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">forward-thinking companies</span> leveraging RIVO9's comprehensive brand intelligence platform for competitive advantage.
            </p>
            
            {/* Compact Industry Categories */}
            <div className="flex flex-wrap justify-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50/80 rounded-lg px-4 py-2 border border-gray-200/60">
                <div className="text-lg">🏢</div>
                <div className="text-sm font-medium text-gray-700">Enterprise</div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50/80 rounded-lg px-4 py-2 border border-gray-200/60">
                <div className="text-lg">🚀</div>
                <div className="text-sm font-medium text-gray-700">Startups</div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50/80 rounded-lg px-4 py-2 border border-gray-200/60">
                <div className="text-lg">🎯</div>
                <div className="text-sm font-medium text-gray-700">Marketing</div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50/80 rounded-lg px-4 py-2 border border-gray-200/60">
                <div className="text-lg">💼</div>
                <div className="text-sm font-medium text-gray-700">Consulting</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}