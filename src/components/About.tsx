import React from 'react';
import { Layers, Brain, Target, Compass, Cpu, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Me
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
            Engineering foundation, practical software craftsmanship, and active exploration in intelligent computing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Editorial Text - 7 Columns */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Passionate about solving real-world challenges with modern engineering
              </h3>

              <div className="space-y-4 text-slate-300/90 text-sm sm:text-base leading-relaxed">
                {personalInfo.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Goal statement callout */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-transparent border-l-4 border-indigo-500 border-y border-r border-white/5">
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5 mb-1">
                  <Target className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Professional Goal</span>
                </div>
                <p className="text-slate-200 text-xs sm:text-sm italic">
                  "To become a skilled software developer who builds meaningful, innovative, and real-world technology solutions by combining full-stack development with AI/ML."
                </p>
              </div>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-indigo-500/30 transition-all">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-3">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-sm">Full Stack Development</h4>
                <span className="text-[11px] font-medium text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded inline-block mt-1">
                  Primary Interest
                </span>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Focusing on responsive user interfaces, robust backend APIs, database architecture, and cohesive user experiences.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-violet-500/30 transition-all">
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-3">
                  <Brain className="w-5 h-5" />
                </div>
                <h4 className="text-white font-semibold text-sm">AI & Machine Learning</h4>
                <span className="text-[11px] font-medium text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded inline-block mt-1">
                  Secondary Interest
                </span>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  Exploring machine learning models, predictive pipelines, and automated intelligence to augment digital applications.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Facts / Recruiter Snapshot Card - 5 Columns */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0d1322] border border-white/10 shadow-xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Candidate Snapshot</span>
                </div>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium">
                  Verified Data
                </span>
              </div>

              <div className="mt-5 space-y-4 text-xs sm:text-sm">
                <div>
                  <div className="text-slate-400 text-xs">Full Name</div>
                  <div className="text-white font-medium text-base mt-0.5">{personalInfo.name}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-slate-400 text-xs">Degree Program</div>
                    <div className="text-white font-medium mt-0.5">{personalInfo.education.degree}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Major / Discipline</div>
                    <div className="text-indigo-300 font-semibold mt-0.5">{personalInfo.education.branch}</div>
                  </div>
                </div>

                <div>
                  <div className="text-slate-400 text-xs">Current Standing</div>
                  <div className="text-white font-medium mt-0.5">
                    {personalInfo.education.status} • <span className="text-indigo-400">{personalInfo.education.yearSemester}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className="text-slate-400 text-xs">Active Research Role</div>
                  <div className="text-white font-semibold mt-1 flex items-center gap-2">
                    <span>{personalInfo.internship.role}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {personalInfo.internship.organization}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    Exploring practical applications of AI/ML through research methodologies and real-world experiments.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className="text-slate-400 text-xs">Notable Achievement</div>
                  <div className="text-amber-300 font-medium mt-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Runner-Up – HackBattel-2026 (VIT Vellore)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Work Ethic / Core Principles */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Key Mindset</h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                  <span>Strong passion for clean, modular, and maintainable software architecture.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                  <span>Continuous learner actively tracking evolutions in modern web & AI tools.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span>Team player with proven competitive hackathon experience and execution under pressure.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
