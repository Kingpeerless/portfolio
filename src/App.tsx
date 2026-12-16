import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CreativeLabSection} from './components/CreativeLabSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {IntroSection} from './components/IntroSection';
import {LivingEnvironment} from './components/LivingEnvironment';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';

export default function App() {
  const [showGuides, setShowGuides] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#090B0A] text-[#F4F5F0]">
      <LivingEnvironment />

      {showGuides && (
        <div
          aria-hidden="true"
          className="studio-guides-overlay pointer-events-none fixed inset-0 z-30"
        />
      )}

      <div className="relative z-10">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#C5FF4A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#090B0A]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <IntroSection />
          <ProjectsSection />
          <CreativeLabSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer
          showGuides={showGuides}
          onToggleGuides={() => setShowGuides((v) => !v)}
        />
      </div>
    </div>
  );
}
