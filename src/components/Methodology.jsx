import { motion } from 'framer-motion';

const steps = [
  { 
    label: "01", 
    title: "Discovery", 
    text: "Forensic deep-dive into your operations. We map every workflow and quantify the cost of each manual process.",
    deliverable: "Audit Report"
  },
  { 
    label: "02", 
    title: "Strategy", 
    text: "We design a holistic blueprint combining human workflow with AI automation, tailored to your growth trajectory.",
    deliverable: "Architecture Blueprint"
  },
  { 
    label: "03", 
    title: "Build", 
    text: "2-week sprints. Weekly demos. Whether it's React dashboards, AI agents, or automation pipelines — we build for speed.",
    deliverable: "Working Software"
  },
  { 
    label: "04", 
    title: "Optimize", 
    text: "Launch is day one. We monitor, gather data, and continuously iterate to squeeze out more efficiency every quarter.",
    deliverable: "Performance Reviews"
  },
];

const Methodology = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-14">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-4 block">Our Process</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-[0.95]">
              The <span className="italic text-white/30">Method</span>
            </h2>
          </div>
          <p className="text-sm text-white/35 font-light leading-relaxed max-w-sm md:self-end">
            Not about adding more tools. It's about subtracting chaos. 
            We strip operations to their core logic and rebuild for speed.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              key={i} 
              className="glass-card rounded-2xl p-7 group"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-display text-white/8 group-hover:text-[var(--color-accent)]/25 transition-colors">{step.label}</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-white/15 px-2 py-1 rounded-full border border-white/[0.05]">{step.deliverable}</span>
              </div>
              <h3 className="text-xl font-display text-white mb-3">{step.title}</h3>
              <p className="text-[13px] text-white/30 font-light leading-[1.7]">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
