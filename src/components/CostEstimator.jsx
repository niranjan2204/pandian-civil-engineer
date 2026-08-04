import { useState, useId } from 'react';
import {
  Calculator,
  Building2,
  Layers,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  HelpCircle,
  Shield,
  FileSpreadsheet
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PROJECT_TYPES = [
  { id: 'residential', name: 'Residential House / Villa', baseRate: 2100, desc: 'Independent homes, duplex villas & residential units', durationMultiplier: 1 },
  { id: 'commercial', name: 'Commercial Complex', baseRate: 2500, desc: 'Office spaces, retail shops & commercial establishments', durationMultiplier: 1.2 },
  { id: 'apartment', name: 'Multi-Storey Apartment', baseRate: 2350, desc: 'G+3 to G+5 residential apartments with stilt parking', durationMultiplier: 1.4 },
  { id: 'industrial', name: 'Industrial Shed / Warehouse', baseRate: 1550, desc: 'PEB steel structures, godowns & factory floors', durationMultiplier: 0.9 },
  { id: 'renovation', name: 'Structural Renovation / Add-on', baseRate: 1300, desc: 'Floor additions, column retrofitting & remodeling', durationMultiplier: 0.6 },
];

const PACKAGES = [
  { id: 'standard', name: 'Standard Grade', multiplier: 1.0, steelSpec: 'Fe 500D TMT', cementSpec: 'PPC 43 Grade', badge: 'Economical' },
  { id: 'premium', name: 'Premium Engineering', multiplier: 1.18, steelSpec: 'Fe 550D Primary TMT', cementSpec: 'OPC/PPC 53 Grade', badge: 'Most Popular' },
  { id: 'luxury', name: 'Elite High-Spec', multiplier: 1.42, steelSpec: 'Fe 550D Corrosion Resistant', cementSpec: 'UltraTech / Ramco 53 Grade', badge: 'Superior' },
];

export default function CostEstimator() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const areaInputId = useId();
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[1]);
  const [area, setArea] = useState(1800);
  const [floors, setFloors] = useState(2);

  // Calculations based on standard Indian Civil Engineering Thumb Rules
  const totalBuiltupArea = area * floors;
  const ratePerSqft = Math.round(selectedType.baseRate * selectedPackage.multiplier);
  const totalEstimatedCost = totalBuiltupArea * ratePerSqft;

  // Material Estimation Thumb Rules:
  // Steel: ~3.5 to 4.2 kg per sq.ft of built-up area
  const steelTons = ((totalBuiltupArea * 3.85) / 1000).toFixed(1);
  // Cement: ~0.4 to 0.45 bags per sq.ft of built-up area
  const cementBags = Math.round(totalBuiltupArea * 0.42);
  // Sand / M-Sand: ~1.8 CFT per sq.ft
  const sandCft = Math.round(totalBuiltupArea * 1.75);
  // Coarse Aggregate (Jelly): ~1.35 CFT per sq.ft
  const aggregateCft = Math.round(totalBuiltupArea * 1.35);
  // Estimated Duration in Months
  const estMonths = Math.max(3, Math.round((Math.sqrt(totalBuiltupArea) / 4.2) * selectedType.durationMultiplier));

  const formatLakhs = (val) => {
    if (val >= 10000000) {
      return `₹ ${(val / 10000000).toFixed(2)} Cr`;
    }
    return `₹ ${(val / 100000).toFixed(2)} Lakhs`;
  };

  const whatsappMessage = `Hello Mr. Pandian, I used your website Cost Estimator:
- Project Type: ${selectedType.name}
- Built-up Area: ${totalBuiltupArea.toLocaleString()} sq.ft (${floors} Floor${floors > 1 ? 's' : ''})
- Specification: ${selectedPackage.name}
- Approx Budget: ${formatLakhs(totalEstimatedCost)}
I would like to discuss planning, structural design and a detailed BOQ for my project.`;

  const whatsappUrl = `https://wa.me/919488122397?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="estimator" className="py-20 md:py-28 bg-navy-950 relative overflow-hidden text-white">
      {/* Background blueprint & lighting */}
      <div className="absolute inset-0 blueprint-bg-dark opacity-60" />
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-5">
            <Calculator className="w-4 h-4 text-gold-400" />
            <span className="text-gold-400 text-sm font-semibold tracking-wide">Interactive Tool</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Civil Construction <span className="gradient-text">Cost & Material Estimator</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get instant budget guidance, steel & cement requirement estimates for your construction project in Chennai
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Inputs (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Project Type Selection */}
              <div className="glass-card rounded-3xl p-6 md:p-7 border border-navy-700/60">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gold-500/20 text-gold-400 font-heading font-bold flex items-center justify-center text-sm">
                    1
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Select Project Type</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {PROJECT_TYPES.map((type) => {
                    const isSelected = selectedType.id === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`text-left p-4 rounded-2xl transition-all duration-300 border ${
                          isSelected
                            ? 'bg-gold-500/15 border-gold-400 text-white shadow-lg shadow-gold-500/10'
                            : 'bg-navy-900/60 border-navy-800 text-gray-400 hover:border-navy-600 hover:text-gray-200'
                        }`}
                      >
                        <div className="font-heading font-bold text-sm text-white mb-1 flex items-center justify-between">
                          <span>{type.name}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-gold-400" />}
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{type.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Dimensions & Floors */}
              <div className="glass-card rounded-3xl p-6 md:p-7 border border-navy-700/60">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gold-500/20 text-gold-400 font-heading font-bold flex items-center justify-center text-sm">
                    2
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Area & Height Details</h3>
                </div>

                {/* Area Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <label htmlFor={areaInputId} className="text-sm text-gray-300 font-medium">
                      Plot / Footprint Area per Floor
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-black text-gold-400 text-xl">{area.toLocaleString()}</span>
                      <span className="text-xs text-gray-400">Sq.Ft</span>
                    </div>
                  </div>
                  <input
                    id={areaInputId}
                    type="range"
                    min="500"
                    max="8000"
                    step="100"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full h-2.5 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
                  />
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>500 Sq.Ft (Compact)</span>
                    <span>2,500 Sq.Ft (Standard)</span>
                    <span>8,000+ Sq.Ft (Large)</span>
                  </div>
                </div>

                {/* Floor Count Buttons */}
                <div>
                  <label className="text-sm text-gray-300 font-medium block mb-3">Number of Floors</label>
                  <div className="grid grid-cols-5 gap-2.5">
                    {[1, 2, 3, 4, 5].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFloors(f)}
                        className={`py-3 px-2 rounded-xl font-heading font-bold text-sm transition-all text-center border ${
                          floors === f
                            ? 'bg-gold-500 text-navy-950 border-gold-400 shadow-md shadow-gold-500/20'
                            : 'bg-navy-900/80 border-navy-800 text-gray-400 hover:border-navy-600 hover:text-white'
                        }`}
                      >
                        {f === 1 ? 'Ground' : `G+${f - 1}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Material Specification Tier */}
              <div className="glass-card rounded-3xl p-6 md:p-7 border border-navy-700/60">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gold-500/20 text-gold-400 font-heading font-bold flex items-center justify-center text-sm">
                    3
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Engineering Specification Level</h3>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  {PACKAGES.map((pkg) => {
                    const isSelected = selectedPackage.id === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackage(pkg)}
                        className={`text-left p-4 rounded-2xl transition-all duration-300 border relative ${
                          isSelected
                            ? 'bg-gold-500/15 border-gold-400 text-white shadow-lg'
                            : 'bg-navy-900/60 border-navy-800 text-gray-400 hover:border-navy-600 hover:text-gray-200'
                        }`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-500/20 px-2 py-0.5 rounded-full inline-block mb-2">
                          {pkg.badge}
                        </span>
                        <div className="font-heading font-bold text-sm text-white mb-1">{pkg.name}</div>
                        <div className="text-[11px] text-gray-400">
                          <div>Steel: {pkg.steelSpec}</div>
                          <div>Cement: {pkg.cementSpec}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Calculated Estimates Breakdown (5 cols) */}
            <div className="lg:col-span-5 space-y-6 sticky top-24">
              {/* Cost Summary Box */}
              <div className="relative rounded-3xl p-7 md:p-8 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 border-2 border-gold-500/40 shadow-2xl shadow-navy-950 overflow-hidden">
                {/* Glow & Badge */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-gold-500/10 rounded-full blur-2xl" />
                <div className="inline-flex items-center gap-1.5 bg-gold-500/20 border border-gold-500/30 rounded-full px-3 py-1 text-gold-300 text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Estimated Construction Budget
                </div>

                <div className="mb-6">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Total Estimated Cost</div>
                  <div className="font-heading font-black text-4xl md:text-5xl text-gold-400 tracking-tight">
                    {formatLakhs(totalEstimatedCost)}
                  </div>
                  <div className="text-gray-400 text-xs mt-2 flex items-center gap-2">
                    <span>Approx. ₹{ratePerSqft.toLocaleString()} / Sq.Ft</span>
                    <span>•</span>
                    <span>{totalBuiltupArea.toLocaleString()} Sq.Ft Total Area</span>
                  </div>
                </div>

                {/* Material Thumb-rule Quantities */}
                <div className="border-t border-navy-700/80 pt-5 space-y-3.5 mb-6">
                  <div className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center justify-between">
                    <span>Estimated Major Materials</span>
                    <span className="text-[10px] text-gold-400 lowercase">(is thumb rules)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                      <div className="text-[11px] text-gray-400">Steel Reinforcement</div>
                      <div className="font-heading font-bold text-white text-base">~{steelTons} Metric Tons</div>
                      <div className="text-[10px] text-gold-400/80">{selectedPackage.steelSpec}</div>
                    </div>

                    <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                      <div className="text-[11px] text-gray-400">Cement Quantity</div>
                      <div className="font-heading font-bold text-white text-base">~{cementBags.toLocaleString()} Bags</div>
                      <div className="text-[10px] text-gold-400/80">{selectedPackage.cementSpec}</div>
                    </div>

                    <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                      <div className="text-[11px] text-gray-400">Sand / M-Sand</div>
                      <div className="font-heading font-bold text-white text-base">~{sandCft.toLocaleString()} CFT</div>
                      <div className="text-[10px] text-gray-500">Zone-II river / plaster sand</div>
                    </div>

                    <div className="bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                      <div className="text-[11px] text-gray-400">Project Timeline</div>
                      <div className="font-heading font-bold text-white text-base">~{estMonths} Months</div>
                      <div className="text-[10px] text-gray-500">Planning to Handover</div>
                    </div>
                  </div>
                </div>

                {/* Important Disclaimer Note */}
                <p className="text-[11px] text-gray-400 leading-relaxed mb-6 bg-navy-950/40 p-3 rounded-xl border border-navy-800">
                  <strong className="text-gold-400">Note:</strong> Figures are preliminary civil engineering estimates for planning guidance in Chennai. Actual costs depend on architectural layout, soil bearing capacity, foundation depth & custom finishes.
                </p>

                {/* Actions */}
                <div className="space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-500 text-white py-3.5 px-4 rounded-xl font-heading font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-green-600/30 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Estimate to WhatsApp for Detailed BOQ
                  </a>

                  <a
                    href="tel:+919488122397"
                    className="w-full flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 py-3.5 px-4 rounded-xl font-heading font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/25 hover:-translate-y-0.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Call 94881 22397 for Site Inspection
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
