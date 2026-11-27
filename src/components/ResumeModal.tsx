import React from 'react';
import { X, Download, FileText, GraduationCap, Briefcase, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-[#0d1322] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Rohita Sathish – Curriculum Vitae</h3>
              <p className="text-xs text-slate-400">{personalInfo.roleTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content - Resume Preview */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
          {/* Top Banner */}
          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 text-xs flex items-center justify-between">
            <span>📄 Official candidate summary prepared for internships and research roles.</span>
            <span className="font-semibold text-white">Verified 2026</span>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>EDUCATION</span>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <div className="flex justify-between font-semibold text-white">
                <span>{personalInfo.education.degree}</span>
                <span className="text-indigo-400">{personalInfo.education.yearSemester}</span>
              </div>
              <div className="text-slate-300 font-medium">{personalInfo.education.branch}</div>
              <div className="text-slate-400 text-xs">Currently in 3rd Year • Core Computer Science</div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              <span>EXPERIENCE</span>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
              <div className="flex justify-between font-semibold text-white">
                <span>{personalInfo.internship.role}</span>
                <span className="text-emerald-400">{personalInfo.internship.period}</span>
              </div>
              <div className="text-indigo-300 font-medium">{personalInfo.internship.organization}</div>
              <p className="text-slate-300 text-xs leading-relaxed">
                {personalInfo.internship.description}
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
              <Award className="w-4 h-4 text-amber-400" />
              <span>MAJOR HONORS</span>
            </div>
            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex justify-between items-center text-xs">
                <span className="font-semibold text-amber-300">Runner-Up – HackBattel-2026</span>
                <span className="text-slate-400">VIT Vellore (2026)</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">Top 5 Team – BuiltWithAI</span>
                <span className="text-slate-400">Presidency University</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">AgentVerse Hackathon (TravelVerse AI)</span>
                <span className="text-slate-400">AgentVerse</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer with Download / Print Action */}
        <div className="p-6 border-t border-white/10 bg-white/[0.02] flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">
            Click below to print or save as PDF.
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-105 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
