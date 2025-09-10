import React, { useState } from 'react';
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Mail, Lock, Shield, Hash, Key, AlertCircle, ArrowLeft } from "lucide-react";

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

// Main Forgot Password Page Component
export function ForgotPasswordPage({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (value) => {
    setEmail(value);
    // Clear error when user starts typing
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const validateEmail = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateEmail()) {
      setIsLoading(true);
      // Simulate API call to send verification code
      setTimeout(() => {
        setIsLoading(false);
        console.log('6-digit verification code sent to:', email);
        // Directly navigate to verify-code page with email data
        setCurrentPage('verify-code', { email });
      }, 1500);
    }
  };

  const isFormValid = email.trim() && /\S+@\S+\.\S+/.test(email);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Password Reset Illustration (Second on mobile) */}
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden order-2 lg:order-1">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/8 rounded-full animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-md">
            {/* Password reset illustration elements */}
            <div className="mb-8 space-y-6">
              {/* Lock with hash symbol for verification code */}
              <div className="w-24 h-24 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm relative">
                <Lock className="w-12 h-12 text-white" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <Hash className="w-4 h-4 text-white" />
                </div>
              </div>
              
              {/* Security flow illustration */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Mail className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Email</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Hash className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">6-Digit Code</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Key className="w-8 h-8 text-purple-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">New Password</div>
                </div>
              </div>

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
              Secure Password Recovery
            </h2>
            <p className="text-white/80 leading-relaxed">
              We use secure email verification to ensure your account stays protected. Enter your email to receive a 6-digit verification code and reset your password safely.
            </p>
          </div>
        </div>

        {/* Right Side - Form (First on mobile) */}
        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-md mx-auto w-full">
            {/* Logo and Header */}
            <div className="text-center mb-8">
              <InteractiveLogo onClick={() => setCurrentPage('landing')} />
              
              <h1 className="text-3xl font-black text-gray-900 mb-2">
                Forgot your password?
              </h1>
              <p className="text-gray-600">
                Enter your registered email address and we'll send you a 6-digit verification code to reset your password.
              </p>
            </div>

            {/* Reset Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className={`mt-1 ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="Enter your registered email"
                  disabled={isLoading}
                />
                {errors.email && (
                  <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={!isFormValid || isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Hash className="w-4 h-4 mr-2" />
                    Sending Code...
                  </>
                ) : (
                  <>
                    <Hash className="w-4 h-4 mr-2" />
                    Send Verification Code →
                  </>
                )}
              </Button>

              {/* Additional Links */}
              <div className="text-center space-y-3">
                <p className="text-sm text-gray-600">
                  Remembered your password?{' '}
                  <button 
                    type="button"
                    onClick={() => setCurrentPage('login')}
                    className="text-blue-600 hover:text-blue-800"
                    disabled={isLoading}
                  >
                    Back to Login
                  </button>
                </p>
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => setCurrentPage('signup')}
                    className="text-blue-600 hover:text-blue-800"
                    disabled={isLoading}
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}