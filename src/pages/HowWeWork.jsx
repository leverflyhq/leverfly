import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const steps = [
  {
    step: "01",
    title: "Discovery & Audit",
    duration: "Week 1-2",
    text: "We don't start with code. We start with a deep-dive forensic audit of your current operations. We interview your team, shadow their daily workflows, map every process, and identify exactly where you're bleeding time and money.",
    activities: [
      "Stakeholder interviews & workflow observation",
      "Current tech stack and tool ecosystem analysis",
      "Process mapping and bottleneck identification",
      "Cost-of-manual-work quantification",
      "Competitive landscape and best-practice benchmarking"
    ],
    deliverable: "Operational Audit Report with Priority Opportunity Map"
  },
  {
    step: "02",
    title: "Strategy & Architecture",
    duration: "Week 2-3",
    text: "Based on the audit findings, we design a holistic solution architecture. This isn't just a software diagram — it's a complete operational redesign that accounts for your team's capacity, growth trajectory, budget, and technology constraints.",
    activities: [
      "Solution architecture and system design",
      "AI/Automation opportunity scoring (impact vs. effort)",
      "Integration strategy for existing tools",
      "Phased implementation roadmap",
      "ROI projections and success metrics definition"
    ],
    deliverable: "System Architecture Blueprint & Implementation Roadmap"
  },
  {
    step: "03",
    title: "Build & Iterate",
    duration: "Week 3-10",
    text: "Our engineers build the system in focused 2-week sprints. You see working demos every Friday. We don't disappear into a dark room for 3 months — you're involved at every step, approving designs, testing features, and providing feedback in real-time.",
    activities: [
      "Agile development in 2-week sprint cycles",
      "Weekly stakeholder demos and feedback sessions",
      "Continuous integration and automated testing",
      "AI model training and prompt engineering",
      "Integration testing with real business data"
    ],
    deliverable: "Working Software — Tested, Documented, and Ready to Deploy"
  },
  {
    step: "04",
    title: "Deploy & Migrate",
    duration: "Week 10-11",
    text: "We handle the full go-live process. Data migration, team training, documentation, and parallel running to ensure zero disruption. We don't just throw code over the wall — we make sure your team is confident and comfortable with the new system.",
    activities: [
      "Production environment setup and security hardening",
      "Data migration and integrity verification",
      "Team training sessions and documentation",
      "Parallel running (old + new) for safety",
      "Go-live monitoring and rapid issue resolution"
    ],
    deliverable: "Live System with Full Documentation & Trained Team"
  },
  {
    step: "05",
    title: "Optimize & Evolve",
    duration: "Ongoing",
    text: "Launch is day one, not the finish line. We monitor system performance, analyze usage patterns, and continuously iterate. Quarterly reviews ensure the system evolves as your business grows. We're not a vendor — we're your long-term engineering partner.",
    activities: [
      "Real-time performance monitoring and alerting",
      "Monthly usage analytics and optimization reports",
      "Quarterly strategic reviews and system upgrades",
      "Priority support and bug resolution",
      "New feature development as business needs evolve"
    ],
    deliverable: "Performance Dashboard, Quarterly Reviews & Priority Support"
  }
];

const HowWeWork = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="How We Work" description="The LeverFly Protocol: From audit to optimization in 5 structured phases." path="/how-we-work" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header */}
        <div className="mb-32">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Our Process</span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display text-white mb-8 leading-[0.9]">
            The <span className="italic text-white/30">Protocol</span>
          </h1>
          <p className="text-lg text-white/40 max-w-2xl font-light leading-relaxed">
            We refuse to guess. We follow a rigid engineering methodology that's been refined across 50+ 
            projects to ensure every dollar you invest returns measurable, compounding value.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-0">
          {steps.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              key={index}
              className="border-t border-white/[0.06] py-16 md:py-20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Step Number & Duration */}
                <div className="lg:col-span-2">
                  <span className="text-6xl font-display text-white/10 block">{item.step}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] mt-4 block">{item.duration}</span>
                </div>
                
                {/* Title & Description */}
                <div className="lg:col-span-4">
                  <h2 className="text-3xl md:text-4xl font-display text-white mb-6">{item.title}</h2>
                  <p className="text-[15px] text-white/40 font-light leading-[1.8]">{item.text}</p>
                </div>

                {/* Activities & Deliverable */}
                <div className="lg:col-span-5 lg:col-start-8">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-white/20 mb-6">Key Activities</h4>
                  <ul className="space-y-3 mb-8">
                    {item.activities.map((activity, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/40">
                        <span className="text-[var(--color-accent)] mt-0.5 flex-shrink-0">→</span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-xs uppercase tracking-[0.15em] text-white/20 block mb-1">Deliverable</span>
                    <p className="text-sm text-white/60 font-medium">{item.deliverable}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-20 border-t border-white/[0.06]">
          <p className="text-white/30 mb-6">Ready to start Phase 01?</p>
          <Link 
            to="/contact" 
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 font-semibold text-sm uppercase tracking-wider"
          >
            Book Your Discovery Audit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowWeWork;
