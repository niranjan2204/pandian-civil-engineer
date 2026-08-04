import { useState } from 'react';
import {
  Layers,
  Box,
  Compass,
  FileCheck2,
  Cpu,
  Eye,
  CheckCircle,
  Sparkles,
  Info,
  Maximize2
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const BLUEPRINT_MODES = [
  {
    id: 'structural',
    name: 'Structural Framing',
    icon: Box,
    desc: 'Columns, Plinth & Tie Beams, RC Slabs (IS 456:2000)',
    tag: 'Structural Engineering',
    features: ['Column Axis Grid & Offsets', 'Beam Cross-sections & Spans', 'Load Bearing Calculation', 'Footing Depth Specifications']
  },
  {
    id: 'cad3d',
    name: '3D BIM Wireframe',
    icon: Layers,
    desc: 'Volumetric spatial modeling & clash detection via Revit',
    tag: '3D Modeling',
    features: ['Spatial Volume Analysis', 'Structural-MEP Clash Prevention', 'Accurate Material Quantity Takeoff', 'Sun Path & Orientation']
  },
  {
    id: 'rebar',
    name: 'Rebar & Ductile Detailing',
    icon: FileCheck2,
    desc: 'Bar Bending Schedule (BBS) & IS 13920 Earthquake detailing',
    tag: 'Reinforcement Design',
    features: ['Fe 550D TMT Reinforcement Matrix', 'Shear Stirrup Spacing (100-150mm)', 'Development Length (Ld) Compliance', 'Lapping Zone Offsets']
  }
];

const HOTSPOTS = [
  { top: '24%', left: '32%', title: 'Primary Column (C1)', detail: 'M25 Concrete Grade with 8-nos 16mm Fe 550D rebar & 8mm stirrups @ 100mm c/c spacing' },
  { top: '48%', left: '55%', title: 'Continuous Main Beam (B3)', detail: '230mm x 450mm section designed for negative bending moment at support and deflection limits' },
  { top: '68%', left: '25%', title: 'Isolated Spread Footing', detail: '1.8m x 1.8m Trapezoidal footing depth anchored on stiff clay/hard strata (SBC: 200 kN/m²)' },
  { top: '35%', left: '76%', title: 'Two-Way RCC Slab (S1)', detail: '125mm thickness with high-yield strength deformed bars spaced according to IS 456' }
];

export default function BlueprintViewer() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [activeMode, setActiveMode] = useState('structural');
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0]);

  const currentMode = BLUEPRINT_MODES.find(m => m.id === activeMode);

  return (
    <section id="blueprint" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-bg opacity-70" />
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <Compass className="w-4 h-4 text-gold-600" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Design Standards</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Structural Design & <span className="gradient-text">CAD Blueprint Showcase</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Explore how engineering precision, Indian Standard codes, and modern CAD/BIM tools come together in our plans
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Main Visualizer Container */}
          <div className="bg-navy-900 rounded-3xl p-6 md:p-8 lg:p-10 border border-navy-800 shadow-2xl shadow-navy-950/40 text-white">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-navy-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-base">Interactive Plan Inspector</div>
                  <div className="text-xs text-gray-400">IS 456:2000 • IS 1893:2016 • IS 875 (Part 1-3)</div>
                </div>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex flex-wrap gap-2 bg-navy-950/80 p-1.5 rounded-2xl border border-navy-800">
                {BLUEPRINT_MODES.map((mode) => {
                  const isActive = activeMode === mode.id;
                  const Icon = mode.icon;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setActiveMode(mode.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-semibold text-xs transition-all duration-300 ${
                        isActive
                          ? 'bg-gold-500 text-navy-950 shadow-md shadow-gold-500/20'
                          : 'text-gray-400 hover:text-white hover:bg-navy-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{mode.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid Area: Viewer (Left 7 cols) & Technical Inspector Panel (Right 5 cols) */}
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left: Blueprint Graphic Display with Interactive Hotspots */}
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-navy-700 bg-navy-950 group">
                <div className="relative h-[380px] sm:h-[420px] md:h-[460px] w-full">
                  <img
                    src="/images/cad-blueprint.png"
                    alt="Civil Engineering 3D CAD Blueprint BIM structural model"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Blueprint Grid overlay */}
                  <div className="absolute inset-0 blueprint-bg-dark opacity-40 pointer-events-none" />

                  {/* Hotspots */}
                  {HOTSPOTS.map((spot, idx) => {
                    const isSelected = activeHotspot.title === spot.title;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveHotspot(spot)}
                        style={{ top: spot.top, left: spot.left }}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 group/pin z-20"
                        title={spot.title}
                      >
                        <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                          isSelected
                            ? 'bg-gold-500 text-navy-950 ring-4 ring-gold-400/40 scale-125'
                            : 'bg-navy-900/90 text-gold-400 border border-gold-500/60 hover:scale-110 hover:bg-gold-500 hover:text-navy-950'
                        }`}>
                          <span className="font-heading font-black text-xs">{idx + 1}</span>
                        </span>
                        {/* Pulse animation */}
                        <span className={`absolute inset-0 rounded-full bg-gold-400 opacity-40 ${isSelected ? 'animate-ping' : ''}`} />
                      </button>
                    );
                  })}

                  {/* Current Active Hotspot Floating Overlay Card */}
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <div className="glass-card rounded-2xl p-4 border border-gold-500/30 backdrop-blur-md bg-navy-950/85">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gold-500 text-navy-950 font-heading font-bold flex items-center justify-center shrink-0 text-xs">
                          <Info className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-heading font-bold text-sm text-gold-400">{activeHotspot.title}</div>
                          <div className="text-xs text-gray-300 mt-0.5 leading-relaxed">{activeHotspot.detail}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Technical Specifications & Features Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400 bg-gold-500/10 border border-gold-500/20 px-3 py-1 rounded-full inline-block mb-3">
                    {currentMode.tag}
                  </span>
                  <h3 className="font-heading font-black text-2xl md:text-3xl text-white mb-2">
                    {currentMode.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {currentMode.desc}
                  </p>
                </div>

                {/* Key Capabilities */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                    Key Technical Deliverables
                  </div>
                  {currentMode.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 bg-navy-950/70 p-3.5 rounded-xl border border-navy-800">
                      <CheckCircle className="w-4 h-4 text-gold-400 shrink-0" />
                      <span className="text-xs font-medium text-gray-200">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Software Stack Badges */}
                <div className="pt-2">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-2.5">Software Tools Utilized</div>
                  <div className="flex flex-wrap gap-2">
                    {['AutoCAD 2026', 'STAAD Pro v8i', 'ETABS 21', 'Autodesk Revit', 'MS Excel BBS'].map((tool, i) => (
                      <span key={i} className="text-xs bg-navy-950 px-3 py-1.5 rounded-lg border border-navy-800 text-gray-300 font-medium">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-heading font-bold text-sm transition-colors pt-2 group"
                >
                  <span>Request Custom Structural Drawing for Your Site</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
