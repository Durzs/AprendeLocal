import { useNavigate } from "react-router-dom";

import HeroSection from "./HeroSection";
import MethodologySection from "./MethodologySection";
import HowItWorksSection from "./HowItWorksSection";
import PillarsSection from "./PillarsSection";
import ProjectsSection from "./ProjectsSection";
import TerritorioSection from "./TerritorioSection";
import ContactSection from "./ContactSection";
import CallToAction from "./CallToAction";

export default function PortadaBrasil() {
  const navigate = useNavigate();
  const goStart = () => navigate("/crear");
  const goExplore = () =>
    document.getElementById("como-funciona")?.scrollIntoView();

  return (
    <main className="min-h-screen bg-white text-texto">
      <HeroSection onStart={goStart} onExplore={goExplore} />

      <MethodologySection />

      <HowItWorksSection />

      <PillarsSection />

      <ProjectsSection />

      <TerritorioSection />

      <ContactSection />

      <CallToAction onStart={goStart} />
    </main>
  );
}
