import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const values = [
  {
    title: "Precision Over Speed",
    text: "We don't ship fast and break things. We ship right and build things that last. Every line of code, every workflow, every decision is deliberate."
  },
  {
    title: "Transparency Over Promises",
    text: "We tell you what's possible, what's hard, and what's a waste of money. No sugarcoating, no scope creep, no surprise bills."
  },
  {
    title: "Ownership Over Handoffs",
    text: "We don't build it and walk away. We own the outcome. If the system isn't delivering results, we fix it — that's the partnership."
  },
  {
    title: "Simplicity Over Complexity",
    text: "The best system is the simplest one that solves the problem. We actively fight feature bloat and over-engineering. Elegance is efficiency."
  }
];

const milestones = [
  { year: "2022", event: "Founded by two engineers tired of watching businesses drown in manual chaos" },
  { year: "2023", event: "First 20 projects delivered — from retail automation to AI call centers" },
  { year: "2024", event: "Expanded to full-stack AI engineering — voice agents, workflow automation, custom software" },
  { year: "2025", event: "50+ projects, 12 industries, building the future of autonomous business operations" },
];

const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="About" description="We're a hybrid studio — part consultancy, part engineering firm. We build the engine that runs your business." path="/about" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Hero Quote */}
        <div className="min-h-[50vh] flex flex-col justify-center mb-32">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-8 block">About LeverFly</span>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display text-white leading-tight max-w-5xl"
          >
            "We exist to make businesses <span className="italic text-[var(--color-accent)]">operationally intelligent</span> — replacing 
            manual chaos with systems that think, adapt, and scale."
          </motion.h1>
        </div>

        {/* The Studio */}
        <div className="section-divider mb-24" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.3em] text-white/20 font-medium mb-6 block">Who We Are</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-tight">
              A Hybrid Studio
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6">
            <p className="text-lg text-white/50 font-light leading-[1.8]">
              We are part consultancy, part engineering firm. We don't just give advice and leave. 
              We roll up our sleeves and build the code, the agents, and the workflows that 
              transform your business operations from the ground up.
            </p>
            <p className="text-lg text-white/50 font-light leading-[1.8]">
              Founded by engineers who spent years watching businesses bleed time and money 
              on manual processes. We saw the same pattern everywhere — talented teams drowning 
              in spreadsheets, email chains, and disconnected tools. We built LeverFly to fix that.
            </p>
            <p className="text-lg text-white/50 font-light leading-[1.8]">
              Today, we work with SMEs, startups, and growing businesses across 12+ industries to 
              design and deploy intelligent systems that run autonomously. Our clients don't just 
              survive — they scale efficiently, profitably, and with confidence.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="section-divider mb-24" />
        <div className="mb-32">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-12 block">Our Journey</span>
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-t border-white/[0.06]"
              >
                <span className="md:col-span-2 text-3xl font-display text-white/15">{m.year}</span>
                <p className="md:col-span-8 text-lg text-white/50 font-light">{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="section-divider mb-24" />
        <div className="mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Our Values</span>
          <h2 className="text-3xl md:text-5xl font-display text-white mb-16">
            What We <span className="italic text-white/30">Stand For</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="glass-card rounded-2xl p-8 md:p-10"
              >
                <h3 className="text-xl font-display text-white mb-4">{v.title}</h3>
                <p className="text-[15px] text-white/35 font-light leading-[1.8]">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-20 border-t border-white/[0.06]">
          <p className="text-white/30 mb-6">Want to work with us?</p>
          <Link 
            to="/contact" 
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 font-semibold text-sm uppercase tracking-wider"
          >
            Let's Talk <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
