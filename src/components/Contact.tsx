import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorText('Please populate name, email, and message body.');
      return;
    }

    setSubmitting(true);
    setErrorText('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
      } else {
        setErrorText(data.error || 'Failed to dispatch message. Please retry.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setErrorText('Server connection error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  const socialLinks = [
    { name: 'WhatsApp Direct', label: 'Message on WhatsApp', link: 'https://wa.me/2348123456789?text=Hi%20Darasimi%2C%20I%20saw%20your%20premium%20portfolio%20and%20would%20love%20to%20discuss%20a%20project!', icon: MessageSquare, color: 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/20' },
    { name: 'Email Inbox', label: 'bettyowolabi06@gmail.com', link: 'mailto:bettyowolabi06@gmail.com?subject=Inquiry%20From%20Portfolio', icon: Mail, color: 'text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/20' },
    { name: 'LinkedIn Professional', label: 'Darasimi on LinkedIn', link: 'https://linkedin.com/in/mock-darasimi', icon: Send, color: 'text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20' }
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Let us Craft Something Premium
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Ready to scale your systems or build a gorgeous customer experience? Send an inquiry or reach out via our direct messaging lines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Immediate Action Lines
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Skip the lines! Connect with Darasimi instantly via secure WhatsApp dispatch or raw email channels.
              </p>
            </div>

            {/* Channels Lists */}
            <div className="space-y-4">
              {socialLinks.map((sc, idx) => {
                const Icon = sc.icon;
                return (
                  <a
                    key={idx}
                    id={`contact-social-link-${idx}`}
                    href={sc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex items-center gap-4 transition-all hover:scale-[1.01] ${sc.color}`}
                  >
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {sc.name}
                      </h4>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                        {sc.label}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Geographical Base */}
            <div className="p-5 rounded-2xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
              <span>Base: Lagos, Nigeria — Working with outstanding founders worldwide.</span>
            </div>
          </div>

          {/* Right: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 shadow-md">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 text-emerald-500 flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        Inquiry Received!
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                        Your message has been safely routed to <strong className="text-violet-600 dark:text-violet-400">bettyowolabi06@gmail.com</strong>. Darasimi will look into your project and get back within 24 business hours.
                      </p>
                    </div>
                    <button
                      id="btn-contact-submit-another"
                      onClick={handleReset}
                      className="mt-6 px-6 py-2.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-bold uppercase tracking-wider text-[10px] rounded-full hover:opacity-90 transition-opacity"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form key="contact-form" onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800/60">
                      Submit Project Proposal
                    </h3>

                    {errorText && (
                      <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 text-rose-600 dark:text-rose-400 rounded-xl flex items-center gap-2 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorText}</span>
                      </div>
                    )}

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sarah Connor"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. sarah@cyberdyne.io"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                        />
                      </div>
                    </div>

                    {/* Subject Line */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Project Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Website redesign or SaaS App development"
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                      />
                    </div>

                    {/* Message Body */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Inquiry Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail your timeline, goals, and visual aesthetic requirements..."
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      id="btn-contact-submit"
                      disabled={submitting}
                      className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {submitting ? 'Sending inquiry...' : 'Dispatch Message'}
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
