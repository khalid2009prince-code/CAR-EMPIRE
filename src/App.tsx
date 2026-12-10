import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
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
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#F8F6F1] text-[#161618] dark:bg-[#050506] dark:text-[#F5F3EE]">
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
    </ThemeProvider>
  );
}
