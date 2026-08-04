import { ClipboardCheck, Target, Clock, Users } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const reasons = [
  {
    icon: ClipboardCheck,
    title: 'Professional Planning',
    description:
      'Every project begins with meticulous planning, detailed estimation, and a clear roadmap for efficient execution from start to finish.',
    number: '01',
  },
  {
    icon: Target,
    title: 'Quality-Focused Execution',
    description:
      'Strict adherence to IS codes and engineering standards ensuring durable, safe, and high-quality construction outcomes.',
    number: '02',
  },
  {
    icon: Clock,
    title: 'Timely Project Delivery',
    description:
      'Disciplined project scheduling and proactive site supervision to ensure projects are delivered on time and within budget.',
    number: '03',
  },
  {
    icon: Users,
    title: 'Client-Centric Approach',
    description:
      'Transparent communication, regular progress updates, and a commitment to understanding and meeting client requirements.',
    number: '04',
  },
];

export default function WhyChooseUs() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section className="py-20 md:py-28 bg-navy-900 relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 blueprint-bg-dark" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/3 rounded-full blur-3xl" />
      {/* Decorative dots */}
      <div className="absolute bottom-20 right-20 hidden xl:block">
        <div className="grid grid-cols-6 gap-2 opacity-10">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-5">
            <div className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            <span className="text-gold-400 text-sm font-semibold tracking-wide">Why Us</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Why Choose <span className="gradient-text">P. Pandian?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Trusted civil engineering services built on professionalism, quality and reliability
          </p>
          <div className="section-divider mt-6" />
        </div>

        {/* Cards */}
        <div
          ref={ref}
          className={`stagger-children grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 ${
            isVisible ? 'visible' : ''
          }`}
        >
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="group relative glass-card rounded-2xl p-7 md:p-8 hover:bg-white/12 transition-all duration-400 hover:-translate-y-2"
            >
              {/* Number watermark */}
              <span className="absolute top-4 right-5 font-heading text-5xl font-black text-white/[0.03] group-hover:text-gold-500/10 transition-colors duration-300">
                {reason.number}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-gold-500/20 group-hover:scale-110">
                <reason.icon className="w-6 h-6 text-gold-400 group-hover:text-navy-900 transition-colors duration-300" />
              </div>

              <h3 className="font-heading font-bold text-white text-lg mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {reason.description}
              </p>

              {/* Bottom accent */}
              <div className="mt-6 h-0.5 bg-gradient-to-r from-gold-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
