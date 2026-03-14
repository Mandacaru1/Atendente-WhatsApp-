import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, MoreVertical, Phone, Video, Search, Paperclip, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AgentSettings, Message } from '../types';
import { generateChatResponse } from '../services/geminiService';

interface Props {
  settings: AgentSettings;
}

export default function ChatSimulator({ settings }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'model',
      text: 'Olá! Sou a Dra Camila. Como posso te ajudar hoje? ✨',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for Gemini
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await generateChatResponse(input, history, settings.systemPrompt);
    
    const isTransfer = responseText.includes(settings.transferKeyword);
    const cleanText = responseText.replace(settings.transferKeyword, '').trim();

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: cleanText || "Um momento, estou transferindo você para um de nossos atendentes humanos... 👩‍💻",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);

    if (isTransfer) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 2).toString(),
          role: 'model',
          text: "⚠️ [SISTEMA]: Esta conversa foi marcada para transferência. Um atendente humano foi notificado.",
          timestamp: new Date()
        }]);
      }, 1000);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-[#075E54] p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/20 overflow-hidden border-2 border-white/30">
            <img src="https://picsum.photos/seed/doctor/100/100" alt="Dra Camila" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Dra Camila</h3>
            <p className="text-xs text-emerald-100 flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-5 opacity-80">
          <Video size={20} className="cursor-pointer hover:opacity-100" />
          <Phone size={20} className="cursor-pointer hover:opacity-100" />
          <MoreVertical size={20} className="cursor-pointer hover:opacity-100" />
        </div>
      </div>

      {/* Chat Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#E5DDD5] bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] p-3 rounded-2xl shadow-sm relative ${
                  msg.role === 'user' 
                    ? 'bg-[#DCF8C6] text-slate-800 rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <p className="text-[10px] text-slate-400 text-right mt-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                
                {/* Tail */}
                <div className={`absolute top-0 w-3 h-3 ${
                  msg.role === 'user' 
                    ? '-right-2 bg-[#DCF8C6] [clip-path:polygon(0_0,0_100%,100%_0)]' 
                    : '-left-2 bg-white [clip-path:polygon(100%_0,100%_100%,0_0)]'
                }`} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="p-3 bg-[#F0F2F5] flex items-center gap-3">
        <div className="flex items-center gap-4 px-2 text-slate-500">
          <Smile size={24} className="cursor-pointer hover:text-slate-700" />
          <Paperclip size={24} className="cursor-pointer hover:text-slate-700" />
        </div>
        <div className="flex-1 bg-white rounded-xl px-4 py-2 border border-slate-200">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Digite uma mensagem" 
            className="w-full bg-transparent border-none outline-none text-sm text-slate-700"
          />
        </div>
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md transition-all ${
            input.trim() && !isLoading ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-400'
          }`}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
