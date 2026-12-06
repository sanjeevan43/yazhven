import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, X, Loader2 } from 'lucide-react';
import { AIState } from '../../../types';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface AIButtonProps {
  isOpen: boolean;
  onClick: () => void;
  state: AIState;
}

export const AIButton: React.FC<AIButtonProps> = ({ isOpen, onClick, state }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Close Yazhven AI Assistant' : 'Open Yazhven AI Assistant'}
      animate={prefersReduced || isOpen ? undefined : { y: [0, -4, 0] }}
      transition={
        prefersReduced || isOpen
          ? undefined
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
      }
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center gap-2 h-10 px-4 rounded-full border backdrop-blur-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] text-xs font-medium cursor-pointer ${
        isOpen
          ? 'bg-[#07080d]/90 text-[#F5F1E8] border-[#E8C27A]/50 shadow-[0_8px_28px_rgba(232,194,122,0.18)]'
          : 'bg-[#07080d]/75 hover:bg-[#07080d]/90 text-[#F5F1E8] border-white/[0.10] hover:border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_28px_rgba(4,6,10,0.45)]'
      }`}
    >
      {isOpen ? (
        <>
          <X className="w-3.5 h-3.5 text-[#E8C27A]" />
          <span>Close AI</span>
        </>
      ) : (
        <>
          {state === 'downloading' || state === 'loading' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#E8C27A]" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-[#E8C27A]" />
          )}
          <span>Yazhven AI</span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              state === 'error'
                ? 'bg-rose-400'
                : state === 'downloading' || state === 'loading'
                ? 'bg-amber-300 animate-pulse'
                : 'bg-[#E8C27A]'
            }`}
          />
        </>
      )}
    </motion.button>
  );
};
