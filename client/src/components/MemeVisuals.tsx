import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, ArrowUp, ArrowDown } from "lucide-react";

export default function MemeVisuals() {
  const [memeVotes, setMemeVotes] = useState<{ [key: number]: { upvotes: number; downvotes: number } }>({
    0: { upvotes: 42, downvotes: 3 },
    1: { upvotes: 38, downvotes: 1 },
    2: { upvotes: 67, downvotes: 2 },
    3: { upvotes: 29, downvotes: 0 },
    4: { upvotes: 156, downvotes: 4 },
    5: { upvotes: 89, downvotes: 7 }
  });

  const memes = [
    {
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "To The Moon!"
    },
    {
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "Space Doge"
    },
    {
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "Moon Landing"
    },
    {
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "Galaxy Pup"
    },
    {
      image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "Diamond Hands"
    },
    {
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      title: "HODL Strong"
    }
  ];

  const voteMeme = (index: number, voteType: 'up' | 'down') => {
    setMemeVotes(prev => ({
      ...prev,
      [index]: {
        ...prev[index],
        [voteType === 'up' ? 'upvotes' : 'downvotes']: prev[index][voteType === 'up' ? 'upvotes' : 'downvotes'] + 1
      }
    }));
  };

  return (
    <section id="memes" className="py-20 bg-dark-navy">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Epic Meme Collection 🎭
          </motion.h2>
          
          {/* Meme Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {memes.map((meme, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-2xl p-6 transition-transform"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.img
                  src={meme.image}
                  alt={meme.title}
                  className="w-full rounded-xl mb-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                <div className="flex justify-between items-center">
                  <h3 className="font-comic font-bold text-white">{meme.title}</h3>
                  <div className="flex space-x-2">
                    <motion.button
                      onClick={() => voteMeme(index, 'up')}
                      className="text-success-green hover:scale-125 transition-transform flex items-center gap-1"
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ArrowUp className="w-4 h-4" />
                      <span>{memeVotes[index]?.upvotes || 0}</span>
                    </motion.button>
                    <motion.button
                      onClick={() => voteMeme(index, 'down')}
                      className="text-red-500 hover:scale-125 transition-transform flex items-center gap-1"
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ArrowDown className="w-4 h-4" />
                      <span>{memeVotes[index]?.downvotes || 0}</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Upload Meme CTA */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="bg-hot-pink hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-colors flex items-center gap-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Upload className="w-5 h-5" />
              Upload Your Meme
            </motion.button>
            <motion.p
              className="text-gray-400 mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              Win MOONPUP tokens for the best memes!
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
