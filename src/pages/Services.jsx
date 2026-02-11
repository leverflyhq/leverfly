import { motion } from 'framer-motion';
import { Bot, Layers, Zap, Database, Phone, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const services = [
  {
    id: "01",
    title: "AI Workflow Agents",
    icon: <Bot size={28} />,
    subtitle: "Autonomous digital workers that never sleep",
    description: "We deploy intelligent AI agents that handle your most time-consuming tasks autonomously. From customer service chatbots to full-scale AI call center agents, we build systems that learn, adapt, and operate 24/7.",
    capabilities: [
      "AI-powered customer service agents (chat + voice)",
      "Automated lead qualification and nurturing sequences",
      "Intelligent document processing and data extraction",
      "Multi-channel communication orchestration (WhatsApp, Email, SMS)",
      "Automated reporting and insight generation"
    ],
    tools: ["OpenAI", "LangChain", "Vapi", "ElevenLabs", "n8n"],
    result: "Clients typically see 70% reduction in response time and 40% cost savings."
  },
  {
    id: "02",
    title: "Custom Software Development",
    icon: <Layers size={28} />,
    subtitle: "Bespoke tools built around your business logic",
    description: "Off-the-shelf software forces you to adapt your workflow to its constraints. We flip that equation — building custom dashboards, CRMs, inventory systems, and internal tools that mirror your exact operational DNA.",
    capabilities: [
      "Custom web applications and admin dashboards",
      "Internal tools for operations, HR, and finance teams",
      "SaaS MVP development for startup founders",
      "Progressive Web Apps (PWAs) for field teams",
      "API development and microservices architecture"
    ],
    tools: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase"],
    result: "Teams report 3x faster workflows after switching to custom-built tools."
  },
  {
    id: "03",
    title: "Operational Intelligence",
    icon: <Zap size={28} />,
    subtitle: "Forensic analysis of your business bottlenecks",
    description: "We don't just build — we fix. We conduct a forensic audit of your entire delivery chain, supply network, or service workflow. We identify every leak, every inefficiency, every point where money evaporates. Then we re-architect it.",
    capabilities: [
      "End-to-end operational audits and process mapping",
      "Bottleneck identification and cost analysis",
      "Workflow redesign and automation strategy",
      "KPI dashboard design and implementation",
      "Change management and team training"
    ],
    tools: ["Process Mining", "Data Analytics", "Business Modeling"],
    result: "Average 35% reduction in operational costs within 90 days."
  },
  {
    id: "04",
    title: "System Integration & APIs",
    icon: <Database size={28} />,
    subtitle: "Connecting your disconnected tools",
    description: "Your business runs on 15 different tools that don't talk to each other. We build the bridges. WhatsApp to CRM, Stripe to accounting, inventory to analytics — creating a unified intelligence layer where data flows seamlessly.",
    capabilities: [
      "Custom API development and webhook systems",
      "Real-time data synchronization across platforms",
      "Legacy system modernization and migration",
      "Payment gateway and billing integration",
      "Third-party service orchestration"
    ],
    tools: ["REST APIs", "GraphQL", "Webhooks", "n8n", "Zapier"],
    result: "Eliminate duplicate data entry and achieve single-source-of-truth for all business data."
  },
  {
    id: "05",
    title: "AI Voice & Calling Agents",
    icon: <Phone size={28} />,
    subtitle: "Your AI receptionist, sales rep, and support agent",
    description: "We build voice AI agents that can make and receive phone calls, handle customer inquiries, book appointments, qualify leads, and follow up — in natural-sounding human voice. Available 24/7, in multiple languages.",
    capabilities: [
      "Inbound call handling and IVR replacement",
      "Outbound sales and follow-up calling",
      "Appointment scheduling and confirmation",
      "Multi-language voice support",
      "Call analytics and sentiment tracking"
    ],
    tools: ["Vapi", "Twilio", "ElevenLabs", "Deepgram"],
    result: "Handle 500+ calls/day without adding a single headcount."
  },
  {
    id: "06",
    title: "Data & Analytics",
    icon: <BarChart3 size={28} />,
    subtitle: "Turn raw data into actionable intelligence",
    description: "Your business generates terabytes of data that sits unused. We build analytics pipelines, real-time dashboards, and AI-powered insight engines that turn that raw data into decisions, predictions, and competitive advantage.",
    capabilities: [
      "Real-time business intelligence dashboards",
      "Predictive analytics and forecasting models",
      "Customer segmentation and behavior analysis",
      "Revenue attribution and funnel optimization",
      "Automated reporting and alert systems"
    ],
    tools: ["Python", "Pandas", "Supabase", "Metabase", "BigQuery"],
    result: "Data-driven decisions that increase conversion rates by 25% on average."
  }
];

const Services = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="Services" description="AI workflows, custom software, operational intelligence — the complete LeverFly service catalog." path="/services" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header */}
        <div className="mb-32">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Our Services</span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display text-white mb-8 leading-[0.9]">
            The Complete<br /><span className="italic text-white/30">Arsenal</span>
          </h1>
          <p className="text-lg text-white/40 max-w-2xl font-light leading-relaxed">
            Every service we offer is designed to do one thing — remove human bottlenecks from your 
            business operations and replace them with intelligent, scalable systems.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              key={index} 
              className="border-t border-white/[0.06] py-16 md:py-24"
            >
              {/* Service Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                <div className="lg:col-span-1">
                  <span className="text-5xl font-display text-white/10">{service.id}</span>
                </div>
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-[var(--color-accent)]">{service.icon}</div>
                    <span className="text-xs uppercase tracking-[0.2em] text-white/25">{service.subtitle}</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-display text-white mb-6">{service.title}</h2>
                  <p className="text-[15px] text-white/40 font-light leading-[1.8]">{service.description}</p>
                </div>
                <div className="lg:col-span-5 lg:col-start-8">
                  {/* Capabilities */}
                  <h4 className="text-xs uppercase tracking-[0.2em] text-white/20 mb-6">What's Included</h4>
                  <ul className="space-y-3 mb-8">
                    {service.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/40">
                        <span className="text-[var(--color-accent)] mt-1 flex-shrink-0">→</span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Tools */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tools.map(tool => (
                      <span key={tool} className="px-3 py-1 rounded-full border border-white/[0.06] text-[11px] uppercase tracking-widest text-white/25">
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Result */}
                  <div className="p-4 rounded-xl bg-[var(--color-accent)]/[0.05] border border-[var(--color-accent)]/[0.1]">
                    <p className="text-sm text-[var(--color-accent)] font-medium">{service.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-20">
          <p className="text-white/30 mb-6">Not sure which service you need?</p>
          <Link 
            to="/contact" 
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 font-semibold text-sm uppercase tracking-wider"
          >
            Book a Free Discovery Call <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
