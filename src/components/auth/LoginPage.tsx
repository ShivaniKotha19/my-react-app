import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Eye, EyeOff, Lock, Shield, Key, AlertCircle, CheckCircle, ArrowLeft } from "lucide-react";

// Brand Icon Components
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="w-5 h-5">
      <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

// OAuth Button Component
function OAuthButton({ provider, onClick }) {
  const getProviderColor = () => {
    switch (provider) {
      case 'Google':
        return 'border-gray-300 hover:bg-gray-50 text-gray-700';
      case 'Facebook':
        return 'border-gray-300 hover:bg-gray-50 text-gray-700';
      case 'LinkedIn':
        return 'border-gray-300 hover:bg-gray-50 text-gray-700';
      default:
        return 'border-gray-300 hover:bg-gray-50 text-gray-700';
    }
  };

  const getIcon = () => {
    switch (provider) {
      case 'Google':
        return <GoogleIcon />;
      case 'Facebook':
        return <FacebookIcon />;
      case 'LinkedIn':
        return <LinkedInIcon />;
      default:
        return null;
    }
  };

  return (
    <Button
      variant="outline"
      className={`w-full flex items-center justify-center gap-3 py-3 ${getProviderColor()}`}
      onClick={onClick}
    >
      {getIcon()}
      <span>Continue with {provider}</span>
    </Button>
  );
}

// Trust Signal Component
function TrustSignal({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      {icon}
      <span>{text}</span>
    </div>
  );
}

// Interactive Logo Component
function InteractiveLogo({ onClick }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div className="flex justify-center mb-6">
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center transition-all duration-300 hover:bg-gray-50 rounded-xl px-3 py-3"
        aria-label="Back to Home"
        style={{ minWidth: 'fit-content' }}
      >
        {/* Default State - Centered Logo with Left Icon */}
        <div className={`relative flex items-center transition-all duration-300 ${isHovered ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          {/* Back Icon - Positioned to the left */}
          <ArrowLeft className="w-5 h-5 text-gray-600 mr-3" />
          
          {/* Logo */}
          <img 
            src={brandLogo} 
            alt="RIVO9" 
            className="h-12 w-auto"
          />
        </div>

        {/* Hover State - Back to Home Text */}
        <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 px-3 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <ArrowLeft className="w-5 h-5 text-blue-600" />
          <span className="text-base font-medium text-blue-600 whitespace-nowrap">
            Back to Home
          </span>
        </div>

        {/* Subtle background highlight on hover */}
        <div className={`absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl transition-all duration-300 -z-10 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
      </button>
    </div>
  );
}

// Main Login Page Component
export function LoginPage({ setCurrentPage }) {
  const location = useLocation();
  const [formData, setFormData] = useState({
    emailOrUsername: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  // Check if user came from successful password reset
  const showPasswordResetSuccess = location.state?.passwordResetSuccess || false;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.emailOrUsername.trim()) {
      newErrors.emailOrUsername = 'Email or username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      // Simulate login process
      setTimeout(() => {
        setIsLoading(false);
        console.log('Login submitted:', formData);
        // Handle successful login here
      }, 1500);
    }
  };

  const handleOAuthLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Handle OAuth login
  };

  const handleForgotPassword = () => {
    setCurrentPage('forgot-password');
  };

  const isFormValid = formData.emailOrUsername.trim() && formData.password;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Security Illustration (Second on mobile) */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden order-2 lg:order-1">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-green-500/10 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/10 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-orange-500/10 rounded-full animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-md">
            {/* Security illustration elements */}
            <div className="mb-8 space-y-6">
              {/* Main lock icon */}
              <div className="w-24 h-24 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Lock className="w-12 h-12 text-white" />
              </div>
              
              {/* Security features grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Secure Auth</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Key className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-xs text-white/80">API Keys</div>
                </div>
              </div>

              {/* Terminal console illustration */}
              <div className="bg-black/30 rounded-xl p-6 backdrop-blur-sm border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-white/60 text-xs ml-2">terminal</span>
                </div>
                <div className="space-y-2 text-left">
                  <div className="text-green-400 text-xs font-mono">$ rivo9 auth login</div>
                  <div className="text-white/70 text-xs font-mono">✓ Authentication successful</div>
                  <div className="text-blue-400 text-xs font-mono">→ Dashboard ready</div>
                </div>
              </div>

              {/* Access indicators */}
              <div className="flex justify-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-green-400 text-xl">✓</span>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-blue-400 text-lg">🔐</span>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-purple-400 text-lg">⚡</span>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Secure Access to Your Dashboard
            </h2>
            <p className="text-white/80 leading-relaxed">
              Your RIVO9 account provides secure access to API management, usage analytics, 
              and comprehensive brand data services with enterprise-grade security.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form (First on mobile) */}
        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-md mx-auto w-full">
            {/* Logo and Header */}
            <div className="text-center mb-8">
              <InteractiveLogo onClick={() => setCurrentPage('landing')} />

              {/* Password Reset Success Notification */}
              {showPasswordResetSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-green-800 font-medium">
                        Password reset successful!
                      </p>
                      <p className="text-green-700 text-sm mt-1">
                        Your password has been updated successfully. You can now log in with your new credentials.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <h1 className="text-3xl font-black text-gray-900 mb-2">
                Welcome back to RIVO9
              </h1>
              <p className="text-gray-600">
                Access brand data and developer tools.
              </p>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-3 mb-6">
              <OAuthButton 
                provider="Google" 
                onClick={() => handleOAuthLogin('Google')}
              />
              <OAuthButton 
                provider="Facebook" 
                onClick={() => handleOAuthLogin('Facebook')}
              />
              <OAuthButton 
                provider="LinkedIn" 
                onClick={() => handleOAuthLogin('LinkedIn')}
              />
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">or log in with email</span>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email or Username */}
              <div>
                <Label htmlFor="emailOrUsername">Email or Username</Label>
                <Input
                  id="emailOrUsername"
                  type="text"
                  value={formData.emailOrUsername}
                  onChange={(e) => handleInputChange('emailOrUsername', e.target.value)}
                  className={`mt-1 ${errors.emailOrUsername ? 'border-red-500' : ''}`}
                  placeholder="Enter your email or username"
                />
                {errors.emailOrUsername && (
                  <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.emailOrUsername}</span>
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.password}</span>
                  </div>
                )}
              </div>

              {/* Remember Me and Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => handleInputChange('rememberMe', checked)}
                  />
                  <Label htmlFor="rememberMe" className="text-sm">
                    Remember Me
                  </Label>
                </div>
                <button 
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={!isFormValid || isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Logging in...' : 'Log In →'}
              </Button>

              {/* Additional Links */}
              <div className="text-center mt-6">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => setCurrentPage('signup')}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </form>

            {/* Trust Signals */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
                <TrustSignal 
                  icon={<Lock className="w-4 h-4 text-green-600" />}
                  text="Secure OAuth 2.0 Login"
                />
                <div className="hidden sm:block w-px h-4 bg-gray-300"></div>
                <TrustSignal 
                  icon={<div className="w-4 h-4 bg-green-600 rounded-full"></div>}
                  text="99.9% API Uptime"
                />
                <div className="hidden sm:block w-px h-4 bg-gray-300"></div>
                <TrustSignal 
                  icon={<Shield className="w-4 h-4 text-blue-600" />}
                  text="SSO Ready"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}