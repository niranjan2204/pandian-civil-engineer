import { useState, useEffect } from 'react';
import { Menu, X, Phone, Building2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Cost Estimator', href: '#estimator' },
  { label: 'Blueprint', href: '#blueprint' },
  { label: 'Projects', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Quality', href: '#quality' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Active section detection
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-navy-900/95 backdrop-blur-xl shadow-2xl shadow-navy-950/30 border-b border-navy-800/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center group-hover:bg-gold-400 transition-all duration-300 group-hover:scale-105 shadow-lg shadow-gold-500/20">
              <Building2 className="w-5 h-5 text-navy-900" />
            </div>
            <div className="leading-tight">
              <div className="font-heading text-white font-bold text-lg tracking-wide">
                P. PANDIAN
              </div>
              <div className="text-gold-400 text-[10px] font-semibold tracking-[0.25em] uppercase">
                Civil Engineer
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-2 xl:px-3 py-1.5 text-xs xl:text-sm font-medium tracking-wide transition-colors duration-300 whitespace-nowrap group ${
                    isActive ? 'text-gold-400 font-bold' : 'text-gray-300 hover:text-gold-400'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold-400 rounded-full transition-all duration-300 ${
                    isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                  }`} />
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919488122397"
              className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25 hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2.5 hover:bg-white/10 rounded-xl transition-colors"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-navy-900/98 backdrop-blur-xl border-t border-navy-700/30 px-4 py-5 space-y-1 overflow-y-auto max-h-[85vh]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium tracking-wide transition-all ${
                  isActive
                    ? 'text-gold-400 bg-gold-500/10'
                    : 'text-gray-300 hover:text-gold-400 hover:bg-white/5'
                }`}
              >
                {isActive && <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />}
                {link.label}
              </a>
            );
          })}
          <div className="pt-4 border-t border-navy-700/30">
            <a
              href="tel:+919488122397"
              className="flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 px-5 py-3.5 rounded-xl font-bold text-sm transition-all w-full"
            >
              <Phone className="w-4 h-4" />
              Call Now – 94881 22397
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
