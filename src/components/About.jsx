import { GraduationCap, Target, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const qualifications = [
  { icon: GraduationCap, text: 'B.E – Civil Engineering', desc: 'Professional Qualification' },
  { icon: Target, text: 'Planning & Structural Design', desc: 'Core Expertise' },
  { icon: CheckCircle2, text: 'Quality-Focused Execution', desc: 'Engineering Standard' },
  { icon: MapPin, text: 'Based in Chennai, Tamil Nadu', desc: 'Service Location' },
];

export default function About() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section id="about" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-navy-900/3 rounded-full blur-3xl" />
      <div className="absolute top-20 right-20 hidden xl:block dots-pattern w-40 h-40 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'visible' : ''}`}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Visual with Image */}
            <div className="relative">
              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-navy-900/20">
                <img
                  src="/images/about-bg.png"
                  alt="Civil engineering planning - blueprints, hard hat and tools"
                  className="w-full h-[450px] md:h-[500px] object-cover"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />

                {/* Bottom info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="glass-card rounded-2xl p-5 md:p-6">
                    <div className="flex items-center gap-4">
                      {/* Monogram */}
                      <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-400 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-gold-500/30">
                        <span className="font-heading text-navy-900 font-black text-2xl">PP</span>
                      </div>
                      <div>
                        <h3 className="font-heading text-white font-bold text-xl">
                          P. Pandian, B.E
                        </h3>
                        <p className="text-gold-400 font-medium text-sm tracking-wider uppercase">
                          Civil Engineer
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating credential card */}
              <div className="absolute -top-5 -right-5 md:-top-6 md:-right-6 z-10 animate-float">
                <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-navy-900 text-sm">B.E – Civil</div>
                      <div className="text-gray-500 text-xs">Engineering</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-4 border-b-4 border-gold-500/20 rounded-bl-3xl" />
            </div>

            {/* Right - Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
                <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                <span className="text-gold-600 text-sm font-semibold tracking-wide">About</span>
              </div>

              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-6 leading-tight">
                Building With Precision.{' '}
                <span className="gradient-text">Delivering With Trust.</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                P. Pandian, B.E is a Civil Engineer providing professional civil
                engineering services with a focus on planning, structural design,
                site supervision, quality control, project management and
                maintenance.
              </p>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                With a commitment to engineering precision and quality-focused execution,
                every project is handled with meticulous site coordination, timely delivery,
                and complete client satisfaction.
              </p>

              {/* Qualification cards */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {qualifications.map((q, i) => (
                  <div
                    key={i}
                    className="group flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 border border-gray-100 hover:border-gold-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="w-10 h-10 bg-navy-900 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold-500 transition-colors duration-300">
                      <q.icon className="w-5 h-5 text-gold-400 group-hover:text-navy-900 transition-colors duration-300" />
                    </div>
                    <div>
                      <span className="text-navy-900 font-semibold text-sm block">
                        {q.text}
                      </span>
                      <span className="text-gray-400 text-xs">{q.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 font-bold text-sm transition-colors"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
