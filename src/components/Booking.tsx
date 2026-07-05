import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Mail, ChevronRight, CheckCircle, AlertCircle, X, Sparkles } from 'lucide-react';
import { TimeSlot, Booking as BookingData } from '../types';

interface BookingProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function Booking({ isOpen, onClose, defaultService = 'General Consultation' }: BookingProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState(defaultService);
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync default service when props change
  useEffect(() => {
    if (defaultService) {
      setServiceType(defaultService);
    }
  }, [defaultService]);

  // Generate date options (next 7 days, skipping Sundays)
  const [dateOptions, setDateOptions] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 8; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);

      // Skip Sunday (day 0)
      if (futureDate.getDay() !== 0) {
        const valueStr = futureDate.toISOString().split('T')[0];
        const labelStr = futureDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        });
        dates.push({ value: valueStr, label: labelStr });
      }
    }
    setDateOptions(dates);
    if (dates.length > 0) {
      setSelectedDate(dates[0].value);
    }
  }, []);

  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: true },
    { time: '11:00 AM', available: true },
    { time: '02:00 PM', available: true },
    { time: '04:00 PM', available: true }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !name || !email) {
      setErrorMsg('Please populate all required booking fields.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate,
          time: selectedTime,
          name,
          email,
          serviceType,
          description
        })
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || 'Failed to schedule booking. Please retry.');
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      setErrorMsg('Server connection failure. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setDescription('');
    setSelectedTime('');
    setSuccess(false);
    setErrorMsg('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        id="booking-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={resetForm}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div
        id="booking-modal-container"
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Schedule Virtual Meeting
            </h3>
          </div>
          <button
            id="btn-close-booking-modal"
            onClick={resetForm}
            className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Meeting Confirmed!
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Thank you {name}. We have successfully locked in your appointment on{' '}
                    <strong className="text-slate-800 dark:text-white">
                      {selectedDate} at {selectedTime}
                    </strong>{' '}
                    for <em>{serviceType}</em>. A confirmation alert has been dispatched to <strong className="text-violet-600 dark:text-violet-400">bettyowolabi06@gmail.com</strong> and a secure video invitation has been sent to your inbox.
                  </p>
                </div>
                <button
                  id="btn-success-close-booking"
                  onClick={resetForm}
                  className="mt-6 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-full text-xs font-bold uppercase tracking-wider hover:opacity-90"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <form key="booking-form" onSubmit={handleSubmit} className="space-y-5">
                {/* Error Banner */}
                {errorMsg && (
                  <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 text-rose-600 dark:text-rose-400 rounded-xl flex items-center gap-2.5 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Service Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Select Consultation Topic
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                  >
                    <option value="Website Development">Website Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Branding &amp; Identity">Branding &amp; Identity</option>
                    <option value="ICT Consultation">ICT Consultation</option>
                    <option value="AI Integration &amp; Automation">AI Integration &amp; Automation</option>
                    <option value="General Consultation">General Consultation</option>
                  </select>
                </div>

                {/* Date Slider Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    Select Business Date
                  </label>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {dateOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        id={`btn-date-select-${opt.value}`}
                        onClick={() => setSelectedDate(opt.value)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 border transition-all ${
                          selectedDate === opt.value
                            ? 'bg-violet-600 border-violet-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    Available Hour Slots
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        id={`btn-time-select-${slot.time.replace(':', '').replace(' ', '')}`}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`py-2 rounded-xl text-xs font-mono font-bold border text-center transition-all ${
                          selectedTime === slot.time
                            ? 'bg-violet-600 border-violet-600 text-white'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@company.com"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>

                {/* Brief description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Briefly describe your objectives
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell us about your premium website or application project goals..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:border-violet-500 outline-none resize-none"
                  />
                </div>

                {/* Submit trigger */}
                <button
                  type="submit"
                  id="btn-submit-booking"
                  disabled={loading || !selectedTime}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3.5 rounded-xl text-sm transition-all shadow-md hover:shadow-violet-500/10 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Locking in slot...' : 'Confirm Meeting Slot'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
