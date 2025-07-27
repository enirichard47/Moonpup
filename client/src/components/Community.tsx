import { motion } from "framer-motion";
import { Twitter, MessageCircle, Users, Upload } from "lucide-react";

export default function Community() {
  const socialPlatforms = [
    {
      icon: Twitter,
      name: "Twitter/X",
      description: "Follow us for daily memes and updates",
      followers: "25.4K Followers",
      color: "blue-600",
      hoverColor: "blue-700"
    },
    {
      icon: MessageCircle,
      name: "Telegram",
      description: "Join our active community chat",
      followers: "12.8K Members",
      color: "blue-500",
      hoverColor: "blue-600"
    },
    {
      icon: Users,
      name: "Discord",
      description: "Hang out with fellow moonpuppers",
      followers: "8.9K Members",
      color: "indigo-600",
      hoverColor: "indigo-700"
    }
  ];

  const communityMemes = [
    "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
  ];

  return (
    <section id="community" className="py-20 bg-dark-navy">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl mb-8 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Join the Pack 🤝
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Become a Meme Lord and help us build the strongest crypto community in the galaxy!
          </motion.p>
          
          {/* Social Media Buttons */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {socialPlatforms.map((platform, index) => {
              const IconComponent = platform.icon;
              return (
                <motion.a
                  key={index}
                  href="#"
                  className={`bg-${platform.color} hover:bg-${platform.hoverColor} rounded-2xl p-8 transition-all transform block`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                  >
                    <IconComponent className="w-16 h-16 mx-auto mb-4 text-white" />
                  </motion.div>
                  <h3 className="font-comic text-xl font-bold mb-2 text-white">{platform.name}</h3>
                  <p className="text-blue-200 mb-4">{platform.description}</p>
                  <div className="text-2xl font-bold text-white">{platform.followers}</div>
                </motion.a>
              );
            })}
          </div>
          
          {/* Meme Gallery Preview */}
          <motion.div
            className="bg-gray-800 rounded-2xl p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="font-comic text-2xl font-bold mb-6 text-hot-pink">Community Meme Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {communityMemes.map((meme, index) => (
                <motion.img
                  key={index}
                  src={meme}
                  alt={`Community meme ${index + 1}`}
                  className="rounded-xl cursor-pointer transition-transform"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                />
              ))}
            </div>
            <motion.button
              className="bg-hot-pink hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-colors flex items-center gap-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Upload className="w-5 h-5" />
              Submit Your Meme
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
