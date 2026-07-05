import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Download, Calendar, ArrowRight, CheckCircle } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'AI Solutions', href: '#ai-solutions' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bettyowolabi06@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <nav
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            id="nav-logo"
            href="#"
            className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white flex items-center gap-1.5"
          >
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Darasimi</span>
            <span className="text-violet-600 dark:text-violet-400 font-extrabold text-3xl leading-none">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`desktop-link-${link.name.toLowerCase()}`}
                    href={link.href}
                    className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 border-l border-slate-200 dark:border-slate-800 pl-6">
              {/* Theme Toggle */}
              <button
                id="btn-theme-toggle-desktop"
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-colors"
                aria-label="Toggle visual theme"
              >
                {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* View/Download Resume */}
              <button
                id="btn-resume-desktop"
                onClick={() => setShowResumeModal(true)}
                className="text-xs font-semibold uppercase tracking-wider px-4 py-2 border border-slate-200 dark:border-slate-800 hover:border-slate-950 dark:hover:border-white rounded-full text-slate-800 dark:text-slate-200 transition-all flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </button>

              {/* Schedule meeting CTA */}
              <button
                id="btn-schedule-desktop"
                onClick={onOpenBooking}
                className="bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all shadow-sm flex items-center gap-1.5 hover:shadow-violet-500/10"
              >
                <Calendar className="w-3.5 h-3.5" />
                Let's Talk
              </button>
            </div>
          </div>

          {/* Mobile Nav Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              id="btn-theme-toggle-mobile"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
              aria-label="Toggle theme mobile"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              id="btn-mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-800 dark:text-white"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                <ul className="space-y-3 font-medium text-slate-700 dark:text-slate-300">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        id={`mobile-link-${link.name.toLowerCase()}`}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="block py-2 text-lg hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <button
                    id="btn-resume-mobile"
                    onClick={() => {
                      setIsOpen(false);
                      setShowResumeModal(true);
                    }}
                    className="w-full justify-center px-4 py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200 font-semibold text-sm flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </button>

                  <button
                    id="btn-schedule-mobile"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full justify-center bg-violet-600 dark:bg-violet-500 text-white px-4 py-3 rounded-xl font-bold text-sm flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Premium Interactive Resume Viewer Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              id="resume-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResumeModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              id="resume-modal-card"
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Darasimi's Curriculum Vitae</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">ICT Specialist & Premium Software Engineer</p>
                </div>
                <button
                  id="btn-close-resume-modal"
                  onClick={() => setShowResumeModal(false)}
                  className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Document */}
              <div className="p-8 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                {/* Header Info */}
                <div className="border-b border-slate-100 dark:border-slate-800 pb-6 text-center md:text-left flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Darasimi</h1>
                    <p className="text-violet-600 dark:text-violet-400 font-semibold">Web Developer, App Developer & ICT Specialist</p>
                  </div>
                  <div className="text-xs md:text-right text-slate-500 dark:text-slate-400 space-y-1">
                    <p>bettyowolabi06@gmail.com</p>
                    <p>Lagos, Nigeria & Remote Global</p>
                    <p>https://github.com/darasimi-dev</p>
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs mb-2">Professional Summary</h4>
                  <p>
                    Result-driven ICT Specialist and Full-Stack Web and Mobile Application Developer with 5+ years of design-to-production experience. Expert in React, React Native, Node.js, and Google Cloud, crafting lightning-fast, secure, and intuitive digital interfaces. Renowned for incorporating high-quality UI aesthetics, custom LLM chatbot automations, and scalable software architectures that solve complex real-world client operational needs.
                  </p>
                </div>

                {/* Grid Sections */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Left Column: Skills */}
                  <div className="md:col-span-1 space-y-4">
                    <div>
                      <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs mb-2">Technical Skills</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {['React', 'Next.js', 'React Native', 'Tailwind CSS', 'Node.js', 'Express', 'Firebase', 'SQL', 'GCP', 'Figma', 'Photoshop', 'Illustrator', 'AI Prompts'].map(s => (
                          <span key={s} className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-[11px] font-medium text-slate-600 dark:text-slate-300">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs mb-2">Education</h4>
                      <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">B.Sc. Computer Science</p>
                      <p className="text-[11px] text-slate-500">First Class Honors</p>
                    </div>
                  </div>

                  {/* Right Column: Experience */}
                  <div className="md:col-span-2 space-y-4">
                    <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs mb-1">Employment History</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs">
                          <p className="font-bold text-slate-800 dark:text-slate-200">Lead Web & Mobile Engineer</p>
                          <p className="text-slate-500">2023 - Present</p>
                        </div>
                        <p className="text-xs text-violet-600 dark:text-violet-400">Freelance & Tech Consultant</p>
                        <p className="text-xs mt-1">
                          • Design and publish highly polished React web apps and cross-platform mobile apps using React Native.<br />
                          • Integrate LLM APIs (Gemini & OpenAI) to deploy customer service automations, slashing ticketing loads by 60%.<br />
                          • Author complex vector animations, high-fidelity wireframes in Figma, and custom visual identities.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs">
                          <p className="font-bold text-slate-800 dark:text-slate-200">ICT Systems Administrator & Consultant</p>
                          <p className="text-slate-500">2021 - 2023</p>
                        </div>
                        <p className="text-xs text-violet-600 dark:text-violet-400">NexaDigital Sol</p>
                        <p className="text-xs mt-1">
                          • Audited and reinforced regional corporate IT networks, implementing automated routine safety scanners.<br />
                          • Successfully migrated massive enterprise database ledgers to Google Cloud and PostgreSQL server clusters.<br />
                          • Conducted employee training on digital product toolkits, Figma collaboration templates, and version control.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                <button
                  id="btn-copy-resume-email"
                  onClick={handleCopyEmail}
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      Email Copied!
                    </>
                  ) : (
                    <>
                      <span>Contact: bettyowolabi06@gmail.com</span>
                      <span className="text-[10px] bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Copy</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    id="btn-print-resume"
                    onClick={() => window.print()}
                    className="flex-1 sm:flex-initial text-xs font-bold uppercase tracking-wider px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300"
                  >
                    Print Resume
                  </button>

                  <a
                    id="btn-download-resume-pdf"
                    href="mailto:bettyowolabi06@gmail.com?subject=Requesting%20Darasimi%27s%20Resume&body=Hi%20Darasimi%2C%20I%20would%20love%20to%20receive%20the%20latest%20copy%20of%20your%20CV%20PDF%20for%20our%20job%20opportunity%2E"
                    className="flex-1 sm:flex-initial bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full text-center flex items-center justify-center gap-1.5"
                  >
                    Request PDF
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
