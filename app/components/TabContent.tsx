"use client";

import AboutSection from "./AboutSection";
import HeroSection from "./HeroSection";
import SectionPlaceholder from "./SectionPlaceholder";
import { useNav } from "./NavContext";

export default function TabContent() {
  const { active } = useNav();

  if (active === "info") {
    return (
      <>
        <HeroSection />
        <AboutSection />
        <SectionPlaceholder id="projects" title="Projects" />
        <SectionPlaceholder id="experience" title="Experience" />
        <SectionPlaceholder id="stack" title="Stack" />
        <SectionPlaceholder id="certifications" title="Certifications" />
      </>
    );
  }

  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center px-6">
      <p className="text-sm text-neutral-500">Work</p>
    </section>
  );
}
