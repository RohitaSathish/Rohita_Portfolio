import React from 'react';
import { Trophy, Award, Building } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Honors & Hackathons</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Achievements
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
            Recognitions earned through collaborative coding competitions, system prototyping, and hackathons.
          </p>
        </div>

        {/* Major Highlight Card: HackBattel-2026 Runner-Up */}
        {achievementsData.filter(a => a.highlight).map((major) => (
          <div
            key={major.id}
            className="mb-10 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#12192d] via-[#0d1424] to-[#090d16] border-2 border-indigo-500/40 p-6 sm:p-10 shadow-2xl shadow-indigo-500/10 hover:border-indigo-400/60 transition-all duration-300"
          >
            {/* Ambient gold / amber glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold tracking-wide">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    Major Achievement
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                    Year: {major.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {major.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5 text-sm font-semibold text-indigo-400">
                    <Building className="w-4 h-4" />
                    <span>Organized by: {major.organizer}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {major.description}
                </p>
              </div>

              {/* Distinction Emblem */}
              <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/[0.04] border border-white/10 shrink-0 text-center w-full md:w-56">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20 mb-3">
                  <Trophy className="w-8 h-8 text-slate-950" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">Podium Finish</div>
                <div className="text-lg font-black text-white mt-0.5">Runner-Up</div>
                <div className="text-[11px] text-slate-400 mt-1">HackBattel-2026</div>
              </div>
            </div>
          </div>
        ))}

        {/* Secondary Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.filter(a => !a.highlight).map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                        {item.badge}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-0.5">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-300 mb-3 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  <span>Organized by: {item.organizer}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-300 font-medium">
                <span>Position / Project</span>
                <span className="text-white font-semibold">{item.position}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
