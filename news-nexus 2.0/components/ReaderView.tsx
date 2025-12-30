

import React, { useState, useEffect, useRef } from 'react';
import { Article, User } from '../types';
import { ArrowLeft, PlayCircle, StopCircle, BrainCircuit, MessageCircle, Share2, Type, Volume2, Check, Send, Sparkles, Bot, User as UserIcon, Loader2, Wand2, RefreshCcw, Lock, Crown } from 'lucide-react';
import { createArticleChat, expandArticleContent, generateEditedImage } from '../services/geminiService';
import { Chat } from "@google/genai";
import { useCachedImage } from '../hooks/useCachedImage';

interface ReaderViewProps {
  article: Article;
  onBack: () => void;
  user: User | null;
  onUpgrade: () => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const ReaderView: React.FC<ReaderViewProps> = ({ article, onBack, user, onUpgrade }) => {
  const [fontSize, setFontSize] = useState<'text-base' | 'text-lg' | 'text-xl'>('text-lg');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Content Generation State
  const [fullContent, setFullContent] = useState<string>(article.summary);
  const [isExpanding, setIsExpanding] = useState(false);
  
  // Image Editing State
  const [displayImage, setDisplayImage] = useState(article.imageUrl);
  const [isImageEditMode, setIsImageEditMode] = useState(false);
  const [imagePrompt, setImagePrompt] = useState('');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  // Interaction States
  const [showComments, setShowComments] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Chat Bot States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatThinking, setIsChatThinking] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Use cached image for offline support
  const cachedImageUrl = useCachedImage(displayImage);

