import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code, Cpu, Smartphone, Palette, ShieldCheck, Mail } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const words = [
    'Web Developer',
    'UI/UX Designer',
    'App Developer',
    'Brand Designer',
    'Tech Consultant'
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Premium Background Mesh Gradients */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-50 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-violet-400 to-indigo-300 dark:from-violet-900/40 dark:to-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-fuchsia-300 to-violet-400 dark:from-fuchsia-950/20 dark:to-violet-950/30 blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side: Info & Headline */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
              Available for New Projects Globally
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Building Premium <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 dark:from-violet-400 dark:via-indigo-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
                Websites, Apps
              </span> <br />
              &amp; Experiences That Stand Out.
            </h1>

            {/* Dynamic Typing Subtitle */}
            <div className="h-10 flex items-center justify-center lg:justify-start">
              <p className="font-mono text-lg font-medium text-slate-500 dark:text-slate-400">
                Specializing in{' '}
                <span className="text-violet-600 dark:text-violet-400 font-semibold border-r-2 border-violet-600 dark:border-violet-400 pr-1 animate-pulse">
                  {currentText}
                </span>
              </p>
            </div>

            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-400 font-sans font-light leading-relaxed">
              I’m <span className="font-semibold text-slate-900 dark:text-white">Darasimi</span> — Web Developer, App Developer, ICT Specialist, Graphic Designer, and Digital Innovator.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              id="cta-view-work"
              href="#portfolio"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 group shadow-lg shadow-slate-900/10 dark:shadow-none"
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              id="cta-hire-me"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto border border-slate-300 dark:border-slate-800 hover:border-slate-950 dark:hover:border-white font-semibold text-slate-800 dark:text-slate-200 px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Hire Me
            </button>

            <button
              id="cta-lets-talk"
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-violet-600/10 hover:bg-violet-600/15 dark:bg-violet-400/10 dark:hover:bg-violet-400/20 text-violet-700 dark:text-violet-300 font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2"
            >
              Let’s Talk
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Animated Portrait / Mesh card */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[400px] md:h-[400px]">
            {/* Outer Decorative Spinning Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-300 dark:border-slate-800 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-slate-200 dark:border-slate-900 animate-[spin_20s_linear_infinite_reverse] pointer-events-none" />

            {/* Floating Decorative Skill Orbs with Lucide Icons */}
            <div className="absolute top-2 left-6 bg-white dark:bg-slate-900 p-2.5 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 animate-bounce">
              <Code className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="absolute bottom-8 right-0 bg-white dark:bg-slate-900 p-2.5 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 animate-pulse">
              <Cpu className="w-5 h-5 text-violet-500" />
            </div>
            <div className="absolute top-[40%] right-[-10px] bg-white dark:bg-slate-900 p-2.5 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 animate-bounce delay-300">
              <Smartphone className="w-5 h-5 text-fuchsia-500" />
            </div>
            <div className="absolute bottom-10 left-[-15px] bg-white dark:bg-slate-900 p-2.5 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 animate-pulse delay-500">
              <Palette className="w-5 h-5 text-amber-500" />
            </div>

            {/* Inner Premium Avatar Card (Glassmorphic design) */}
            <div className="absolute inset-8 rounded-full overflow-hidden bg-gradient-to-b from-violet-600/20 via-indigo-500/10 to-transparent p-1.5 backdrop-blur-md border border-white/20 dark:border-slate-800/60 shadow-xl flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900/5 dark:bg-slate-900/80 relative flex flex-col items-center justify-center p-6 text-center">
                {/* Visual Representation of Darasimi - Sleek Tech Graphics */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-4 animate-pulse">
                  <ShieldCheck className="w-12 h-12 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white leading-none">Darasimi</h3>
                <p className="text-xs text-violet-600 dark:text-violet-400 font-medium mt-1">Digital Innovator</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 max-w-[180px] leading-tight">
                  Crafting premium software ecosystems & aesthetic digital identities.
                </p>

                {/* Micro Tech Data Line */}
                <div className="mt-4 font-mono text-[9px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-full border border-slate-200/50 dark:border-slate-800/40">
                  SYSTEM STATUS: ACTIVE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
