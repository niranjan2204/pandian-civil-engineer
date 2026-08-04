import { useState } from 'react';
import {
  PenTool,
  BarChart3,
  Box,
  Layers,
  FileSpreadsheet,
  CalendarDays,
  Crosshair,
  Camera,
  FileText,
  Calculator,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const skills = [
  { icon: PenTool, name: 'AutoCAD', category: 'Design Software', level: 95 },
  { icon: BarChart3, name: 'STAAD Pro', category: 'Structural Analysis', level: 90 },
  { icon: Box, name: 'ETABS', category: 'Structural Analysis', level: 88 },
  { icon: Layers, name: 'Revit (BIM)', category: 'BIM Modeling', level: 85 },
  { icon: FileSpreadsheet, name: 'MS Excel', category: 'Data & Analysis', level: 92 },
  { icon: CalendarDays, name: 'Primavera / MS Project', category: 'Project Planning', level: 87 },
  { icon: Crosshair, name: 'Total Station Survey', category: 'Site Survey', level: 88 },
  { icon: Camera, name: 'Drone Survey (Basic)', category: 'Aerial Survey', level: 75 },
  { icon: FileText, name: 'Construction Contracts', category: 'Contract Mgmt', level: 90 },
  { icon: Calculator, name: 'Quantity Surveying', category: 'Cost Estimation', level: 93 },
];

// Group skills into categories
const categories = [
  { name: 'Design & Analysis', skills: skills.filter(s => ['Design Software', 'Structural Analysis', 'BIM Modeling'].includes(s.category)) },
  { name: 'Planning & Management', skills: skills.filter(s => ['Data & Analysis', 'Project Planning', 'Contract Mgmt', 'Cost Estimation'].includes(s.category)) },
  { name: 'Survey & Field', skills: skills.filter(s => ['Site Survey', 'Aerial Survey'].includes(s.category)) },
];

function SkillBar({ skill, isVisible, delay }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-navy-900 rounded-lg flex items-center justify-center group-hover:bg-gold-500 transition-colors duration-300">
            <skill.icon className="w-4 h-4 text-gold-400 group-hover:text-navy-900 transition-colors duration-300" />
          </div>
          <div>
            <span className="text-navy-900 font-semibold text-sm block">{skill.name}</span>
            <span className="text-gray-400 text-xs">{skill.category}</span>
          </div>
        </div>
        <span className="text-gold-600 font-heading font-bold text-sm">{skill.level}%</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Expertise() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="expertise" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-500/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-18">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-5 py-2 mb-5">
            <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            <span className="text-gold-600 text-sm font-semibold tracking-wide">Technical Skills</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Proficient in industry-standard tools and technologies for civil engineering
          </p>
          <div className="section-divider mt-6" />
        </div>

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left - Tab navigation */}
            <div className="lg:col-span-4">
              <div className="bg-gray-50 rounded-2xl p-2 space-y-1 sticky top-24">
                {categories.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`w-full text-left px-5 py-4 rounded-xl font-heading font-bold text-sm transition-all duration-300 ${
                      activeTab === i
                        ? 'bg-navy-900 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-navy-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{cat.name}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        activeTab === i ? 'bg-gold-500 text-navy-900' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {cat.skills.length}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* All skills mini grid */}
              <div className="mt-6 bg-navy-900 rounded-2xl p-6">
                <h4 className="font-heading font-bold text-white text-sm mb-4">All Skills</h4>
                <div className="grid grid-cols-2 gap-2">
                  {skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-1 h-1 bg-gold-500 rounded-full" />
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Skills with progress bars */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                <h3 className="font-heading font-bold text-navy-900 text-xl mb-2">
                  {categories[activeTab].name}
                </h3>
                <p className="text-gray-400 text-sm mb-8">
                  {categories[activeTab].skills.length} skills in this category
                </p>

                <div className="space-y-6">
                  {categories[activeTab].skills.map((skill, i) => (
                    <SkillBar
                      key={`${activeTab}-${i}`}
                      skill={skill}
                      isVisible={isVisible}
                      delay={i * 150}
                    />
                  ))}
                </div>
              </div>

              {/* Quick tools grid below */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
                {skills.map((skill, i) => (
                  <div
                    key={i}
                    className="group bg-gray-50 hover:bg-navy-900 rounded-xl p-3 text-center transition-all duration-300 cursor-default"
                    onClick={() => {
                      const catIdx = categories.findIndex(c => c.skills.some(s => s.name === skill.name));
                      if (catIdx >= 0) setActiveTab(catIdx);
                    }}
                  >
                    <skill.icon className="w-5 h-5 mx-auto text-navy-900 group-hover:text-gold-400 transition-colors mb-1.5" />
                    <span className="text-xs font-medium text-gray-600 group-hover:text-gray-300 transition-colors block truncate">
                      {skill.name}
                    </span>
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
