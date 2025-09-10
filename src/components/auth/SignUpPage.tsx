import React, { useState } from 'react';
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Eye, EyeOff, Check, X, CheckCircle, Mail, Shield, User, Star, ArrowLeft } from "lucide-react";

// Password strength checker
function PasswordStrengthMeter({ password }) {
  const checks = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "Contains uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "Contains lowercase letter", valid: /[a-z]/.test(password) },
    { label: "Contains number", valid: /\d/.test(password) },
    { label: "Contains special character", valid: /[!@#$%^&*(),.?\":{}|<>]/.test(password) }
  ];

  const validCount = checks.filter(check => check.valid).length;
  const strength = validCount === 0 ? 0 : (validCount / checks.length) * 100;
  
  const getStrengthColor = () => {
    if (strength < 40) return 'bg-red-500';
    if (strength < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (strength < 40) return 'Weak';
    if (strength < 70) return 'Medium';
    return 'Strong';
  };

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${strength}%` }}
          />
        </div>
        <span className="text-sm text-gray-600">{getStrengthText()}</span>
      </div>
      {password && (
        <div className="space-y-1">
          {checks.map((check, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              {check.valid ? (
                <Check className="w-3 h-3 text-green-600" />
              ) : (
                <X className="w-3 h-3 text-gray-400" />
              )}
              <span className={check.valid ? 'text-green-600' : 'text-gray-500'}>
                {check.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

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

// Main Sign-Up Page Component
export function SignUpPage({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Use & Privacy Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
        console.log('Account created successfully. Email verification sent to:', formData.email);
      }, 1500);
    }
  };

  const handleOAuthSignUp = (provider) => {
    console.log(`Sign up with ${provider}`);
    // Handle OAuth sign-up
  };

  const handleResendVerification = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log('Verification email resent to:', formData.email);
    }, 1000);
  };

  // Form validation check - similar to LoginPage
  const isFormValid = formData.fullName.trim() && 
                      formData.email.trim() && 
                      formData.password && 
                      formData.confirmPassword && 
                      formData.agreeToTerms;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Sign-Up Form (First on mobile) */}
        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-1">
          <div className="max-w-md mx-auto w-full">
            {/* Logo and Header */}
            <div className="text-center mb-8">
              <InteractiveLogo onClick={() => setCurrentPage('landing')} />
              
              {!isSubmitted ? (
                <>
                  <h1 className="text-3xl font-black text-gray-900 mb-2">
                    Get started – it's free
                  </h1>
                  <p className="text-gray-600">
                    Brand insights, assets, metadata in seconds
                  </p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h1 className="text-3xl font-black text-gray-900 mb-2">
                    Check your email
                  </h1>
                  <p className="text-gray-600">
                    We've sent a verification link to <span className="font-medium text-gray-900">{formData.email}</span>. Please check your inbox and click the link to activate your account.
                  </p>
                </>
              )}
            </div>

            {!isSubmitted ? (
              <>
                {/* OAuth Buttons */}
                <div className="space-y-3 mb-6">
                  <OAuthButton 
                    provider="Google" 
                    onClick={() => handleOAuthSignUp('Google')}
                  />
                  <OAuthButton 
                    provider="Facebook" 
                    onClick={() => handleOAuthSignUp('Facebook')}
                  />
                  <OAuthButton 
                    provider="LinkedIn" 
                    onClick={() => handleOAuthSignUp('LinkedIn')}
                  />
                </div>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">or sign up with email</span>
                  </div>
                </div>

                {/* Manual Sign-Up Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`mt-1 ${errors.fullName ? 'border-red-500' : ''}`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`mt-1 ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="Enter your work email"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative mt-1">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className={`pr-10 ${errors.password ? 'border-red-500' : ''}`}
                        placeholder="Create a strong password"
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
                      <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                    )}
                    <PasswordStrengthMeter password={formData.password} />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <div className="relative mt-1">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className={`pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked)}
                      className={errors.agreeToTerms ? 'border-red-500' : ''}
                    />
                    <Label htmlFor="agreeToTerms" className="text-sm leading-5">
                      I agree to the{' '}
                      <button 
                        type="button"
                        onClick={() => setCurrentPage('terms-of-service')}
                        className="text-sm text-blue-600 hover:text-blue-800 underline"
                      >
                        Terms of Use
                      </button>{' '}
                      &{' '}
                      <button 
                        type="button"
                        onClick={() => setCurrentPage('privacy-policy')}
                        className="text-sm text-blue-600 hover:text-blue-800 underline"
                      >
                        Privacy Policy
                      </button>
                    </Label>
                  </div>
                  {errors.agreeToTerms && (
                    <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>
                  )}

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    disabled={!isFormValid || isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account →'}
                  </Button>

                  {/* Subtext */}
                  <p className="text-center text-sm text-gray-500 mt-4">
                    No credit card required. Free forever for developers.
                  </p>

                  {/* Additional Links */}
                  <div className="text-center mt-6 space-y-2">
                    <p className="text-sm text-gray-600">
                      Already have an account?{' '}
                      <button 
                        type="button"
                        onClick={() => setCurrentPage('login')}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Login
                      </button>
                    </p>
                  </div>
                </form>
              </>
            ) : (
              /* Email Verification Confirmation State */
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-green-800 font-medium">
                        Account created successfully!
                      </p>
                      <p className="text-green-700 text-sm mt-1">
                        The verification email should arrive within a few minutes. If you don't see it, check your spam folder.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Resend Option */}
                <div className="text-center space-y-4">
                  <p className="text-sm text-gray-600">
                    Didn't receive the verification email?
                  </p>
                  <Button 
                    variant="outline"
                    onClick={handleResendVerification}
                    disabled={isLoading}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    {isLoading ? 'Resending...' : 'Resend Verification Email'}
                  </Button>
                </div>

                {/* Navigation Links */}
                <div className="text-center space-y-3 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <button 
                      type="button"
                      onClick={() => setCurrentPage('login')}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ← Back to Login
                    </button>
                  </p>
                  <p className="text-sm text-gray-600">
                    Go back to{' '}
                    <button 
                      type="button"
                      onClick={() => setCurrentPage('landing')}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Home Page
                    </button>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Illustration (Second on mobile) */}
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden order-2 lg:order-2">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/8 rounded-full animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-md">
            {/* Illustration changes based on state */}
            <div className="mb-8 space-y-6">
              {!isSubmitted ? (
                <>
                  {/* Sign-up illustration */}
                  <div className="w-20 h-20 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  
                  {/* API Terminal illustration */}
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="space-y-2 text-left">
                      <div className="h-2 bg-white/30 rounded w-3/4"></div>
                      <div className="h-2 bg-white/20 rounded w-1/2"></div>
                      <div className="h-2 bg-white/25 rounded w-2/3"></div>
                    </div>
                  </div>

                  {/* Feature icons */}
                  <div className="flex justify-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-lg">🌐</span>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-lg">🔑</span>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-lg">⚡</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Email verification illustration */}
                  <div className="w-24 h-24 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Mail className="w-12 h-12 text-white" />
                  </div>
                  
                  {/* Verification flow illustration */}
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm border border-white/20">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-400/80 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-sm text-white/90">Account created</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-400/80 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-sm text-white/90">Verification sent</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-400/80 rounded-full flex items-center justify-center">
                          <Star className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-sm text-white/90">Ready to explore</div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Security indicators */}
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
              {!isSubmitted ? 'Access the World\'s Brand Data' : 'Almost There!'}
            </h2>
            <p className="text-white/80 leading-relaxed">
              {!isSubmitted 
                ? 'Join thousands of developers building with RIVO9\'s comprehensive brand API. Get instant access to logos, colors, metadata, and more from millions of domains.'
                : 'Click the verification link in your email to complete your account setup and start exploring the world\'s most comprehensive brand intelligence platform.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}