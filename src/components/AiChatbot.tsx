import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, CheckCircle, AlertCircle, Bot, CornerDownLeft, Calendar, Mic, MicOff } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiChatbotProps {
  onOpenBooking?: (topic?: string) => void;
}

export default function AiChatbot({ onOpenBooking }: AiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      text: "Hi there! I am Darasimi's AI Representative. Ask me anything about his projects, skills, services, or how you can schedule a call with him!",
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  // Voice recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceError, setVoiceError] = useState('');
  const recognitionRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Voice recognition initial configuration
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsRecording(true);
        setRecordingSeconds(0);
        setVoiceError('');
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputText(transcript);
        }
      };

      rec.onerror = (event: any) => {
        console.warn('Speech recognition warning/error:', event.error);
        setIsRecording(false);
        if (event.error === 'not-allowed') {
          setVoiceError('Microphone permission denied. Please allow microphone access.');
        } else if (event.error === 'no-speech') {
          setVoiceError('No speech detected. Please speak into your microphone.');
        } else {
          setVoiceError(`Voice input error: ${event.error}`);
        }
        setTimeout(() => setVoiceError(''), 5000);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  // Timer interval for active recording representation
  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleRecording = () => {
    setVoiceError('');
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        try {
          setInputText(''); // Clear input text before we start listening so they get exactly what they say
          recognitionRef.current.start();
        } catch (e) {
          console.warn('Error starting speech recognition:', e);
          setVoiceError('Could not access microphone.');
          setTimeout(() => setVoiceError(''), 4000);
        }
      } else {
        setVoiceError('Voice typing is not supported on this browser.');
        setTimeout(() => setVoiceError(''), 4000);
      }
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsgText = inputText.trim();
    setInputText('');

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      text: userMsgText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      // Map previous chat context history (simple formats)
      const chatHistory = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsgText,
          history: chatHistory
        })
      });

      const data = await response.json();

      if (response.ok && data.reply) {
        const assistantMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          text: data.reply,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error || 'Invalid AI reply payload.');
      }
    } catch (err: any) {
      console.error('Chat routing error:', err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        text: 'I apologize, my neural link is experiencing minor lag. Please try submitting again or schedule a direct meeting above!',
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Circular Toggle Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="btn-chatbot-floating-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 bg-violet-600 hover:bg-violet-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105 group"
          aria-label="Ask Darasimi AI chatbot"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <X className="w-6 h-6" key="close-icon" />
            ) : (
              <div className="relative flex items-center justify-center" key="chat-icon">
                <MessageSquare className="w-6 h-6" />
                {/* Decorative pulse glow */}
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-emerald-400 border border-white animate-pulse" />
              </div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Slide-Up Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-drawer-container"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            className="fixed bottom-24 right-6 w-full max-w-[360px] sm:max-w-[400px] h-[500px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between z-40"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    Ask Darasimi AI
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Virtual Portfolio Assistant</p>
                </div>
              </div>

              <button
                id="btn-close-chatbot-header"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages List Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {messages.map((m) => {
                const isBookingSuggestion = m.sender === 'assistant' && (
                  m.text.toLowerCase().includes('schedule') ||
                  m.text.toLowerCase().includes('meeting') ||
                  m.text.toLowerCase().includes('book') ||
                  m.text.toLowerCase().includes('call') ||
                  m.text.toLowerCase().includes('appointment')
                );

                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs shadow-sm flex flex-col gap-1 ${
                        m.sender === 'user'
                          ? 'bg-violet-600 text-white rounded-br-none'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-bl-none'
                      }`}
                    >
                      <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                      <span className={`text-[9px] font-mono self-end ${m.sender === 'user' ? 'text-violet-200' : 'text-slate-400'}`}>
                        {m.timestamp}
                      </span>
                    </div>

                    {/* Interactive scheduling CTA inside the chatbot */}
                    {isBookingSuggestion && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 w-[85%] p-3.5 rounded-2xl bg-violet-600/5 dark:bg-violet-400/5 border border-violet-500/20 dark:border-violet-400/10 space-y-2.5"
                      >
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                          <Calendar className="w-4 h-4 text-violet-600 dark:text-violet-400 animate-pulse" />
                          <span>Direct Consultation Scheduler</span>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">
                          Choose your target timezone date &amp; available slot to lock in a call directly with Darasimi.
                        </p>
                        <button
                          type="button"
                          id={`btn-chatbot-inline-book-${m.id}`}
                          onClick={() => onOpenBooking?.('General Consultation')}
                          className="w-full py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-center text-[10px] font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow-violet-600/10"
                        >
                          Book Meeting Slot
                        </button>
                      </motion.div>
                    )}
                  </div>
                );
              })}

              {/* Typing indicators */}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-bl-none border border-slate-100 dark:border-slate-700 px-4 py-3 flex gap-1 items-center shadow-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions Panel */}
            <div className="px-3 py-2 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-100 dark:border-slate-800 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
              <button
                type="button"
                id="btn-quick-schedule-meeting"
                onClick={() => onOpenBooking?.('General Consultation')}
                className="px-3 py-1.5 rounded-full bg-violet-600/10 dark:bg-violet-400/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 font-bold text-[10px] shrink-0 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-500 dark:hover:text-white transition-all flex items-center gap-1.5"
              >
                📅 Schedule Call
              </button>
              <button
                type="button"
                id="btn-quick-services"
                onClick={() => {
                  setInputText('What professional services do you offer?');
                }}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 text-slate-600 dark:text-slate-300 font-semibold text-[10px] shrink-0 hover:border-slate-400 dark:hover:border-slate-500 transition-all"
              >
                💼 Services
              </button>
              <button
                type="button"
                id="btn-quick-projects"
                onClick={() => {
                  setInputText('Tell me about your signature projects.');
                }}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 text-slate-600 dark:text-slate-300 font-semibold text-[10px] shrink-0 hover:border-slate-400 dark:hover:border-slate-500 transition-all"
              >
                ✨ Case Studies
              </button>
            </div>

            {/* Voice Input Active Banner Overlay */}
            <AnimatePresence>
              {isRecording && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 py-2.5 bg-violet-600/10 dark:bg-violet-400/5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 shrink-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-semibold">
                      Listening... Speak now 0:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
                    </span>
                  </div>
                  
                  {/* Active equalizer animation */}
                  <div className="flex items-center gap-0.5 h-3">
                    <span className="w-0.5 h-2 bg-violet-500 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '0.6s' }} />
                    <span className="w-0.5 h-3.5 bg-violet-600 rounded-full animate-bounce" style={{ animationDelay: '150ms', animationDuration: '0.5s' }} />
                    <span className="w-0.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms', animationDuration: '0.7s' }} />
                    <span className="w-0.5 h-1 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '450ms', animationDuration: '0.4s' }} />
                  </div>
                </motion.div>
              )}

              {voiceError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 py-2 bg-rose-600/10 dark:bg-rose-500/5 border-t border-rose-100 dark:border-rose-900/30 flex items-center gap-2 shrink-0 text-rose-600 dark:text-rose-400 text-[10px]"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span className="font-semibold">{voiceError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input Action Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center gap-2 shrink-0">
              <button
                type="button"
                id="btn-chatbot-voice-record"
                onClick={toggleRecording}
                className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                  isRecording 
                    ? 'bg-rose-500 text-white animate-pulse' 
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                title={isRecording ? "Stop voice recording" : "Record voice input"}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={isRecording ? "Listening to voice input..." : "Ask me something about Darasimi..."}
                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500"
                disabled={loading}
              />
              <button
                type="submit"
                id="btn-chatbot-send-message"
                disabled={loading || !inputText.trim()}
                className="p-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white rounded-xl transition-all cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
