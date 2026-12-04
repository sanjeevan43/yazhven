import React, { useState } from 'react';
import { Copy, Check, Sparkles, User } from 'lucide-react';
import { ChatMessage } from '../../../types';

interface AIMessageProps {
  message: ChatMessage;
}

export const AIMessage: React.FC<AIMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState<boolean>(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderSafeContent = (text: string) => {
    if (!text && message.isStreaming) {
      return (
        <div className="flex items-center gap-1.5 py-1">
          <span className="w-2 h-2 rounded-full bg-[#7F00FF] animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-[#FF007A] animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-[#00F5D4] animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      );
    }

    const lines = text.split('\n');
    return (
      <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) return <div key={idx} className="h-1.5" />;

          if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
            const bulletText = line.trim().slice(2);
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-[#00F5D4] font-bold">•</span>
                <span>{renderInlineStyles(bulletText)}</span>
              </div>
            );
          }

          return <p key={idx}>{renderInlineStyles(line)}</p>;
        })}
      </div>
    );
  };

  const renderInlineStyles = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-[#251538]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className={`flex gap-3 text-left ${isUser ? 'justify-end' : 'justify-start'} my-2`}>
      {!isUser && (
        <div className="h-8 w-8 rounded-sm bg-[#7F00FF] flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-xs">
          <Sparkles className="w-4 h-4 text-[#00F5D4]" />
        </div>
      )}

      <div
        className={`group relative max-w-[85%] sm:max-w-[80%] rounded-md px-4 py-3 shadow-xs ${
          isUser
            ? 'bg-[#7F00FF] text-white'
            : 'bg-white text-[#251538] border border-[#EAE0F5]'
        }`}
      >
        {renderSafeContent(message.content)}

        {!isUser && message.content && (
          <button
            onClick={copyToClipboard}
            aria-label="Copy response"
            className="absolute -bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-[#EAE0F5] rounded-xs p-1 text-[#6E607D] hover:text-[#7F00FF] shadow-xs"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
          </button>
        )}
      </div>

      {isUser && (
        <div className="h-8 w-8 rounded-sm bg-[#F8F4FF] border border-[#EAE0F5] text-[#7F00FF] flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold text-xs shadow-xs">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};
