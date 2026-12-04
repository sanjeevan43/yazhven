import React, { useState, useRef, KeyboardEvent } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface AIInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
  isGenerating: boolean;
  placeholder?: string;
}

export const AIInput: React.FC<AIInputProps> = ({
  onSend,
  disabled,
  isGenerating,
  placeholder = 'Ask about Yazhven software, services, AI or projects...'
}) => {
  const [text, setText] = useState<string>('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() && !disabled && !isGenerating) {
      onSend(text);
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-3 bg-white border-t border-[#EAE0F5]">
      <div className="relative flex items-center bg-[#F8F4FF] rounded-md border border-[#EAE0F5] focus-within:border-[#7F00FF] transition-colors">
        <textarea
          ref={textareaRef}
          value={text}
          disabled={disabled || isGenerating}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? 'Initializing local browser AI...' : placeholder}
          rows={1}
          className="w-full resize-none bg-transparent px-4 py-3 text-xs sm:text-sm text-[#251538] placeholder-[#6E607D]/60 focus:outline-none max-h-24 overflow-y-auto"
        />

        <button
          onClick={handleSend}
          disabled={!text.trim() || disabled || isGenerating}
          aria-label="Send message"
          className="mr-2 p-2 rounded-sm bg-[#7F00FF] text-white hover:bg-[#6B00D7] disabled:opacity-30 disabled:hover:bg-[#7F00FF] transition-all flex-shrink-0 shadow-xs"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
      <p className="text-[10px] text-[#6E607D] text-center mt-2 flex items-center justify-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] inline-block" />
        Runs 100% locally in your browser via WebGPU. Zero API keys, private &amp; confidential.
      </p>
    </div>
  );
};
