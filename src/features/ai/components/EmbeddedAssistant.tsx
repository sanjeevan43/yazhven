import React, { useEffect } from 'react';
import { useAIEngine } from '../hooks/useAIEngine';
import { ChatPanel } from './ChatPanel';
import { Sparkles, ShieldCheck, Cpu, Zap, HardDrive } from 'lucide-react';
import { isMobileDevice } from '../engine/model';

export const EmbeddedAssistant: React.FC = () => {
  const {
    state,
    isWebGPUSupported,
    modelProgress,
    errorMessage,
    messages,
    isGenerating,
    initEngine,
    sendMessage,
    clearConversation
  } = useAIEngine();

  const isMobile = isMobileDevice();

  useEffect(() => {
    if (isWebGPUSupported && state === 'idle') {
      void initEngine();
    }
  }, [isWebGPUSupported, state, initEngine]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Assistant Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-violet-50 border border-violet-200 text-xs font-mono font-semibold text-violet-700">
          <Sparkles className="w-3.5 h-3.5 text-sky-500" />
          <span>Decentralized In-Browser Artificial Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
          Yazhven Intelligent Studio Assistant
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Powered directly by WebGPU and WebLLM. Answers are computed in real time inside your browser with zero server API keys, zero token fees, and strict privacy.
        </p>
      </div>

      {/* Main Full-Size Chat Panel */}
      <div className="bg-white rounded-xl p-1 sm:p-2 border border-slate-200 shadow-xs">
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
          isFloating={false}
        />
      </div>

      {/* Technical Specifications Architecture Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] flex items-center justify-center text-white">
            <Cpu className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">Active Model</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isMobile ? 'SmolLM2-135M (~40MB memory footprint for phones)' : 'Qwen2.5-0.5B-Instruct (High instruction adherence)'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="h-9 w-9 rounded-md bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">Client-Side Privacy</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Zero network requests containing user prompts. Complete data isolation on your local hardware.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="h-9 w-9 rounded-md bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-700">
            <HardDrive className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">IndexedDB Caching</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Model weights are stored securely in browser storage for instant reload on subsequent visits.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] flex items-center justify-center text-white">
            <Zap className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">Dynamic RAG Context</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Queries retrieve curated facts directly from Yazhven’s structured company and technical knowledge bases.
          </p>
        </div>
      </div>
    </div>
  );
};
