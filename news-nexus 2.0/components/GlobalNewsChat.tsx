import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToGemini, resetChat, getQuickNewsSummary } from '../services/globalNewsService';
import ChatMessageComponent from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';
import { Send, RotateCcw, X, Newspaper, Sparkles, Globe } from 'lucide-react';

interface GlobalNewsChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const GlobalNewsChat: React.FC<GlobalNewsChatProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [quickSummary, setQuickSummary] = useState<string>('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Load quick summary when chat opens for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0 && !quickSummary) {
      getQuickNewsSummary().then(setQuickSummary);
    }
  }, [isOpen, messages.length, quickSummary]);

  const handleSendMessage = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() === '' || loading) return;

    setError(null);
    setLoading(true);

    const newUserMessage: ChatMessage = { role: 'user', content: input };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setInput('');

    try {
      await sendMessageToGemini(
        input,
        (textChunk, isFinal, groundingChunks) => {
          setMessages((prevMessages) => {
            const lastMessage = prevMessages[prevMessages.length - 1];
            if (lastMessage?.role === 'model' && !isFinal) {
              // Update existing partial model response
              return prevMessages.map((msg, index) =>
                index === prevMessages.length - 1 ? { ...msg, content: textChunk } : msg
              );
            } else if (lastMessage?.role === 'model' && isFinal) {
              // Final update with all text and grounding chunks
              return prevMessages.map((msg, index) =>
                index === prevMessages.length - 1 ? { ...msg, content: textChunk, groundingChunks: groundingChunks || msg.groundingChunks } : msg
              );
            } else {
              // Add new model response (first chunk)
              return [...prevMessages, { role: 'model', content: textChunk, groundingChunks: groundingChunks || [] }];
            }
          });
        },
        (err: Error) => {
          setError(`Failed to get response: ${err.message}`);
          setMessages((prevMessages) => [
            ...prevMessages,
            { role: 'model', content: `I'm having trouble connecting right now. Please try again in a moment.` },
          ]);
        }
      );
    } catch (err) {
      console.error('Chat error:', err);
      setError(`Failed to send message: ${(err as Error).message}`);
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: 'model', content: `I'm having trouble connecting right now. Please try again in a moment.` },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  const handleNewChat = useCallback(() => {
    resetChat();
    setMessages([]);
    setInput('');
    setLoading(false);
    setError(null);
    setQuickSummary('');
    getQuickNewsSummary().then(setQuickSummary);
  }, []);

  const suggestedQuestions = [
    "What's the latest breaking news?",
    "Tell me about today's top stories",
    "What's happening in global politics?",
    "Any major tech news today?",
    "What are the trending topics right now?"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-nexus-dark-bg rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 bg-gradient-to-r from-nexus-blue to-nexus-blue-dark text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white bg-opacity-20 rounded-lg">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Global News Assistant</h2>
              <p className="text-sm text-blue-100">Powered by AI & Real-time Search</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Area */}
        <div ref={chatContainerRef} className="flex-grow p-4 overflow-y-auto bg-nexus-light-bg dark:bg-nexus-dark-bg">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="mb-4">
                <Newspaper className="w-12 h-12 text-nexus-blue mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-nexus-light-text dark:text-white mb-2">
                  Ask me about global news!
                </h3>
                {quickSummary && (
                  <div className="bg-white dark:bg-nexus-dark-card p-4 rounded-lg border border-nexus-light-border dark:border-nexus-dark-border mb-4 text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-nexus-orange" />
                      <span className="text-sm font-medium text-nexus-light-muted dark:text-nexus-muted">Quick Update</span>
                    </div>
                    <p className="text-sm text-nexus-light-text dark:text-white">{quickSummary}</p>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 gap-2 max-w-md mx-auto">
                {suggestedQuestions.slice(0, 3).map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(question)}
                    className="text-left p-3 bg-white dark:bg-nexus-dark-card rounded-lg border border-nexus-light-border dark:border-nexus-dark-border hover:border-nexus-blue dark:hover:border-nexus-blue transition-colors text-sm text-nexus-light-text dark:text-white"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {messages.map((msg, index) => (
            <ChatMessageComponent key={index} message={msg} />
          ))}
          
          {loading && <LoadingSpinner />}
          
          {error && (
            <div className="text-red-500 text-center p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-lg border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex-shrink-0 bg-white dark:bg-nexus-dark-card border-t border-nexus-light-border dark:border-nexus-dark-border p-4">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={loading ? 'Thinking...' : 'Ask about any news topic...'}
              className="flex-grow p-3 rounded-xl border border-nexus-light-border dark:border-nexus-dark-border bg-nexus-light-bg dark:bg-nexus-dark-bg text-nexus-light-text dark:text-white focus:outline-none focus:ring-2 focus:ring-nexus-blue focus:border-transparent"
              disabled={loading}
            />
            <button
              type="submit"
              className="p-3 bg-nexus-blue hover:bg-nexus-blue-dark text-white rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-nexus-blue focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || input.trim() === ''}
            >
              <Send className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNewChat}
              className="p-3 bg-nexus-light-muted dark:bg-nexus-dark-border hover:bg-nexus-light-border dark:hover:bg-nexus-muted text-nexus-light-text dark:text-white rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-nexus-light-border focus:ring-offset-2"
              title="Start New Chat"
              disabled={loading}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GlobalNewsChat;