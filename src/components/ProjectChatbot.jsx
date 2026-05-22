import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { api } from '../api/client';

export default function ProjectChatbot({ projectId, projectTitle }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hello! I'm the designated assistant for **${projectTitle}**. Ask me about the architecture, codebase, or design decisions.` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // 1. Point this ref directly to the scrollable message container div
  const chatContainerRef = useRef(null);

  // 2. Custom isolated scroll logic that won't bleed into the main window page
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = { role: 'user', content: input };
    const currentHistory = [...messages];
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const payload = {
        id: projectId,
        input: userMessage.content,
        history: currentHistory
      };
      const res = await api.projectChatbot(payload);
      
      const aiResponse = res.data || "No response received.";
      
      // Simulated streaming effect
      let currentText = '';
      const words = aiResponse.split(' ');
      
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      
      for (let i = 0; i < words.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 30));
        currentText += words[i] + ' ';
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = currentText;
          return newMessages;
        });
      }

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: `Hello! I'm the designated assistant for **${projectTitle}**. Ask me about the architecture, codebase, or design decisions.`,
      },
    ]);
    setInput('');
    setIsLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="glass-panel flex flex-col h-[600px] border-blue-500/20 bg-slate-950/40 rounded-2xl overflow-hidden backdrop-blur-md">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-blue-900/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Terminal size={20} className="text-blue-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">Project Assistant</h3>
            <p className="text-xs text-blue-500 font-mono">Scoped to #{projectId}</p>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          onClick={resetChat}
          className="text-gray-400 hover:text-blue-400 p-2 hover:bg-white/10 rounded-lg transition-colors"
          title="New Chat"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Messages (Added ref={chatContainerRef} here) */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] rounded-2xl px-4 py-3 text-sm prose prose-invert prose-blue max-w-none
              ${msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-sm font-medium' 
                : 'bg-white/5 text-gray-200 border border-white/10 rounded-bl-sm leading-relaxed'
              }
            `}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 text-gray-400 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10 bg-black/40">
        <div className="relative flex items-end bg-black border border-white/20 rounded-xl focus-within:border-blue-500 transition-colors">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about this project... (Shift+Enter for newline)"
            className="w-full bg-transparent text-white placeholder-gray-500 p-3 pr-12 max-h-32 min-h-[44px] resize-none focus:outline-none text-sm"
            rows={1}
            disabled={isLoading}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 bottom-2 p-2 text-blue-500 hover:text-blue-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}