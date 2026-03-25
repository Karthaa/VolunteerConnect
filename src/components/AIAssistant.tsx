import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Hi! I'm Vera, your AI volunteer matching assistant 🌱 I can help you find the perfect volunteer opportunities, answer questions about NGOs, or guide your impact journey. What are you looking to do today?",
    timestamp: new Date(),
  },
];

const suggestedQuestions = [
  'Find opportunities matching my skills',
  'Which NGOs need tech volunteers?',
  'How does AI matching work?',
  'Show me remote opportunities',
];

const mockResponses: Record<string, string> = {
  default: "Great question! Based on your profile, I'd recommend checking out the TechForGood Foundation or Code for All — both have highly-rated opportunities that align with tech skills. Would you like me to show you their current listings?",
  skills: "Looking at your skill profile (React, TypeScript, Python, Data Analysis), I found 8 opportunities with 90%+ match scores! Top picks: AI Literacy Workshop Facilitator (97% match), Coding Bootcamp Mentor (96% match), and Healthcare Data Science Volunteer (91% match). Want me to apply to any of these?",
  tech: "There are currently 6 NGOs actively seeking tech volunteers: TechForGood Foundation (AI/ML), Code for All (web dev), Digital Defenders (cybersecurity), Health Equity Lab (data science), MindBridge Health (mobile dev), and Inclusive World (UX/accessibility). Which interests you most?",
  matching: "Our AI matching engine analyzes 40+ data points: your skills, availability, location preferences, past volunteering, values, and career goals. It then cross-references with NGO needs and opportunity requirements to generate a match score. Scores above 85% indicate an excellent fit!",
  remote: "I found 14 fully remote opportunities right now! Top matches for you: Environmental Data Analyst (94%), Coding Bootcamp Mentor (96%), Mental Health App Developer (92%), and Cybersecurity Trainer (93%). All can be done from anywhere in the world 🌍",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('skill') || lower.includes('match')) return mockResponses.skills;
  if (lower.includes('tech') || lower.includes('ngo') || lower.includes('developer')) return mockResponses.tech;
  if (lower.includes('how') || lower.includes('ai') || lower.includes('algorithm')) return mockResponses.matching;
  if (lower.includes('remote') || lower.includes('online')) return mockResponses.remote;
  return mockResponses.default;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getResponse(messageText),
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-xl shadow-green-500/40 flex items-center justify-center text-white hover:shadow-green-500/60 hover:scale-105 active:scale-95 transition-all duration-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-dark-900 animate-pulse" />
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">Vera AI</span>
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  <span className="text-green-100 text-xs">Online • Volunteer Matching Expert</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="bg-dark-800 h-80 overflow-y-auto p-4 space-y-3 scrollbar-hide">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'assistant'
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                        : 'bg-gradient-to-br from-blue-500 to-indigo-500'
                    }`}
                  >
                    {msg.role === 'assistant' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
                  </div>
                  <div
                    className={`max-w-[75%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'bg-white/5 border border-white/10 text-gray-200'
                        : 'bg-gradient-to-br from-green-600 to-emerald-600 text-white'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white/5 border border-white/10 px-3 py-3 rounded-xl flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested questions */}
            {messages.length <= 1 && (
              <div className="bg-dark-800 border-t border-white/5 px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="whitespace-nowrap text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-green-500/20 hover:border-green-500/30 hover:text-green-400 transition-all flex-shrink-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="bg-dark-900 border-t border-white/10 px-4 py-3 flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Vera anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500/50 focus:bg-white/8 transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-green-500/30 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
