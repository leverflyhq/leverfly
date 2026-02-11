import { motion } from 'framer-motion';
import { Clock, AlertTriangle, TrendingDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const painPoints = [
  {
    icon: <Clock size={20} />,
    stat: "62%",
    title: "Time Lost to Manual Work",
    desc: "The average SMB spends over 62% of operational hours on repetitive tasks — data entry, scheduling, follow-ups, reporting.",
    color: "var(--color-accent)"
  },
  {
    icon: <AlertTriangle size={20} />,
    stat: "5x",
    title: "More Errors Without Systems",
    desc: "Disconnected spreadsheets and scattered tools create blind spots. Critical data slips through the cracks.",
    color: "#EF4444"
  },
  {
    icon: <TrendingDown size={20} />,
    stat: "$240K",
    title: "Revenue Left on the Table",
    desc: "Companies without intelligent systems leave an average of $240K/year unrealized from slow response times and missed leads.",
    color: "#F59E0B"
  }
];

const ProblemSection = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 relative z-10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-14">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-4 block">The Problem</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-[0.95]">
              The Cost of <span className="italic text-white/30">Manual Chaos</span>
            </h2>
          </div>
          <p className="text-sm text-white/35 font-light leading-relaxed max-w-md md:self-end">
            Growth exposes every crack. What worked at small scale 
            breaks catastrophically as you grow. The hidden tax of manual work is killing your margins.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card rounded-2xl p-7 flex flex-col justify-between min-h-[280px]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]" style={{ color: point.color }}>
                    {point.icon}
                  </div>
                  <span className="text-3xl font-display" style={{ color: point.color }}>{point.stat}</span>
                </div>
                <h3 className="text-base font-semibold text-white mb-3">{point.title}</h3>
                <p className="text-white/35 font-light leading-relaxed text-[13px]">{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/how-we-work" className="group inline-flex items-center gap-2 text-white/30 hover:text-white text-[13px] transition-all">
            See how we fix this <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
