import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Phone } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FAQS = [
  {
    q: 'Why do I need a qualified Civil Engineer before starting building construction in Chennai?',
    a: 'A qualified Civil Engineer ensures your building is structurally safe against earth pressure, wind loads, and seismic forces according to IS 456 & IS 1893. In addition to structural safety, a civil engineer optimizes your steel, cement, and concrete quantities, saving you up to 15-20% in avoidable material wastage while ensuring CMDA / Corporation compliance.'
  },
  {
    q: 'What is the role of Soil Testing & Safe Bearing Capacity (SBC) analysis?',
    a: 'Chennai soil conditions vary widely—from marine clay in coastal areas to hard rock in Guindy or loose silty sand in Velachery. Soil testing determines the Safe Bearing Capacity (SBC) and water table depth, which dictates whether your project requires isolated spread footings, raft foundations, or under-reamed piles, preventing future wall cracks or foundation sinking.'
  },
  {
    q: 'What structural drawings and deliverables will I receive for my project?',
    a: 'You will receive a complete structural package including: 1) Column Axis Grid & Footing Layout, 2) Plinth & Grade Beam reinforcement details, 3) Floor Beam cross-sections & Slab schedules, 4) Staircase & Overhead Tank structural drawings, 5) Bar Bending Schedule (BBS), and 6) Structural Stability Certificate.'
  },
  {
    q: 'How does on-site Quality Supervision benefit my construction project?',
    a: 'Site supervision guarantees that the contractor adheres to the structural drawings. We supervise shuttering alignment, rebar cover blocks (25mm-50mm), concrete slump test, vibration compaction, cube casting for strength testing, and proper 14 to 21-day curing.'
  },
  {
    q: 'Can you assist with Quantity Surveying, BOQ preparation, and Contractor Bill Verification?',
    a: 'Yes. We prepare detailed Bill of Quantities (BOQ) with accurate material estimates before work begins. During construction, we measure executed site work and verify contractor running account (RA) bills against actual measurements to ensure you only pay for genuine work done.'
  },
  {
    q: 'What areas in Chennai and Tamil Nadu do you cover for civil engineering services?',
    a: 'Our office is in KK Nagar, Chennai, and we provide active on-site civil engineering, structural design, and supervision services across all major Chennai zones (Anna Nagar, T. Nagar, OMR, Guindy, Porur, Tambaram, Velachery, Ambattur, Vadapalani) as well as project consultancy across Tamil Nadu.'
  }
];

export default function FAQ() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-10 left-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <HelpCircle className="w-4 h-4 text-gold-600" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Frequently Asked Questions</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Got Questions? <span className="gradient-text">Expert Answers</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            Everything you need to know about planning, structural safety, site supervision, and civil engineering costs
          </p>
          <div className="section-divider mt-6" />
        </div>

        {/* FAQ List */}
        <div ref={ref} className={`space-y-4 ${isVisible ? 'reveal visible' : 'reveal'}`}>
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all duration-300 hover:border-gold-500/30"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 md:p-6 flex items-center justify-between gap-4 font-heading font-bold text-base md:text-lg text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-navy-900 text-gold-400 text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-navy-900">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-gold-600" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 md:px-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50/50">
                    <p className="pl-10">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Box */}
        <div className="mt-10 bg-gradient-to-r from-navy-900 to-navy-950 text-white rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-navy-800 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/30 flex items-center justify-center shrink-0 text-gold-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <div className="font-heading font-bold text-white text-base">Have a specific question about your plot or building?</div>
              <div className="text-xs text-gray-400">Speak directly with P. Pandian, Civil Engineer</div>
            </div>
          </div>
          <a
            href="tel:+919488122397"
            className="shrink-0 inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-heading font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md shadow-gold-500/20"
          >
            <Phone className="w-4 h-4" />
            Call 94881 22397
          </a>
        </div>
      </div>
    </section>
  );
}
