import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-[#0d1322] border border-white/10 rounded-2xl shadow-2xl overflow-hidden h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>Rohita S – Resume</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Official PDF
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                {personalInfo.education.institution} • {personalInfo.internships[0].organization}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.contact.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in New Tab</span>
            </a>
            <a
              href={personalInfo.contact.resumePdf}
              download="Rohita_Sathish_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors ml-1 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#1e293b]/30 relative overflow-hidden flex flex-col">
          <iframe
            src={`${personalInfo.contact.resumePdf}#toolbar=1&navpanes=0&scrollbar=1`}
            title="Rohita Sathish Resume"
            className="w-full h-full border-none"
          />
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 border-t border-white/10 bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 shrink-0">
          <div className="flex items-center gap-3">
            <span>📞 {personalInfo.phone}</span>
            <span>•</span>
            <span className="text-indigo-300 font-mono">{personalInfo.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.contact.resumePdf}
              download="Rohita_Sathish_Resume.pdf"
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-4"
            >
              Click here if the PDF preview did not load
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
