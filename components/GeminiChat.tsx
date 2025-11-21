import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, Bot, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, RequestStatus } from '../types';
import { GenerateContentResponse } from '@google/genai';

const SUGGESTED_QUESTIONS = [
  "What courses are offered?",
  "How to take admission?",
  "Is there a hostel facility?",
  "Tell me about placements"
];

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Namaste! I am the AI Assistant of GEC Sheikhpura. Ask me anything about the college, admissions, or facilities.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<RequestStatus>(RequestStatus.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input.trim();
    if (!textToSend || status === RequestStatus.LOADING) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend, timestamp: Date.now() }]);
    setStatus(RequestStatus.LOADING);

    try {
      const streamResponse = await sendMessageToGemini(textToSend);
      
      let fullText = "";
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: Date.now() }]);

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          setMessages(prev => {
            const newMessages = [...prev];
            const lastMsg = newMessages[newMessages.length - 1];
            if (lastMsg.role === 'model') {
               lastMsg.text = fullText;
            }
            return newMessages;
          });
        }
      }
      setStatus(RequestStatus.SUCCESS);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I am having trouble connecting to the server right now. Please try again later.', timestamp: Date.now() }]);
      setStatus(RequestStatus.ERROR);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center group ${isOpen ? 'bg-emerald-600 rotate-90' : 'bg-slate-800 hover:bg-slate-900'}`}
      >
        {isOpen ? (
          <X className="text-white w-6 h-6" />
        ) : (
          <>
            <MessageSquare className="text-white w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </>
        )}
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-24 right-4 md:right-6 z-40 w-[90vw] md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none translate-y-10'}`} style={{ maxHeight: '600px', height: '70vh' }}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-emerald-900 p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-3 text-white">
            <div className="bg-white/10 p-2 rounded-full border border-white/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base">GEC Assistant</h3>
              <p className="text-[11px] text-emerald-200 flex items-center">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5"></span>
                Online
              </p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0 border border-emerald-200">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="AI" className="w-5 h-5 opacity-80" />
                </div>
              )}
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-slate-800 text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {status === RequestStatus.LOADING && (
             <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-2 flex-shrink-0 border border-emerald-200">
                   <Bot className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
                </div>
             </div>
          )}
          
          {/* Suggested Questions Chips */}
          {messages.length === 1 && status === RequestStatus.IDLE && (
            <div className="mt-4">
              <p className="text-xs text-slate-500 mb-2 font-medium ml-1">Ask about:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(q)}
                    className="text-xs bg-white border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-full hover:bg-emerald-50 transition-colors flex items-center"
                  >
                    <Sparkles className="w-3 h-3 mr-1 text-emerald-500" />
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-slate-100">
          <div className="flex items-center bg-slate-100 rounded-full px-2 py-1 focus-within:ring-2 focus-within:ring-emerald-500/50 transition-all border border-slate-200">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your query here..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-3 py-2.5 outline-none text-slate-700 placeholder:text-slate-400"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || status === RequestStatus.LOADING}
              className={`p-2 rounded-full transition-all transform hover:scale-105 ${input.trim() ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-400'}`}
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-2 font-medium">
            AI Assistant for GEC Sheikhpura
          </p>
        </div>
      </div>
    </>
  );
};

export default GeminiChat;