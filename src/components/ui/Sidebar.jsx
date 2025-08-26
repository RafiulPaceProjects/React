import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { safeScrollIntoView } from '../../utils/helpers';
import { ANIMATIONS } from '../../utils/constants';

/**
 * Sidebar Component
 *
 * Optimized chat sidebar with efficient scrolling and state management.
 * Uses utility functions and constants to eliminate redundancy.
 * 
 * Features:
 * - Auto-scroll to latest messages with error handling
 * - Message statistics display
 * - Empty state handling
 * - Optimized rendering with proper key props
 * 
 * @param {Array} messages - Array of message objects
 * @param {Function} onDeleteMessage - Message deletion handler
 * @param {boolean} showMessageActions - Whether to show action buttons
 * @param {Object} messageStats - Message statistics object
 */
const Sidebar = ({ 
  messages = [], 
  onDeleteMessage = null,
  showMessageActions = false,
  messageStats = null
}) => {
  // Minimal inline ChatMessage component to avoid build-time export issues
  const ChatMessage = ({ message, onDelete, showActions }) => {
    if (!message || !message.text) return null;
    return (
      <div className="mb-3">
        <div className="p-3 bg-white border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm" role="img" aria-label={`${message.sender} message`}>
                💬
              </span>
              <span className="text-xs font-medium text-gray-600 capitalize">
                {message.sender || 'Unknown'}
              </span>
            </div>
            {showActions && onDelete && (
              <button
                onClick={() => onDelete?.(message.id)}
                className="p-1 text-gray-400 transition-colors rounded hover:text-red-500 hover:bg-red-50"
                title="Delete message"
                aria-label="Delete message"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
          <div className="text-sm leading-relaxed text-gray-800">{message.text}</div>
        </div>
      </div>
    );
  };
  ChatMessage.propTypes = {
    message: PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      text: PropTypes.string.isRequired,
      timestamp: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
      sender: PropTypes.oneOf(['user', 'bot', 'system']).isRequired,
    }).isRequired,
    onDelete: PropTypes.func,
    showActions: PropTypes.bool,
  };
  // Ref for auto-scrolling to latest message
  const messagesEndRef = useRef(null);

  /**
   * Auto-scroll to the bottom when new messages arrive
   * Uses utility function for safe scrolling with error handling
   */
  useEffect(() => {
    safeScrollIntoView(messagesEndRef.current, {
      behavior: ANIMATIONS.SCROLL,
      block: 'end'
    });
  }, [messages]);

  /**
   * Handles message deletion with error handling
   * Passes the delete request up to parent component
   */
  const handleDeleteMessage = (messageId) => {
    if (onDeleteMessage) {
      try {
        onDeleteMessage(messageId);
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  /**
   * Renders message statistics if available
   */
  const renderMessageStats = () => {
    if (!messageStats) {
      return (
        <p className="text-sm text-gray-500">
          {messages.length === 0 ? 'No messages' : `${messages.length} message${messages.length !== 1 ? 's' : ''}`}
        </p>
      );
    }

    return (
      <div className="text-sm text-gray-500">
        <p>{messageStats.total} message{messageStats.total !== 1 ? 's' : ''}</p>
        {messageStats.total > 0 && (
          <p className="text-xs">
            User: {messageStats.byUser} • Bot: {messageStats.byBot}
          </p>
        )}
      </div>
    );
  };

  /**
   * Renders empty state when no messages exist
   */
  const renderEmptyState = () => (
  // CHANGED: Removed top margin; centering is now handled by container
  <div className="space-y-2 text-center text-gray-500 select-none">
      <div className="mb-4 text-4xl" role="img" aria-label="Chat icon">💬</div>
      <p className="text-lg font-medium">No messages yet</p>
      <p className="text-sm">Start typing in the chat box below the map to begin a conversation</p>
    </div>
  );

  /**
   * Renders the list of messages
   */
  const renderMessages = () => (
    <div className="space-y-1">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          onDelete={showMessageActions ? handleDeleteMessage : null}
          showActions={showMessageActions}
        />
      ))}
      {/* Invisible element for auto-scroll target */}
      <div ref={messagesEndRef} aria-hidden="true" />
    </div>
  );

  // CHANGED: Convenience flag for conditional layout below
  const hasMessages = messages.length > 0; // CHANGED: added

  return (
    <div className="flex flex-col h-full min-h-0 bg-white/90 backdrop-blur">
      {/* Sidebar Header */}
      <header className="flex-shrink-0 p-4 border-b border-gray-200 bg-white/70">
        <h2 className="text-lg font-semibold text-gray-900">Chat Messages</h2>
        {renderMessageStats()}
      </header>
      
      {/* Messages List Container (anchored to bottom) */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
        {/* CHANGED: When empty, center preview; when messages exist, anchor to bottom */}
        <div className={`min-h-full p-4 ${hasMessages ? 'flex flex-col justify-end' : 'grid place-items-center'}`}>
          {hasMessages ? renderMessages() : renderEmptyState()}
        </div>
      </div>
      
      {/* Footer */}
      {/* CHANGED: use hasMessages for clarity */}
      {hasMessages && (
        <footer className="flex-shrink-0 p-3 border-t border-gray-200 bg-white/70">
          <p className="text-xs text-center text-gray-500">
            Messages are stored locally in your browser
          </p>
        </footer>
      )}
    </div>
  );
};

// PropTypes for type checking
Sidebar.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      text: PropTypes.string.isRequired,
      timestamp: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
      sender: PropTypes.oneOf(['user', 'bot', 'system']).isRequired,
    })
  ),
  onDeleteMessage: PropTypes.func,
  showMessageActions: PropTypes.bool,
  messageStats: PropTypes.shape({
    total: PropTypes.number,
    byUser: PropTypes.number,
    byBot: PropTypes.number,
    hasMessages: PropTypes.bool,
  }),
};

export default Sidebar;
