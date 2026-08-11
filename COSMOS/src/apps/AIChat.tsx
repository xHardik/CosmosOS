import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: "Hello! I am Cosmos AI. I am running completely locally in your browser. Ask me basic questions, math, or search for facts!" }
  ]);
  const [input, setInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiTyping]);

  const processAI = async (text: string): Promise<string> => {
    const lower = text.toLowerCase().trim();

    // 1. Math Evaluation
    const mathRegex = /^[\d\s\+\-\*\/\(\)\.]+$/;
    if (mathRegex.test(lower) && lower.length > 2) {
      try {
        // Safe evaluation of simple math
        const result = new Function('return ' + lower)();
        return `The answer is ${result}.`;
      } catch (e) {
        // Ignore math errors and fall through
      }
    }

    // 2. Time & Date
    if (lower.includes('what time is it') || lower.includes('current time')) {
      return `It is currently ${new Date().toLocaleTimeString()}.`;
    }
    if (lower.includes('what is the date') || lower.includes('current date')) {
      return `Today is ${new Date().toLocaleDateString()}.`;
    }

    // 3. Greetings & Basic Chitchat
    if (lower === 'hello' || lower === 'hi' || lower === 'hey') {
      return "Hello there! How can I help you today?";
    }
    if (lower.includes('how are you')) {
      return "I'm just lines of code running locally in your browser, but I'm doing great! How about you?";
    }
    if (lower.includes('who are you')) {
      return "I am Cosmos AI, your local virtual assistant built into Cosmos OS.";
    }

    // 4. Wikipedia Search Extraction
    let searchQuery = '';
    const whatIsMatch = lower.match(/(?:what is|who is|tell me about|what are|where is) (.+)/i);
    if (whatIsMatch && whatIsMatch[1]) {
      searchQuery = whatIsMatch[1].replace('?', '').trim();
    } else {
      searchQuery = text.trim();
    }

    // Attempt Wikipedia API
    if (searchQuery.length > 2) {
      try {
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.extract) {
            return data.extract;
          }
        }
      } catch (err) {
        console.error("Wiki fetch error", err);
      }
    }

    // 5. Fallback
    return "I'm sorry, I'm just a basic local assistant right now. I don't know the answer to that, but you can try asking me to solve math, tell you the time, or ask 'What is [topic]?' to search Wikipedia.";
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isAiTyping) return;

    const userText = input.trim();
    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text: userText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsAiTyping(true);

    try {
      const aiResponseText = await processAI(userText);
      const aiMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: "I encountered an error processing that." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAiTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-200">
      {/* Header */}
      <div className="h-14 border-b border-white/10 bg-slate-800 flex items-center px-4 flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center mr-3 border border-indigo-500/50">
          <Sparkles size={16} className="text-indigo-400" />
        </div>
        <div>
          <h2 className="font-semibold text-white">Cosmos AI</h2>
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" /> Online (Local Engine)
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3 items-end`}>
              
              {/* Avatar */}
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-slate-800 border border-white/10 shadow-sm mb-1">
                {msg.sender === 'user' ? <User size={14} className="text-slate-400" /> : <Bot size={14} className="text-indigo-400" />}
              </div>

              {/* Bubble */}
              <div 
                className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-slate-800 text-slate-200 border border-white/5 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isAiTyping && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] flex-row gap-3 items-end">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-slate-800 border border-white/10 shadow-sm mb-1">
                <Bot size={14} className="text-indigo-400" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-slate-800 border border-white/5 rounded-bl-none flex gap-1 items-center h-[42px]">
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-800/50 border-t border-white/5">
        <form 
          onSubmit={handleSend} 
          className="flex items-end gap-2 bg-slate-900 border border-white/10 rounded-xl p-1.5 focus-within:border-indigo-500/50 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all shadow-inner"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message Cosmos AI..."
            className="flex-1 bg-transparent text-white px-3 py-2 text-sm focus:outline-none min-w-0"
            disabled={isAiTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isAiTyping}
            className="w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
          >
            <Send size={16} className={input.trim() && !isAiTyping ? 'ml-0.5' : ''} />
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-500 mt-2 font-medium tracking-wide uppercase">
          AI uses local engine & Wikipedia API.
        </p>
      </div>
    </div>
  );
};
