import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const testimonials = [
  {
    quote: "LeverFly didn't just build us a dashboard — they redesigned how our entire operation runs. We went from 3 hours of daily manual reporting to zero.",
    author: "Operations Director",
    company: "Retail Chain, 45 Locations",
    metric: "3hrs/day saved"
  },
  {
    quote: "Their AI voice agent handles 500 calls a day for us. It books appointments, qualifies leads, and follows up — all without a single hire.",
    author: "Founder & CEO",
    company: "Home Services Startup",
    metric: "500 calls/day automated"
  },
  {
    quote: "We tried 4 agencies before LeverFly. They were the first to understand the business problem, not just the technical one.",
    author: "Managing Partner",
    company: "Logistics Firm",
    metric: "34% cost reduction"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-4 block">Results</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-[0.95]">
              What Clients <span className="italic text-white/30">Say</span>
            </h2>
          </div>
          <Link to="/contact" className="group inline-flex items-center gap-2 text-[13px] text-white/30 hover:text-white transition-all">
            Join them <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={i}
              className="glass-card rounded-2xl p-7 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="inline-block px-2.5 py-1 rounded-full bg-[var(--color-accent)]/[0.06] border border-[var(--color-accent)]/[0.12] text-[var(--color-accent)] text-[11px] font-medium mb-5">
                  {t.metric}
                </div>
                <p className="text-[13px] text-white/50 font-light leading-[1.7] italic">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.05]">
                <p className="text-[13px] text-white font-medium">{t.author}</p>
                <p className="text-[11px] text-white/25 mt-0.5">{t.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
