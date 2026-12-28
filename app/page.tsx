import { AboutSection } from "@/components/landing/about-section";
import { BriefProvider } from "@/components/landing/brief-context";
import { CasesSection } from "@/components/landing/cases-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FloatingWhatsAppButton } from "@/components/landing/floating-whatsapp-button";
import { FooterSection } from "@/components/landing/footer-section";
import { HeroSection } from "@/components/landing/hero-section";
import { Navigation } from "@/components/landing/navigation";
import { ProcessSection } from "@/components/landing/process-section";
import { QuestionsSection } from "@/components/landing/questions-section";
import { ServicesSection } from "@/components/landing/services-section";

export default function Home() {
  return (
    <BriefProvider>
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <CasesSection />
        <ProcessSection />
        <AboutSection />
        <QuestionsSection />
        <ContactSection />
      </main>
      <FooterSection />
      <FloatingWhatsAppButton />
    </BriefProvider>
  );
}
