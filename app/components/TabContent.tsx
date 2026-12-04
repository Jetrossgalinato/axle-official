"use client";

import AboutSection from "./AboutSection";
import HeroSection from "./HeroSection";
import { useNav } from "./NavContext";

export default function TabContent() {
  const { active } = useNav();

  if (active === "info") {
    return (
      <>
        <HeroSection />
        <AboutSection />
      </>
    );
  }

  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center px-6">
      <p className="text-sm text-neutral-500">Work</p>
    </section>
  );
}
