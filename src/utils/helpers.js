/**
 * Utility Functions
 * Reusable helper functions to eliminate code duplication
 */

/**
 * Generates a unique ID for messages
 * In production, consider using crypto.randomUUID() or uuid library
 * @returns {string} Unique identifier
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Formats timestamp for display consistently across components
 * @param {Date|string|number} timestamp - The timestamp to format
 * @param {Object} options - Formatting options
 * @returns {string} Formatted time string or empty string if invalid
 */
export const formatTimestamp = (timestamp, options = {}) => {
  if (!timestamp) return '';
  
  const defaultOptions = {
    hour: '2-digit',
    minute: '2-digit',
    ...options
  };
  
  try {
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) {
      console.warn('Invalid timestamp:', timestamp);
      return '';
    }
    return date.toLocaleTimeString([], defaultOptions);
  } catch (error) {
    console.warn('Error formatting timestamp:', error);
    return '';
  }
};

/**
 * Safely trims and validates text input
 * @param {string} text - Text to validate
 * @returns {Object} Validation result with isValid and error properties
 */
export const validateTextInput = (text) => {
  if (typeof text !== 'string') {
    return { isValid: false, error: 'Input must be a string' };
  }
  
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Message cannot be empty' };
  }
  
  return { isValid: true, error: null };
};

/**
 * Creates a message object with consistent structure
 * @param {string} text - Message text content
 * @param {string} sender - Message sender type
 * @param {Object} options - Additional message properties
 * @returns {Object} Formatted message object
 */
export const createMessage = (text, sender = 'user', options = {}) => {
  return {
    id: generateId(),
    text: text.trim(),
    timestamp: new Date(),
    sender,
    ...options
  };
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

/**
 * Safely scrolls element into view with error handling
 * @param {HTMLElement} element - Element to scroll to
 * @param {Object} options - Scroll options
 */
export const safeScrollIntoView = (element, options = {}) => {
  if (!element || typeof element.scrollIntoView !== 'function') {
    return;
  }
  
  try {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
      ...options
    });
  } catch (error) {
    console.warn('Error scrolling into view:', error);
  }
};

/**
 * Combines CSS class names, filtering out falsy values
 * @param {...string} classes - Class names to combine
 * @returns {string} Combined class string
 */
export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Validates message object structure
 * @param {Object} message - Message object to validate
 * @returns {boolean} Whether message is valid
 */
export const isValidMessage = (message) => {
  return (
    message &&
    typeof message === 'object' &&
    message.id &&
    typeof message.text === 'string' &&
    message.text.trim().length > 0 &&
    message.sender &&
    typeof message.sender === 'string'
  );
};
