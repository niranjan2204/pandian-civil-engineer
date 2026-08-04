import { ClipboardCheck, HardHat, Clock, ThumbsUp, Award, Shield } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const highlights = [
  {
    icon: ClipboardCheck,
    title: 'Professional Planning',
    desc: 'Detailed project planning & estimation for every project',
    color: 'from-blue-500/10 to-blue-600/10',
    iconBg: 'bg-blue-500',
  },
  {
    icon: HardHat,
    title: 'Quality Construction',
    desc: 'IS code compliant execution with premium materials',
    color: 'from-gold-500/10 to-gold-600/10',
    iconBg: 'bg-gold-500',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Disciplined scheduling for timely project completion',
    color: 'from-emerald-500/10 to-emerald-600/10',
    iconBg: 'bg-emerald-500',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    desc: 'Client-centric approach with transparent communication',
    color: 'from-purple-500/10 to-purple-600/10',
    iconBg: 'bg-purple-500',
  },
];

export default function TrustHighlights() {
  const [ref, isVisible] = useScrollReveal(0.2);

  return (
    <section className="relative -mt-1 bg-white py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decorative top line */}
        <div className="section-divider mb-10" />

        <div
          ref={ref}
          className={`stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 ${isVisible ? 'visible' : ''}`}
        >
          {highlights.map((item, i) => (
            <div
              key={i}
              className={`group relative bg-gradient-to-br ${item.color} rounded-2xl p-6 md:p-7 card-hover border border-gray-100/80 hover:border-gold-500/30 overflow-hidden`}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className={`inline-flex items-center justify-center w-14 h-14 ${item.iconBg} rounded-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 text-base md:text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
