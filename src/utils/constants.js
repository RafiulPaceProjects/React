/**
 * Application Constants
 * Centralized configuration for consistent values across components
 */

// Message sender types
export const MESSAGE_SENDER_TYPES = Object.freeze({
  USER: 'user',
  BOT: 'bot',
  SYSTEM: 'system',
});

// Component sizes
export const COMPONENT_SIZES = Object.freeze({
  SM: 'sm',
  MD: 'md',
  LG: 'lg',
  XL: 'xl',
});

// Layout dimensions
export const LAYOUT = Object.freeze({
  HEADER_HEIGHT: '10rem', // 160px
  SIDEBAR_WIDTH: '24rem', // 384px (w-96)
  Z_INDEX: Object.freeze({
    MAP: 10,
    HEADER: 50,
    SIDEBAR: 20,
    FLOATING_INPUT: 40,
  }),
});

// Default placeholder texts
export const PLACEHOLDERS = Object.freeze({
  CHAT_INPUT: 'Ask me about locations, directions, or places...',
  SEARCH_INPUT: 'Search for places...',
  MESSAGE_INPUT: 'Type your message...',
});

// Animation durations (in ms)
export const ANIMATIONS = Object.freeze({
  FADE_IN: 300,
  SCROLL: 'smooth',
  BUTTON_HOVER: 200,
});

// Mock data for development
export const MOCK_MAP_MARKERS = Object.freeze([
  Object.freeze({ 
    id: 1, 
    title: 'Central Park', 
    description: 'Famous park in Manhattan', 
    lat: 40.7829, 
    lng: -73.9654 
  }),
  Object.freeze({ 
    id: 2, 
    title: 'Times Square', 
    description: 'Commercial intersection', 
    lat: 40.7580, 
    lng: -73.9855 
  }),
  Object.freeze({ 
    id: 3, 
    title: 'Brooklyn Bridge', 
    description: 'Historic suspension bridge', 
    lat: 40.7061, 
    lng: -73.9969 
  }),
]);
