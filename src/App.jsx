import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { ExperienceSection } from './components/ExperienceSection.jsx';
import { Header } from './components/Header.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { ProjectModal } from './components/ProjectModal.jsx';
import { ProjectsSection } from './components/ProjectsSection.jsx';
import { SkillsSection } from './components/SkillsSection.jsx';
import { PROJECTS } from './data/portfolio.js';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      const prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[prevIdx];
    });
  }, []);

  const handleNextProject = useCallback(() => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      const nextIdx = (idx + 1) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2F3F4] text-[#141414]">
        <Header />

        <main>
          <HeroSection onSelectProject={setSelectedProject} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
        </main>

        <ContactSection />

        <ProjectModal
          project={selectedProject}
          onClose={handleCloseModal}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
        />
      </div>
    </MotionConfig>
  );
}
