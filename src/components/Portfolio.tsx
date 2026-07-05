import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Filter, Code, Info, X, CheckCircle, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'mobile' | 'design' | 'branding'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters: { label: string; value: typeof activeFilter }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Web Systems', value: 'web' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'UI/UX Design', value: 'design' },
    { label: 'Branding Suites', value: 'branding' }
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeFilter === 'all') return true;
    return proj.category === activeFilter;
  });

  return (
    <section
      id="portfolio"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Signature Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Sleek Solutions for Modern Brands
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 rounded" />
          </div>

          {/* Filter list */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                id={`btn-filter-${f.value}`}
                onClick={() => setActiveFilter(f.value)}
                className={`text-xs font-semibold px-4.5 py-2 rounded-full border transition-all ${
                  activeFilter === f.value
                    ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-950 dark:hover:border-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={proj.id}
                id={`project-card-${proj.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md transition-all"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm border border-slate-200/40 dark:border-slate-800/40 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {proj.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tools.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="bg-slate-200/60 dark:bg-slate-900 px-2 py-0.5 rounded text-[10px] font-medium text-slate-600 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                    {proj.tools.length > 3 && (
                      <span className="text-[9px] font-mono text-slate-400 self-center">
                        +{proj.tools.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Quick details & link drawer */}
                  <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 pt-4 mt-2">
                    <button
                      id={`btn-proj-details-${proj.id}`}
                      onClick={() => setSelectedProject(proj)}
                      className="text-xs font-bold text-violet-600 dark:text-violet-400 flex items-center gap-1 hover:underline"
                    >
                      <Info className="w-3.5 h-3.5" />
                      View Case Study
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        id={`link-proj-github-${proj.id}`}
                        href={proj.github}
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
                        aria-label="GitHub repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        id={`link-proj-live-${proj.id}`}
                        href={proj.link}
                        onClick={(e) => {
                          e.stopPropagation();
                          alert("This launches the corresponding client project portal. Demonstrating live link capabilities!");
                        }}
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
                        aria-label="Live system preview"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Expandable Case Study Drawer/Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                id="modal-backdrop-portfolio"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              />

              {/* Card Container */}
              <motion.div
                id="project-case-study-modal"
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden max-h-[85vh]"
              >
                {/* Hero Header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

                  {/* Close trigger */}
                  <button
                    id="btn-close-project-modal"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/40 text-white hover:bg-slate-950/60 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Badges and Title */}
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                    <span className="bg-violet-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mt-2">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                  {/* Detailed Description */}
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-slate-950 dark:text-white">
                      The Challenge &amp; Solution
                    </h4>
                    <p>{selectedProject.fullDetails}</p>
                  </div>

                  {/* Project Outcomes / Results */}
                  {selectedProject.results && (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-800/40 space-y-1">
                      <h4 className="font-display font-semibold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                        <Sparkles className="w-4 h-4" />
                        Client Success Outcomes
                      </h4>
                      <p className="text-emerald-700 dark:text-emerald-300 text-xs leading-relaxed">
                        {selectedProject.results}
                      </p>
                    </div>
                  )}

                  {/* Tools Applied */}
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-slate-950 dark:text-white">
                      Technologies &amp; Methodologies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tools.map((t) => (
                        <span
                          key={t}
                          className="bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 px-3 py-1 rounded-full text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/50 flex gap-4 items-center justify-end">
                  <a
                    id="modal-btn-github"
                    href={selectedProject.github}
                    className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 hover:border-slate-950 dark:hover:border-white rounded-full font-semibold text-slate-700 dark:text-slate-300 transition-all text-xs flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                  <button
                    id="modal-btn-live"
                    onClick={() => alert("This triggers the live staging environment link!")}
                    className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold transition-all text-xs flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live System Preview
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
