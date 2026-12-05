import AboutSection from "./AboutSection";
import HeroSection from "./HeroSection";
import SectionPlaceholder from "./SectionPlaceholder";

export default function TabContent() {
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
