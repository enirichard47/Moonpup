import { motion } from "framer-motion";
import { Rocket, TrendingUp, Gamepad2, Moon } from "lucide-react";

export default function Roadmap() {
  const phases = [
    {
      icon: Rocket,
      title: "Phase 1: Launch",
      status: "COMPLETE",
      statusColor: "success-green",
      tasks: [
        "Token Creation",
        "Website Launch", 
        "Community Building",
        "Initial Marketing",
        "Liquidity Lock"
      ]
    },
    {
      icon: TrendingUp,
      title: "Phase 2: Growth",
      status: "IN PROGRESS",
      statusColor: "warning-yellow",
      tasks: [
        "CoinGecko Listing",
        "CoinMarketCap",
        "Influencer Partnerships",
        "Community Events",
        "Meme Contests"
      ]
    },
    {
      icon: Gamepad2,
      title: "Phase 3: Expansion",
      status: "PLANNED",
      statusColor: "gray-600",
      tasks: [
        "NFT Collection",
        "CEX Listings",
        "Mobile App",
        "Merchandise Store",
        "Staking Rewards"
      ]
    },
    {
      icon: Moon,
      title: "Phase 4: Moon",
      status: "PLANNED",
      statusColor: "gray-600",
      tasks: [
        "Major Exchange",
        "Gaming Platform",
        "Metaverse Land",
        "Global Adoption",
        "Moon Base Alpha"
      ]
    }
  ];

  const phaseColors = ["success-green", "warning-yellow", "hot-pink", "cosmic-purple"];

  return (
    <section id="roadmap" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Roadmap to the Moon 🗺️
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((phase, index) => {
              const IconComponent = phase.icon;
              return (
                <motion.div
                  key={index}
                  className={`bg-gray-800 rounded-2xl p-6 border border-${phaseColors[index]}/30 transform transition-transform`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <motion.div
                    className="text-6xl text-center mb-4"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    <IconComponent className={`w-16 h-16 mx-auto text-${phaseColors[index]}`} />
                  </motion.div>
                  
                  <h3 className={`font-comic text-xl font-bold text-${phaseColors[index]} mb-4 text-center`}>
                    {phase.title}
                  </h3>
                  
                  <ul className="space-y-2 text-sm text-gray-300 mb-4">
                    {phase.tasks.map((task, taskIndex) => (
                      <motion.li
                        key={taskIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (taskIndex * 0.05) }}
                        viewport={{ once: true }}
                      >
                        • {task}
                      </motion.li>
                    ))}
                  </ul>
                  
                  <div className="text-center">
                    <motion.span
                      className={`bg-${phase.statusColor} text-black px-3 py-1 rounded-full text-sm font-bold`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {phase.status}
                    </motion.span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
