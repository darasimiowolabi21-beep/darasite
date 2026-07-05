import { motion } from 'motion/react';
import { Target, Eye, Sparkles, Trophy, Flame } from 'lucide-react';
import { STATS } from '../data';

export default function About() {
  const values = [
    {
      title: 'Our Mission',
      desc: 'To build exceptional software ecosystems and unforgettable digital branding experiences that fuel client growth and stand out in the global marketplace.',
      icon: Target,
      color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40'
    },
    {
      title: 'Our Vision',
      desc: 'To lead the intersection of high-fidelity user experience design and autonomic artificial intelligence, ensuring businesses leverage technology gracefully.',
      icon: Eye,
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
    },
    {
      title: 'Work Philosophy',
      desc: 'Obsess over precise typographic vertical rhythm, maximize rendering performance, write clean testable code, and maintain robust communication.',
      icon: Sparkles,
      color: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-950/40'
    }
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            About Darasimi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            High-Performance Tech With An Elegant Touch
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Who is Darasimi?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              I am a multi-disciplinary digital innovator operating at the intersection of aesthetic design and complex engineering. For over 5 years, I have collaborated with businesses, founders, and enterprises globally, helping them design premium web systems, deploy cross-platform mobile apps, and integrate autonomic AI systems.
            </p>
            <p className="text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              What sets me apart is a complete dual mastery of both client-facing art (advanced branding guidelines, UI design systems, and vector assets) and full-stack technical infrastructure (optimized API pipelines, server performance setups, cloud administration, and security auditing).
            </p>

            {/* Interactive Stats Panel */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/50 flex items-center gap-4 group hover:scale-[1.02] transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-950/60 flex items-center justify-center text-violet-600 dark:text-violet-400 font-semibold text-lg">
                    {idx % 2 === 0 ? <Trophy className="w-5 h-5" /> : <Flame className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white font-display">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Values Cards (Mission / Vision / Philosophy) */}
          <div className="lg:col-span-6 space-y-6">
            {values.map((v, index) => {
              const Icon = v.icon;
              return (
                <div
                  key={index}
                  id={`about-value-card-${index}`}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/50 shadow-sm flex gap-5 items-start hover:shadow-md transition-shadow"
                >
                  <div className={`p-3 rounded-xl shrink-0 ${v.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                      {v.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
