import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CTA() {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'visible' : ''}`}
        >
          <div className="relative overflow-hidden rounded-3xl">
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src="/images/hero-bg.png"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/92 to-navy-900/88" />
              <div className="absolute inset-0 blueprint-bg-dark" />
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-gold-500/3 rounded-full blur-3xl" />

            <div className="relative px-8 py-14 md:px-16 md:py-20 lg:px-20 lg:py-24">
              <div className="max-w-3xl mx-auto text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-6">
                  <div className="w-2 h-2 bg-gold-400 rounded-full animate-pulse-gold" />
                  <span className="text-gold-400 text-sm font-semibold tracking-wider uppercase">
                    Let&apos;s Build Together
                  </span>
                </div>

                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-5 leading-tight">
                  Have a Construction{' '}
                  <span className="gradient-text">Project in Mind?</span>
                </h2>
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
                  Let&apos;s discuss your project requirements and find the right
                  engineering solution.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="tel:+919488122397"
                    className="group flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-navy-900 px-8 py-4.5 rounded-xl font-bold text-base transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-1 w-full sm:w-auto justify-center"
                  >
                    <Phone className="w-5 h-5" />
                    Call 94881 22397
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  </a>
                  <a
                    href="https://wa.me/919488122397?text=Hello%20Mr.%20Pandian,%20I%20would%20like%20to%20discuss%20a%20civil%20engineering%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4.5 rounded-xl font-bold text-base transition-all duration-300 hover:shadow-xl hover:shadow-green-600/30 hover:-translate-y-1 w-full sm:w-auto justify-center"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Us
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
