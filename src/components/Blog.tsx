import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Clock, ArrowRight, X, Heart, MessageSquare } from 'lucide-react';
import { BLOGS } from '../data';
import { BlogPost } from '../types';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  return (
    <section
      id="blog"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Insights &amp; Articles
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Thoughts on Web &amp; AI Integration
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            I write about modern design standards, scalable network setups, and the future of automated enterprise backends.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOGS.map((post) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300"
            >
              {/* Image Banner */}
              <div className="aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-900 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 border border-slate-200/20 dark:border-slate-800/20">
                  {post.category}
                </span>
              </div>

              {/* Core Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer action */}
                <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 pt-4 mt-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  {/* Likes trigger */}
                  <button
                    id={`btn-like-post-${post.id}`}
                    onClick={(e) => handleLike(post.id, e)}
                    className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Heart className={`w-3.5 h-3.5 ${likes[post.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{likes[post.id] || 12}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Article Reader Drawer/Modal */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 z-50 flex items-center justify-end">
              {/* Backdrop */}
              <motion.div
                id="blog-reader-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              />

              {/* Reader Cabinet Drawer */}
              <motion.div
                id="blog-reader-drawer"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="relative w-full max-w-2xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden z-10"
              >
                {/* Header overlay */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 font-mono">
                    {selectedPost.category}
                  </span>
                  <button
                    id="btn-close-blog-reader"
                    onClick={() => setSelectedPost(null)}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Article Core Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                  {/* Banner Image */}
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Title and Meta */}
                  <div className="space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800">
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                      {selectedPost.title}
                    </h1>
                    <div className="flex items-center gap-6 text-xs text-slate-400 dark:text-slate-500 font-mono">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {selectedPost.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {selectedPost.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Body Content with nice Typography styling */}
                  <div className="prose prose-slate dark:prose-invert max-w-none text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-sans space-y-4 whitespace-pre-wrap">
                    {selectedPost.content}
                  </div>
                </div>

                {/* Footer and author info */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-bold">
                      D
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">Written by Darasimi</p>
                      <p className="text-[10px] text-slate-500">ICT Specialist &amp; Tech Consultant</p>
                    </div>
                  </div>

                  <button
                    id="btn-close-blog-drawer-footer"
                    onClick={() => setSelectedPost(null)}
                    className="text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-violet-600"
                  >
                    Close Article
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
