import React from 'react';
import { Cpu, HardDriveDownload } from 'lucide-react';
import { ModelProgress, AIState } from '../../../types';
import { isMobileDevice } from '../engine/model';

interface AIModelLoaderProps {
  state: AIState;
  progress: ModelProgress;
}

export const AIModelLoader: React.FC<AIModelLoaderProps> = ({ state, progress }) => {
  const percentage = Math.round((progress.progress || 0) * 100);
  const isMobile = isMobileDevice();
  const modelName = isMobile ? 'SmolLM2 (135M Mobile Optimized)' : 'Qwen2.5 (0.5B Desktop)';
  const isCacheOrLocal =
    state === 'loading' ||
    progress.text.toLowerCase().includes('cache') ||
    progress.text.toLowerCase().includes('finish loading');

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center space-y-4 my-auto">
      <div className="h-10 w-10 rounded-sm bg-[#7F00FF] flex items-center justify-center text-white shadow-xs animate-pulse">
        {state === 'checking' || isCacheOrLocal ? (
          <Cpu className="w-5 h-5 text-[#00F5D4]" />
        ) : (
          <HardDriveDownload className="w-5 h-5 text-[#00F5D4]" />
        )}
      </div>

      <div className="space-y-1">
        <h4 className="text-sm sm:text-base font-semibold text-[#251538] tracking-tight">
          {state === 'checking'
            ? 'Checking WebGPU & Local Model Cache...'
            : isCacheOrLocal
            ? `Loading Local AI into WebGPU (${percentage}%)`
            : state === 'downloading'
            ? `Caching Local AI Model (${percentage}%)`
            : 'AI Assistant Ready'}
        </h4>
        <p className="text-xs text-[#6E607D] max-w-xs mx-auto leading-relaxed">
          {progress.text || `Loading ${modelName} from local storage...`}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs bg-[#EAE0F5] h-1.5 rounded-xs overflow-hidden">
        <div
          className="bg-[#7F00FF] h-full transition-all duration-300 ease-out"
          style={{ width: `${Math.max(percentage, 8)}%` }}
        />
      </div>

      <div className="bg-[#F8F4FF] p-3 rounded-md border border-[#EAE0F5] max-w-xs text-left">
        <p className="text-[11px] text-[#251538] leading-normal">
          <strong className="text-[#7F00FF]">Self-Hosted &amp; Private:</strong> You can type
          questions immediately below while WebGPU finishes warming up — your conversation never
          leaves your device.
        </p>
      </div>
    </div>
  );
};
