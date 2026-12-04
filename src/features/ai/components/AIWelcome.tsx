import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AIWelcomeProps {
  onSelectSuggestion: (suggestion: string) => void;
}

const YAZHVEN_SUGGESTIONS = [
  'What services does Yazhven offer?',
  'How does the Yazhven Web-AI Engine run locally in-browser?',
  'What technologies does Yazhven specialize in?',
  'Tell me about the OmniFlow Data Mapping Platform.',
  'How do I start a project with Yazhven?'
];

export const AIWelcome: React.FC<AIWelcomeProps> = ({ onSelectSuggestion }) => {
  return (
    <div className="flex flex-col items-center justify-center p-5 text-center space-y-4 my-auto">
      <div className="h-10 w-10 rounded-sm bg-[#7F00FF] flex items-center justify-center text-white shadow-xs">
        <Sparkles className="w-5 h-5 text-[#00F5D4]" />
      </div>

      <div className="space-y-1">
        <h4 className="text-base font-semibold text-[#251538] tracking-tight">
          Welcome to Yazhven AI Studio
        </h4>
        <p className="text-xs text-[#6E607D] max-w-xs mx-auto leading-relaxed">
          Ask questions about Yazhven’s software development, mobile systems, in-browser AI, products, and engineering practices.
        </p>
      </div>

      <div className="w-full space-y-2 pt-2">
        <span className="text-[10px] uppercase tracking-wider text-[#6E607D] font-bold block text-left px-1">
          Explore Topics:
        </span>
        <div className="flex flex-col gap-1.5 text-left">
          {YAZHVEN_SUGGESTIONS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSuggestion(prompt)}
              className="group flex items-center justify-between p-2.5 rounded-sm bg-white hover:bg-[#F8F4FF] border border-[#EAE0F5] text-xs text-[#251538] transition-all duration-200 hover:border-[#7F00FF]/50"
            >
              <span className="font-medium">{prompt}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#7F00FF] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
