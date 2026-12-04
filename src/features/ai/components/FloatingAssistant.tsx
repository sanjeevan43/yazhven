import React, { useEffect } from 'react';
import { useAIEngine } from '../hooks/useAIEngine';
import { AIButton } from './AIButton';
import { ChatPanel } from './ChatPanel';

export const FloatingAssistant: React.FC = () => {
  const {
    state,
    isWebGPUSupported,
    modelProgress,
    errorMessage,
    messages,
    isGenerating,
    initEngine,
    sendMessage,
    clearConversation,
    isFloatingOpen,
    setIsFloatingOpen,
    toggleFloating
  } = useAIEngine();

  // Global listener for [data-ai-trigger] clicks across the site
  useEffect(() => {
    const handleGlobalTrigger = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const trigger = target?.closest?.('[data-ai-trigger]');
      if (trigger) {
        e.preventDefault();
        setIsFloatingOpen(true);
        if (state === 'idle' || state === 'error') {
          initEngine();
        }
      }
    };
    document.addEventListener('click', handleGlobalTrigger);
    return () => document.removeEventListener('click', handleGlobalTrigger);
  }, [state, initEngine, setIsFloatingOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFloatingOpen) {
        setIsFloatingOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFloatingOpen, setIsFloatingOpen]);

  return (
    <>
      <AIButton
        isOpen={isFloatingOpen}
        onClick={toggleFloating}
        state={state}
      />

      {isFloatingOpen && (
        <div className="fixed bottom-20 right-4 sm:right-8 z-50">
          <ChatPanel
            state={state}
            isWebGPUSupported={isWebGPUSupported}
            modelProgress={modelProgress}
            errorMessage={errorMessage}
            messages={messages}
            isGenerating={isGenerating}
            onSendMessage={sendMessage}
            onClear={clearConversation}
            onRetry={initEngine}
            onClose={() => setIsFloatingOpen(false)}
            isFloating={true}
          />
        </div>
      )}
    </>
  );
};
