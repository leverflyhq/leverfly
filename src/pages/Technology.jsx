import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const techStack = [
  { 
    category: "AI & Machine Learning", 
    description: "The brains behind our intelligent systems",
    tools: [
      { name: "OpenAI GPT-4", role: "Natural language processing, content generation, and reasoning" },
      { name: "LangChain", role: "AI agent orchestration and chain-of-thought workflows" },
      { name: "Anthropic Claude", role: "Complex analysis, code generation, and safety-critical tasks" },
      { name: "Pinecone", role: "Vector database for semantic search and long-term AI memory" },
    ]
  },
  { 
    category: "Voice & Communication", 
    description: "Natural-sounding AI agents that talk like humans",
    tools: [
      { name: "Vapi", role: "Voice AI agent platform for inbound and outbound calling" },
      { name: "ElevenLabs", role: "Ultra-realistic text-to-speech voice synthesis" },
      { name: "Twilio", role: "SMS, WhatsApp, and telephony infrastructure" },
      { name: "Deepgram", role: "Real-time speech-to-text transcription" },
    ]
  },
  { 
    category: "Automation & Integration", 
    description: "The connective tissue of modern operations",
    tools: [
      { name: "n8n", role: "Low-code workflow automation for complex business logic" },
      { name: "Zapier / Make", role: "Quick integrations for standard SaaS-to-SaaS connections" },
      { name: "Custom Python", role: "Bespoke scripts for edge cases no platform can handle" },
      { name: "Webhooks & APIs", role: "Real-time event-driven architecture" },
    ]
  },
  { 
    category: "Frontend & Application", 
    description: "Interfaces that are fast, beautiful, and functional",
    tools: [
      { name: "React / Next.js", role: "Production-grade web applications and dashboards" },
      { name: "Tailwind CSS", role: "Utility-first styling for rapid, consistent UI development" },
      { name: "Framer Motion", role: "Smooth animations and micro-interactions" },
      { name: "Progressive Web Apps", role: "Installable, offline-capable mobile experiences" },
    ]
  },
  { 
    category: "Backend & Data", 
    description: "Scalable infrastructure that never sleeps",
    tools: [
      { name: "Node.js / Python", role: "High-performance server-side logic and API development" },
      { name: "PostgreSQL", role: "Battle-tested relational database for structured data" },
      { name: "Supabase", role: "Real-time database, auth, and storage out of the box" },
      { name: "Redis", role: "Caching, queues, and real-time session management" },
    ]
  },
  { 
    category: "Cloud & DevOps", 
    description: "Infrastructure that scales with your growth",
    tools: [
      { name: "AWS / GCP", role: "Enterprise-grade cloud infrastructure and services" },
      { name: "Vercel", role: "Edge deployment for frontend applications" },
      { name: "Docker", role: "Containerized deployments for consistency across environments" },
      { name: "GitHub Actions", role: "CI/CD pipelines for automated testing and deployment" },
    ]
  },
];

const Technology = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="Technology" description="Our tech stack: OpenAI, LangChain, React, n8n, Vapi, and more — the best tools for the mission." path="/technology" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header */}
        <div className="mb-32">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Technology</span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display text-white mb-8 leading-[0.9]">
            The <span className="italic text-white/30">Arsenal</span>
          </h1>
          <p className="text-lg text-white/40 max-w-2xl font-light leading-relaxed">
            We are not married to any single tool or framework. We pick the best weapon for each mission. 
            Our stack is modern, scalable, and battle-tested across 50+ production deployments.
          </p>
        </div>

        {/* Tech Categories */}
        <div className="space-y-0">
          {techStack.map((stack, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              key={i}
              className="border-t border-white/[0.06] py-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Category Header */}
                <div className="lg:col-span-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] font-medium mb-3 block">{stack.category}</span>
                  <p className="text-sm text-white/30 font-light">{stack.description}</p>
                </div>

                {/* Tools Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stack.tools.map((tool) => (
                    <div key={tool.name} className="glass-card rounded-xl p-5 group">
                      <h4 className="text-lg font-display text-white mb-2 group-hover:text-[var(--color-accent)] transition-colors">{tool.name}</h4>
                      <p className="text-xs text-white/30 font-light leading-relaxed">{tool.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Philosophy Note */}
        <div className="mt-20 p-8 md:p-12 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center max-w-3xl mx-auto">
          <p className="text-xl font-display text-white mb-4 italic">"Technology is a means, not an end."</p>
          <p className="text-sm text-white/30 font-light leading-relaxed">
            We don't chase trends. We choose tools based on three criteria: reliability, scalability, and speed-to-value. 
            If a simpler tool solves the problem better, we use the simpler tool. Engineering discipline over hype.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Technology;
