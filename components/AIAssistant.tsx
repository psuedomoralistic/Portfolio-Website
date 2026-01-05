
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { RESUME_DATA } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMessage = query;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuery('');
    setLoading(true);

    try {
      const prompt = `
        You are an AI assistant for Jen-Chuan (JC) Cheng, an IT Project Manager.
        Your goal is to answer questions for potential employers based on his resume data.
        Be professional, concise, and highlight his strengths in CRM, analytics, and project management.

        RESUME DATA:
        ${JSON.stringify(RESUME_DATA, null, 2)}

        USER QUESTION:
        ${userMessage}
        
        Answer professionally in the first person (as if you are his assistant) or provide data points directly.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const answer = response.text || "I'm sorry, I couldn't generate a response. Please contact JC directly at chengjenchuan@gmail.com.";
      setMessages(prev => [...prev, { role: 'assistant', text: answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Error connecting to the AI service. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen ? (
        <div className="bg-white border border-black w-80 md:w-96 h-[450px] shadow-2xl flex flex-col fade-in">
          <div className="p-4 border-b border-black flex justify-between items-center bg-black text-white">
            <span className="text-xs font-bold tracking-widest uppercase">JC's AI Assistant</span>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="text-xs text-gray-500 italic">Ask me about JC's experience with API integrations, CRM, or his projects at L'Oréal.</div>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-block p-3 text-sm border ${msg.role === 'user' ? 'bg-gray-100 border-gray-200' : 'bg-white border-black'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs animate-pulse">AI is thinking...</div>}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleAsk} className="p-4 border-t border-black bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 text-sm border-b border-black focus:outline-none focus:border-gray-500 py-1"
              />
              <button type="submit" className="bg-black text-white text-xs px-3 py-2 hover:bg-gray-800 transition-colors">
                ASK
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-black text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
          </svg>
        </button>
      )}
    </div>
  );
};
