import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import Community from "@/components/Community";
import FAQ from "@/components/FAQ";
import MemeVisuals from "@/components/MemeVisuals";
import Team from "@/components/Team";
import HowToBuy from "@/components/HowToBuy";
import MerchNFT from "@/components/MerchNFT";
import Footer from "@/components/Footer";
import { Rocket } from "lucide-react";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-dark-navy text-white">
      <Navbar />
      <Hero />
      <About />
      <Tokenomics />
      <Roadmap />
      <Community />
      <FAQ />
      <MemeVisuals />
      <Team />
      <HowToBuy />
      <MerchNFT />
      <Footer />
      
      {/* Floating Buy Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={() => scrollToSection('buy')}
          className="bg-meme-orange hover:bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-colors"
        >
          <Rocket className="w-8 h-8" />
        </button>
      </motion.div>
    </div>
  );
}
