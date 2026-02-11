import { motion } from 'framer-motion';
import { ShoppingBag, Truck, Briefcase, Store, Rocket, Building2, GraduationCap, Utensils, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const sectors = [
  { 
    icon: <ShoppingBag size={28} />, 
    title: "Retail & E-Commerce", 
    text: "Automating inventory management, customer loyalty programs, multi-location reporting, and omnichannel order fulfillment. We build systems that track every SKU across every warehouse in real-time.",
    example: "Built an AI-powered demand forecasting system that reduced overstock by 34%."
  },
  { 
    icon: <Truck size={28} />, 
    title: "Logistics & Supply Chain", 
    text: "Route optimization, driver tracking, automated dispatch, and predictive maintenance scheduling. We engineer the invisible infrastructure that moves your products from A to B faster and cheaper.",
    example: "Deployed real-time fleet tracking with automated route optimization saving 22% on fuel."
  },
  { 
    icon: <Briefcase size={28} />, 
    title: "Professional Services", 
    text: "Client portals, automated scheduling, invoicing workflows, and project management dashboards. We build the back-office engine that lets your team focus on billable work instead of admin.",
    example: "Automated client onboarding reduced setup time from 3 days to 45 minutes."
  },
  { 
    icon: <Utensils size={28} />, 
    title: "Restaurants & Hospitality", 
    text: "Multi-location menu management, inventory tracking, staff scheduling, and customer feedback systems. We help food businesses scale beyond the chaos of spreadsheets and WhatsApp groups.",
    example: "Central kitchen management system handling 50+ outlet orders in real-time."
  },
  { 
    icon: <Store size={28} />, 
    title: "Marketplace & Vendor Networks", 
    text: "Multi-sided platform development, vendor onboarding, commission tracking, and supply chain transparency. We build the technology layer that makes marketplaces scalable.",
    example: "Vendor management portal connecting 200+ suppliers with automated payment reconciliation."
  },
  { 
    icon: <Rocket size={28} />, 
    title: "Startups & Scale-ups", 
    text: "MVP development, scalable tech infrastructure from day one, and growth engineering. We help founders go from idea to revenue without burning through their runway on over-engineered solutions.",
    example: "Took 3 startups from concept to revenue-generating MVP in under 8 weeks."
  },
  { 
    icon: <GraduationCap size={28} />, 
    title: "Education & EdTech", 
    text: "Learning management systems, automated grading pipelines, student engagement analytics, and AI-powered tutoring assistants. We build tools that scale personalized education.",
    example: "AI tutoring assistant handling 1,000+ student queries daily with 94% resolution rate."
  },
  { 
    icon: <Building2 size={28} />, 
    title: "SMEs & Traditional Business", 
    text: "Digital transformation for businesses that have been running on Excel, paper, and phone calls. We modernize operations without disrupting what's already working — we just make it faster.",
    example: "Digitized a 30-year-old manufacturing operation, cutting admin overhead by 60%."
  },
];

const Industries = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="Industries" description="From retail to logistics to startups — we build intelligent systems for every industry." path="/industries" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Industries</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-white leading-[0.9]">
              Universal<br /><span className="italic text-white/30">Adaptability</span>
            </h1>
          </div>
          <div className="flex items-end">
            <p className="text-lg text-white/40 font-light leading-relaxed max-w-lg">
              Our methods are industry-agnostic. Whether you move atoms or bits, manage 
              people or products, serve local or global — we optimize the operational flow. 
              The principles of intelligent engineering apply everywhere.
            </p>
          </div>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectors.map((sector, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              key={i}
              className="glass-card rounded-2xl p-8 md:p-10 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white/60 group-hover:text-[var(--color-accent)] group-hover:border-[var(--color-accent)]/30 transition-all duration-500">
                  {sector.icon}
                </div>
                <h3 className="text-xl font-display text-white">{sector.title}</h3>
              </div>
              <p className="text-[15px] text-white/35 font-light leading-[1.8] mb-6">{sector.text}</p>
              <div className="p-3 rounded-lg bg-[var(--color-accent)]/[0.04] border border-[var(--color-accent)]/[0.08]">
                <p className="text-xs text-[var(--color-accent)]/80 font-medium">{sector.example}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-20 border-t border-white/[0.06] mt-20">
          <p className="text-white/30 mb-6">Don't see your industry? We're probably still a great fit.</p>
          <Link 
            to="/contact" 
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 font-semibold text-sm uppercase tracking-wider"
          >
            Tell Us About Your Industry <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Industries;
