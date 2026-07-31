import Header from "@/components/header";
import Hero from "@/components/hero";
import TrustSignals from "@/components/trust-signals";
import IntegrationShowcase from "@/components/integration-showcase";
import Features from "@/components/features";
import AutomationShowcase from "@/components/automation-showcase";
import BenefitsSlider from "@/components/benefits-slider";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import ContactCTA from "@/components/contact-cta";
import CallToActionBar from "@/components/call-to-action-bar";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustSignals />
      <Features />
      <AutomationShowcase />
      <BenefitsSlider />
      <IntegrationShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <ContactCTA />
      <CallToActionBar />
      <Footer />
    </div>
  );
}
