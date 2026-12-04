import React from 'react';
import { AlertCircle, RefreshCw, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AIErrorProps {
  isWebGPUSupported: boolean;
  errorMessage: string | null;
  onRetry: () => void;
}

export const AIError: React.FC<AIErrorProps> = ({ isWebGPUSupported, errorMessage, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center space-y-4 my-auto">
      <div className="h-10 w-10 rounded-sm bg-rose-50 flex items-center justify-center border border-rose-200 text-rose-600 shadow-xs">
        <AlertCircle className="w-5 h-5" />
      </div>

      <div className="space-y-1.5">
        <h4 className="text-sm sm:text-base font-semibold text-[#251538] tracking-tight">
          {!isWebGPUSupported
            ? 'WebGPU Not Available On This Browser'
            : 'AI Inference Initialization Notice'}
        </h4>
        <p className="text-xs text-[#6E607D] max-w-xs mx-auto leading-relaxed">
          {!isWebGPUSupported
            ? 'Your current browser or hardware does not support WebGPU, which is required for 100% private in-browser AI processing.'
            : errorMessage || 'The model could not be loaded into browser cache. Please check your connection and retry.'}
        </p>
      </div>

      {!isWebGPUSupported ? (
        <div className="w-full max-w-xs space-y-3">
          <div className="bg-[#F8F4FF] p-3 rounded-md border border-[#EAE0F5] text-left space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#251538]">
              <Globe className="w-4 h-4 text-[#7F00FF]" />
              <span>WebGPU Enabled Browsers:</span>
            </div>
            <ul className="text-[11px] text-[#6E607D] space-y-1 list-disc pl-4">
              <li>Google Chrome (v113+)</li>
              <li>Microsoft Edge (v113+)</li>
              <li>Brave / Arc Browser</li>
              <li>Safari (macOS 15+ / iOS 18+)</li>
            </ul>
          </div>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-1.5 text-xs text-[#7F00FF] hover:text-[#FF007A] font-semibold py-1 transition-colors"
          >
            <span>Have questions? Contact our team directly</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 bg-[#7F00FF] text-white text-xs font-semibold rounded-sm hover:bg-[#6B00D7] shadow-xs transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Local Model Load</span>
        </button>
      )}
    </div>
  );
};
