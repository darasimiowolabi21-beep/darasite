import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, Play, X, User, CheckCircle2, Volume2, Pause } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [activeStory, setActiveStory] = useState<Testimonial | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mockProgress, setMockProgress] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSentence, setCurrentSentence] = useState('');

  // Handle Speech synthesis (text-to-speech)
  useEffect(() => {
    if (!activeStory) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
      setCurrentSentence('');
      return;
    }

    if (!isPlaying) {
      window.speechSynthesis?.pause();
      setIsSpeaking(false);
      return;
    }

    // If already paused, resume it
    if (window.speechSynthesis?.paused) {
      window.speechSynthesis?.resume();
      setIsSpeaking(true);
      return;
    }

    // Otherwise create new utterance
    window.speechSynthesis?.cancel();

    // Custom intro for immersive feedback
    const introduction = `Hi, I am ${activeStory.name}, ${activeStory.role} at ${activeStory.company}. Here is my review: ${activeStory.review}`;
    const utterance = new SpeechSynthesisUtterance(introduction);

    // Pick a high-quality voice
    const voices = window.speechSynthesis?.getVoices() || [];
    let selectedVoice = null;

    if (activeStory.id === 'test-1' || activeStory.id === 'test-3') {
      // Sarah Jenkins or Anita K. -> Female voice search
      selectedVoice = voices.find(v => 
        v.name.toLowerCase().includes('female') || 
        v.name.toLowerCase().includes('google us english') || 
        v.name.toLowerCase().includes('zira') || 
        v.name.toLowerCase().includes('samantha') || 
        v.name.toLowerCase().includes('karen') ||
        v.name.toLowerCase().includes('moira')
      );
    } else {
      // Marcus Thorne -> Male voice search
      selectedVoice = voices.find(v => 
        v.name.toLowerCase().includes('male') || 
        v.name.toLowerCase().includes('david') || 
        v.name.toLowerCase().includes('google uk english male') || 
        v.name.toLowerCase().includes('daniel') ||
        v.name.toLowerCase().includes('microsoft')
      );
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Adjust parameters for premium feel
    utterance.pitch = activeStory.id === 'test-1' ? 1.15 : activeStory.id === 'test-2' ? 0.95 : 1.05;
    utterance.rate = 0.92; // slightly slower for better comprehensibility

    // Sync subtitles word by word
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const remainingText = introduction.substring(event.charIndex);
        const words = remainingText.split(' ');
        const segment = words.slice(0, 5).join(' ');
        setCurrentSentence(segment);
      }
    };

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPlaying(false);
      setCurrentSentence('Thank you for listening!');
      setMockProgress(100);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPlaying(false);
    };

    setIsSpeaking(true);
    window.speechSynthesis?.speak(utterance);

    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [activeStory, isPlaying]);

  // Smooth mock progress updates while speech plays
  useEffect(() => {
    let interval: any;
    if (activeStory && isPlaying && isSpeaking) {
      interval = setInterval(() => {
        setMockProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 250);
    }
    return () => clearInterval(interval);
  }, [activeStory, isPlaying, isSpeaking]);

  const handleOpenStory = (t: Testimonial) => {
    setMockProgress(0);
    setIsPlaying(true);
    setActiveStory(t);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }).map((_, i) => (
      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
    ));
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Social Proof
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Endorsements From Top Founders
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Read what corporate product directors, CEOs, and startups say about working with Darasimi.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div className="space-y-6">
                {/* Stars and Quote Graphic */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-1">
                    {renderStars(t.rating)}
                  </div>
                  <Quote className="w-8 h-8 text-violet-100 dark:text-slate-800" />
                </div>

                {/* Review Message */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic font-light">
                  "{t.review}"
                </p>
              </div>

              {/* Client Info with optional Success Video trigger */}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-6 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-display font-semibold text-sm text-slate-950 dark:text-white">
                      {t.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none mt-1">
                      {t.role}, <span className="font-medium text-slate-700 dark:text-slate-300">{t.company}</span>
                    </p>
                  </div>
                </div>

                {/* Simulated Success Video and TTS Voice Trigger */}
                <div className="flex items-center gap-2">
                  <button
                    id={`btn-testimonial-speak-${t.id}`}
                    onClick={() => handleOpenStory(t)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider bg-violet-600/10 hover:bg-violet-600 text-violet-600 hover:text-white dark:bg-violet-500/10 dark:hover:bg-violet-500 dark:text-violet-400 dark:hover:text-white transition-all shadow-sm cursor-pointer"
                    title={`Speak ${t.name}'s testimonial`}
                  >
                    <Volume2 className="w-3.5 h-3.5 animate-bounce" />
                    <span>Speak</span>
                  </button>
                  <button
                    id={`btn-testimonial-video-${t.id}`}
                    onClick={() => handleOpenStory(t)}
                    className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-950 dark:hover:bg-slate-800 dark:text-slate-300 transition-all cursor-pointer"
                    aria-label="Watch video success testimonial"
                    title="Watch Video Review"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Interactive Video Testimonial Modal */}
        <AnimatePresence>
          {activeStory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                id="testimonial-video-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveStory(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              {/* Player Modal */}
              <motion.div
                id="testimonial-video-player"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-xl bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between"
              >
                {/* Simulated Video Feed Area */}
                <div className="relative aspect-video bg-slate-900 flex items-center justify-center p-6 text-center overflow-hidden">
                  {/* Backdrop mock overlay */}
                  <img
                    src={activeStory.image}
                    alt={activeStory.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm scale-110"
                    referrerPolicy="no-referrer"
                  />

                  {/* Visual simulated player items */}
                  <div className="relative z-10 space-y-4 w-full px-4">
                    {/* Live Equalizer graphic */}
                    {isSpeaking && isPlaying ? (
                      <div className="flex items-center justify-center gap-1.5 h-12 mb-2">
                        <motion.div animate={{ height: [12, 36, 12] }} transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }} className="w-1 bg-violet-500 rounded-full" />
                        <motion.div animate={{ height: [16, 44, 16] }} transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut', delay: 0.15 }} className="w-1 bg-violet-400 rounded-full" />
                        <motion.div animate={{ height: [24, 52, 24] }} transition={{ repeat: Infinity, duration: 0.5, ease: 'easeInOut', delay: 0.3 }} className="w-1 bg-indigo-500 rounded-full" />
                        <motion.div animate={{ height: [16, 44, 16] }} transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut', delay: 0.15 }} className="w-1 bg-violet-400 rounded-full" />
                        <motion.div animate={{ height: [12, 36, 12] }} transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut', delay: 0.45 }} className="w-1 bg-violet-500 rounded-full" />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        className="w-14 h-14 rounded-full bg-violet-600 hover:bg-violet-700 flex items-center justify-center mx-auto text-white shadow-lg transition-transform hover:scale-105"
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </button>
                    )}

                    <div className="text-white">
                      <p className="font-display font-bold text-lg">{activeStory.name}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">{activeStory.role} @ {activeStory.company}</p>
                      
                      {/* Subtitle prompt */}
                      <div className="mt-4 min-h-[44px] flex items-center justify-center px-4">
                        <motion.p 
                          key={currentSentence}
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-violet-200 font-medium leading-relaxed italic bg-black/50 px-4 py-2 rounded-2xl border border-white/5 max-w-sm shadow-md"
                        >
                          {currentSentence || `"${activeStory.review}"`}
                        </motion.p>
                      </div>
                    </div>
                  </div>

                  {/* Header overlay */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-20">
                    <span className="text-[9px] bg-violet-600 text-white font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                      SPEECH FEED
                    </span>
                    <button
                      id="btn-close-video-player"
                      onClick={() => setActiveStory(null)}
                      className="p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Custom Video Controls Panel */}
                <div className="bg-slate-900 p-5 space-y-3 relative z-10">
                  {/* Progress track */}
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden flex cursor-pointer" onClick={() => setMockProgress(prev => (prev + 15) % 100)}>
                      <div className="h-full bg-violet-500 rounded-full" style={{ width: `${mockProgress}%` }} />
                    </div>
                    <div className="flex justify-between font-mono text-[9px] text-slate-500">
                      <span>0:32</span>
                      <span>1:24</span>
                    </div>
                  </div>

                  {/* Control Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        id="btn-toggle-video-playback"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-1 text-white hover:text-violet-400 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>
                      <Volume2 className="w-4 h-4 text-slate-400" />
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{activeStory.company}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
