import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, MessageSquareCode, Workflow, Braces, Sparkles, Send, CheckCircle, Zap } from 'lucide-react';

export default function AiInnovation() {
  const [promptInput, setPromptInput] = useState('');
  const [simulationResponse, setSimulationResponse] = useState('');
  const [simulating, setSimulating] = useState(false);

  const innovations = [
    {
      title: 'Bespoke Chatbot Engineering',
      desc: 'Deploy custom-trained customer service agents with specialized safety guardrails, contextual grounding, and multi-turn conversational trees.',
      icon: MessageSquareCode,
      tag: 'Gemini SDK'
    },
    {
      title: 'Business Workflow Automation',
      desc: 'Connect inboxes, CRMs, and internal spreadsheets to automatic LLM routers that summarize, tag, and draft appropriate corporate correspondence.',
      icon: Workflow,
      tag: 'Node.js & Zapier'
    },
    {
      title: 'Enterprise Prompt Architecture',
      desc: 'Formulate high-precision structured system templates (JSON-schema mode) to extract precise structured entity variables out of unstructured records.',
      icon: Braces,
      tag: 'Entity Extraction'
    }
  ];

  // Simulated live routing playground to demonstrate prompt engineering in action!
  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setSimulating(true);
    setSimulationResponse('');

    setTimeout(() => {
      const query = promptInput.toLowerCase();
      let res = '';

      if (query.includes('invoice') || query.includes('billing') || query.includes('pay')) {
        res = '{\n  "intent": "billing_issue",\n  "confidence": 0.98,\n  "routedTo": "Accounts Receivables Dept",\n  "draftReply": "Dear client, we have flagged your query. Our finance team is reviewing transaction ID..."\n}';
      } else if (query.includes('bug') || query.includes('error') || query.includes('crash') || query.includes('broken')) {
        res = '{\n  "intent": "technical_support",\n  "confidence": 0.95,\n  "routedTo": "Core Engineering Node",\n  "draftReply": "Hello, thank you for flagging this report. We have compiled your stacktrace and routed..."\n}';
      } else {
        res = '{\n  "intent": "general_sales_inquiry",\n  "confidence": 0.91,\n  "routedTo": "Client Success Team",\n  "draftReply": "Hello! Thank you for your interest in our services. We would love to discuss scheduling..."\n}';
      }

      setSimulationResponse(res);
      setSimulating(false);
    }, 1200);
  };

  return (
    <section
      id="ai-solutions"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/40 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 animate-spin" />
            AI Innovation Showcase
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Future-Proofing Business Inboxes &amp; Systems
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-indigo-600 mx-auto rounded" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            I integrate advanced Large Language Models into standard company web flows, replacing manual sorting queues with sub-second automation layers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Innovative Services Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                How AI Integration Multiplies ROI
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Modern artificial intelligence is not about replacing workers; it’s about eliminating manual routing lags. By building structured prompt routers and context-grounded APIs, I help clients automate tasks, ensuring standard queries are drafted, classified, and filed instantly.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {innovations.map((inn, idx) => {
                const Icon = inn.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 flex gap-4.5 items-start group hover:border-violet-500/30 transition-all duration-300"
                  >
                    <div className="p-3 bg-violet-600/10 dark:bg-violet-400/10 rounded-xl text-violet-600 dark:text-violet-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                          {inn.title}
                        </h4>
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-400 px-1.5 py-0.5 rounded">
                          {inn.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {inn.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Live Parser Simulator (Playground) */}
          <div className="lg:col-span-6">
            <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 text-slate-200 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[440px]">
              {/* Visual accents */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-violet-600/10 blur-2xl" />

              {/* Terminal Header */}
              <div className="border-b border-slate-800 pb-4 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="font-mono text-[10px] text-slate-500 ml-2">ROUTING_AGENT_SIMULATOR.EXE</span>
                </div>
                <div className="flex items-center gap-1 bg-violet-950 border border-violet-800/60 px-2 py-0.5 rounded text-[9px] font-mono text-violet-400 font-bold tracking-wider">
                  <Zap className="w-3 h-3" />
                  LLM DRIVEN
                </div>
              </div>

              {/* Playground Intro */}
              <div className="space-y-4 flex-1">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Live Demo:</strong> Try typing a customer message (e.g. <em>"My credit card was charged twice on invoice #901"</em> or <em>"Your landing page is crashing on iOS Safari browser"</em>) to watch the structured extraction trigger and write a draft response instantly.
                </p>

                {/* Form input */}
                <form onSubmit={handleSimulate} className="flex gap-2 relative">
                  <input
                    type="text"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder="Enter support query..."
                    className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500 text-xs px-4 py-3 rounded-xl outline-none text-white font-sans"
                    disabled={simulating}
                  />
                  <button
                    type="submit"
                    id="btn-simulate-routing"
                    className="p-3 bg-violet-600 hover:bg-violet-700 rounded-xl text-white transition-all disabled:opacity-50"
                    disabled={simulating}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                {/* Simulated extraction output */}
                <div className="relative mt-4 bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 font-mono text-[11px] text-indigo-300 min-h-[160px] overflow-x-auto">
                  <AnimatePresence mode="wait">
                    {simulating ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center space-y-2 text-slate-400"
                      >
                        <div className="w-5 h-5 rounded-full border-2 border-slate-700 border-t-violet-500 animate-spin" />
                        <span>Extracting JSON schemas &amp; writing draft...</span>
                      </motion.div>
                    ) : simulationResponse ? (
                      <motion.pre
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="whitespace-pre text-emerald-400"
                      >
                        {simulationResponse}
                      </motion.pre>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic">
                        Waiting for prompt entry above...
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Footer status */}
              <div className="border-t border-slate-800/60 pt-3 mt-4 text-[10px] text-slate-500 flex items-center justify-between">
                <span>Model: gemini-3.5-flash (Simulated schema mode)</span>
                <span className="text-emerald-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  ONLINE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
