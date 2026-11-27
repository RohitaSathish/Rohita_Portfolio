import React from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  BrainCircuit, 
  Wrench, 
  CheckCircle2, 
  Sparkles,
  Layers
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Frontend Development':
        return <Code2 className="w-5 h-5 text-indigo-400" />;
      case 'Backend Development':
        return <Server className="w-5 h-5 text-sky-400" />;
      case 'Databases':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'AI & Machine Learning':
        return <BrainCircuit className="w-5 h-5 text-violet-400" />;
      case 'Tools & Platforms':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Technologies
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
            Structured into clear disciplines with primary weight on modern full-stack development and secondary exploration in machine learning.
          </p>
        </div>

        {/* Priority Focus Indicator Banner */}
        <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white text-sm font-semibold">Specialization Focus</div>
              <div className="text-slate-400 text-xs mt-0.5">
                Full Stack Development is my core expertise, complemented by active applied research in AI/ML.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-medium">
              Primary: Full Stack
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 font-medium">
              Secondary: AI/ML
            </span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const isPrimary = category.title.includes('Frontend') || category.title.includes('Backend');
            const isAI = category.title.includes('AI');

            return (
              <div
                key={category.title}
                className={`group rounded-2xl p-6 bg-white/[0.02] border transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 ${
                  isPrimary
                    ? 'border-indigo-500/20 hover:border-indigo-500/40 bg-gradient-to-b from-indigo-500/[0.03] to-transparent'
                    : isAI
                    ? 'border-violet-500/20 hover:border-violet-500/40 bg-gradient-to-b from-violet-500/[0.03] to-transparent'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                {/* Header of Category */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-105 transition-transform duration-200">
                      {getCategoryIcon(category.title)}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-base">
                        {category.title}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {category.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Skill Badges / Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d1322] border border-white/10 hover:border-white/25 text-slate-200 text-xs font-medium hover:text-white transition-all hover:-translate-y-0.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on No Fake Progress Bars */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-300 inline-block px-4 py-2 rounded-full bg-white/[0.02] border border-white/5">
            💡 Skills are categorized transparently by hands-on engineering experience and continuous practical projects.
          </p>
        </div>
      </div>
    </section>
  );
};
