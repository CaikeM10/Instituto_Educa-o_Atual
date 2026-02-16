import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import HowItWorksSection from "@/components/how-it-works-section";
//import OrganizationSection from "@/components/organization-section";
import ServicesSection from "@/components/services-section";
import TeachersSection from "@/components/teachers";
import CitiesSection from "@/components/cities-section";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import CtaSection from "@/components/cta-section";
import TeamSection from "@/components/team-section";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        {/*<OrganizationSection />//*/}
        <ServicesSection />
        <TeachersSection />
        <CitiesSection />
        <TeamSection />
        <FloatingWhatsApp />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
