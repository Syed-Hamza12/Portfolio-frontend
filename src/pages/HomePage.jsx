import React from 'react';
import HeroSection from '../components/HeroSection';
import AIArchitectureGraph from '../components/AIArchitectureGraph';
import SkillsGrid from '../components/SkillsGrid';
import ExperienceTimeline from '../components/ExperienceTimeline';
import Certifications from '../components/Certifications';
import ProjectsGrid from '../components/ProjectsGrid';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      <HeroSection />
      <AIArchitectureGraph />
      <ProjectsGrid />
      <ExperienceTimeline />
      <SkillsGrid />
      <Certifications />
      <ContactSection />
    </div>
  );
}
