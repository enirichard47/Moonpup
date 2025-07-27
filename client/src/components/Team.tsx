import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function Team() {
  const teamMembers = [
    {
      name: "Elon Pup",
      role: "Chief Meme Officer",
      description: "Responsible for interplanetary missions and rocket fuel allocation",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      borderColor: "electric-blue"
    },
    {
      name: "Shiba Chad",
      role: "Head of Diamond Hands",
      description: "Never sells, only buys. Holder of the longest diamond hands record",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      borderColor: "success-green"
    },
    {
      name: "Captain Crypto",
      role: "Lead Developer",
      description: "Codes in multiple languages, dreams in blockchain",
      image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      borderColor: "hot-pink"
    },
    {
      name: "Meme Queen",
      role: "Community Manager",
      description: "Speaks fluent meme and emoji, community whisperer",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      borderColor: "warning-yellow"
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Meet the Pack 🧑‍🚀
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-2xl p-6 text-center transition-transform"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.img
                  src={member.image}
                  alt={`${member.name} avatar`}
                  className={`w-32 h-32 rounded-full mx-auto mb-4 border-4 border-${member.borderColor}`}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                />
                <h3 className={`font-comic text-lg font-bold text-${member.borderColor} mb-2`}>
                  {member.name}
                </h3>
                <p className="text-sm text-gray-400 mb-3">{member.role}</p>
                <p className="text-xs text-gray-300">{member.description}</p>
              </motion.div>
            ))}
          </div>
          
          {/* Disclaimer */}
          <motion.div
            className="bg-yellow-900/20 border-2 border-warning-yellow rounded-2xl p-8 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="flex items-center justify-center gap-2 mb-4"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <AlertTriangle className="w-8 h-8 text-warning-yellow" />
              <h3 className="font-comic text-2xl font-bold text-warning-yellow">
                Important Disclaimer
              </h3>
              <AlertTriangle className="w-8 h-8 text-warning-yellow" />
            </motion.div>
            <motion.p
              className="text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              MoonPup is a meme token created for entertainment purposes. This is <strong>NOT FINANCIAL ADVICE</strong>. 
              Cryptocurrency investments are risky and you could lose all your money. Only invest what you can afford to lose. 
              Do your own research (DYOR) and invest responsibly. This project is for giggles, not guaranteed gains!
              <br /><br />
              <em>Remember: We're going to the moon, but we might crash land instead! 🚀💥</em>
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
