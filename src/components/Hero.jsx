import { Phone, MessageCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { useTypingEffect } from '../hooks/useAnimations';

const typingTexts = [
  'Planning Today.',
  'Building Tomorrow.',
  'Engineering Excellence.',
  'Quality Construction.',
];

export default function Hero() {
  const typedText = useTypingEffect(typingTexts, 90, 50, 2200);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Full background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt="Construction site background"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-900/40" />
        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 blueprint-bg-dark" />
      </div>

      {/* Animated decorative elements */}
      <div className="absolute top-32 right-20 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-gold-500/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      {/* Decorative dots */}
      <div className="absolute top-40 right-40 hidden xl:block">
        <div className="grid grid-cols-5 gap-2 opacity-20">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content - 7 columns */}
          <div className="lg:col-span-7 animate-slide-in-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-8">
              <div className="w-2 h-2 bg-gold-400 rounded-full animate-pulse-gold" />
              <span className="text-gold-400 text-sm font-semibold tracking-wider uppercase">
                Civil Engineering Professional
              </span>
            </div>

            {/* Name */}
            <div className="mb-2">
              <span className="text-gold-400 font-heading font-bold text-xl md:text-2xl tracking-wider">
                P. PANDIAN, B.E
              </span>
            </div>
            <div className="text-white/50 text-sm font-medium tracking-[0.4em] uppercase mb-8">
              Civil Engineer • Chennai
            </div>

            {/* Headline with typing effect */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.1] mb-4">
              <span className="gradient-text-white">Planning Today.</span>
            </h1>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] mb-3">
              <span className="gradient-text">Building Tomorrow.</span>
            </h2>

            {/* Typing effect line */}
            <div className="h-10 mb-6 flex items-center">
              <span className="text-gold-400/80 font-heading text-lg md:text-xl font-medium">
                {typedText}
              </span>
              <span className="w-0.5 h-6 bg-gold-400 ml-1 animate-pulse" />
            </div>

            {/* Description */}
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              Professional civil engineering solutions focused on quality,
              safety, precision and timely project delivery.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-10">
              <a
                href="tel:+919488122397"
                className="group flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-900 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-1 text-center"
              >
                <Phone className="w-4 h-4 group-hover:animate-pulse" />
                Call Now
              </a>
              <a
                href="https://wa.me/919488122397?text=Hello%20Mr.%20Pandian,%20I%20would%20like%20to%20discuss%20a%20civil%20engineering%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-500 text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-xl hover:shadow-green-600/30 hover:-translate-y-1 text-center"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex items-center justify-center gap-2.5 glass-card hover:bg-white/10 text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:-translate-y-1 text-center"
              >
                View Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-8 md:gap-10">
              {[
                { label: 'Planning', value: '✦' },
                { label: 'Design', value: '✦' },
                { label: 'Quality', value: '✦' },
                { label: 'Delivery', value: '✦' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-gold-400 text-xs">{stat.value}</span>
                  <span className="text-gray-400 text-xs sm:text-sm font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Portrait + Visual - 5 columns */}
          <div className="block mt-10 lg:mt-0 lg:col-span-5 animate-slide-in-right">
            <div className="relative max-w-sm sm:max-w-md lg:max-w-none mx-auto">
              {/* Main portrait container */}
              <div className="relative z-10">
                <div className="relative overflow-hidden rounded-3xl border-2 border-gold-500/20 shadow-2xl shadow-navy-950/50">
                  <img
                    src="/images/portrait.png"
                    alt="P. Pandian, B.E - Civil Engineer"
                    className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-top"
                    loading="eager"
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent pointer-events-none" />

                  {/* Name card overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <div className="glass-card rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 backdrop-blur-md">
                      <div className="font-heading text-gold-400 font-bold text-lg sm:text-xl">
                        P. PANDIAN, B.E
                      </div>
                      <div className="text-gray-300 text-xs sm:text-sm tracking-wider uppercase mt-0.5">
                        CIVIL ENGINEER • CHENNAI
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating accent cards */}
              <div className="absolute -top-4 -left-3 sm:-top-6 sm:-left-6 z-20 animate-float">
                <div className="bg-gold-500 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl shadow-gold-500/20 border border-gold-400">
                  <div className="text-navy-900 font-heading font-black text-base sm:text-lg">B.E</div>
                  <div className="text-navy-900/70 text-[10px] sm:text-xs font-semibold">Civil Eng.</div>
                </div>
              </div>

              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 z-20 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="glass-card rounded-xl sm:rounded-2xl px-4 py-2 sm:px-5 sm:py-3 shadow-xl border border-gold-500/20">
                  <div className="text-gold-400 font-heading font-bold text-xs sm:text-sm">Chennai</div>
                  <div className="text-gray-400 text-[10px] sm:text-xs">Tamil Nadu, India</div>
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border-2 border-gold-500/10 rounded-full animate-rotate-slow pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-gold-500/5 rounded-full pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.5s' }}>
        <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 text-gold-400 animate-bounce" />
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 80L48 72C96 64 192 48 288 40C384 32 480 32 576 36C672 40 768 48 864 52C960 56 1056 56 1152 48C1248 40 1344 24 1392 16L1440 8V80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
