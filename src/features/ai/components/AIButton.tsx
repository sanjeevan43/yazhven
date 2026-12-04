import React from 'react';
import { Sparkles, X, Loader2 } from 'lucide-react';
import { AIState } from '../../../types';

interface AIButtonProps {
  isOpen: boolean;
  onClick: () => void;
  state: AIState;
}

export const AIButton: React.FC<AIButtonProps> = ({ isOpen, onClick, state }) => {
  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? 'Close Yazhven AI Assistant' : 'Open Yazhven AI Assistant'}
      className={`fixed bottom-6 right-6 z-40 flex items-center justify-center gap-2 h-11 px-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 text-xs font-semibold ${
        isOpen
          ? 'bg-[#1E1B4B] text-white border border-violet-500/40'
          : 'bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] hover:from-[#0284C7] hover:to-[#6D28D9] text-white border border-white/25 shadow-md'
      }`}
    >
      {isOpen ? (
        <>
          <X className="w-4 h-4 text-white" />
          <span>Close AI</span>
        </>
      ) : (
        <>
          {state === 'downloading' || state === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          ) : (
            <Sparkles className="w-4 h-4 text-white" />
          )}
          <span>Yazhven AI</span>
          <span
            className={`h-2 w-2 rounded-full ${
              state === 'ready'
                ? 'bg-[#38BDF8]'
                : state === 'downloading' || state === 'loading'
                ? 'bg-amber-300 animate-pulse'
                : state === 'error'
                ? 'bg-rose-400'
                : 'bg-white/80'
            }`}
          />
        </>
      )}
    </button>
  );
};
