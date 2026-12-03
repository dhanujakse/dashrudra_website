import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { WorkflowStorySection } from '../components/WorkflowStorySection';
import { TransformationCurvesSection } from '../components/TransformationCurvesSection';
import { AboutSection } from '../components/AboutSection';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { WorkSection } from '../components/WorkSection';
import { ProcessSection } from '../components/ProcessSection';
import { TeamSection } from '../components/TeamSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <HeroSection />
      <WorkflowStorySection />
      <TransformationCurvesSection />
      <AboutSection />
      <CapabilitiesSection />
      <WorkSection />
      <ProcessSection />
      <TeamSection />
      <ContactSection />
    </>
  );
}
