/**
 * ChatBox.jsx — Modern AI-style chat input
 *
 * Goals:
 * - Clean, customizable API (props-only; no external UI deps)
 * - Great UX: autosizing textarea, clear send action, keyboard shortcuts
 * - Minimal surface area to theme via className and a few utility classes
 */

import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './common';
import { PLACEHOLDERS } from '../../utils/constants';
import { classNames, validateTextInput } from '../../utils/helpers';

const defaultSuggestions = [
  'What’s near me?',
  'Find coffee shops',
  'Show popular places',
];

function SuggestionChips({ suggestions = [], onPick }) {
  if (!suggestions?.length) return null;
  return (
    <div className="mb-2 -mx-1 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-gray-200">
      {suggestions.map((s, idx) => (
        <button
          key={`${idx}-${s}`}
          type="button"
          onClick={() => onPick?.(s)}
          className="m-1 inline-flex items-center rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-xs text-gray-700 shadow-sm hover:bg-gray-50"
        >
          {s}
        </button>
      ))}
    </div>
  );
}

SuggestionChips.propTypes = {
  suggestions: PropTypes.arrayOf(PropTypes.string),
  onPick: PropTypes.func,
};

const ChatBox = ({
  onSend,
  placeholder = PLACEHOLDERS.CHAT_INPUT,
  disabled = false,
  maxLength = 500,
  suggestions = defaultSuggestions,
  className = '',
  ...props
}) => {
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const textareaRef = useRef(null);

  // Auto-size the textarea up to ~10 lines
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = '0px';
    const max = 160; // px
    const h = Math.min(el.scrollHeight, max);
    el.style.height = `${h}px`;
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
  }, [value]);

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (disabled || submitting) return;

    const { isValid, error: err } = validateTextInput(value);
    if (!isValid) {
      setError(err);
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      await onSend?.(value.trim());
      setValue('');
    } catch (sendErr) {
      console.error(sendErr);
      setError('Failed to send. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const hasText = value.trim().length > 0;
  const isDisabled = disabled || submitting;

  return (
    <div
      className={classNames(
        'absolute bottom-4 left-4 right-4 z-40 pointer-events-none max-w-5xl mx-auto',
        className,
      )}
      {...props}
    >
      {/* Card container */}
      <form
        onSubmit={handleSubmit}
        className="pointer-events-auto rounded-2xl border border-gray-200/70 bg-white/90 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 px-3 py-2 md:px-4 md:py-3"
      >
        {/* Suggestions only when not typing */}
        <SuggestionChips
          suggestions={!hasText ? suggestions : []}
          onPick={(s) => setValue((prev) => (prev ? prev : s))}
        />

        {/* Input row */}
        <div className="flex items-end gap-2 md:gap-3">
          <div className="flex-1">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              maxLength={maxLength}
              disabled={isDisabled}
              rows={1}
              aria-label="Chat message input"
              autoComplete="off"
              // CHANGED: Ensure no visible border/outline for clean pill look
              className="w-full resize-none border-none bg-transparent outline-none focus:outline-none focus:ring-0 focus:ring-offset-0 rounded-xl placeholder:text-gray-400 text-[15px] leading-6 md:leading-7"
            />
            {maxLength && (
              <div className="mt-1 text-[10px] text-right text-gray-400">{value.length}/{maxLength}</div>
            )}
          </div>

          <button
            type="submit"
            disabled={!hasText || isDisabled}
            className={classNames(
              'flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500/60',
              'bg-gradient-to-br from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            aria-label="Send message"
          >
            {submitting ? (
              <Icon name="spinner" className="h-5 w-5 animate-spin" />
            ) : (
              <Icon name="send" className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Helper + Error */}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs text-gray-500/90">Press Enter to send, Shift+Enter for new line</p>
          {error && (
            <span className="text-xs text-red-600" role="alert" aria-live="polite">{error}</span>
          )}
        </div>
      </form>
    </div>
  );
};

ChatBox.propTypes = {
  onSend: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  maxLength: PropTypes.number,
  suggestions: PropTypes.arrayOf(PropTypes.string),
  className: PropTypes.string,
};

export default ChatBox;
