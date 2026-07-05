import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  onOpenBooking: (serviceType?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  // Helper to map icon names string to Lucide React components
  const renderIcon = (name: string) => {
    // Falls back to generic HelpCircle if not found
    const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
    return <IconComponent className="w-6 h-6" />;
  };

  return (
    <section
      id="services"
      className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Professional Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Comprehensive Digital Mastery
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            From responsive e-commerce pipelines to cross-platform mobile frameworks, I build solutions with robust code and gorgeous interfaces.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv, index) => (
            <div
              key={srv.id}
              id={`service-card-${srv.id}`}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex flex-col justify-between hover:shadow-lg hover:scale-[1.01] transition-all duration-300 group"
            >
              <div className="space-y-6">
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 flex items-center justify-center shadow-sm group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                  {renderIcon(srv.iconName)}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                {/* Features list */}
                <ul className="space-y-2 border-t border-slate-100 dark:border-slate-800/60 pt-4">
                  {srv.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                      <Icons.CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="pt-6 mt-6">
                <button
                  id={`btn-service-book-${srv.id}`}
                  onClick={() => onOpenBooking(srv.title)}
                  className="w-full text-center text-xs font-bold uppercase tracking-wider py-3 px-4 bg-slate-50 hover:bg-violet-600 hover:text-white dark:bg-slate-950 dark:hover:bg-violet-500 dark:text-slate-300 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Request Quote
                  <Icons.ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