  // Fetch full article content on mount if it looks like a short summary
  useEffect(() => {
    const generateFullArticle = async () => {
      if (fullContent.length < 500 && !isExpanding) {
        setIsExpanding(true);
        try {
          const expandedText = await expandArticleContent(article.title, article.shortDescription);
          setFullContent(expandedText);
        } catch (error) {
          console.error("Failed to expand article", error);
        } finally {
          setIsExpanding(false);
        }
      }
    };

    generateFullArticle();
    // Reset image if article changes
    setDisplayImage(article.imageUrl);
    setIsImageEditMode(false);
  }, [article.id]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  const toggleChat = async () => {
    if (!isChatOpen) {
      setIsChatOpen(true);
      // Initialize chat if not already done
      if (!chatSessionRef.current) {
        setIsChatThinking(true);
        try {
          const chat = createArticleChat(fullContent);
          chatSessionRef.current = chat;
          
          const response = await chat.sendMessage({ message: "Explain this article to me like I'm 12 years old." });
          setChatMessages([{ role: 'model', text: response.text || "Hello! I can explain this article for you." }]);
        } catch (error) {
          console.error("Chat init error", error);
          setChatMessages([{ role: 'model', text: "Sorry, I'm having trouble connecting to the network right now." }]);
        } finally {
          setIsChatThinking(false);
        }
      }
    } else {
      setIsChatOpen(false);
    }
  };

  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || !chatSessionRef.current || isChatThinking) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsChatThinking(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: userMsg });
      setChatMessages(prev => [...prev, { role: 'model', text: response.text || "I'm not sure about that." }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsChatThinking(false);
    }
  };

  const handleImageEdit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!imagePrompt.trim() || isGeneratingImage) return;

    setIsGeneratingImage(true);
    try {
      const editedImage = await generateEditedImage(displayImage, imagePrompt);
      if (editedImage) {
        setDisplayImage(editedImage);
        setImagePrompt('');
        setIsImageEditMode(false);
        showToastMessage("Image updated with AI!");
      } else {
        showToastMessage("Failed to edit image. Try another prompt.");
      }
    } catch (error) {
      console.error("Image generation failed", error);
      showToastMessage("Error editing image.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const resetImage = () => {
    setDisplayImage(article.imageUrl);
    setIsImageEditMode(false);
    showToastMessage("Image reset to original.");
  };

  const toggleFont = () => {
    if (fontSize === 'text-base') setFontSize('text-lg');
    else if (fontSize === 'text-lg') setFontSize('text-xl');
    else setFontSize('text-base');
  };

  const toggleReadAloud = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const cleanText = fullContent.replace(/\(Full AI analysis available in Reader View\)/g, '');
      const textToRead = `${article.title}. ${article.author ? 'By ' + article.author : ''}. ${cleanText}`;
      
      const utterance = new SpeechSynthesisUtterance(textToRead);
      
      // Attempt to pick a lighter/higher pitched voice (often Google US English or Zira/Samantha)
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => 
        (v.name.includes('Google US English') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Female')) 
        && v.lang.startsWith('en')
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.rate = 1.0; 
      utterance.pitch = 1.1; // Increased pitch to fix "too deep"
      
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const showToastMessage = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleShare = async () => {
    const shareData = {
        title: article.title,
        text: article.shortDescription,
        url: article.url || window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.log("Share canceled");
        }
    } else {
        navigator.clipboard.writeText(`${shareData.title}\n${shareData.url}`);
        showToastMessage("Link copied to clipboard");
    }
  };

  const handleDiscuss = () => {
      setShowComments(!showComments);
      if (!showComments) {
          setTimeout(() => {
              document.getElementById('comments-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
      }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-nexus-navy pb-20 animate-in slide-in-from-right duration-300">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy px-6 py-3 rounded-full shadow-2xl z-[60] animate-in fade-in slide-in-from-bottom-4 flex items-center gap-2 font-medium border border-white/10 dark:border-nexus-navy/10">
            <Check size={16} className="text-nexus-green" />
            <span>{toast}</span>
        </div>
      )}

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-nexus-navy/90 backdrop-blur-xl border-b border-black/5 dark:border-white/5 px-4 h-14 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 text-nexus-light-text dark:text-white hover:text-nexus-green transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div className="flex space-x-2">
          <button 
            onClick={toggleReadAloud} 
            className={`p-2 transition-colors ${isSpeaking ? 'text-nexus-green animate-pulse' : 'text-nexus-light-text dark:text-white hover:text-nexus-blue'}`}
            title="Read Aloud"
          >
            <Volume2 size={20} className={isSpeaking ? 'animate-pulse' : ''} />
          </button>
          
          <button onClick={toggleFont} className="p-2 text-nexus-light-text dark:text-white hover:text-nexus-blue transition-colors">
            <Type size={20} />
          </button>
          <button onClick={handleShare} className="p-2 text-nexus-light-text dark:text-white hover:text-nexus-blue transition-colors">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Hero Image & AI Edit Overlay */}
      <div className="w-full h-72 md:h-96 relative group overflow-hidden">
        <img src={cachedImageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-nexus-navy to-transparent opacity-80" />
        
        {/* Loading Spinner for Image Generation */}
        {isGeneratingImage && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                <Loader2 size={48} className="text-nexus-green animate-spin mb-4" />
                <p className="text-white font-bold animate-pulse">Refining visuals with Gemini...</p>
            </div>
        )}

        {/* AI Edit Controls */}
        <div className="absolute top-4 right-4 z-20 flex gap-2">
            {displayImage !== article.imageUrl && !isImageEditMode && (
                <button 
                  onClick={resetImage}
                  className="bg-black/40 hover:bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-bold border border-white/20 flex items-center gap-1.5 transition-all"
                >
                    <RefreshCcw size={12} /> Reset
                </button>
            )}
            <button 
                onClick={() => setIsImageEditMode(!isImageEditMode)}
                className={`
                    backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-all
                    ${isImageEditMode 
                        ? 'bg-nexus-green text-nexus-navy border-nexus-green' 
                        : 'bg-black/40 hover:bg-nexus-green/20 text-white border-white/20'}
                `}
            >
                <Wand2 size={12} /> {isImageEditMode ? 'Close Editor' : 'AI Edit'}
            </button>
        </div>

        {/* Edit Prompt Input */}
        {isImageEditMode && (
            <div className="absolute bottom-4 left-4 right-4 z-20 animate-in slide-in-from-bottom-4 fade-in">
                <form onSubmit={handleImageEdit} className="relative">
                    <input 
                        type="text" 
                        value={imagePrompt}
                        onChange={(e) => setImagePrompt(e.target.value)}
                        placeholder="E.g. Add a retro filter, remove background..."
                        className="w-full bg-black/60 backdrop-blur-xl border border-white/20 text-white placeholder:text-white/50 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-nexus-green shadow-lg"
                        autoFocus
                    />
                    <button 
                        type="submit"
                        disabled={!imagePrompt.trim() || isGeneratingImage}
                        className="absolute right-2 top-2 p-1.5 bg-nexus-green text-nexus-navy rounded-lg hover:bg-nexus-green/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Sparkles size={16} />
                    </button>
                </form>
            </div>
        )}
      </div>

      {/* Content Container - Constrained Width */}
      <div className="px-5 -mt-20 relative z-10 max-w-3xl mx-auto">
        <div className="bg-nexus-green w-fit px-3 py-1 rounded-full text-nexus-navy font-bold text-xs uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(29,185,84,0.4)]">
          {article.category}
        </div>
        
        <h1 className="text-3xl font-bold text-nexus-light-text dark:text-white font-display leading-tight mb-4 drop-shadow-md">
          {article.title}
        </h1>

        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-6 mb-6">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-nexus-blue to-nexus-purple flex items-center justify-center font-bold text-white">
               {article.author ? article.author.charAt(0) : "N"}
             </div>
             <div>
               <div className="text-sm font-semibold text-nexus-light-text dark:text-white">{article.author || "News Nexus"}</div>
               <div className="text-xs text-nexus-light-muted dark:text-nexus-muted">{article.timestamp} • {article.source}</div>
             </div>
          </div>
          <button 
            onClick={toggleReadAloud}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isSpeaking ? 'bg-nexus-green text-white shadow-[0_0_15px_rgba(29,185,84,0.6)]' : 'bg-black/5 dark:bg-white/10 text-nexus-green hover:bg-nexus-green hover:text-white'}`}
          >
            <Volume2 size={24} className={isSpeaking ? 'animate-pulse' : ''} />
          </button>
        </div>

        {/* AI Chat Bot Feature */}
        <div className="mb-8">
           <button 
             onClick={toggleChat}
             className="w-full relative group overflow-hidden rounded-2xl bg-gradient-to-r from-nexus-light-surface to-white dark:from-nexus-surface dark:to-nexus-navy border border-black/5 dark:border-white/10 p-4 text-left transition-all hover:border-nexus-blue/50 shadow-sm"
           >
              <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 group-hover:opacity-20 transition-opacity">
                 <BrainCircuit size={64} />
              </div>
              <div className="relative z-10 flex items-start space-x-3">
                 <div className="mt-1 p-2 bg-nexus-blue/10 dark:bg-nexus-blue/20 rounded-lg text-nexus-blue">
                   <BrainCircuit size={20} />
                 </div>
                 <div className="flex-1">
                    <h4 className="text-nexus-light-text dark:text-white font-bold text-sm mb-1">
                      {isChatOpen ? "Close AI Companion" : "Explain & Discuss"}
                    </h4>
                    <p className="text-xs text-nexus-light-muted dark:text-nexus-muted">
                      {isChatOpen ? "Tap to close chat." : "Tap to explain simply or chat about this article."}
                    </p>
                 </div>
              </div>
              
              {/* Chat Interface */}
              {isChatOpen && (
                <div 
                   onClick={(e) => e.stopPropagation()} 
                   className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 animate-in slide-in-from-top-2 cursor-default"
                >
                   <div className="bg-black/5 dark:bg-black/20 rounded-xl p-4 min-h-[200px] max-h-[350px] overflow-y-auto mb-3 flex flex-col space-y-4">
                      {chatMessages.length === 0 && isChatThinking && (
                        <div className="flex items-center space-x-2 text-nexus-blue text-sm">
                           <Sparkles size={16} className="animate-spin" />
                           <span>Analyzing content...</span>
                        </div>
                      )}
                      
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                           <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy' : 'bg-nexus-blue text-white'}`}>
                              {msg.role === 'user' ? <UserIcon size={14} /> : <Bot size={14} />}
                           </div>
                           <div className={`rounded-2xl p-3 text-sm max-w-[80%] ${
                             msg.role === 'user' 
                               ? 'bg-nexus-navy dark:bg-white text-white dark:text-nexus-navy rounded-tr-none' 
                               : 'bg-white dark:bg-nexus-surface border border-black/5 dark:border-white/10 text-nexus-light-text dark:text-gray-200 rounded-tl-none'
                           }`}>
                              {msg.text}
                           </div>
                        </div>
                      ))}
                      
                      {isChatThinking && chatMessages.length > 0 && (
                         <div className="flex gap-3">
                             <div className="w-8 h-8 rounded-full bg-nexus-blue text-white flex items-center justify-center">
                                <Bot size={14} />
                             </div>
                             <div className="flex space-x-1 items-center bg-white dark:bg-nexus-surface p-3 rounded-2xl rounded-tl-none border border-black/5 dark:border-white/10">
                                <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce" />
                                <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce delay-75" />
                                <div className="w-1.5 h-1.5 bg-nexus-blue rounded-full animate-bounce delay-150" />
                             </div>
                         </div>
                      )}
                      <div ref={chatEndRef} />
                   </div>

                   <form onSubmit={handleSendChatMessage} className="relative">
                      <input 
                         type="text" 
                         value={chatInput}
                         onChange={(e) => setChatInput(e.target.value)}
                         placeholder="Ask a follow-up question..."
                         className="w-full bg-white dark:bg-nexus-navy/50 border border-black/10 dark:border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-nexus-light-text dark:text-white focus:outline-none focus:ring-1 focus:ring-nexus-blue shadow-sm"
                      />
                      <button 
                        type="submit"
                        disabled={!chatInput.trim() || isChatThinking}
                        className="absolute right-2 top-2 p-1.5 bg-nexus-blue text-white rounded-lg hover:bg-nexus-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                         <Send size={16} />
                      </button>
                   </form>
                </div>
              )}
           </button>
        </div>

        {/* Main Article Text */}
        <article className={`text-nexus-light-text dark:text-gray-300 leading-loose ${fontSize} font-serif tracking-wide`}>
          {fullContent.split(/\n+/).map((paragraph, i) => (
             <p key={i} className="mb-6">{paragraph.trim()}</p>
          ))}
          
          {isExpanding && (
            <div className="space-y-4 animate-pulse opacity-60">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
                <div className="flex items-center space-x-2 text-xs text-nexus-blue mt-2">
                    <Loader2 size={12} className="animate-spin" />
                    <span>Generating full report...</span>
                </div>
            </div>
          )}
        </article>

        {/* PREMIUM DEEP ANALYSIS SECTION (Gated) */}
        <div className="mt-8 mb-6 border border-nexus-green/30 rounded-2xl overflow-hidden relative">
            <div className="bg-nexus-navy/90 p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2">
                    <Crown size={20} className="text-nexus-orange" />
                    <h3 className="text-white font-bold text-sm uppercase tracking-wider">Deep Strategic Analysis</h3>
                </div>
                {user?.isPremium && <span className="text-[10px] bg-nexus-green text-nexus-navy px-2 py-0.5 rounded font-bold">UNLOCKED</span>}
            </div>
            
            <div className="p-6 bg-white dark:bg-nexus-surface/50 relative">
                 {user?.isPremium ? (
                     <div className="space-y-4">
                         <div>
                            <h4 className="font-bold text-nexus-green text-sm mb-1">Geopolitical Implications</h4>
                            <p className="text-sm text-nexus-light-text dark:text-gray-300">
                                This event signifies a major shift in policy. Based on historical data from 2020-2024, similar moves have resulted in a 15% shift in international trade agreements. The prompt response suggests stakeholders were prepared.
                            </p>
                         </div>
                         <div>
                            <h4 className="font-bold text-nexus-blue text-sm mb-1">Market Volatility Forecast</h4>
                            <p className="text-sm text-nexus-light-text dark:text-gray-300">
                                Short-term volatility is expected to spike. Investors should monitor key support levels. Long-term outlook remains bullish due to underlying fundamentals.
                            </p>
                         </div>
                     </div>
                 ) : (
                     <>
                        <div className="filter blur-sm select-none opacity-50 space-y-4">
                            <h4 className="font-bold text-nexus-green text-sm mb-1">Geopolitical Implications</h4>
                            <p className="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                            <h4 className="font-bold text-nexus-blue text-sm mb-1">Market Volatility Forecast</h4>
                            <p className="text-sm">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        </div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/20 dark:bg-black/40 backdrop-blur-[2px]">
                            <Lock size={32} className="text-white mb-2" />
                            <h4 className="text-white font-bold mb-2">Premium Content</h4>
                            <button 
                                onClick={onUpgrade}
                                className="bg-nexus-green text-nexus-navy px-6 py-2 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform"
                            >
                                Unlock Deep Analysis
                            </button>
                        </div>
                     </>
                 )}
            </div>
        </div>

        <div className="mt-10 mb-6 p-6 bg-nexus-light-surface dark:bg-nexus-surface rounded-2xl text-center border border-black/5 dark:border-white/5">
            <h5 className="text-nexus-light-text dark:text-white font-bold mb-2">Enjoyed this read?</h5>
            <div className="flex justify-center space-x-4 mt-4">
               <button 
                  onClick={handleDiscuss}
                  className={`flex flex-col items-center space-y-1 transition-colors ${showComments ? 'text-nexus-green' : 'text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-green'}`}
                >
                 <div className={`p-3 rounded-full ${showComments ? 'bg-nexus-green/20' : 'bg-black/5 dark:bg-white/5'}`}><MessageCircle size={20}/></div>
                 <span className="text-xs">Discuss</span>
               </button>
               <button 
                  onClick={handleShare}
                  className="flex flex-col items-center space-y-1 text-nexus-light-muted dark:text-nexus-muted hover:text-nexus-green transition-colors"
               >
                 <div className="p-3 bg-black/5 dark:bg-white/5 rounded-full"><Share2 size={20}/></div>
                 <span className="text-xs">Share</span>
               </button>
            </div>
            
            {/* Discussion Section */}
            {showComments && (
                <div id="comments-section" className="mt-6 border-t border-black/5 dark:border-white/5 pt-6 animate-in slide-in-from-bottom-2 text-left">
                    <h3 className="text-nexus-light-text dark:text-white font-bold mb-4 flex items-center gap-2">
                        <MessageCircle size={18} className="text-nexus-green" />
                        Live Discussion
                    </h3>
                    
                    <div className="space-y-4 mb-6">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-nexus-navy dark:text-white">JD</div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-nexus-light-text dark:text-white">John Doe</span>
                                    <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">2h ago</span>
                                </div>
                                <p className="text-sm text-nexus-light-text dark:text-gray-300">This is a really interesting perspective on the topic.</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-nexus-navy dark:text-white">AS</div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-nexus-light-text dark:text-white">Alice Smith</span>
                                    <span className="text-xs text-nexus-light-muted dark:text-nexus-muted">45m ago</span>
                                </div>
                                <p className="text-sm text-nexus-light-text dark:text-gray-300">I think the AI summary missed a key point about the economic impact.</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Join the conversation..." 
                            className="w-full bg-black/5 dark:bg-white/5 rounded-xl py-3 pl-4 pr-12 text-sm text-nexus-light-text dark:text-white focus:outline-none focus:ring-1 focus:ring-nexus-green placeholder:text-gray-500"
                        />
                        <button className="absolute right-2 top-2 p-1 text-nexus-green hover:bg-nexus-green/10 rounded-lg transition-colors">
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};