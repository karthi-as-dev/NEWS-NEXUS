import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Bot, User, Headphones, Loader2, LifeBuoy } from 'lucide-react';
import { createSupportChat } from '../services/geminiService';
import { Chat } from "@google/genai";

interface SupportViewProps {
  onBack: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "How do I customize my feed?",
  "How does Fact Check work?",
  "My location news is wrong.",
  "How do I edit my profile picture?",
  "Can I save articles for later?",
  "What is 'AI Summarize'?"
];

export const SupportView: React.FC<SupportViewProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Chat
    const initChat = async () => {
        setIsTyping(true);
        try {
            const chat = createSupportChat();
            chatSessionRef.current = chat;
            // Send hidden greeting prompt to get the bot started in character
            const response = await chat.sendMessage({ message: "Hello. Introduce yourself as Nexus Support." });
            setMessages([{ role: 'model', text: response.text || "Hello! I'm the Nexus Support AI. How can I assist you with the app today?" }]);
        } catch (e) {
            console.error("Support chat init failed", e);
            setMessages([{ role: 'model', text: "Support systems are currently offline. Please try again later." }]);
        } finally {
            setIsTyping(false);
        }
    };
    initChat();
  }, []);

  useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim() || !chatSessionRef.current) return;

    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setIsTyping(true);

    try {
        const response = await chatSessionRef.current.sendMessage({ message: text });
        setMessages(prev => [...prev, { role: 'model', text: response.text || "I didn't catch that. Could you rephrase?" }]);
    } catch (e) {
        console.error("Support chat send failed", e);
        setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting. Please check your network." }]);
    } finally {
        setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleSend(input);
  };

  return (
    <div className="min-h-screen bg-nexus-light-bg dark:bg-nexus-navy flex flex-col animate-in slide-in-from-right duration-300">
       {/* Header */}
       <div className="sticky top-0 z-50 bg-white/90 dark:bg-nexus-navy/90 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-4 h-16 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 -ml-2 text-nexus-light-text dark:text-white hover:text-nexus-green transition-colors">
            <ArrowLeft size={24} />
            </button>
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-nexus-blue/20 flex items-center justify-center text-nexus-blue">
                    <Headphones size={20} />
                </div>
                <div>
                    <h1 className="font-bold text-nexus-light-text dark:text-white leading-tight">Nexus Support</h1>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">Online</span>
                    </div>
                </div>
            </div>
         </div>
       </div>

       {/* Chat Area */}
       <div className="flex-1 p-4 overflow-y-auto space-y-4">
          <div className="text-center py-6 text-nexus-light-muted dark:text-nexus-muted text-xs">
             <LifeBuoy size={32} className="mx-auto mb-2 opacity-50" />
             <p>AI Customer Support Agent</p>
             <p>Ask me anything about News Nexus features.</p>
          </div>

          {messages.map((msg, idx) => (
             <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                 <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy' : 'bg-nexus-blue text-white'}`}>
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                 </div>
                 <div className={`rounded-2xl p-3 text-sm max-w-[85%] leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy rounded-tr-none' 
                    : 'bg-white dark:bg-nexus-surface border border-black/5 dark:border-white/10 text-nexus-light-text dark:text-gray-200 rounded-tl-none'
                 }`}>
                    {msg.text}
                 </div>
             </div>
          ))}

          {isTyping && (
             <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-nexus-blue text-white flex items-center justify-center">
                    <Bot size={14} />
                 </div>
                 <div className="flex space-x-1 items-center bg-white dark:bg-nexus-surface p-4 rounded-2xl rounded-tl-none border border-black/5 dark:border-white/10 w-fit">
                    <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce delay-75" />
                    <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce delay-150" />
                 </div>
             </div>
          )}
          <div ref={messagesEndRef} />
       </div>

       {/* Suggestions (Only show when empty or limited history) */}
       {messages.length < 3 && (
         <div className="px-4 pb-2">
             <div className="flex flex-wrap gap-2 justify-center">
                {SUGGESTED_QUESTIONS.map(q => (
                    <button 
                        key={q} 
                        onClick={() => handleSend(q)}
                        disabled={isTyping}
                        className="text-xs bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/5 dark:border-white/10 rounded-full px-3 py-1.5 text-nexus-light-text dark:text-nexus-muted transition-colors"
                    >
                        {q}
                    </button>
                ))}
             </div>
         </div>
       )}

       {/* Input Area */}
       <div className="p-4 bg-white/90 dark:bg-nexus-surface/90 backdrop-blur-lg border-t border-black/5 dark:border-white/5">
          <form onSubmit={handleFormSubmit} className="relative">
             <input 
               type="text" 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="How can we help?"
               className="w-full bg-nexus-light-bg dark:bg-nexus-navy/50 border border-black/10 dark:border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-nexus-light-text dark:text-white focus:outline-none focus:ring-1 focus:ring-nexus-blue shadow-sm"
               disabled={isTyping}
             />
             <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 p-1.5 bg-nexus-blue text-white rounded-lg hover:bg-nexus-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
                <Send size={16} />
             </button>
          </form>
       </div>
    </div>
  );
};
