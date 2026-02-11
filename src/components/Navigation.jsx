import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const links = [
  { name: 'Services', path: '/services' },
  { name: 'How We Work', path: '/how-we-work' },
  { name: 'Industries', path: '/industries' },
  { name: 'Technology', path: '/technology' },
  { name: 'About', path: '/about' },
];

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'py-4 bg-[var(--color-void)]/80 backdrop-blur-md border-b border-white/5' : 'py-6 bg-transparent'}`}>
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <NavLink to="/" className="block group">
            <span className="font-display text-2xl tracking-tight text-white group-hover:text-[var(--color-accent)] transition-colors duration-300">
              LeverFly
            </span>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => 
                  `text-[13px] font-medium tracking-wide transition-all duration-300 relative group
                  ${isActive ? 'text-white' : 'text-white/50 hover:text-white'}`
                }
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--color-accent)] transition-all duration-500 group-hover:w-full" />
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <NavLink 
              to="/contact" 
              className="px-6 py-2.5 bg-[var(--color-accent)] text-white rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-black transition-all duration-500"
            >
              Start Project
            </NavLink>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden relative z-50 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 bg-[var(--color-void)] flex flex-col justify-center px-8 md:hidden transition-all duration-700 ease-[var(--ease-fluid)] ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col gap-6">
          {links.map((link, i) => (
            <NavLink 
              key={link.path} 
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="text-4xl font-display text-white/40 hover:text-white hover:translate-x-4 transition-all duration-500"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {link.name}
            </NavLink>
          ))}
           <NavLink 
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-8 inline-flex items-center gap-3 text-[var(--color-accent)] text-lg uppercase tracking-widest font-semibold"
            >
              <span className="w-8 h-[2px] bg-[var(--color-accent)]" />
              Start Project
            </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navigation;
