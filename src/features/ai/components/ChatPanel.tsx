import React, { useRef, useEffect } from 'react';
import { X, Trash2, Sparkles, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AIState, ChatMessage, ModelProgress } from '../../../types';
import { AIMessage } from './AIMessage';
import { AIWelcome } from './AIWelcome';
import { AIModelLoader } from './AIModelLoader';
import { AIError } from './AIError';
import { AIInput } from './AIInput';

interface ChatPanelProps {
  state: AIState;
  isWebGPUSupported: boolean;
  modelProgress: ModelProgress;
  errorMessage: string | null;
  messages: ChatMessage[];
  isGenerating: boolean;
  onSendMessage: (text: string) => void;
  onClear: () => void;
  onRetry: () => void;
  onClose?: () => void;
  isFloating?: boolean;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({
  state,
  isWebGPUSupported,
  modelProgress,
  errorMessage,
  messages,
  isGenerating,
  onSendMessage,
  onClear,
  onRetry,
  onClose,
  isFloating = false
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (typeof messagesEndRef.current?.scrollIntoView === 'function') {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  return (
    <div
      className={`flex flex-col bg-white border border-slate-200 overflow-hidden ${
        isFloating
          ? 'w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[calc(100vh-7rem)] rounded-xl shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-300'
          : 'w-full h-[650px] rounded-xl shadow-subtle'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] text-white select-none">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-white/15 border border-white/25 flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white tracking-tight">
                Yazhven AI Studio
              </h3>
              <span className="text-[10px] font-mono font-semibold bg-white/20 text-white border border-white/25 px-2 py-0.5 rounded">
                WebGPU Local
              </span>
            </div>
            <p className="text-[11px] text-sky-50 flex items-center gap-1.5 mt-0.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  state === 'ready'
                    ? 'bg-emerald-300'
                    : state === 'downloading' || state === 'loading'
                    ? 'bg-amber-300 animate-pulse'
                    : state === 'error'
                    ? 'bg-rose-300'
                    : 'bg-white/80'
                }`}
              />
              {state === 'ready'
                ? 'Ready (Browser Local Engine)'
                : state === 'downloading'
                ? 'Syncing Local Model Cache...'
                : state === 'loading'
                ? 'Loading Cached Model to WebGPU...'
                : state === 'checking'
                ? 'Checking WebGPU Support...'
                : 'Instant Knowledge Mode'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {isFloating && (
            <Link
              to="/assistant"
              onClick={onClose}
              title="Expand to Full Page"
              aria-label="Expand to Full Page Assistant"
              className="p-1.5 rounded-sm text-white/80 hover:text-white hover:bg-white/15 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </Link>
          )}

          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              title="Clear Conversation"
              aria-label="Clear Conversation"
              className="p-1.5 rounded-sm text-white/80 hover:text-rose-200 hover:bg-white/15 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {isFloating && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Chat Window"
              className="p-1.5 rounded-sm text-white/80 hover:text-white hover:bg-white/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col space-y-2 bg-slate-50">
        {messages.length > 0 ? (
          messages.map((msg) => <AIMessage key={msg.id} message={msg} />)
        ) : state === 'error' ? (
          <AIError
            isWebGPUSupported={isWebGPUSupported}
            errorMessage={errorMessage}
            onRetry={onRetry}
          />
        ) : state !== 'ready' ? (
          <AIModelLoader state={state} progress={modelProgress} />
        ) : (
          <AIWelcome onSelectSuggestion={onSendMessage} />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer Input */}
      <AIInput
        onSend={onSendMessage}
        disabled={false}
        isGenerating={isGenerating}
      />
    </div>
  );
};
