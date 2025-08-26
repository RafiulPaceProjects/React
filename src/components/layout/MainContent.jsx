/**
 * MainContent.jsx — Optimized Main Layout Component
 *
 * Features:
 * - Centralized state management with custom hooks
 * - Optimized performance with useCallback and useMemo
 * - Consistent layout using design system constants
 * - Clean separation of concerns
 * - Proper error handling and accessibility
 * 
 * Architecture:
 * - Uses useMessages hook for state management
 * - Implements reusable components for consistency
 * - Follows React best practices for performance
 */

import { useCallback, useMemo } from 'react';
import MapContainer from '../ui/MapContainer';
import Sidebar from '../ui/Sidebar';
// CHANGED: Use new modular ChatBox instead of FloatingChatInput
import ChatBox from '../ui/Chatbox';
import { useMessages } from '../../hooks/useMessages';
import { LAYOUT, MESSAGE_SENDER_TYPES } from '../../utils/constants';

const MainContent = () => {
  // Use custom hook for optimized state management
  const { messages, addMessage, removeMessage, messageStats } = useMessages();

  /**
   * Handle new message submission
   * Optimized with useCallback to prevent unnecessary re-renders
   */
  const handleSendMessage = useCallback(async (messageText) => {
    try {
      // Add user message
      const userMessage = addMessage(messageText, MESSAGE_SENDER_TYPES.USER);
      
      // Simulate bot response (replace with actual API call)
      setTimeout(() => {
        const responses = [
          "I understand you're looking at the map. What specific area are you interested in?",
          "That's an interesting location! Would you like me to search for nearby points of interest?",
          "I can help you explore that area. What type of information are you looking for?",
          "Great choice! That location has many interesting features to discover.",
          "I see you're exploring the map. Let me know if you need help finding anything specific."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, MESSAGE_SENDER_TYPES.BOT);
      }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
      
      return userMessage;
    } catch (error) {
      console.error('Error sending message:', error);
      addMessage('Sorry, I encountered an error. Please try again.', MESSAGE_SENDER_TYPES.SYSTEM);
      throw error;
    }
  }, [addMessage]);

  /**
   * Handle message deletion
   * Optimized with useCallback
   */
  const handleDeleteMessage = useCallback((messageId) => {
    try {
      removeMessage(messageId);
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  }, [removeMessage]);

  // messageStats is provided by the hook and already memoized; no need to recompute here

  /**
   * Mock search results for map markers
   * In a real app, this would come from props or another hook
   */
  const searchResults = useMemo(() => [
    {
      id: 1,
      title: "Central Park",
      description: "Large public park in Manhattan",
      lat: 40.7829,
      lng: -73.9654
    },
    {
      id: 2,
      title: "Times Square",
      description: "Famous commercial intersection",
      lat: 40.7580,
      lng: -73.9855
    },
    {
      id: 3,
      title: "Brooklyn Bridge",
      description: "Historic suspension bridge",
      lat: 40.7061,
      lng: -73.9969
    }
  ], []);

  return (
    <div className="flex h-full bg-gray-50">
      {/* Map Container - Main content area */}
      <div className="flex-1 relative h-full">
        <MapContainer searchResults={searchResults} />
        
        {/* CHANGED: Modern AI-style ChatBox */}
        <ChatBox 
          onSend={handleSendMessage}
          placeholder="Ask about locations on the map..."
          disabled={false}
        />
      </div>

      {/* Sidebar - Chat messages */}
      <div 
        className="bg-white border-l border-gray-200 flex-shrink-0 h-full"
        style={{ width: LAYOUT.SIDEBAR_WIDTH }}
      >
        <Sidebar 
          messages={messages}
          onDeleteMessage={handleDeleteMessage}
          showMessageActions={true}
          messageStats={messageStats}
        />
      </div>
    </div>
  );
};

export default MainContent;
