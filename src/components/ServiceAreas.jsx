import { MapPin, Navigation, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ZONES = [
  {
    name: 'Central Chennai (HQ Zone)',
    badge: 'Head Office',
    areas: ['KK Nagar (77th Street)', 'Ashok Nagar', 'Vadapalani', 'T. Nagar', 'Kodambakkam', 'Nungambakkam', 'Saidapet']
  },
  {
    name: 'South Chennai & IT Corridor',
    badge: 'Rapid Growth Hub',
    areas: ['OMR (Old Mahabalipuram Rd)', 'ECR (East Coast Road)', 'Velachery', 'Guindy', 'Adyar & Besant Nagar', 'Medavakkam & Perumbakkam', 'Tambaram & Chromepet']
  },
  {
    name: 'West Chennai & Industrial',
    badge: 'Commercial & PEB',
    areas: ['Porur & Ramapuram', 'Iyyappanthangal', 'Mogappair & Nolambur', 'Ambattur Industrial Estate', 'Poonamallee', 'Avadi', 'Maduravoyal']
  },
  {
    name: 'North Chennai & Suburbs',
    badge: 'Urban Development',
    areas: ['Anna Nagar (East/West)', 'Kilpauk & Shenoy Nagar', 'Koyambedu', 'Perambur', 'Kolathur', 'Madhavaram', 'Tiruvottiyur']
  }
];

export default function ServiceAreas() {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section id="locations" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background blueprint */}
      <div className="absolute inset-0 blueprint-bg opacity-50" />
      <div className="absolute top-0 right-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <Navigation className="w-4 h-4 text-gold-600" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Service Coverage</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Serving Chennai & <span className="gradient-text">Across Tamil Nadu</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Active on-site civil engineering supervision, structural consultations and planning services across all key zones
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Main Office Feature Card */}
          <div className="bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 rounded-3xl p-6 md:p-8 text-white mb-10 border border-navy-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center shrink-0 text-navy-950 shadow-lg shadow-gold-500/20">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-gold-400 uppercase tracking-widest bg-gold-500/10 px-2.5 py-0.5 rounded-full inline-block mb-1">
                  Civil Engineering Office
                </span>
                <h3 className="font-heading font-black text-xl md:text-2xl text-white">
                  AP1273, 2nd Floor, 77th Street, 12th Sector, KK Nagar, Chennai – 600078
                </h3>
                <p className="text-gray-400 text-xs mt-1">
                  Accessible from Ashok Nagar Metro & Vadapalani Junction
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/AP1273+2nd+Floor+77th+Street+12th+Sector+KK+Nagar+Chennai+600078"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 px-6 py-3 rounded-xl font-heading font-bold text-sm transition-all shadow-md hover:scale-105"
            >
              <span>Get Directions</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Chennai Zones Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {ZONES.map((zone, idx) => (
              <div
                key={idx}
                className="bg-gray-50/80 rounded-2xl p-6 border border-gray-200/80 hover:border-gold-500/40 hover:bg-white transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-navy-900 bg-gray-200/80 px-2.5 py-0.5 rounded-full group-hover:bg-gold-500/20 group-hover:text-gold-700 transition-colors">
                    {zone.badge}
                  </span>
                </div>

                <h4 className="font-heading font-bold text-navy-900 text-base mb-3 group-hover:text-gold-600 transition-colors">
                  {zone.name}
                </h4>

                <ul className="space-y-2">
                  {zone.areas.map((area, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Statewide Coverage Banner */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 text-center">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Tamil Nadu District Infrastructure & Project Consultancy
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2 text-xs text-navy-900 font-medium">
              {['Chengalpattu', 'Kanchipuram', 'Tiruvallur', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Vellore', 'Erode', 'Tirunelveli', 'Thanjavur'].map((dist, i) => (
                <span key={i} className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-2xs">
                  ✦ {dist}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
