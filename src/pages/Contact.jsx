import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send } from 'lucide-react';
import SEO from '../components/SEO';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 min-h-screen">
      <SEO title="Contact" description="Ready to build something intelligent? Start your project with LeverFly." path="/contact" />
      <div className="max-w-[1920px] mx-auto">
        
        {/* Header */}
        <div className="mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] font-medium mb-6 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display text-white mb-8 leading-[0.9]">
            Let's <span className="italic text-white/30">Build</span>
          </h1>
          <p className="text-lg text-white/40 font-light max-w-2xl leading-relaxed">
            Ready to delete manual work from your business? Tell us about your operational 
            challenges, and we'll design a system that solves them. First consultation is always free.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-white/20 font-medium mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-[var(--color-accent)] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/30 mb-1">Email</p>
                    <a href="mailto:hello@leverfly.io" className="text-white hover:text-[var(--color-accent)] transition-colors">hello@leverfly.io</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-[var(--color-accent)] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/30 mb-1">Location</p>
                    <p className="text-white">Remote-First, Global</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={18} className="text-[var(--color-accent)] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/30 mb-1">Response Time</p>
                    <p className="text-white">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-white/20 font-medium mb-6">What Happens Next?</h3>
              <div className="space-y-4">
                {[
                  "We schedule a free 30-min discovery call",
                  "We audit your current operations",
                  "We present a tailored solution proposal",
                  "You decide — zero pressure, zero commitment"
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-[var(--color-accent)] text-sm font-mono mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    <p className="text-sm text-white/40 font-light">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="glass-card rounded-3xl p-8 md:p-12">
              <h3 className="text-2xl font-display text-white mb-8">Tell us about your project</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">Full Name *</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">Email *</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm" 
                      placeholder="john@company.com" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">Company</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm" 
                      placeholder="Your Company" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">What do you need?</label>
                    <select className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm appearance-none">
                      <option className="bg-[var(--color-void)]" value="">Select a service</option>
                      <option className="bg-[var(--color-void)]">AI Workflow Agents</option>
                      <option className="bg-[var(--color-void)]">Custom Software</option>
                      <option className="bg-[var(--color-void)]">Operational Intelligence</option>
                      <option className="bg-[var(--color-void)]">System Integration</option>
                      <option className="bg-[var(--color-void)]">Voice AI Agents</option>
                      <option className="bg-[var(--color-void)]">Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">Budget Range</label>
                  <select className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm appearance-none">
                    <option className="bg-[var(--color-void)]" value="">Select budget range</option>
                    <option className="bg-[var(--color-void)]">₹50K – ₹2L</option>
                    <option className="bg-[var(--color-void)]">₹2L – ₹5L</option>
                    <option className="bg-[var(--color-void)]">₹5L – ₹15L</option>
                    <option className="bg-[var(--color-void)]">₹15L+</option>
                    <option className="bg-[var(--color-void)]">Let's discuss</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.15em] text-white/30 font-medium">Project Details *</label>
                  <textarea 
                    rows="5"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm resize-none" 
                    placeholder="Tell us about your business, your biggest operational pain point, and what you'd like to achieve..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-[var(--color-accent)] text-white font-semibold uppercase tracking-wider text-sm rounded-xl hover:bg-white hover:text-black transition-all duration-500 flex items-center justify-center gap-3"
                >
                  <Send size={16} />
                  Send Project Brief
                </button>

                <p className="text-xs text-white/20 text-center">
                  We'll respond within 24 hours. No spam, no sales pressure. Just engineering.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
