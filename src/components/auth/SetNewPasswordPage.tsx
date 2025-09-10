import React, { useState, useEffect } from 'react';
import brandLogo from 'figma:asset/d7ee8d082340d3bda99c0258f2b17c46807a75fd.png';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Eye, EyeOff, Check, X, AlertCircle, CheckCircle, Shield, Lock, Key, ArrowLeft } from "lucide-react";

// Password strength checker with visual meter - Updated to match SignUpPage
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

// Main Set New Password Page Component
export function SetNewPasswordPage({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear errors when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePassword = () => {
    const newErrors = {};
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/\d/.test(formData.password)) {
      newErrors.password = 'Password must contain at least 1 number';
    } else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least 1 special character';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const checkPasswordRequirements = () => {
    const requirements = [
      formData.password.length >= 8,
      /[A-Z]/.test(formData.password),
      /[a-z]/.test(formData.password),
      /\d/.test(formData.password),
      /[!@#$%^&*(),.?\":{}|<>]/.test(formData.password)
    ];
    return requirements.every(req => req === true);
  };

  const isFormValid = () => {
    return formData.password && 
           formData.confirmPassword && 
           formData.password === formData.confirmPassword &&
           checkPasswordRequirements();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validatePassword();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isFormValid()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log('Password reset successful');
      // Navigate directly to login with success state
      setCurrentPage('login', { passwordResetSuccess: true });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Password Security Illustration (Second on mobile) */}
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden order-2 lg:order-1">
          {/* Animated background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/15 rounded-full animate-pulse delay-500"></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/8 rounded-full animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-md">
            {/* Password security illustration */}
            <div className="mb-8 space-y-6">
              {/* New password creation icon */}
              <div className="w-24 h-24 mx-auto bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm relative">
                <Key className="w-12 h-12 text-white" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
              
              {/* Security features */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Shield className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Secure</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Lock className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Encrypted</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <Key className="w-8 h-8 text-purple-300 mx-auto mb-2" />
                  <div className="text-xs text-white/80">Protected</div>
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
              Create a Secure Password
            </h2>
            <p className="text-white/80 leading-relaxed">
              Your new password will protect your RIVO9 account and provide access to all brand intelligence tools and developer resources.
            </p>
          </div>
        </div>

        {/* Right Side - Form (First on mobile) */}
        <div className="bg-white p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-md mx-auto w-full">
            {/* Logo and Header */}
            <div className="text-center mb-8">
              <InteractiveLogo onClick={() => setCurrentPage('landing')} />
              
              {/* Verification Success Notification */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-800 font-medium">
                      Code verified successfully!
                    </p>
                    <p className="text-green-700 text-sm mt-1">
                      Your identity has been verified. You can now proceed to create a new secure password for your account.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-4">
                <Lock className="w-6 h-6 text-blue-600" />
                <h1 className="text-3xl font-black text-gray-900">
                  Set a New Password
                </h1>
              </div>
              <p className="text-gray-600">
                Create a strong, secure password to protect your RIVO9 account and access all brand intelligence tools and developer resources.
              </p>
            </div>

            {/* Password Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Create Password Field */}
                <div>
                  <Label htmlFor="password">Create Password *</Label>
                  <div className="relative mt-1">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`pr-10 ${errors.password ? 'border-red-500' : ''}`}
                      placeholder="Enter your new password"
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
                  
                  {/* Password Strength Meter - Now matches SignUpPage */}
                  <PasswordStrengthMeter password={formData.password} />
                </div>

                {/* Re-enter Password Field */}
                <div>
                  <Label htmlFor="confirmPassword">Re-enter Password *</Label>
                  <div className="relative mt-1">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className={`pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                      placeholder="Confirm your new password"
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
                    <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.confirmPassword}</span>
                    </div>
                  )}
                </div>

                {/* Set Password Button */}
                <Button 
                  type="submit" 
                  disabled={!isFormValid() || isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Setting Password...' : 'SET PASSWORD'}
                </Button>
              </form>
          </div>
        </div>
      </div>
    </div>
  );
}