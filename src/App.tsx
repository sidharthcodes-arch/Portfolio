import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BentoOverview } from './components/BentoOverview';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import type { ProjectItem } from './data/portfolio';

const SECTION_IDS = ['home', 'tech-stack', 'about', 'projects', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactSubject, setContactSubject] = useState('Full-Stack Web Application');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
      },
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handleHireMeIntent = () => {
    setContactSubject('Hire / Full-Time Opportunity');
  };

  const handleTalkIntent = () => {
    setContactSubject('Full-Stack Web Application');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-neutral-100">
      <Navbar activeSection={activeSection} onTalkClick={handleTalkIntent} />

      <main>
        <Hero onHireMeClick={handleHireMeIntent} />
        <BentoOverview onSelectProject={setSelectedProject} />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ContactSection key={contactSubject} defaultSubject={contactSubject} />
      </main>

      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
