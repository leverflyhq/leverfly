import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';

const differentiators = [
  { 
    title: "Engineer-Led, Not Sales-Led", 
    text: "You talk directly to the builders. No account managers, no middlemen.",
    highlight: "Direct access"
  },
  { 
    title: "Business Logic First", 
    text: "We start with your P&L and bottlenecks. Technology is the tool, not the goal.",
    highlight: "ROI-driven"
  },
  { 
    title: "Full-Stack Ownership", 
    text: "From AI agents to React dashboards to automation pipelines — one team, zero handoffs.",
    highlight: "End-to-end"
  },
  { 
    title: "Partnership, Not Projects", 
    text: "We embed with your team for the long run, continuously optimizing as you scale.",
    highlight: "Long-term"
  },
];

const WhyLeverFly = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 relative">
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-4 block">Why Us</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-[0.95]">
              Why <span className="italic text-[var(--color-accent)]">LeverFly?</span>
            </h2>
          </div>
          <p className="text-sm text-white/35 max-w-sm font-light leading-relaxed md:self-end">
            Generic agencies build websites. We build the engine that runs your business.
          </p>
        </div>

        {/* 4-col Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {differentiators.map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              key={i} 
              className="glass-card rounded-2xl p-7"
            >
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle2 size={13} className="text-[var(--color-accent)]" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)] font-medium">{item.highlight}</span>
              </div>
              <h3 className="text-base font-display text-white mb-2">{item.title}</h3>
              <p className="text-[13px] text-white/30 font-light leading-[1.7]">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <MagneticButton>
            <Link 
              to="/contact" 
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 font-semibold text-[13px] uppercase tracking-wider"
            >
              Book Free Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default WhyLeverFly;
