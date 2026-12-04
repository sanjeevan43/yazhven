import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { ChatMessage, ModelProgress, AIState } from '../../../types';
import { AI_CONFIG } from './model';
import {
  supportsWebGPU,
  checkModelAvailability,
  getOrInitWebLLMEngine,
  streamChatResponse,
} from './webllm';
import { generateInstantLocalResponse } from './localResponder';

export interface AIEngineContextValue {
  state: AIState;
  isWebGPUSupported: boolean;
  modelProgress: ModelProgress;
  errorMessage: string | null;
  messages: ChatMessage[];
  isGenerating: boolean;
  initEngine: () => Promise<void>;
  sendMessage: (text: string) => Promise<void>;
  clearConversation: () => void;
  isFloatingOpen: boolean;
  setIsFloatingOpen: (open: boolean) => void;
  toggleFloating: () => void;
}

export const AIEngineContext = createContext<AIEngineContextValue | null>(null);

function readSavedMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(AI_CONFIG.storageKey);
    return saved ? (JSON.parse(saved) as ChatMessage[]) : [];
  } catch {
    return [];
  }
}

export const AIEngineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AIState>('idle');
  const [isWebGPUSupported, setIsWebGPUSupported] = useState<boolean>(() => supportsWebGPU());
  const [modelProgress, setModelProgress] = useState<ModelProgress>({ progress: 0, text: '' });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => readSavedMessages());
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isFloatingOpen, setIsFloatingOpen] = useState<boolean>(false);
  const isInitializingRef = useRef<boolean>(false);

  // Persist messages to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(AI_CONFIG.storageKey, JSON.stringify(messages));
    } catch (e) {
      console.warn('Could not persist chat history to localStorage', e);
    }
  }, [messages]);

  const initEngine = useCallback(async () => {
    if (!supportsWebGPU()) {
      setIsWebGPUSupported(false);
      setState('error');
      setErrorMessage(
        'Your browser or hardware does not support WebGPU. Instant Yazhven knowledge responses remain available below.',
      );
      return;
    }

    if (state === 'ready' || isInitializingRef.current) return;

    isInitializingRef.current = true;
    setState('checking');
    setErrorMessage(null);

    try {
      const { cachedInBrowser, localBundled } = await checkModelAvailability();
      setState(cachedInBrowser || localBundled ? 'loading' : 'downloading');

      await getOrInitWebLLMEngine((progress, source) => {
        setModelProgress(progress);
        if (source === 'local' || source === 'cache' || progress.progress >= 1) {
          setState('loading');
        } else {
          setState('downloading');
        }
      });
      setState('ready');
    } catch (err: any) {
      console.error('WebLLM initialization error:', err);
      setState('error');
      setErrorMessage(
        err?.message ||
          'Failed to initialize the local AI model. You can still use Instant Knowledge mode below.',
      );
    } finally {
      isInitializingRef.current = false;
    }
  }, [state]);

  // Background pre-warm when model is already cached in IndexedDB or bundled in local-models/
  useEffect(() => {
    if (!supportsWebGPU()) return;
    let cancelled = false;

    const timer = window.setTimeout(async () => {
      const { cachedInBrowser, localBundled } = await checkModelAvailability();
      if (!cancelled && (cachedInBrowser || localBundled)) {
        void initEngine();
      }
    }, 900);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [initEngine]);

  // Send a user message: uses WebLLM when ready, or answers instantly via local knowledge base
  const sendMessage = useCallback(
    async (userText: string) => {
      const text = userText.trim();
      if (!text || isGenerating) return;

      const userMsg: ChatMessage = {
        id: 'msg_' + Date.now() + '_user',
        role: 'user',
        content: text,
        timestamp: Date.now(),
      };

      const assistantMsgId = 'msg_' + (Date.now() + 1) + '_assistant';
      const initialAssistantMsg: ChatMessage = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, userMsg, initialAssistantMsg]);
      setIsGenerating(true);

      try {
        if (state !== 'ready') {
          if (supportsWebGPU() && state === 'idle') {
            void initEngine();
          }
          const instantReply = generateInstantLocalResponse(text);
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? { ...msg, content: instantReply, isStreaming: false }
                : msg,
            ),
          );
          return;
        }

        const historyForStream = messages.map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }));

        await streamChatResponse(text, historyForStream, (currentText) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? { ...msg, content: currentText, isStreaming: true }
                : msg,
            ),
          );
        });

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId ? { ...msg, isStreaming: false } : msg,
          ),
        );
      } catch (err: any) {
        console.error('Error generating AI response:', err);
        const fallback = generateInstantLocalResponse(text);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? { ...msg, content: fallback, isStreaming: false }
              : msg,
          ),
        );
      } finally {
        setIsGenerating(false);
      }
    },
    [state, initEngine, isGenerating, messages],
  );

  const clearConversation = useCallback(() => {
    setMessages([]);
    try {
      localStorage.removeItem(AI_CONFIG.storageKey);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleFloating = useCallback(() => {
    setIsFloatingOpen((prev) => {
      const next = !prev;
      if (next && (state === 'idle' || state === 'error')) {
        void initEngine();
      }
      return next;
    });
  }, [state, initEngine]);

  return (
    <AIEngineContext.Provider
      value={{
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
        toggleFloating,
      }}
    >
      {children}
    </AIEngineContext.Provider>
  );
};
