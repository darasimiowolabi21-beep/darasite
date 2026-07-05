import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, Cpu, Palette, Terminal, ShieldCheck } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Map category title to appropriate Lucide icons
  const getCategoryIcon = (title: string) => {
    if (title.toLowerCase().includes('frontend')) return <Terminal className="w-5 h-5 text-indigo-500" />;
    if (title.toLowerCase().includes('backend')) return <Cpu className="w-5 h-5 text-violet-500" />;
    if (title.toLowerCase().includes('design')) return <Palette className="w-5 h-5 text-fuchsia-500" />;
    return <ShieldCheck className="w-5 h-5 text-amber-500" />;
  };

  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Skills Inventory
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Core Technological Masteries
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            I continuously evolve my craft to operate with the absolute latest frameworks, design guidelines, and network systems.
          </p>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <div
              key={catIdx}
              id={`skill-category-${catIdx}`}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 shadow-sm space-y-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                  {getCategoryIcon(cat.title)}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {cat.title}
                </h3>
              </div>

              {/* Skills Bars Stack */}
              <div className="space-y-5">
                {cat.skills.map((sk) => (
                  <div
                    key={sk.name}
                    className="space-y-2 relative"
                    onMouseEnter={() => setHoveredSkill(sk.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    {/* Label and Percentage */}
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5 font-sans">
                        {hoveredSkill === sk.name && (
                          <Star className="w-3.5 h-3.5 text-amber-400 animate-spin fill-amber-400" />
                        )}
                        {sk.name}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">{sk.level}%</span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden border border-slate-200/20 dark:border-slate-800/20">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sk.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-500 dark:to-indigo-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight footer */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-violet-600/5 border border-violet-600/10 max-w-xl mx-auto flex items-center justify-center gap-3">
          <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400 animate-pulse shrink-0" />
          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans">
            Need custom integrations or bespoke systems engineering? I specialize in bridging proprietary corporate databases with next-generation LLM pipelines.
          </p>
        </div>
      </div>
    </section>
  );
}
