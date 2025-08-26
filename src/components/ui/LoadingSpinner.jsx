import { memo } from 'react';
import PropTypes from 'prop-types';
import { classNames } from '../../utils/helpers';
import { ANIMATIONS } from '../../utils/constants';

/**
 * LoadingSpinner Component
 * 
 * Optimized reusable loading spinner with improved accessibility and performance.
 * Uses centralized constants and utility functions for consistent styling.
 * 
 * Features:
 * - Multiple size variants (sm, md, lg, xl)
 * - Optional loading message with animation
 * - Accessibility attributes for screen readers
 * - Consistent theming with design system
 * - Performance optimized with React.memo
 */
const LoadingSpinner = memo(({ 
  size = 'md', 
  message = '', 
  className = '',
  color = 'blue',
  centered = true,
  ...props 
}) => {
  // Size configuration with consistent scaling
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2', 
    lg: 'w-12 h-12 border-[3px]',
    xl: 'w-16 h-16 border-4',
  };

  // Color variants for different contexts
  const colorClasses = {
    blue: 'border-blue-600 border-t-transparent',
    gray: 'border-gray-600 border-t-transparent',
    white: 'border-white border-t-transparent',
    green: 'border-green-600 border-t-transparent',
    red: 'border-red-600 border-t-transparent',
  };

  // Text size mapping for messages
  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
  };

  const spinnerClasses = classNames(
    sizeClasses[size],
    colorClasses[color],
    'rounded-full animate-spin',
    className
  );

  const containerClasses = classNames(
    centered && 'flex flex-col items-center justify-center',
    !centered && 'flex items-center gap-2',
    'p-4'
  );

  return (
    <div className={containerClasses} {...props}>
      {/* Spinner element with accessibility */}
      <div
        className={spinnerClasses}
        role="status"
        aria-label={message || 'Loading'}
        aria-live="polite"
      />
      
      {/* Optional loading message */}
      {message && (
        <p className={classNames(
          textSizeClasses[size],
          'text-gray-600 text-center mt-2',
          ANIMATIONS.FADE && 'animate-pulse'
        )}>
          {message}
        </p>
      )}
      
      {/* Screen reader only text */}
      <span className="sr-only">
        {message || 'Loading, please wait'}
      </span>
    </div>
  );
});

// Display name for debugging
LoadingSpinner.displayName = 'LoadingSpinner';

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  message: PropTypes.string,
  className: PropTypes.string,
  color: PropTypes.oneOf(['blue', 'gray', 'white', 'green', 'red']),
  centered: PropTypes.bool,
};

export default LoadingSpinner;
