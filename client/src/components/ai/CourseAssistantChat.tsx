import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  MessageSquare,
  X,
  Send,
  Bot,
  User as UserIcon,
  HelpCircle,
  Code,
  FileText,
  ChevronDown
} from 'lucide-react';

interface CourseAssistantChatProps {
  courseTitle: string;
  category: string;
  currentLessonTitle: string;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const CourseAssistantChat: React.FC<CourseAssistantChatProps> = ({
  courseTitle,
  category,
  currentLessonTitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ai',
      text: `Hello! I am your **Skillora AI Assistant**. I am tuned to your current lesson: **"${currentLessonTitle}"** in *${courseTitle}*.\n\nAsk me to summarize key takeaways, explain formulas, or draft code/templates!`,
      timestamp: 'Just now',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (messageToSend?: string) => {
    const text = (messageToSend || input).trim();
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
          courseTitle,
          category,
          currentLesson: currentLessonTitle,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiMsg: ChatMessage = {
          id: `ai_${Date.now()}`,
          sender: 'ai',
          text: data.reply || 'Here is the practical breakdown for this lesson...',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error('AI service error');
      }
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: `Regarding **${currentLessonTitle}**: Focus on applying the core checklist downloaded from the Resources tab and verifying your understanding with the module quiz. Let me know if you would like me to clarify any technical concept!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    'Summarize this lesson in 3 key bullet points',
    'What are the most common mistakes to avoid here?',
    'Give me a real-world Indian industry example',
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative px-4 py-3 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-semibold flex items-center gap-2.5 shadow-2xl shadow-brand-900/60 transition-all hover:scale-105 active:scale-95 border border-brand-400/30"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span className="text-xs tracking-wide">Skillora AI Co-Pilot</span>
        </button>
      </div>

      {/* Floating Chat Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-20 right-6 z-50 w-full max-w-[390px] sm:max-w-[420px] h-[550px] bg-[#121216] border border-white/[0.08] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
          >
            {/* Header */}
            <div className="p-4 bg-[#0D0D11] border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading text-xs font-bold text-white flex items-center gap-1.5">
                    Course Assistant
                    <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
                      Gemini API
                    </span>
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate max-w-[220px]">
                    Lesson: {currentLessonTitle}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#09090B]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 text-xs ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                      <Sparkles className="w-3 h-3" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-brand-600 text-white rounded-br-none'
                        : 'bg-[#18181E] border border-white/[0.08] text-slate-200 rounded-bl-none whitespace-pre-wrap'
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
                  <div className="w-6 h-6 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <div className="bg-[#18181E] border border-white/[0.08] px-3 py-2 rounded-xl flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 bg-[#0D0D11] border-t border-white/[0.06] overflow-x-auto whitespace-nowrap flex gap-1.5 no-scrollbar">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(qp)}
                  className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-[10px] text-slate-300 transition-colors shrink-0"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-3 bg-[#0D0D11] border-t border-white/[0.08] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about this lesson..."
                className="flex-1 px-3 py-2 bg-[#09090B] border border-white/[0.08] focus:border-brand-500 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="p-2 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
