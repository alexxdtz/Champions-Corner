import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CoursesSection } from "./components/CoursesSection";
import { PersonalTrainingSection, DigitalAnalysisSection, TrainerSection, KnowledgeSection, PartnersSection } from "./components/AdditionalSections";
import { TrialTrainingSection } from "./components/TrialTrainingSection";
import { InfrastructureSection } from "./components/InfrastructureSection";
import { PricingSection } from "./components/PricingSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  const handleCTAClick = () => {
    window.location.href = 'mailto:info@championscorner.de?subject=Probetraining%20Anfrage';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation onCTAClick={handleCTAClick} />
      
      <main>
        <HeroSection onCTAClick={handleCTAClick} />
        
        <div id="about">
          <AboutSection />
        </div>
        
        <div id="courses">
          <CoursesSection onCTAClick={handleCTAClick} />
        </div>
        
        <PersonalTrainingSection />
        
        <TrialTrainingSection onCTAClick={handleCTAClick} />
        
        <div id="infrastructure">
          <InfrastructureSection />
        </div>
        
        <DigitalAnalysisSection />
        
        <TrainerSection />
        
        <KnowledgeSection />
        
        <div id="pricing">
          <PricingSection onCTAClick={handleCTAClick} />
        </div>
        
        <PartnersSection />
        
        <div id="contact">
          <ContactSection />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
