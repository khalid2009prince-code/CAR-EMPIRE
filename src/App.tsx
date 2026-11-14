import { useState } from 'react';
import { AmbientLogoBackdrop } from './components/AmbientLogoBackdrop';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroScrollExperience } from './components/HeroScrollExperience';
import { ServicesSection } from './components/ServicesSection';
import { BrandsSection } from './components/BrandsSection';
import { AboutSection } from './components/AboutSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingConsultationButton } from './components/FloatingConsultationButton';

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#F5F3EE]">
      <AmbientLogoBackdrop />
      <ScrollProgressBar />
      <Navbar />
      <main className="relative z-10">
        <HeroScrollExperience />
        <ServicesSection onSelectServiceForInquiry={setSelectedService} />
        <BrandsSection selectedBrand={selectedBrand} onSelectBrand={setSelectedBrand} />
        <AboutSection />
        <CtaSection />
        <ContactSection selectedBrand={selectedBrand} selectedService={selectedService} />
      </main>
      <Footer />
      <FloatingConsultationButton />
    </div>
  );
}
