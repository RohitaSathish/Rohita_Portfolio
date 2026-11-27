import React from 'react';
import { Layers, Brain, Target, Compass, Cpu, Sparkles, Code2, Award } from 'lucide-react';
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
            Engineering foundation at Sri Eshwar College of Engineering, practical software craftsmanship, and active exploration in intelligent computing.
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
                  Focusing on responsive user interfaces, robust backend REST APIs, JWT authentication, and MongoDB/SQL database architecture.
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
                  Exploring multi-agent AI systems, Generative AI, LLMs, and predictive models through research at NIELIT Calicut.
                </p>
              </div>
            </div>

            {/* Coding Profiles & Problem Solving from Resume */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Coding & Problem Solving Profiles</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalInfo.codingProfiles.map((cp) => (
                  <div key={cp.platform} className="p-4 rounded-xl bg-[#090d16] border border-white/10 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-indigo-300">{cp.platform}</span>
                    <span className="text-sm font-bold text-white mt-1">{cp.stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Facts / Candidate Snapshot Card - 5 Columns */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0d1322] border border-white/10 shadow-xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Candidate Snapshot</span>
                </div>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium">
                  Verified Resume
                </span>
              </div>

              <div className="mt-5 space-y-4 text-xs sm:text-sm">
                <div>
                  <div className="text-slate-400 text-xs">Full Name</div>
                  <div className="text-white font-medium text-base mt-0.5">{personalInfo.name}</div>
                </div>

                <div>
                  <div className="text-slate-400 text-xs">College Institution</div>
                  <div className="text-white font-semibold mt-0.5">{personalInfo.education.institution}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-slate-400 text-xs">Degree Program</div>
                    <div className="text-white font-medium mt-0.5">{personalInfo.education.degree}</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">Academic Performance</div>
                    <div className="text-emerald-400 font-bold mt-0.5">{personalInfo.education.cgpa}</div>
                  </div>
                </div>

                <div>
                  <div className="text-slate-400 text-xs">Discipline & Standing</div>
                  <div className="text-indigo-300 font-medium mt-0.5">
                    {personalInfo.education.branch} • <span className="text-white font-semibold">{personalInfo.education.yearSemester}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className="text-slate-400 text-xs">Active Research Role</div>
                  <div className="text-white font-semibold mt-1 flex items-center gap-2">
                    <span>{personalInfo.internships[0].role}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {personalInfo.internships[0].organization}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    Literature review, model development, experimental evaluation; targeting IEEE publication.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className="text-slate-400 text-xs">Major Hackathon Honor</div>
                  <div className="text-amber-300 font-medium mt-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Runners-Up – Hackbattle 26 (350+ teams)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Snapshot from Resume */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Verified Certifications</span>
              </h4>
              <div className="space-y-2.5">
                {personalInfo.certifications.map((cert) => (
                  <div key={cert.title} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-white font-medium">{cert.title}</div>
                      <div className="text-[11px] text-slate-400">{cert.issuer}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-indigo-300 font-mono">
                      {cert.year}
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
};
