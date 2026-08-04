import { useState } from 'react';
import {
  ShieldCheck,
  FlaskConical,
  Activity,
  CheckCircle2,
  FileBadge,
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TESTS = [
  {
    id: 'slump',
    title: 'Concrete Slump Cone Test',
    standard: 'IS 1199 (Fresh Concrete Testing)',
    badge: 'On-Site Batch Check',
    purpose: 'Verifies the workability and precise water-cement (W/C) ratio of freshly mixed concrete before casting.',
    target: '75mm to 100mm (Pumpable RCC)',
    steps: [
      'Fill 300mm standard cone mould in 4 equal layers',
      'Tamp each layer 25 times with standard 16mm bullet-ended tamping rod',
      'Lift cone vertically without lateral disturbance',
      'Measure true slump drop relative to cone height'
    ]
  },
  {
    id: 'cube',
    title: 'Cube Compressive Strength Test',
    standard: 'IS 516 (Hardened Concrete Strength)',
    badge: 'Core Structural Verification',
    purpose: 'Assesses characteristic compressive strength under calibrated Compression Testing Machine (CTM).',
    target: '7-day ≥ 65% | 28-day ≥ 100% (e.g. M25 ≥ 25 N/mm²)',
    steps: [
      'Cast 150mm x 150mm x 150mm standard steel cube moulds',
      'Water tank curing at 27°C ± 2°C temperature',
      'Test at 7-day and 28-day intervals under uniform axial loading rate (140 kg/cm²/min)',
      'Document formal laboratory cube register with break patterns'
    ]
  },
  {
    id: 'steel',
    title: 'Rebar Tensile & Bend/Rebend Test',
    standard: 'IS 1786 (High Strength Deformed TMT Bars)',
    badge: 'Reinforcement Safety',
    purpose: 'Ensures steel meets yield strength, ultimate tensile stress (UTS), and ductility without hairline surface cracks.',
    target: 'Fe 550D: Yield ≥ 550 MPa | Elongation ≥ 14.5%',
    steps: [
      'Random heat-number sample collection from site delivery',
      '180-degree cold bend test around specified mandrel diameter',
      'Re-bend test after boiling in water for 30 minutes',
      'Check rib pattern, unit weight (kg/m) and brand marking verification'
    ]
  },
  {
    id: 'silt',
    title: 'Sand Silt Content & Sieve Analysis',
    standard: 'IS 383 (Coarse & Fine Aggregates)',
    badge: 'Raw Material Purity',
    purpose: 'Prevents bonding failure and hairline plaster cracks caused by excess organic silt/clay in sand.',
    target: 'Permissible Silt Content < 3% by volume',
    steps: [
      '50ml measuring cylinder salt solution immersion',
      'Shake vigorously and allow 3 hours settling time',
      'Calculate (Silt Layer Height / Total Sand Height) × 100%',
      'Sieve through standard IS test sieves (4.75mm to 150 microns)'
    ]
  }
];

export default function QualityStandards() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [activeTest, setActiveTest] = useState(TESTS[0]);

  return (
    <section id="quality" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background blueprint elements */}
      <div className="absolute inset-0 blueprint-bg opacity-60" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-5 py-2 mb-5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-sm font-semibold tracking-wide">Quality Assurance</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            IS Code Compliant <span className="gradient-text">Material & Site Testing</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Zero compromise on structural strength. Every batch of concrete, steel and aggregate is tested according to Bureau of Indian Standards
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Test Selector Cards (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              {TESTS.map((test) => {
                const isSelected = activeTest.id === test.id;
                return (
                  <button
                    key={test.id}
                    onClick={() => setActiveTest(test)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-center justify-between ${
                      isSelected
                        ? 'bg-navy-900 text-white border-navy-800 shadow-xl shadow-navy-950/20 scale-[1.02]'
                        : 'bg-gray-50/80 hover:bg-gray-100 text-gray-700 border-gray-200/80'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-gold-500 text-navy-950' : 'bg-white text-navy-900 border border-gray-200'
                      }`}>
                        <FlaskConical className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-sm truncate">{test.title}</div>
                        <div className={`text-xs truncate ${isSelected ? 'text-gold-400/90' : 'text-gray-500'}`}>
                          {test.standard}
                        </div>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ml-2 ${
                      isSelected ? 'bg-gold-500/20 text-gold-300' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {test.badge}
                    </span>
                  </button>
                );
              })}

              {/* Quality Guarantee Box */}
              <div className="bg-gradient-to-br from-navy-900 to-navy-950 text-white p-6 rounded-2xl border border-navy-800 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <FileBadge className="w-6 h-6 text-gold-400 shrink-0" />
                  <h4 className="font-heading font-bold text-base text-white">Full Quality Documentation</h4>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Every project managed by P. Pandian maintains verified site testing registers, concrete pour cards, and cube strength certificates for complete transparency.
                </p>
              </div>
            </div>

            {/* Right Column: Detailed Test Procedure & Acceptance Criteria (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 lg:p-10 border border-gray-200 shadow-xl flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-gray-100">
                  <div>
                    <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">
                      {activeTest.standard}
                    </span>
                    <h3 className="font-heading font-black text-2xl md:text-3xl text-navy-900 mt-1">
                      {activeTest.title}
                    </h3>
                  </div>
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Strict IS Quality Norm
                  </span>
                </div>

                {/* Purpose */}
                <div className="mb-6">
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-1.5">Engineering Purpose</h4>
                  <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {activeTest.purpose}
                  </p>
                </div>

                {/* Acceptance Target */}
                <div className="mb-6 bg-gold-50/60 p-4 rounded-xl border border-gold-200/60">
                  <div className="text-xs font-bold text-gold-800 uppercase tracking-wider mb-1">
                    Acceptance Criteria / Target Threshold
                  </div>
                  <div className="font-heading font-black text-navy-900 text-base md:text-lg">
                    {activeTest.target}
                  </div>
                </div>

                {/* Test Execution Procedure */}
                <div>
                  <h4 className="font-heading font-bold text-navy-900 text-sm mb-3">
                    Standard Site Testing Procedure:
                  </h4>
                  <div className="space-y-2.5">
                    {activeTest.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-gray-50/80 p-3 rounded-xl border border-gray-100 text-xs md:text-sm text-gray-700">
                        <span className="w-5 h-5 rounded-full bg-navy-900 text-gold-400 font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Notice */}
              <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Conducted under direct supervision of P. Pandian, B.E</span>
                <a href="#contact" className="font-bold text-gold-600 hover:text-gold-500 transition-colors">
                  Consult Quality Control →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
