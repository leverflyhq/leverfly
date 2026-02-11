import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    num: "01",
    name: "AI Workflow Agents",
    description: "Autonomous digital workers that handle customer service, data processing, and communications — 24/7, zero human intervention.",
    tags: ["Voice AI", "GPT Agents", "n8n"]
  },
  {
    num: "02",
    name: "Custom Software",
    description: "Bespoke dashboards, internal tools, and SaaS products built around your exact business logic. No templates.",
    tags: ["React", "APIs", "Databases"]
  },
  {
    num: "03",
    name: "Operational Intelligence",
    description: "Forensic audit of your business bottlenecks. We re-architect operations for maximum speed, minimum cost.",
    tags: ["Process Mining", "KPIs", "Cost Reduction"]
  },
  {
    num: "04",
    name: "System Integration",
    description: "We connect your disconnected tools into a unified layer. WhatsApp to CRM, Stripe to Slack — seamless data flow.",
    tags: ["APIs", "Webhooks", "Real-time Sync"]
  }
];

const ServicesOverview = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-4 block">What We Build</span>
            <h2 className="text-3xl md:text-5xl font-display text-white leading-[0.95]">
              Core <span className="italic text-white/30">Capabilities</span>
            </h2>
          </div>
          <Link to="/services" className="group inline-flex items-center gap-2 text-[13px] text-white/30 hover:text-white border-b border-white/10 hover:border-white pb-1 transition-all">
            All Services <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Items */}
        <div>
          {services.map((item, index) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              key={index} 
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 border-t border-white/[0.06] py-8 md:py-10 hover:bg-white/[0.015] transition-all duration-500 px-3 -mx-3 rounded-lg cursor-default"
            >
              <span className="lg:col-span-1 text-[13px] font-mono text-white/12 group-hover:text-[var(--color-accent)]/40 transition-colors">{item.num}</span>
              
              <h3 className="lg:col-span-3 text-xl md:text-2xl font-display text-white group-hover:translate-x-1 transition-transform duration-500">
                {item.name}
              </h3>
              
              <p className="lg:col-span-5 text-[13px] text-white/30 font-light leading-[1.7] group-hover:text-white/45 transition-colors">
                {item.description}
              </p>

              <div className="lg:col-span-3 flex flex-wrap gap-1.5 items-start">
                {item.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 rounded-full border border-white/[0.05] text-[10px] uppercase tracking-widest text-white/20 group-hover:text-white/35 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
