import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const footerLinks = [
  {
    heading: "Services",
    links: [
      { name: "AI Workflow Agents", path: "/services" },
      { name: "Custom Software", path: "/services" },
      { name: "Operational Intelligence", path: "/services" },
      { name: "System Integration", path: "/services" },
    ]
  },
  {
    heading: "Company",
    links: [
      { name: "About", path: "/about" },
      { name: "How We Work", path: "/how-we-work" },
      { name: "Industries", path: "/industries" },
      { name: "Technology", path: "/technology" },
    ]
  },
  {
    heading: "Connect",
    links: [
      { name: "Contact", path: "/contact" },
      { name: "LinkedIn", path: "#" },
      { name: "Twitter / X", path: "#" },
      { name: "Email Us", path: "#" },
    ]
  }
];

const Footer = () => {
  return (
    <footer className="pt-32 pb-8 px-6 md:px-12 border-t border-white/[0.06]">
      <div className="max-w-[1920px] mx-auto">
        
        {/* Top CTA Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-32">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-white leading-[0.95] max-w-2xl">
            Ready to build<br />
            <span className="italic text-white/30">something intelligent?</span>
          </h2>
          <MagneticButton>
            <Link 
              to="/contact" 
              className="group inline-flex items-center gap-4 px-10 py-5 bg-[var(--color-accent)] text-white rounded-full hover:bg-white hover:text-black transition-all duration-500 text-sm uppercase tracking-wider font-semibold"
            >
              Start Your Project
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </MagneticButton>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="font-display text-2xl text-white block mb-4">LeverFly</Link>
            <p className="text-sm text-white/30 font-light leading-relaxed max-w-xs">
              Engineering intelligent systems that help businesses scale beyond manual limits.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col, i) => (
            <div key={i}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/20 mb-6 font-medium">{col.heading}</h4>
              <div className="flex flex-col gap-3">
                {col.links.map((link, j) => (
                  <Link 
                    key={j} 
                    to={link.path} 
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/[0.04] pt-8">
          <p className="text-xs text-white/15">© 2024 LeverFly. All rights reserved.</p>
          <p className="text-xs text-white/15">Engineered with precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
