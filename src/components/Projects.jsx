import { useState } from 'react';
import {
  Building2,
  Route,
  Landmark,
  Train,
  Factory,
  Droplets,
  Waves,
  Plane,
  TrainFront,
  Building,
  ArrowRight,
  X,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Cpu,
  Layers
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects (10)' },
  { id: 'buildings', label: 'Buildings & Commercial' },
  { id: 'transportation', label: 'Transportation & Transit' },
  { id: 'heavy', label: 'Heavy Civil & Water' },
];

const ALL_PROJECTS = [
  {
    id: 'residential',
    category: 'buildings',
    icon: Building2,
    title: 'Residential Buildings & Villas',
    shortDesc: 'Multi-storey residential complexes, individual villas & apartment blocks.',
    image: '/images/project-residential.png',
    scope: 'Structural design, architectural plan vetting, foundation analysis, daily site quality supervision and handover.',
    codes: 'IS 456:2000 (Plain & Reinforced Concrete), IS 875 (Design Loads), IS 1893 (Earthquake Resistant)',
    software: 'AutoCAD, STAAD Pro, Revit Architecture, MS Project',
    deliverables: ['Column Axis & Footing Layout', 'Beam & Slab Reinforcement BBS', 'Structural Stability Certificate', 'Site Material Quality Test Logs']
  },
  {
    id: 'commercial',
    category: 'buildings',
    icon: Building,
    title: 'Commercial Office Complexes',
    shortDesc: 'Modern commercial establishments, retail malls & corporate office towers.',
    image: '/images/project-commercial.png',
    scope: 'High-load column footing, post-tensioned beam design, glass facade structural support, parking basement design.',
    codes: 'IS 456, IS 13920 (Ductile Detailing), NBC 2016 Fire & Life Safety Standards',
    software: 'ETABS, STAAD Pro, AutoCAD 3D',
    deliverables: ['Basement Retaining Wall Design', 'Shear Wall & Frame Analysis', 'Comprehensive BOQ Estimation', 'HVAC/MEP Coordination Plans']
  },
  {
    id: 'highways',
    category: 'transportation',
    icon: Route,
    title: 'Highways & Urban Roads',
    shortDesc: 'Expressways, national highways, arterial city roads & paving.',
    image: '/images/project-highway.png',
    scope: 'Pavement structural design (Flexible & Rigid), subgrade CBR soil testing, stormwater culverts and alignment survey.',
    codes: 'IRC:37 (Flexible Pavement), IRC:58 (Rigid Pavement), MoRTH Specifications',
    software: 'AutoCAD Civil 3D, Total Station Survey Data, MX Road',
    deliverables: ['Cross Section & Longitudinal Profile', 'Embankment Compaction Reports', 'Drainage Culvert Structural Drawings', 'Material Sieve & Bitumen Logs']
  },
  {
    id: 'bridges',
    category: 'transportation',
    icon: Landmark,
    title: 'Bridges & Flyovers',
    shortDesc: 'Cable-stayed bridges, RCC girder bridges & elevated flyover structures.',
    image: '/images/project-bridge.png',
    scope: 'Pier & abutment design, pile foundation engineering, seismic isolator bearing design, live-load deflection verification.',
    codes: 'IRC:6 (Loads & Stresses), IRC:112 (Concrete Road Bridges), IRC:78 (Foundations)',
    software: 'MIDAS Civil, STAAD Pro, AutoCAD Structural Detailing',
    deliverables: ['Pier & Pile Cap Reinforcement Detail', 'Girder Pre-stressing Schedule', 'Expansion Joint & Bearing Specs', 'Load Test Verification Report']
  },
  {
    id: 'railway',
    category: 'transportation',
    icon: Train,
    title: 'Railway Infrastructure Projects',
    shortDesc: 'Railway track foundations, platform shelters, goods sheds & station yards.',
    image: '/images/project-metro.png',
    scope: 'Track bed civil formation, ballast stabilization, RCC platform design, foot overbridge (FOB) structural framing.',
    codes: 'Indian Railways Concrete Bridge Code, RDSO Specifications, IS 800 (Steel)',
    software: 'AutoCAD, STAAD Pro, MS Excel Bar Bending Schedules',
    deliverables: ['Track Embankment Stability Study', 'Platform Shelter Steel Framing Plans', 'Earthwork Quantity Computation', 'Drainage Channel Layout']
  },
  {
    id: 'industrial',
    category: 'buildings',
    icon: Factory,
    title: 'Industrial Facilities & PEB Sheds',
    shortDesc: 'Pre-Engineered factory buildings, logistics warehouses & manufacturing plants.',
    image: '/images/project-industrial.png',
    scope: 'Heavy machine pedestal design, PEB steel portal frames, industrial heavy-duty flooring (FM2 laser screed), crane girder supports.',
    codes: 'IS 800:2007 (General Steel Construction), IS 875 Part 3 (Wind Load for Sheds)',
    software: 'STAAD Pro Steel Design, AutoCAD, Tekla Structures (BIM)',
    deliverables: ['PEB Anchor Bolt & Base Plate Layout', 'Heavy Machinery Foundation Plan', 'Crane Gantry Girder Calculations', 'Gutter & Stormwater Network']
  },
  {
    id: 'water',
    category: 'heavy',
    icon: Droplets,
    title: 'Water Supply & Storm Drainage',
    shortDesc: 'Water distribution networks, underground sumps, pump houses & drainage canals.',
    image: '/images/project-water.png',
    scope: 'Hydraulic gradient analysis, water-retaining concrete structure design, underground RCC tank water-proofing specs.',
    codes: 'IS 3370 (Concrete Structures for Liquid Storage), CPHEEO Manual',
    software: 'WaterGEMS, AutoCAD Hydraulic Profile, MS Excel Hydraulic Calc',
    deliverables: ['RCC Water Sump Reinforcement Drawings', 'Pipe Gradient & Invert Level Profile', 'Pump House Structural Details', 'Hydrostatic Water Tightness Test Protocol']
  },
  {
    id: 'dams',
    category: 'heavy',
    icon: Waves,
    title: 'Dams & Irrigation Canals',
    shortDesc: 'Check dams, weir structures, irrigation canals & spillway channels.',
    image: '/images/project-dam.png',
    scope: 'Seepage analysis, gravity dam stability against overturning & sliding, masonry/concrete spillway hydraulic design.',
    codes: 'IS 6512 (Criteria for Design of Solid Gravity Dams), IS 10430 (Canal Lining)',
    software: 'GeoStudio (SLOPE/W & SEEP/W), AutoCAD, HEC-RAS',
    deliverables: ['Cross Section Stability Analysis Matrix', 'Canal Section & Regulating Gate Detail', 'Spillway Energy Dissipator Drawings', 'Grouting & Foundation Sealing Plan']
  },
  {
    id: 'airports',
    category: 'transportation',
    icon: Plane,
    title: 'Airports & Terminal Infrastructure',
    shortDesc: 'Terminal building framing, apron pavement, drainage & hangar facilities.',
    image: '/images/project-airport.png',
    scope: 'Pavement Classification Number (PCN) concrete design, wide-span hangar trusses, airport stormwater drainage.',
    codes: 'ICAO Aerodrome Design Manual (Part 3), FAA Standards, IS 800',
    software: 'FAARFIELD, STAAD Pro, AutoCAD Civil 3D',
    deliverables: ['Apron Heavy Duty Concrete Slab Detailing', 'Hangar Long-Span Steel Truss System', 'Subsurface Runway Drainage Layout', 'Load Bearing Apron Assessment']
  },
  {
    id: 'metro',
    category: 'transportation',
    icon: TrainFront,
    title: 'Metro Rail Viaducts & Stations',
    shortDesc: 'Elevated metro viaducts, U-girder spans, station piers & concourse decks.',
    image: '/images/project-metro.png',
    scope: 'Station superstructure analysis, pier arm cantilever design, precast segment erection coordination, vibration damping review.',
    codes: 'IRS Concrete Bridge Code, Metro Railway Design Criteria, IS 1893',
    software: 'ETABS, STAAD Pro, AutoCAD Structural Detailing',
    deliverables: ['Viaduct Pier & Pier Cap Reinforcement', 'Concourse & Platform Deck Slab Plans', 'Station Staircase & Escalator Trimmer Beams', 'Structural Vibration Assessment Report']
  }
];

