import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TextScramble from './TextScramble';
import MagneticButton from './MagneticButton';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex flex-col justify-end px-6 md:px-12 pb-12 pt-28 overflow-hidden">

      {/* --- SUBTLE BACKGROUND ELEMENTS --- */}

      {/* Orbital Rings - slowly rotating concentric circles */}
      <div className="absolute top-1/2 right-[10%] -translate-y-1/2 pointer-events-none opacity-[0.04] hidden lg:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="relative w-[500px] h-[500px]"
        >
          <div className="absolute inset-0 border border-white rounded-full" />
          <div className="absolute inset-8 border border-white rounded-full" />
          <div className="absolute inset-20 border border-white rounded-full" />
          {/* Small orbiting dot */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[var(--color-accent)] rounded-full" />
        </motion.div>
      </div>

      {/* Horizontal sweep line - draws on load */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1.5, ease: [0.19, 1, 0.22, 1] }}
        className="absolute top-[40%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent origin-left pointer-events-none"
      />

      {/* Faint vertical line accent */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.8, delay: 1.8, ease: [0.19, 1, 0.22, 1] }}
        className="absolute top-[15%] bottom-[20%] right-[20%] w-[1px] bg-gradient-to-b from-transparent via-white/[0.04] to-transparent origin-top pointer-events-none hidden lg:block"
      />

      {/* Corner coordinates - like a blueprint/schematic */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute top-28 right-12 text-[10px] font-mono text-white/[0.08] tracking-widest hidden lg:block pointer-events-none"
      >
        <div>47.3769° N</div>
        <div>8.5417° E</div>
      </motion.div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="accent-line" />
          <TextScramble 
            text="AI-Powered Business Engineering" 
            className="text-[11px] uppercase tracking-[0.3em] text-white/40 font-medium font-mono"
          />
        </motion.div>

        {/* Main Headline */}
        <h1 className="text-fluid font-display leading-[0.88] mb-12 text-white">
          <div className="overflow-hidden">
            <motion.span 
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              className="block"
            >
              We Build Systems
            </motion.span>
          </div>
          <div className="overflow-hidden flex items-center gap-4 md:gap-6">
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="inline-block w-[0.5em] h-[0.5em] bg-[var(--color-accent)] rounded-full flex-shrink-0"
            />
            <motion.span 
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
              className="block italic font-light text-white/60"
            >
              That Think.
            </motion.span>
          </div>
        </h1>

        {/* Bottom row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-t border-white/[0.06] pt-8">
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-md text-[15px] text-white/45 font-light leading-[1.7]"
          >
            LeverFly engineers intelligent workflows, AI automations, and custom software 
            that replace manual chaos with scalable, autonomous operations.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex items-center gap-5"
          >
            <MagneticButton>
              <Link 
                to="/contact" 
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-white text-black rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all duration-500"
              >
                <span className="font-semibold tracking-wide uppercase text-[13px]">Start a Project</span>
                <ArrowDownRight size={15} className="group-hover:rotate-45 transition-transform duration-300" />
              </Link>
            </MagneticButton>
            <Link 
              to="/services"
              className="text-[13px] text-white/35 hover:text-white border-b border-white/15 hover:border-white pb-0.5 transition-all duration-300"
            >
              View Services
            </Link>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/[0.06]"
        >
          {[
            { number: "50+", label: "Projects Delivered" },
            { number: "12", label: "Industries Served" },
            { number: "3x", label: "Avg. Efficiency Gain" },
            { number: "24/7", label: "AI Agents Running" },
          ].map((stat, i) => (
            <div key={i}>
              <TextScramble 
                text={stat.number} 
                delay={0.3 + i * 0.15}
                className="text-2xl md:text-3xl font-display text-white stat-number" 
                as="span"
              />
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
