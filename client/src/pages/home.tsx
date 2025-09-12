import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import FeaturesSection from "@/components/features-section";
import AIToolsSection from "@/components/ai-tools-section";
import RoadmapSection from "@/components/roadmap-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <motion.div 
      className="min-h-screen bg-background text-foreground font-chakra"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <AIToolsSection />
      <RoadmapSection />
      <Footer />
    </motion.div>
  );
}
