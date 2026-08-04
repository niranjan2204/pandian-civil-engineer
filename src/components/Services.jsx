import { useState } from 'react';
import {
  ClipboardList,
  Building,
  Eye,
  ShieldCheck,
  Calculator,
  FolderKanban,
  Wrench,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    icon: ClipboardList,
    title: 'Planning & Estimation',
    description: 'Comprehensive project planning and cost analysis for efficient execution.',
    details: ['Project Planning', 'Cost Estimation', 'Project Scheduling', 'Approval Assistance'],
    accent: 'from-blue-500 to-blue-600',
    accentLight: 'from-blue-500/10 to-blue-600/5',
    number: '01',
  },
  {
    icon: Building,
    title: 'Structural Design',
    description: 'Precise structural engineering with industry-standard software tools.',
    details: ['Building Plan Verification', 'Foundation, Beam, Column & Slab Design', 'AutoCAD', 'STAAD Pro', 'ETABS', 'Revit'],
    accent: 'from-gold-500 to-gold-600',
    accentLight: 'from-gold-500/10 to-gold-600/5',
    number: '02',
  },
  {
    icon: Eye,
    title: 'Site Supervision',
    description: 'On-ground monitoring to ensure quality and safety at every stage.',
    details: ['Daily Site Monitoring', 'Labour Management', 'Material Quality Check', 'Safety Supervision'],
    accent: 'from-emerald-500 to-emerald-600',
    accentLight: 'from-emerald-500/10 to-emerald-600/5',
    number: '03',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Control',
    description: 'Rigorous testing and IS code compliance for durable construction.',
    details: ['Cement, Steel & Concrete Testing', 'Cube Test & Slump Test', 'IS Code Compliance'],
    accent: 'from-purple-500 to-purple-600',
    accentLight: 'from-purple-500/10 to-purple-600/5',
    number: '04',
  },
  {
    icon: Calculator,
    title: 'Quantity Survey & Billing',
    description: 'Accurate measurement and cost verification for project transparency.',
    details: ['BOQ Preparation', 'Quantity Measurement', 'Contractor Bill Verification', 'Cost Control'],
    accent: 'from-orange-500 to-orange-600',
    accentLight: 'from-orange-500/10 to-orange-600/5',
    number: '05',
  },
  {
    icon: FolderKanban,
    title: 'Project Management',
    description: 'End-to-end project coordination for seamless delivery.',
    details: ['Project Execution', 'Time & Cost Management', 'Client, Consultant & Contractor Coordination'],
    accent: 'from-cyan-500 to-cyan-600',
    accentLight: 'from-cyan-500/10 to-cyan-600/5',
    number: '06',
  },
  {
    icon: Wrench,
    title: 'Maintenance Services',
    description: 'Post-construction inspection, repair and safety assessment.',
    details: ['Building Inspection', 'Repair & Renovation', 'Structural Safety Assessment'],
    accent: 'from-rose-500 to-rose-600',
    accentLight: 'from-rose-500/10 to-rose-600/5',
    number: '07',
  },
];

function ServiceCard({ service }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover hover:border-gold-500/20">
      {/* Top accent gradient line */}
      <div className={`h-1 bg-gradient-to-r ${service.accent}`} />

      <div className="p-6 md:p-7">
        {/* Header with number */}
        <div className="flex items-start justify-between mb-5">
          <div className={`w-14 h-14 bg-gradient-to-br ${service.accentLight} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <service.icon className="w-6 h-6 text-navy-900" />
          </div>
          <span className="font-heading text-3xl font-black text-gray-100 group-hover:text-gold-500/20 transition-colors duration-300">
            {service.number}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-navy-900 text-lg mb-2.5">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Expandable Details */}
        <div
          className={`overflow-hidden transition-all duration-400 ease-out ${
            isExpanded ? 'max-h-64 opacity-100 mb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <ul className="space-y-2.5">
              {service.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                  <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.accent} rounded-full mt-1.5 shrink-0`} />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-1.5 text-gold-600 hover:text-gold-500 text-sm font-semibold transition-colors group/btn"
        >
          {isExpanded ? (
            <>
              Show Less
              <ChevronUp className="w-4 h-4 group-hover/btn:-translate-y-0.5 transition-transform" />
            </>
          ) : (
            <>
              Learn More
              <ChevronDown className="w-4 h-4 group-hover/btn:translate-y-0.5 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const [ref, isVisible] = useScrollReveal(0.08);

  return (
    <section id="services" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/3 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-60 h-60 bg-navy-900/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Our Services</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Services We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive civil engineering services from planning to project completion
          </p>
          <div className="section-divider mt-6" />
        </div>

        {/* Service Cards Grid */}
        <div
          ref={ref}
          className={`stagger-children grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 ${
            isVisible ? 'visible' : ''
          }`}
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
