import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { IdentityTerminalSection } from './components/IdentityTerminalSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDeepDives } from './components/ProjectDeepDives';
import { ArsenalPages } from './components/ArsenalPages';
import { DetailsBentoSection } from './components/DetailsBentoSection';
import { ExperienceCredentialPages } from './components/ExperienceCredentialPages';
import { EngagementPage } from './components/EngagementPage';
import { FooterContactSection } from './components/FooterContactSection';
import { PortfolioModals } from './components/PortfolioModals';
import { LoadingCurtain } from './components/LoadingCurtain';
import {
  CinematicAtmosphere,
  ScrollProgressBeam,
} from './components/CinematicOverlays';
import { useGsapScrollEffects } from './motion/useGsapScrollEffects';
import { portfolioData, ProjectItem } from './data/portfolioData';

type ModalState =
  | { kind: 'project'; project: ProjectItem }
  | { kind: 'all-projects' }
  | { kind: 'credentials' }
  | { kind: 'arsenal' }
  | { kind: 'contact' }
  | null;

export function App() {
  const [modal, setModal] = useState<ModalState>(null);
  const [introReady, setIntroReady] = useState(false);

  useGsapScrollEffects();

  const handleLoaderComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-[#09090b] text-[#f4f4f5]">
        <LoadingCurtain onComplete={handleLoaderComplete} />
        <ScrollProgressBeam />
        <CinematicAtmosphere />

        {/* Page 01: Cover & Blinking 3D Hero */}
        <HeroSection
          ready={introReady}
          onOpenContact={() => setModal({ kind: 'contact' })}
        />

        <main>
          {/* Page 02: Identity & Interactive Security Operator Dashboard */}
          <IdentityTerminalSection />

          {/* Page 03: Selected Projects Overview */}
          <ProjectsSection
            projects={portfolioData.selectedProjects}
            onSelectProject={(project) => setModal({ kind: 'project', project })}
            onViewAll={() => setModal({ kind: 'all-projects' })}
          />

          {/* Pages 04-09: Project Case Studies, Active R&D & 7 Security Repos */}
          <ProjectDeepDives />

          {/* Pages 10-12: Offensive/Defensive Domains, Toolbox & Code Stack */}
          <ArsenalPages />

          {/* Page 13: Education & Skills, Work Process & Crimson Quote Card */}
          <DetailsBentoSection
            onOpenCredentials={() => setModal({ kind: 'credentials' })}
            onOpenArsenal={() => setModal({ kind: 'arsenal' })}
          />

          {/* Pages 14-18: Internships, CTFs, Hackathons, Timeline & 12 Credentials */}
          <ExperienceCredentialPages />

          {/* Page 19: Engagement Scope & Direct Inquiry Form */}
          <EngagementPage />
        </main>

        {/* Page 20: Let's Work Together Footer */}
        <FooterContactSection
          onOpenContactModal={() => setModal({ kind: 'contact' })}
        />

        <PortfolioModals
          modal={modal}
          onClose={() => setModal(null)}
          onSelectProject={(project) => setModal({ kind: 'project', project })}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
