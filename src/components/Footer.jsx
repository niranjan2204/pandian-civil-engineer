import { Building2, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Planning & Estimation',
  'Structural Design',
  'Site Supervision',
  'Quality Control',
  'Quantity Survey',
  'Project Management',
];

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      {/* Background pattern */}
      <div className="absolute inset-0 blueprint-bg-dark opacity-50" />

      <div className="relative pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-gold-500 rounded-xl flex items-center justify-center shadow-lg shadow-gold-500/20">
                  <Building2 className="w-5 h-5 text-navy-900" />
                </div>
                <div>
                  <div className="font-heading text-white font-bold text-lg">
                    P. PANDIAN, B.E
                  </div>
                  <div className="text-gold-400 text-[10px] font-semibold tracking-[0.25em] uppercase">
                    Civil Engineer
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 max-w-xs">
                Professional civil engineering services focused on planning, design, quality and timely delivery.
              </p>
              <p className="text-gray-400 text-sm italic font-heading">
                &ldquo;Planning Today, Building Tomorrow&rdquo;
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading text-white font-bold text-sm uppercase tracking-wider mb-5">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2.5 group"
                    >
                      <span className="w-1 h-1 bg-gold-500/40 rounded-full group-hover:bg-gold-400 group-hover:w-2 transition-all duration-200" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-heading text-white font-bold text-sm uppercase tracking-wider mb-5">
                Services
              </h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      onClick={(e) => handleNavClick(e, '#services')}
                      className="text-gray-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2.5 group"
                    >
                      <span className="w-1 h-1 bg-gold-500/40 rounded-full group-hover:bg-gold-400 group-hover:w-2 transition-all duration-200" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-heading text-white font-bold text-sm uppercase tracking-wider mb-5">
                Contact Info
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:+919488122397"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold-400 text-sm transition-colors group"
                >
                  <div className="w-9 h-9 bg-navy-900 border border-navy-800 rounded-lg flex items-center justify-center group-hover:border-gold-500/30 transition-colors">
                    <Phone className="w-4 h-4 text-gold-500" />
                  </div>
                  94881 22397
                </a>
                <a
                  href="mailto:pandiancivilian@gmail.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold-400 text-sm transition-colors group"
                >
                  <div className="w-9 h-9 bg-navy-900 border border-navy-800 rounded-lg flex items-center justify-center group-hover:border-gold-500/30 transition-colors">
                    <Mail className="w-4 h-4 text-gold-500" />
                  </div>
                  pandiancivilian@gmail.com
                </a>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <div className="w-9 h-9 bg-navy-900 border border-navy-800 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-gold-500" />
                  </div>
                  <span>
                    KK Nagar, Chennai 600078,
                    <br />
                    Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-navy-800/50 pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-gray-600 text-xs">
                © 2026 P. Pandian. All Rights Reserved.
              </p>
              <p className="text-gray-700 text-xs">
                Civil Engineering Services • Chennai, Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
