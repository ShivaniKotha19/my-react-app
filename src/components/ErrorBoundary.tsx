import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

// Error Boundary Component
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorInfo?: React.ErrorInfo }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    console.error('🚨 ErrorBoundary caught error:', error);
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('🚨 ErrorBoundary - Full error details:', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      url: window.location.href
    });
    
    this.setState({ errorInfo });
  }

  componentDidUpdate() {
    // Reset error state on route change
    if (this.state.hasError) {
      const currentPath = window.location.pathname;
      console.log('🔄 Route changed, resetting error boundary for:', currentPath);
      
      // Auto-reset after 5 seconds to allow navigation
      setTimeout(() => {
        this.setState({ hasError: false, errorInfo: undefined });
      }, 5000);
    }
  }

  render() {
    if (this.state.hasError) {
      const isApplePage = window.location.pathname === '/apple';
      
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-lg w-full bg-white rounded-lg p-6 text-center border border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900 mb-4">
              {isApplePage ? 'Apple Brand Page Error' : 'Something went wrong'}
            </h1>
            <p className="text-gray-600 mb-4">
              {isApplePage 
                ? 'There was an issue loading the Apple brand page. This might be a temporary problem.'
                : 'We encountered an unexpected error. Please try refreshing the page.'
              }
            </p>
            <div className="space-y-3">
              <Button 
                onClick={() => {
                  this.setState({ hasError: false, errorInfo: undefined });
                  window.location.reload();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white w-full"
              >
                Refresh Page
              </Button>
              {isApplePage && (
                <Button 
                  onClick={() => {
                    this.setState({ hasError: false, errorInfo: undefined });
                    window.location.href = '/brands';
                  }}
                  variant="outline"
                  className="w-full"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Brands
                </Button>
              )}
            </div>
            {process.env.NODE_ENV === 'development' && this.state.errorInfo && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm text-gray-500">Technical Details</summary>
                <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto max-h-32">
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}