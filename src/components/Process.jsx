import { MessageSquare, MapPin, PenTool, HardHat, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Consultation',
    description: 'Initial discussion to understand project requirements and scope.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: MapPin,
    number: '02',
    title: 'Site Assessment',
    description: 'Detailed site visit, survey and feasibility analysis.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Planning & Design',
    description: 'Structural design, estimation and project scheduling.',
    color: 'from-gold-500 to-gold-600',
  },
  {
    icon: HardHat,
    number: '04',
    title: 'Execution & Supervision',
    description: 'On-site supervision ensuring quality and safety compliance.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: CheckCircle2,
    number: '05',
    title: 'Quality Check & Handover',
    description: 'Final inspection, testing and project handover.',
    color: 'from-rose-500 to-rose-600',
  },
];

export default function Process() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full blueprint-bg" />
      <div className="absolute top-20 right-20 hidden xl:block dots-pattern w-32 h-32 opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Our Process</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            A systematic 5-step approach for every project
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'visible' : ''}`}
        >
          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute top-[44px] left-[10%] right-[10%] h-1 bg-gray-200 rounded-full" />
              <div
                className="absolute top-[44px] left-[10%] h-1 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full transition-all duration-1500"
                style={{ width: isVisible ? '80%' : '0%' }}
              />

              <div className="grid grid-cols-5 gap-6">
                {steps.map((step, i) => (
                  <div key={i} className="text-center relative group">
                    {/* Circle node */}
                    <div className={`w-[88px] h-[88px] mx-auto bg-white border-3 border-gold-500 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-xl shadow-gold-500/15 group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Step number */}
                    <div className="font-heading text-gold-500 font-bold text-sm mb-2 tracking-wider">
                      STEP {step.number}
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-bold text-navy-900 text-base mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="lg:hidden">
            <div className="relative pl-10 sm:pl-14">
              {/* Vertical line */}
              <div className="absolute left-[19px] sm:left-[23px] top-0 bottom-0 w-0.5 bg-gray-200" />
              <div
                className="absolute left-[19px] sm:left-[23px] top-0 w-0.5 bg-gradient-to-b from-gold-500 to-gold-400 transition-all duration-1500 rounded-full"
                style={{ height: isVisible ? '100%' : '0%' }}
              />

              <div className="space-y-8">
                {steps.map((step, i) => (
                  <div key={i} className="relative">
                    {/* Circle node */}
                    <div className="absolute -left-10 sm:-left-14 w-[38px] sm:w-[46px] h-[38px] sm:h-[46px] bg-white border-2 border-gold-500 rounded-full flex items-center justify-center z-10 shadow-lg">
                      <div className={`w-7 sm:w-8 h-7 sm:h-8 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center`}>
                        <step.icon className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white" />
                      </div>
                    </div>

                    {/* Content card */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 ml-3 hover:border-gold-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-heading text-gold-500 font-bold text-xs tracking-wider bg-gold-500/10 px-2 py-0.5 rounded-full">
                          STEP {step.number}
                        </span>
                        <h3 className="font-heading font-bold text-navy-900 text-base">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
