import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl mb-8 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            About MoonPup 🐕‍🦺
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-lg text-gray-300 leading-relaxed">
                Once upon a time, in a galaxy far, far away... just kidding! MoonPup was born from the collective dreams of crypto degenerates who wanted to take their favorite memes to the moon.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Our mission? To create the most legendary meme coin that combines community power, astronomical gains, and non-stop fun. We're not just a token – we're a movement of moon-bound astronauts! 🚀
              </p>
              
              <motion.div
                className="bg-cosmic-purple/20 rounded-xl p-6 border border-cosmic-purple/30"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 className="font-comic text-xl font-bold text-hot-pink mb-3">For Meme Lovers & Degens</h3>
                <p className="text-gray-300">
                  If you love memes, believe in the power of community, and want to ride rockets to financial freedom, you've found your pack!
                </p>
              </motion.div>
            </motion.div>
            
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500"
                alt="Crypto astronaut dog"
                className="w-full rounded-xl meme-shadow"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className="flex justify-center space-x-4 text-4xl">
                <motion.span
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                >
                  🌙
                </motion.span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                >
                  💎
                </motion.span>
                <motion.span
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                >
                  🙌
                </motion.span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
