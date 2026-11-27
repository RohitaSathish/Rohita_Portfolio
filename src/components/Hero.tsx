import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  FolderGit2, 
  ChevronDown, 
  FileText 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glows & Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[380px] h-[380px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto w-full text-center z-10 flex flex-col items-center">
        {/* Availability Status Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md hover:bg-indigo-500/15 transition-colors cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>{personalInfo.status}</span>
        </div>

        {/* Profile Avatar & Interactive Monogram Preview */}
        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-violet-500 to-sky-400 shadow-xl shadow-indigo-500/20">
            <div className="w-full h-full rounded-full bg-[#0d1322] border-2 border-[#090d16] flex items-center justify-center overflow-hidden relative group">
              <div className="flex flex-col items-center justify-center text-center">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-200 to-violet-300 bg-clip-text text-transparent">
                  RS
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold mt-0.5">
                  Portfolio
                </span>
              </div>
              <div className="absolute inset-0 bg-indigo-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center text-[10px] text-white font-medium p-1 text-center">
                Rohita S
              </div>
            </div>
          </div>
          {/* NIELIT Badge Overlay */}
          <div className="absolute -bottom-2 -right-2 bg-[#111827] border border-white/10 rounded-full px-2.5 py-1 shadow-lg flex items-center gap-1.5 text-[10px] text-slate-300">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span className="font-semibold text-white">NIELIT</span> Calicut
          </div>
        </div>

        {/* Name */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
          <span className="block">{personalInfo.name}</span>
          <span className="block text-xl sm:text-2xl md:text-3xl font-normal mt-2 bg-gradient-to-r from-slate-200 via-indigo-200 to-slate-400 bg-clip-text text-transparent">
            {personalInfo.headline}
          </span>
        </h1>

        {/* Role & Academic Summary */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-slate-300 mb-6 max-w-3xl">
          <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-indigo-300">
            Full Stack Developer (Primary)
          </span>
          <span className="text-slate-600">•</span>
          <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-violet-300">
            AI/ML Enthusiast (Secondary)
          </span>
          <span className="text-slate-600">•</span>
          <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-emerald-300">
            Sri Eshwar College of Engineering (7.22 CGPA)
          </span>
        </div>

        {/* Short Recruiter Pitch */}
        <p className="text-sm sm:text-base text-slate-300/90 max-w-2xl mx-auto leading-relaxed mb-8">
          Crafting modern, responsive full-stack applications with MERN & SQL, and exploring multi-agent AI and machine learning systems. Currently a{' '}
          <span className="text-white font-semibold">Research Intern – AIML at NIELIT Calicut</span> preparing an IEEE-targeted research publication.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>View My Projects</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </a>

          <button
            onClick={onOpenResumeModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 hover:border-indigo-500/60 rounded-xl transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-lg shadow-indigo-600/10"
          >
            <FileText className="w-4 h-4 text-indigo-400" />
            <span>View & Download Resume PDF</span>
          </button>
        </div>

        {/* Quick Highlights Strip from Verified Resume */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-14 w-full max-w-3xl pt-8 border-t border-white/10">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <div className="text-indigo-400 text-xs font-semibold uppercase tracking-wider">Education</div>
            <div className="text-white text-sm font-bold mt-1">Sri Eshwar</div>
            <div className="text-slate-400 text-[11px]">BE CSE (7.22 CGPA)</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <div className="text-violet-400 text-xs font-semibold uppercase tracking-wider">Research</div>
            <div className="text-white text-sm font-bold mt-1">NIELIT Calicut</div>
            <div className="text-slate-400 text-[11px]">AIML Intern</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <div className="text-amber-400 text-xs font-semibold uppercase tracking-wider">Hackathon</div>
            <div className="text-white text-sm font-bold mt-1">Runners-Up</div>
            <div className="text-slate-400 text-[11px]">Hackbattle 26 (350+ teams)</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <div className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">Problem Solving</div>
            <div className="text-white text-sm font-bold mt-1">1150+ Solved</div>
            <div className="text-slate-400 text-[11px]">SkillRack & LeetCode</div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="mt-12 inline-flex flex-col items-center text-slate-400 hover:text-slate-200 text-xs transition-colors"
          aria-label="Scroll to about section"
        >
          <span className="mb-1 text-[11px] uppercase tracking-wider font-medium">Explore More</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-indigo-400" />
        </a>
      </div>
    </section>
  );
};
