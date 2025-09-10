import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { CheckCircle, Mail, Shield, Lock, Clock, RotateCcw, Hash, Key, ArrowLeft } from "lucide-react";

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

// Main Verify Code Page Component - For Password Reset Flow
export function VerifyCodePage({ setCurrentPage }) {
  const location = useLocation();
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  
  // Get email from navigation state, fallback to placeholder if not provided
  const userEmail = location.state?.email || 'user@example.com';

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleCodeChange = (value) => {
    // Only allow digits and limit to 6 characters
    const digits = value.replace(/\D/g, '').slice(0, 6);
    setVerificationCode(digits);
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (verificationCode.length === 6) {
      setIsLoading(true);
      // Simulate verification process
      setTimeout(() => {
        setIsLoading(false);
        console.log('Code verified successfully:', verificationCode);
        // Directly navigate to set new password
        setCurrentPage('set-new-password');
      }, 1500);
    }
  };

  const handleResend = () => {
    setIsLoading(true);
    setTimeLeft(600); // Reset timer to 10 minutes
    setTimeout(() => {
      setIsLoading(false);
      console.log('Verification code resent to:', userEmail);
    }, 1000);
  };

  const handleBack = () => {
    setCurrentPage('forgot-password');
  };

  const isFormValid = verificationCode.length === 6;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Verification Illustration (Second on mobile) */}
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden order-2 lg:order-1">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/8 rounded-full animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-md">
            {/* Code verification illustration elements */}
            <div className="mb-8 space-y-6">
              {/* Main verification code illustration */}
              <div className="w-24 h-24 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm relative">
                <Hash className="w-12 h-12 text-white" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">6</span>
                </div>
              </div>
              
              {/* Verification process steps */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Mail className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Code Sent</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Hash className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Enter Code</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Key className="w-8 h-8 text-purple-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">New Password</div>
                </div>
              </div>

              {/* Security code display mockup */}
              <div className="bg-black/30 rounded-xl p-6 backdrop-blur-sm border border-white/10">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span className="text-white/90 text-sm">Password Reset Code</span>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-center">
                      <div className="text-2xl font-mono tracking-widest text-white mb-1">
                        ● ● ● ● ● ●
                      </div>
                      <div className="text-xs text-white/70">6-digit verification code</div>
                    </div>
                  </div>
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
              Secure Code Verification
            </h2>
            <p className="text-white/80 leading-relaxed">
              Enter the 6-digit verification code sent to your email to confirm your identity. This ensures only you can reset your RIVO9 account password.
            </p>
          </div>
        </div>

        {/* Right Side - Verification Form (First on mobile) */}
        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-md mx-auto w-full">
            {/* Logo and Header */}
            <div className="text-center mb-8">
              <InteractiveLogo onClick={() => setCurrentPage('landing')} />
              
              <div className="flex items-center justify-center gap-2 mb-4">
                <Hash className="w-6 h-6 text-blue-600" />
                <h1 className="text-3xl font-black text-gray-900">
                  Enter Verification Code
                </h1>
              </div>
              
              {/* Instructions */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Hash className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-800 font-medium">
                      Verification code sent successfully!
                    </p>
                    <p className="text-green-700 text-sm mt-1">
                      We've sent a 6-digit verification code to
                    </p>
                    <p className="text-green-800 font-medium text-sm">
                      {userEmail}
                    </p>
                    <p className="text-green-700 text-sm mt-2">
                      Enter the code below to proceed with your password reset.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Form */}
            <form onSubmit={handleVerify} className="space-y-6">
              {/* Verification Code Input */}
              <div>
                <Label htmlFor="verificationCode">Verification Code *</Label>
                <p className="text-sm text-gray-600 mb-2">
                  Enter the 6-digit code sent to your email
                </p>
                <Input
                  id="verificationCode"
                  type="text"
                  value={verificationCode}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  className="mt-1 text-center text-lg tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                  autoComplete="one-time-code"
                  disabled={isLoading}
                />
              </div>

              {/* Timer Block */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center gap-2 justify-center">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span className="text-orange-800 font-medium">
                    Code expires in: {formatTime(timeLeft)}
                  </span>
                </div>
                <p className="text-orange-700 text-sm text-center mt-1">
                  Check your inbox and spam folder if you don't see the email
                </p>
              </div>

              {/* Verify Button */}
              <Button 
                type="submit" 
                disabled={!isFormValid || isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Hash className="w-4 h-4 mr-2" />
                    Verifying Code...
                  </>
                ) : (
                  <>
                    <Hash className="w-4 h-4 mr-2" />
                    VERIFY CODE
                  </>
                )}
              </Button>

              {/* Action Links */}
              <div className="text-center space-y-4">
                <p className="text-sm text-gray-600">
                  Didn't receive the code?
                </p>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleResend}
                  disabled={isLoading}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  {isLoading ? (
                    <>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Resending...
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Resend Code
                    </>
                  )}
                </Button>
              </div>

              {/* Navigation Links */}
              <div className="text-center space-y-3 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <button 
                    type="button"
                    onClick={handleBack}
                    className="text-blue-600 hover:text-blue-800"
                    disabled={isLoading}
                  >
                    ← Back to Forgot Password
                  </button>
                </p>
                <p className="text-sm text-gray-600">
                  Remember your password?{' '}
                  <button 
                    type="button"
                    onClick={() => setCurrentPage('login')}
                    className="text-blue-600 hover:text-blue-800"
                    disabled={isLoading}
                  >
                    Sign In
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