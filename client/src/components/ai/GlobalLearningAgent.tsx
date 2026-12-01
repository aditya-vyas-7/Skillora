import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User as UserIcon,
  ChevronDown,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const GlobalLearningAgent: React.FC<{ onNavigateToCourse?: (courseId: string) => void }> = ({
  onNavigateToCourse,
}) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typedWelcome, setTypedWelcome] = useState('');

  const fullWelcomeText = `Welcome to Skillora, Aditya! What can I help you learn or build today? Let's chart your pathway.`;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Proactive Introduction Prompt with Typewriter Effect on First Load (~1.5s delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      setHasAutoOpened(true);

      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex <= fullWelcomeText.length) {
          setTypedWelcome(fullWelcomeText.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          setMessages([
            {
              id: 'init_welcome',
              sender: 'ai',
              text: fullWelcomeText,
              timestamp: 'Just now',
            },
          ]);
        }
      }, 25);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, typedWelcome]);

  const handleSend = async (messageText?: string) => {
    const text = (messageText || input).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          courseTitle: 'Skillora Learning Platform',
          category: 'Personalized Pathway',
          currentLesson: 'Curated Roadmaps & Guidance',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiMsg: ChatMessage = {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          text: data.reply || `I've analyzed your goal. For "${text}", check out the Next.js 15 AI Engineering course or our Life Readiness tax modules!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error();
      }
    } catch (e) {
      const fallbackMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: `Based on your request "${text}", I recommend starting with our curated "Full-Stack AI Developer" pathway or reviewing ITR tax filings in Life Readiness.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const predefinedPrompts = [
    'How do I file my ITR-1 taxes?',
    'What courses prepare me for Next.js 15?',
    'Show me high-paying Bharat UX skills',
    'How do creator earnings work?',
  ];

  return (
    <>
      {/* Permanent 3D Floating Shortcut Badge */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-0.5 rounded-full bg-gradient-to-tr from-brand-600 via-amber-400 to-purple-600 shadow-2xl focus:outline-none touch-manipulation min-h-[48px]"
          aria-label="Open Skillora AI Agent"
        >
          <div className="relative px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#121216]/95 border border-white/[0.15] text-white flex items-center gap-2.5 shadow-2xl backdrop-blur-md">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-700 to-amber-500 flex items-center justify-center p-0.5 shadow-glow-purple shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-heading font-bold text-white flex items-center gap-1.5">
                <span>Skillora AI Agent</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="text-[10px] font-mono text-slate-400">
                {isOpen ? 'Click to minimize' : 'Ask anything'}
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Floating Interactive Chat Overlay - Mobile Viewport Optimized */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
            className="fixed inset-x-2 bottom-20 sm:inset-auto sm:right-6 sm:bottom-24 z-50 sm:w-[420px] h-[78vh] sm:h-[560px] max-h-[calc(100dvh-5.5rem)] bg-[#121216] border border-white/[0.12] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
          >
            {/* Header */}
            <div className="p-3.5 sm:p-4 bg-[#0D0D11] border-b border-white/[0.08] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 p-0.5 flex items-center justify-center shadow-glow-purple shrink-0">
                  <div className="w-full h-full bg-[#0D0D11] rounded-[10px] flex items-center justify-center">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-brand-300" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className="font-heading text-xs font-bold text-white flex items-center gap-1.5 truncate">
                    Skillora Learning Co-Pilot
                    <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Live
                    </span>
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    Outcome Advisor & Pedagogical Agent
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation shrink-0"
                title="Minimize Agent"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 bg-[#09090B] overscroll-contain">
              {/* Typewriter initial greeting */}
              {messages.length === 0 && typedWelcome && (
                <div className="flex gap-2.5 text-xs justify-start">
                  <div className="w-7 h-7 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-bl-none px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#181820] border border-white/[0.08] text-slate-200 text-xs leading-relaxed">
                    {typedWelcome}
                    <span className="inline-block w-1.5 h-3.5 bg-brand-400 ml-1 animate-pulse" />
                  </div>
                </div>
              )}

              {/* Message List */}
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 text-xs ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-br-none shadow-glow-purple'
                        : 'bg-[#181820] border border-white/[0.08] text-slate-200 rounded-bl-none whitespace-pre-wrap'
                    }`}
                  >
                    {m.text}
                    <div
                      className={`text-[9px] mt-1 font-mono ${
                        m.sender === 'user' ? 'text-brand-200 text-right' : 'text-slate-500'
                      }`}
                    >
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-[#181820] border border-white/[0.08] px-4 py-2.5 rounded-2xl flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Pills */}
            <div className="px-3 py-2 bg-[#0D0D11] border-t border-white/[0.06] overflow-x-auto whitespace-nowrap flex gap-1.5 no-scrollbar touch-pan-x shrink-0">
              {predefinedPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-[11px] text-slate-300 transition-colors shrink-0 flex items-center gap-1 active:scale-95 touch-manipulation min-h-[36px]"
                >
                  <Zap className="w-2.5 h-2.5 text-amber-400" />
                  <span>{p}</span>
                </button>
              ))}
            </div>

            {/* Input Bar with Touch Safe Target */}
            <div className="p-3 sm:p-3.5 bg-[#0D0D11] border-t border-white/[0.08] flex items-center gap-2 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about courses, taxes, or pathways..."
                className="flex-1 min-h-[44px] px-3.5 py-2 sm:px-4 sm:py-2.5 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white transition-colors shrink-0 shadow-glow-purple active:scale-95 touch-manipulation"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
