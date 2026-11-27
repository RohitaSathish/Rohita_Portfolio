import React from 'react';
import { Briefcase, GraduationCap, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Trajectory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experience & Education
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
            Professional research internship and core engineering academic milestones.
          </p>
        </div>

        {/* Timeline / Milestone Cards */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-4 sm:left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent hidden sm:block" />

          {experienceData.map((item) => {
            const isInternship = item.type === 'experience';

            return (
              <div
                key={item.id}
                className="relative flex flex-col sm:flex-row gap-6 items-start group"
              >
                {/* Timeline node icon */}
                <div className="hidden sm:flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0d1322] border-2 border-indigo-500/40 text-indigo-400 shadow-lg shadow-indigo-500/10 shrink-0 z-10 group-hover:border-indigo-400 transition-colors">
                  {isInternship ? (
                    <Briefcase className="w-6 h-6 text-indigo-400" />
                  ) : (
                    <GraduationCap className="w-6 h-6 text-violet-400" />
                  )}
                </div>

                {/* Card Content */}
                <div className={`w-full p-6 sm:p-8 rounded-2xl bg-white/[0.02] border transition-all duration-300 ${
                  isInternship
                    ? 'border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 to-transparent hover:border-indigo-500/50'
                    : 'border-white/10 hover:border-white/20'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="sm:hidden p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                        {isInternship ? <Briefcase className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {item.title}
                        </h3>
                        <div className="text-sm font-semibold text-indigo-400 flex items-center gap-1.5 mt-0.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{item.organization}</span>
                        </div>
                      </div>
                    </div>

                    {/* Status badge & Period */}
                    <div className="flex flex-col items-end gap-1.5">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isInternship
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                      }`}>
                        {item.statusBadge}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300/90">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Specific education clarity note */}
                  {!isInternship && (
                    <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-400 italic">
                      Degree: Bachelor of Engineering (BE) in Computer Science and Engineering (CSE).
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
