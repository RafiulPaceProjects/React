import { useState, useCallback, useMemo } from 'react';
import { createMessage, isValidMessage } from '../utils/helpers';

/**
 * Custom hook for managing chat messages
 * Provides centralized message state management with optimized operations
 * 
 * @param {Array} initialMessages - Initial messages array
 * @returns {Object} Message state and handlers
 */
export const useMessages = (initialMessages = []) => {
  const [messages, setMessages] = useState(initialMessages);

  /**
   * Adds a new message to the messages array
   * Uses useCallback to prevent unnecessary re-renders
   */
  const addMessage = useCallback((text, sender = 'user', options = {}) => {
    const newMessage = createMessage(text, sender, options);
    
    if (!isValidMessage(newMessage)) {
      console.warn('Invalid message not added:', newMessage);
      return false;
    }

    setMessages(prev => [...prev, newMessage]);
    return true;
  }, []);

  /**
   * Removes a message by ID
   * Optimized with useCallback for performance
   */
  const removeMessage = useCallback((messageId) => {
    setMessages(prev => prev.filter(message => message.id !== messageId));
  }, []);

  /**
   * Clears all messages
   */
  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  /**
   * Updates a specific message
   */
  const updateMessage = useCallback((messageId, updates) => {
    setMessages(prev => 
      prev.map(message => 
        message.id === messageId 
          ? { ...message, ...updates }
          : message
      )
    );
  }, []);

  /**
   * Memoized message statistics
   * Only recalculates when messages change
   */
  const messageStats = useMemo(() => ({
    total: messages.length,
    byUser: messages.filter(m => m.sender === 'user').length,
    byBot: messages.filter(m => m.sender === 'bot').length,
    hasMessages: messages.length > 0,
  }), [messages]);

  return {
    messages,
    addMessage,
    removeMessage,
    clearMessages,
    updateMessage,
    messageStats,
  };
};

/**
 * Custom hook for input management with validation
 * Handles input state, validation, and submission logic
 * 
 * @param {Object} options - Configuration options
 * @returns {Object} Input state and handlers
 */
export const useInputHandler = (options = {}) => {
  const {
    onSubmit,
    minLength = 1,
    maxLength = 1000,
    trim = true,
    disabled = false,
  } = options;

  const [value, setValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles input changes with validation
   */
  const handleChange = useCallback((event) => {
    const newValue = event.target.value;
    
    // Enforce max length
    if (newValue.length <= maxLength) {
      setValue(newValue);
    }
  }, [maxLength]);

  /**
   * Validates current input value
   */
  const isValid = useMemo(() => {
    const processedValue = trim ? value.trim() : value;
    return processedValue.length >= minLength && processedValue.length <= maxLength;
  }, [value, minLength, maxLength, trim]);

  /**
   * Handles form submission
   */
  const handleSubmit = useCallback(async (event) => {
    event?.preventDefault();
    
    if (!isValid || disabled || isSubmitting || !onSubmit) {
      return;
    }

    const processedValue = trim ? value.trim() : value;
    
    try {
      setIsSubmitting(true);
      await onSubmit(processedValue);
      setValue(''); // Clear input after successful submission
    } catch (error) {
      console.error('Error submitting input:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [value, isValid, disabled, isSubmitting, onSubmit, trim]);

  /**
   * Clears the input value
   */
  const clear = useCallback(() => {
    setValue('');
  }, []);

  return {
    value,
    setValue,
    handleChange,
    handleSubmit,
    clear,
    isValid,
    isSubmitting,
    canSubmit: isValid && !disabled && !isSubmitting,
  };
};
