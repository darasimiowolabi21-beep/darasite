import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import AiInnovation from './components/AiInnovation';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Booking from './components/Booking';
import Contact from './components/Contact';
import AiChatbot from './components/AiChatbot';
import CursorEffect from './components/CursorEffect';
import { ArrowUp, Github, Linkedin, Instagram, Mail, CheckCircle, ShieldCheck } from 'lucide-react';

export default function App() {
  // Use light-mode by default as requested (activate the brightness)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme-preference');
    if (saved) return saved === 'dark';
    return false; // default to bright light premium theme
  });

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('General Consultation');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync class name on documentElement and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme-preference', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme-preference', 'light');
    }
  }, [darkMode]);

  // Monitor scroll height to show Back-To-Top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenBooking = (topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    } else {
      setSelectedTopic('General Consultation');
    }
    setBookingOpen(true);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 antialiased selection:bg-violet-500 selection:text-white">
      {/* Interactive premium custom cursor trail follower */}
      <CursorEffect />

      {/* Header & Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Hero Section */}
      <Hero onOpenBooking={() => handleOpenBooking()} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* About Me Section with Stats counters */}
        <About />

        {/* Services Showcase Section */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* Projects / Case Study Section with filters */}
        <Portfolio />

        {/* Dynamic Skill Bars Grouped Section */}
        <Skills />

        {/* Artificial Intelligence & Automation Showcase Section */}
        <AiInnovation />

        {/* Client Endorsements & Video player simulation */}
        <Testimonials />

        {/* Blogs & Technical Insights with reader drawer */}
        <Blog />

        {/* Contact Form & direct WhatsApp trigger channels */}
        <Contact />
      </main>

      {/* Global Booking Modal */}
      <Booking
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService={selectedTopic}
      />

      {/* Ask Darasimi AI Chatbot assistant drawer */}
      <AiChatbot onOpenBooking={handleOpenBooking} />

      {/* Elegant Premium Footer */}
      <footer id="portfolio-footer" className="bg-slate-950 border-t border-slate-900 text-slate-400 py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand column */}
            <div className="md:col-span-2 space-y-4">
              <a href="#" className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                <span>Darasimi</span>
                <span className="text-violet-500 font-extrabold text-3xl">.</span>
              </a>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                A multi-disciplinary ICT Specialist and Digital Innovator engineering premium enterprise web applications, native mobile systems, and context-aware artificial intelligence.
              </p>
              {/* Micro specs */}
              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-500" />
                <span>SECURE ARCHITECTURE COMPLIANT</span>
              </div>
            </div>

            {/* Navigation links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#about" className="hover:text-violet-400 transition-colors">About Me</a></li>
                <li><a href="#services" className="hover:text-violet-400 transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-violet-400 transition-colors">Portfolio</a></li>
                <li><a href="#blog" className="hover:text-violet-400 transition-colors">Blog Insights</a></li>
              </ul>
            </div>

            {/* Social channels */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Social Connections</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="mailto:bettyowolabi06@gmail.com" className="hover:text-violet-400 transition-colors flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    Email Inbox
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-violet-400 transition-colors flex items-center gap-1.5">
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider and copyright */}
          <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4">
            <p>&copy; {new Date().getFullYear()} Darasimi. All rights reserved. Crafted with absolute precision.</p>
            <div className="flex items-center gap-4">
              <span className="hover:text-slate-400 cursor-pointer">Privacy Statement</span>
              <span>&bull;</span>
              <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Smooth back to top indicator */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="btn-back-to-top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-white rounded-full shadow-lg border border-slate-200 dark:border-slate-800 hover:scale-105 transition-all"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
