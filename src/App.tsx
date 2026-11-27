import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import type { Project } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-indigo-600 selection:text-white relative">
      {/* Ambient background glow layers */}
      <div className="fixed inset-0 glow-gradient pointer-events-none z-0" />
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none z-0" />

      {/* Main layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        <main className="flex-1">
          <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />
          <About />
          <Skills />
          <Projects onOpenProjectModal={(project) => setSelectedProject(project)} />
          <Experience />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Interactive Modals */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
    </div>
  );
}

export default App;
