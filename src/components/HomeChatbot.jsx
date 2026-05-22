import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2, RotateCcw, Calendar, Clock, Building2, Phone, Mail } from 'lucide-react';
import { api } from '../api/client';

function RobotLogo({ size = 24 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      className="text-blue-400"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
      <rect x="5" y="6" width="14" height="12" rx="3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="9" width="8" height="4" rx="1" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
      <line x1="9" y1="11" x2="15" y2="11" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="11" r="1" fill="#fff" />
      <path d="M12 6V3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="3" r="1" fill="currentColor" />
    </svg>
  );
}

export default function HomeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('CHAT_MODE'); 
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am the AssistantGPT. Ask me anything, or type "meeting" to schedule a call.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Added state to track if a conversation has actively started
  const [hasStartedChat, setHasStartedChat] = useState(false);

  const [quickReplies, setQuickReplies] = useState([
    { label: '📅 Schedule a call', value: 'meeting' },
    { label: '👨‍💻 About Hamza', value: 'Tell me about Hamza' }
  ]);
  
  const [formData, setFormData] = useState({ date: '', time: '', organization: '', contact: '', email: '' });
  const [formError, setFormError] = useState('');

  // Compact Segmented Selector View States
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [timeTab, setTimeTab] = useState('hour'); 
  const [selectedHour, setSelectedHour] = useState('09');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');

  const messagesEndRef = useRef(null);
  const dateInputRef = useRef(null);

  const hours = ['01','02','03','04','05','06','07','08','09','10','11','12'];
  const minutes = ['00','15','30','45'];

  useEffect(() => {
    if (mode === 'MEETING_FORM_MODE') {
      setFormData(prev => ({ ...prev, time: `${selectedHour}:${selectedMinute} ${selectedPeriod}` }));
    }
  }, [selectedHour, selectedMinute, selectedPeriod, mode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, mode, quickReplies]);

  useEffect(() => {
    const handleOpenMeeting = () => {
      setIsOpen(true);
      setMode('MEETING_FORM_MODE');
    };
    window.addEventListener('open-meeting-form', handleOpenMeeting);
    return () => window.removeEventListener('open-meeting-form', handleOpenMeeting);
  }, []);

  const resetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Hello! I am the AssistantGPT. Ask me anything, or type "meeting" to schedule a call.',
      },
    ]);

    setInput('');
    setIsLoading(false);
    setMode('CHAT_MODE');
    setShowTimeDropdown(false);
    setHasStartedChat(false); // Reset tracking flag on fresh clear
    
    setQuickReplies([
      { label: '📅 Schedule a call', value: 'meeting' },
      { label: '👨‍💻 About Hamza', value: 'Tell me about Hamza' }
    ]);

    formData({ date: '', time: '', organization: '', contact: '', email: '' });
    setSelectedHour('09');
    setSelectedMinute('00');
    setSelectedPeriod('AM');
    setTimeTab('hour');
    setFormError('');
  };

  const executeMessageSend = async (messageText) => {
    if (isLoading || mode !== 'CHAT_MODE') return;

    // Set tracking flag to true immediately to permanently hide initial suggestion tags
    setHasStartedChat(true);

    const userMessage = { role: 'user', content: messageText };
    const currentHistory = [...messages];
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
      const payload = {
        input: userMessage.content,
        history: currentHistory,
        is_filled: "False"
      };
      
      const res = await api.homeChatbot(payload);
      const aiResponse = res.data.response || "No response received.";
      
      // Turn off overall loading UI block before we start typing
      setIsLoading(false);

      // Create a fresh assistant bubble entry with empty text contents
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      // Loop over response character-by-character with custom latency
      let currentText = '';
      for (let i = 0; i < aiResponse.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 4)); // Adjust delay per character here
        currentText += aiResponse[i];
        
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = currentText;
          return updated;
        });
      }

      if (res.data.is_meeting === "True") {
        setTimeout(() => setMode('MEETING_FORM_MODE'), 1000);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: "An error occurred connecting to the backend. Please try again." }]);
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    executeMessageSend(input.trim());
    setInput('');
  };

  const handleQuickReplyClick = (value) => {
    setQuickReplies([]); 
    executeMessageSend(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.date || !formData.time) {
      setFormError('Date, Time, and Email are required.');
      return;
    }
    setFormError('');
    setMode('SUBMIT_LOADING_MODE');

    try {
      const payload = {
        is_filled: "True",
        history: messages,
        input: "",
        form: formData
      };
      
      const res = await api.homeChatbot(payload);
      const formResponse = res.data || 'Thank you for filling the form. Hamza will reach you shortly.';
      
      setFormData({ date: '', time: '', organization: '', contact: '', email: '' });
      setMode('CHAT_MODE');

      // Add typewriter animation for form completion response as well
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      let currentText = '';
      for (let i = 0; i < formResponse.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 4));
        currentText += formResponse[i];
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].content = currentText;
          return updated;
        });
      }

    } catch (err) {
      setFormError('Failed to submit form. Please try again.');
      setMode('MEETING_FORM_MODE');
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-blue-500/30 animate-ping [animation-duration:3s]" />
          <div className="absolute inset-0 rounded-full bg-blue-400/20 animate-ping [animation-duration:2s] [animation-delay:0.5s]" />
          <div className="absolute -inset-3 rounded-full border border-blue-500/10 animate-pulse" />

          <button 
            onClick={() => setIsOpen(true)}
            className="relative p-4 bg-slate-950 hover:bg-black text-white rounded-full shadow-[0_0_30px_rgba(59,130,246,0.5)] border-2 border-blue-500/60 transition-all transform hover:scale-110 flex items-center justify-center group z-10"
          >
            <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>

            <RobotLogo size={40} />

            <span className="absolute right-full mr-5 bg-slate-950/90 border border-blue-500/30 text-blue-400 px-3 py-1.5 rounded-md text-xs font-mono tracking-widest opacity-0 group-hover:opacity-100 pointer-events-none transition-all shadow-xl whitespace-nowrap translate-x-2 group-hover:translate-x-0">
              <span className="text-white font-sans font-bold">Chat with</span> AI AGENT
            </span>
          </button>
        </div>
      )}

      <div className={`
        fixed z-50 transition-all duration-300 ease-in-out flex flex-col bg-dark/95 backdrop-blur-xl
        ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}
        inset-0 w-full h-full border-0 md:inset-auto md:w-[400px] md:h-[650px] md:bottom-6 md:right-6 md:border border-white/10 shadow-2xl md:rounded-2xl
      `}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/50 md:rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-slate-950 p-2 rounded-xl border border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.2)] relative">
              <span className="absolute -top-0.5 -right-0.5 flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <RobotLogo size={20} />
            </div>
            <div>
              <h3 className="text-white font-semibold leading-tight tracking-wider text-sm font-mono">ASSISTANTGPT</h3>
              <p className="text-blue-400/80 text-[10px] font-mono uppercase tracking-widest animate-pulse">ACTIVE</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetChat}
              className="text-gray-400 hover:text-blue-400 p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="New Chat"
            >
              <RotateCcw size={18} />
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`
                max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap
                ${msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-br-sm font-medium' 
                  : 'bg-white/10 text-gray-200 border border-white/5 rounded-bl-sm leading-relaxed'
                }
              `}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && mode === 'CHAT_MODE' && (
            <div className="flex justify-start">
              <div className="bg-white/10 text-gray-400 border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}

          {/* Fixed Condition: Only show buttons if chat hasn't active started yet */}
          {mode === 'CHAT_MODE' && !hasStartedChat && quickReplies.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 justify-start animate-fade-in">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReplyClick(reply.value)}
                  disabled={isLoading}
                  className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:border-blue-500/50 px-3 py-2 rounded-xl text-xs font-medium tracking-wide transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {reply.label}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area / Form Injection */}
        <div className="p-4 border-t border-white/10 bg-black/50 md:rounded-b-2xl">
          {mode === 'CHAT_MODE' && (
            <div className="relative flex items-end bg-white/5 border border-white/10 rounded-xl focus-within:border-blue-500/50 transition-colors">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything... (Shift+Enter for newline)"
                className="w-full bg-transparent text-white placeholder-gray-500 p-3 pr-12 max-h-32 min-h-[44px] resize-none focus:outline-none text-sm"
                rows={1}
                disabled={isLoading}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 bottom-2 p-2 text-blue-500 hover:text-blue-400 disabled:text-gray-600 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          )}

          {mode === 'MEETING_FORM_MODE' && (
            <div className="bg-white/5 p-4 rounded-xl border border-blue-500/30 animate-slide-up max-h-[420px] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-white font-semibold text-sm tracking-wide uppercase font-mono text-blue-400">
                  Schedule Meeting
                </h4>
                <button 
                  onClick={() => { setMode('CHAT_MODE'); setShowTimeDropdown(false); }}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1 bg-white/5 px-2 py-1 rounded transition-colors"
                >
                  <X size={14} /> Cancel
                </button>
              </div>
              <form onSubmit={submitForm} className="space-y-3.5">
                
                <div className="grid grid-cols-2 gap-2.5">
                  <div 
                    onClick={() => { dateInputRef.current?.showPicker(); setShowTimeDropdown(false); }} 
                    className="relative flex items-center gap-2.5 bg-black/40 border border-white/10 rounded-xl p-2.5 text-sm cursor-pointer hover:border-blue-500/60 transition-all text-gray-300 focus-within:border-blue-500"
                  >
                    <Calendar size={16} className="text-blue-400 shrink-0" />
                    <span className="truncate select-none text-xs">
                      {formData.date ? formData.date : "Select Date *"}
                    </span>
                    <input 
                      ref={dateInputRef}
                      type="date" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer pointer-events-auto"
                      value={formData.date} 
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>

                  <div>
                    <div 
                      onClick={() => setShowTimeDropdown(!showTimeDropdown)} 
                      className={`flex items-center gap-2.5 bg-black/40 border ${showTimeDropdown ? 'border-blue-500' : 'border-white/10'} rounded-xl p-2.5 text-sm cursor-pointer hover:border-blue-500/60 transition-all text-gray-300`}
                    >
                      <Clock size={16} className="text-blue-400 shrink-0" />
                      <span className="truncate select-none text-xs">
                        {formData.time ? formData.time : "Select Time *"}
                      </span>
                    </div>
                  </div>
                </div>

                {showTimeDropdown && (
                  <div className="bg-slate-950 border border-blue-500/30 rounded-xl p-3 space-y-3 animate-fade-in">
                    <div className="flex border-b border-white/10 pb-1.5">
                      <button 
                        type="button" onClick={() => setTimeTab('hour')}
                        className={`flex-1 text-center pb-1 text-xs font-medium tracking-wide border-b-2 transition-all ${timeTab === 'hour' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-gray-500'}`}
                      >
                        Hour ({selectedHour})
                      </button>
                      <button 
                        type="button" onClick={() => setTimeTab('minute')}
                        className={`flex-1 text-center pb-1 text-xs font-medium tracking-wide border-b-2 transition-all ${timeTab === 'minute' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-gray-500'}`}
                      >
                        Minute ({selectedMinute})
                      </button>
                      <button 
                        type="button" onClick={() => setTimeTab('period')}
                        className={`flex-1 text-center pb-1 text-xs font-medium tracking-wide border-b-2 transition-all ${timeTab === 'period' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-gray-500'}`}
                      >
                        AM/PM ({selectedPeriod})
                      </button>
                    </div>

                    <div className="min-h-[70px] flex items-center justify-center">
                      {timeTab === 'hour' && (
                        <div className="grid grid-cols-6 gap-1.5 w-full">
                          {hours.map(h => (
                            <button
                              key={h} type="button" onClick={() => { setSelectedHour(h); setTimeTab('minute'); }}
                              className={`text-xs py-1.5 rounded text-center transition-all ${selectedHour === h ? 'bg-blue-600 text-white font-bold scale-105' : 'text-gray-400 hover:bg-white/5'}`}
                            >
                              {h}
                            </button>
                          ))}
                        </div>
                      )}

                      {timeTab === 'minute' && (
                        <div className="grid grid-cols-4 gap-2 w-full">
                          {minutes.map(m => (
                            <button
                              key={m} type="button" onClick={() => { setSelectedMinute(m); setTimeTab('period'); }}
                              className={`text-xs py-2 rounded text-center transition-all ${selectedMinute === m ? 'bg-blue-600 text-white font-bold scale-105' : 'text-gray-400 hover:bg-white/5'}`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      )}

                      {timeTab === 'period' && (
                        <div className="grid grid-cols-2 gap-4 w-full px-4">
                          {['AM', 'PM'].map(p => (
                            <button
                              key={p} type="button" onClick={() => { setSelectedPeriod(p); setShowTimeDropdown(false); }}
                              className={`text-sm py-2.5 rounded-xl font-semibold text-center transition-all ${selectedPeriod === p ? 'bg-blue-600 text-white shadow-md' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="relative flex items-center bg-black/40 border border-white/10 rounded-xl focus-within:border-blue-500 transition-colors">
                  <span className="pl-3 text-gray-500"><Building2 size={16} /></span>
                  <input 
                    type="text" 
                    placeholder="Organization" 
                    className="w-full bg-transparent p-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                    value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})}
                  />
                </div>

                <div className="relative flex items-center bg-black/40 border border-white/10 rounded-xl focus-within:border-blue-500 transition-colors">
                  <span className="pl-3 text-gray-500"><Phone size={16} /></span>
                  <input 
                    type="text" 
                    placeholder="Contact Number" 
                    className="w-full bg-transparent p-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                    value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})}
                  />
                </div>

                <div className="relative flex items-center bg-black/40 border border-white/10 rounded-xl focus-within:border-blue-500 transition-colors">
                  <span className="pl-3 text-gray-500"><Mail size={16} /></span>
                  <input 
                    type="email" 
                    placeholder="Email Address *" 
                    className="w-full bg-transparent p-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                {formError && <p className="text-red-400 text-xs font-medium pl-1 font-mono">{formError}</p>}
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-xl text-sm transition-all shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.4)]">
                  Submit Request
                </button>
              </form>
            </div>
          )}

          {mode === 'SUBMIT_LOADING_MODE' && (
            <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-xl border border-blue-500/30">
              <Loader2 className="animate-spin text-blue-500 mb-2" size={24} />
              <p className="text-blue-400 text-sm font-medium animate-pulse">Scheduling meeting...</p>
            </div>
          )}
        </div>

      </div>
    </>
  );
}