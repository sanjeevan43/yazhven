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
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center gap-2 h-10 px-3.5 rounded-full backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60CFFF] text-xs font-semibold ${
        isOpen
          ? 'bg-[#7F00FF] text-white border border-white/25 shadow-[0_8px_24px_rgba(127,0,255,0.35)]'
          : 'bg-[#0B0F17]/88 hover:bg-[#121826] text-slate-100 border border-[#7F00FF]/45 hover:border-[#60CFFF]/70 shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
      }`}
    >
      {isOpen ? (
        <>
          <X className="w-3.5 h-3.5 text-white" />
          <span>Close AI</span>
        </>
      ) : (
        <>
          {state === 'downloading' || state === 'loading' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#60CFFF]" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#60CFFF]" />
          )}
          <span>Yazhven AI</span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              state === 'ready'
                ? 'bg-[#60CFFF]'
                : state === 'downloading' || state === 'loading'
                ? 'bg-amber-300 animate-pulse'
                : state === 'error'
                ? 'bg-rose-400'
                : 'bg-[#7F00FF]'
            }`}
          />
        </>
      )}
    </button>
  );
};