export default function Projects() {
  const [ref, isVisible] = useScrollReveal(0.08);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'all'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 hidden xl:block dots-pattern w-48 h-48 opacity-25" />
      <div className="absolute bottom-20 right-10 hidden xl:block dots-pattern w-48 h-48 opacity-25" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <Layers className="w-4 h-4 text-gold-600" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Project Capabilities</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Projects We <span className="gradient-text">Handle</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive civil engineering capabilities spanning residential, commercial, industrial and heavy infrastructure
          </p>
          <div className="section-divider mt-6 mb-8" />

          {/* Category Tabs Filter */}
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-heading font-semibold text-xs md:text-sm transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-navy-900 text-gold-400 shadow-lg shadow-navy-900/20 scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-200/80 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div
          ref={ref}
          className={`stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5 ${
            isVisible ? 'visible' : ''
          }`}
        >
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-2xl overflow-hidden card-hover img-hover-zoom h-72 cursor-pointer shadow-md border border-gray-100 bg-navy-950"
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-transparent group-hover:from-navy-950/98 transition-all duration-300" />

              {/* Top Tag & Number */}
              <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 glass-card px-2.5 py-1 rounded-full">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[11px] font-medium text-white/80 glass-card px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3 text-gold-400" />
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 z-10">
                <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-gold-500/20 group-hover:scale-110 transition-transform">
                  <project.icon className="w-5 h-5 text-navy-900" />
                </div>
                <h3 className="font-heading font-bold text-white text-base leading-snug mb-1.5 group-hover:text-gold-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-xs line-clamp-2 leading-relaxed opacity-90">
                  {project.shortDesc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Project Technical Details Modal / Lightbox */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fade-in">
            <div
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-200 animate-scale-in relative max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Image banner */}
              <div className="relative h-48 w-full shrink-0">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-navy-900/80 text-white flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gold-500 flex items-center justify-center text-navy-950 shadow-lg">
                    <selectedProject.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-black text-xl md:text-2xl text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider">
                      Technical Civil Engineering Scope
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-5 text-gray-700">
                {/* Scope */}
                <div>
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-1.5 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gold-600" />
                    Engineering Scope & Execution
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    {selectedProject.scope}
                  </p>
                </div>

                {/* Applicable Codes */}
                <div>
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-1.5 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Indian Standard (IS) / IRC Design Codes
                  </h4>
                  <p className="text-gray-600 text-sm bg-emerald-50/60 p-3 rounded-xl border border-emerald-100/60 font-mono text-xs">
                    {selectedProject.codes}
                  </p>
                </div>

                {/* Software & Tools */}
                <div>
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-1.5 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-600" />
                    Software Analysis & Detailing
                  </h4>
                  <p className="text-gray-600 text-sm bg-blue-50/60 p-3 rounded-xl border border-blue-100/60 font-medium text-xs">
                    {selectedProject.software}
                  </p>
                </div>

                {/* Deliverables List */}
                <div>
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-2">
                    Client Deliverables
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.deliverables.map((d, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action in Modal */}
                <div className="pt-3 border-t border-gray-200 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/919488122397?text=Hello%20Mr.%20Pandian,%20I%20would%20like%20to%20discuss%20a%20project%20involving%20${encodeURIComponent(selectedProject.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white py-3 px-4 rounded-xl font-heading font-bold text-sm transition-all"
                  >
                    Enquire on WhatsApp
                  </a>
                  <a
                    href="tel:+919488122397"
                    className="flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white py-3 px-5 rounded-xl font-heading font-bold text-sm transition-all"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
