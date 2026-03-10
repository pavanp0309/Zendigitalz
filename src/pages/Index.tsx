import { useState, useCallback } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import BackgroundLayers from "@/components/BackgroundLayers";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import AboutSection from "@/components/AboutSection";
import HowItWorks from "@/components/HowItWorks";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import BentoSection from "@/components/BentoSection";
import BlogSection from "@/components/BlogSection";
import HoverFlexFAQ from "@/components/HoverFlexFAQ";
import TestimonialsSection from "@/components/TestimonialsSection";
import MetricsSection from "@/components/MetricsSection";
import FullscreenCTA from "@/components/FullscreenCTA";
import Footer from "@/components/Footer";
import ThemeEngine from "@/components/ThemeEngine";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";
import PageTransition from "@/components/PageTransition";
import SectionTransition from "@/components/SectionTransition";
import EnquiryModal from "@/components/EnquiryModal";
import FloatingContactDock from "@/components/FloatingContactDock";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      <SmoothScroll>
        <BackgroundLayers />
        <CustomCursor />
        <ScrollProgress />
        <Navigation />

        <PageTransition>
          <main>
            <HeroSection />
            <SectionTransition>
              <TrustStrip />
            </SectionTransition>
            <SectionTransition>
              <CapabilitiesSection />
            </SectionTransition>
            <SectionTransition>
              <MetricsSection />
            </SectionTransition>
            <SectionTransition>
              <AboutSection />
            </SectionTransition>
            <SectionTransition>
              <HowItWorks />
            </SectionTransition>
            {/* <SectionTransition>
              <CaseStudiesSection />
            </SectionTransition> */}
          

            <SectionTransition>
              <TestimonialsSection />
            </SectionTransition>
            <SectionTransition>
              <BlogSection />
            </SectionTransition>

            <SectionTransition>
              <HoverFlexFAQ />
            </SectionTransition>

            {/* <SectionTransition>
              <FullscreenCTA />
            </SectionTransition> */}

            <SectionTransition>
              <Footer />
            </SectionTransition>
          </main>
        </PageTransition>
        
        <EnquiryModal />

        <FloatingContactDock />

        <ThemeEngine />
      </SmoothScroll>
    </>
  );
};

export default Index;

