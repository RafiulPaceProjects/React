import { Component } from 'react';
import PropTypes from 'prop-types';
import { Button } from './common';
import { classNames } from '../../utils/helpers';

/**
 * ErrorBoundary Component
 * 
 * Optimized error boundary with improved UX and utility integration.
 * Catches JavaScript errors in child components and displays a fallback UI.
 * 
 * Features:
 * - User-friendly error messages
 * - Recovery actions (retry, refresh)
 * - Development mode error details
 * - Consistent styling with design system
 * - Proper accessibility attributes
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      isRetrying: false
    };
  }

  static getDerivedStateFromError() {
    // Update state to trigger fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // Report to error monitoring service in production
    if (import.meta.env.PROD) {
      // Example: reportError(error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null,
      isRetrying: true
    });
    
    // Reset retry state after a short delay
    setTimeout(() => {
      this.setState({ isRetrying: false });
    }, 500);
  };

  handleRefresh = () => {
    window.location.reload();
  };

  /**
   * Renders the error fallback UI
   */
  renderErrorFallback() {
    const { hasError, error, errorInfo, isRetrying } = this.state;
    
    if (!hasError) return null;

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className={classNames(
          "max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center transition-all duration-300",
          isRetrying && "opacity-75 scale-95"
        )}>
          {/* Error Icon */}
          <div className="mb-4">
            <svg
              className="w-16 h-16 text-red-500 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          
          {/* Error Message */}
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Oops! Something went wrong
          </h2>
          
          <p className="text-gray-600 mb-6">
            We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
          </p>
          
          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={this.handleReset}
              variant="primary"
              size="md"
              className="w-full"
              disabled={isRetrying}
            >
              {isRetrying ? 'Retrying...' : 'Try Again'}
            </Button>
            
            <Button
              onClick={this.handleRefresh}
              variant="secondary" 
              size="md"
              className="w-full"
            >
              Refresh Page
            </Button>
          </div>
          
          {/* Development Error Details */}
          {import.meta.env.DEV && error && (
            <details className="mt-6 text-left">
              <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 transition-colors">
                Error Details (Development)
              </summary>
              <pre className="mt-2 text-xs text-red-600 bg-red-50 p-3 rounded border overflow-auto max-h-40">
                {error.toString()}
                {errorInfo && errorInfo.componentStack}
              </pre>
            </details>
          )}
        </div>
      </div>
    );
  }

  render() {
    if (this.state.hasError) {
      return this.renderErrorFallback();
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
