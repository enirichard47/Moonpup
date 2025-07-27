import { motion } from "framer-motion";
import { Rocket, TrendingUp } from "lucide-react";
import { useCountdown } from "@/hooks/use-countdown";

export default function Hero() {
  const { days, hours, minutes, seconds } = useCountdown();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen gradient-bg flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 text-6xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🚀
      </motion.div>
      <motion.div
        className="absolute top-40 right-20 text-4xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        🌙
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-20 text-5xl"
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        🐶
      </motion.div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Animated Mascot */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
              alt="MoonPup Mascot"
              className="w-64 h-64 mx-auto rounded-full meme-shadow"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
          
          <motion.h1
            className="font-press-start text-3xl md:text-5xl lg:text-6xl mb-6 text-white drop-shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The Most{" "}
            <motion.span
              className="text-warning-yellow"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Legendary
            </motion.span>
            <br />
            Meme on the Blockchain!
          </motion.h1>
          
          <motion.p
            className="font-comic text-xl md:text-2xl mb-8 text-white/90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join the pack of degenerates heading straight to the moon! 🚀
          </motion.p>
          
          {/* Countdown Timer */}
          <motion.div
            className="bg-black/30 rounded-2xl p-6 mb-8 glass-effect"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="font-press-start text-lg mb-4 text-warning-yellow">Launch Countdown</h3>
            <div className="flex justify-center space-x-6">
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-electric-blue"
                  key={days}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {days.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-white/70">Days</div>
              </div>
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-electric-blue"
                  key={hours}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {hours.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-white/70">Hours</div>
              </div>
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-electric-blue"
                  key={minutes}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {minutes.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-white/70">Minutes</div>
              </div>
              <div className="text-center">
                <motion.div
                  className="text-3xl font-bold text-electric-blue"
                  key={seconds}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {seconds.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-white/70">Seconds</div>
              </div>
            </div>
          </motion.div>
          
          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              onClick={() => scrollToSection('buy')}
              className="bg-meme-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Rocket className="w-5 h-5" />
              Buy Now
            </motion.button>
            <motion.button
              onClick={() => scrollToSection('tokenomics')}
              className="bg-transparent border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <TrendingUp className="w-5 h-5" />
              View Chart
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
