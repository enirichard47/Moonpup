import { motion } from "framer-motion";
import { Gem, ShoppingCart, Crown, Gift, Users } from "lucide-react";

export default function MerchNFT() {
  const nftPreviews = [
    {
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Astronaut Pup #001",
      rarity: "Ultra Rare",
      borderColor: "hot-pink"
    },
    {
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Galaxy Explorer #042",
      rarity: "Rare",
      borderColor: "cosmic-purple"
    },
    {
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Rocket Rider #123",
      rarity: "Common",
      borderColor: "warning-yellow"
    },
    {
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Cosmic Pup #888",
      rarity: "Epic",
      borderColor: "success-green"
    }
  ];

  const merchItems = [
    {
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "MoonPup T-Shirt",
      price: "$29.99"
    },
    {
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Astronaut Cap",
      price: "$19.99"
    },
    {
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Galaxy Mug",
      price: "$14.99"
    },
    {
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      name: "Meme Sticker Pack",
      price: "$9.99"
    }
  ];

  const features = [
    {
      icon: Crown,
      title: "Exclusive Access",
      description: "NFT holders get early access to all merchandise drops",
      color: "electric-blue"
    },
    {
      icon: Gift,
      title: "Special Rewards",
      description: "Earn MOONPUP tokens for every purchase",
      color: "hot-pink"
    },
    {
      icon: Users,
      title: "Community Designed",
      description: "All designs are created by our amazing community",
      color: "success-green"
    }
  ];

  return (
    <section id="merch" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Merch & NFTs 🧢
          </motion.h2>
          
          {/* Coming Soon Banner */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block bg-gradient-to-r from-hot-pink to-cosmic-purple text-white px-8 py-4 rounded-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="font-comic text-xl font-bold">Coming Soon in Phase 3! 🚀</span>
            </motion.div>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* NFT Collection Preview */}
            <div>
              <motion.h3
                className="font-comic text-2xl font-bold text-hot-pink mb-6 text-center"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                MoonPup NFT Collection
              </motion.h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {nftPreviews.map((nft, index) => (
                  <motion.div
                    key={index}
                    className={`bg-gray-800 rounded-xl p-4 border border-${nft.borderColor}/30`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <motion.img
                      src={nft.image}
                      alt={nft.name}
                      className="w-full rounded-lg mb-3"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    />
                    <h4 className="font-bold text-sm text-center">{nft.name}</h4>
                    <p className="text-xs text-gray-400 text-center">{nft.rarity}</p>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <button
                  className="bg-hot-pink hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto"
                  disabled
                >
                  <Gem className="w-5 h-5" />
                  Mint NFT (Coming Soon)
                </button>
              </motion.div>
            </div>
            
            {/* Merchandise Preview */}
            <div>
              <motion.h3
                className="font-comic text-2xl font-bold text-warning-yellow mb-6 text-center"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Exclusive Merchandise
              </motion.h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {merchItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-800 rounded-xl p-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      className="w-full rounded-lg mb-3"
                      animate={{ rotate: [0, 2, -2, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: index * 0.7 }}
                    />
                    <h4 className="font-bold text-sm text-center">{item.name}</h4>
                    <p className="text-xs text-gray-400 text-center">{item.price}</p>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <button
                  className="bg-warning-yellow hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto"
                  disabled
                >
                  <ShoppingCart className="w-5 h-5" />
                  Shop Merch (Coming Soon)
                </button>
              </motion.div>
            </div>
          </div>
          
          {/* Special Features */}
          <motion.div
            className="mt-16 grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className={`bg-gray-800 rounded-xl p-6 text-center border border-${feature.color}/30`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <IconComponent className={`w-12 h-12 mx-auto mb-4 text-${feature.color}`} />
                  </motion.div>
                  <h4 className="font-comic font-bold text-lg mb-2">{feature.title}</h4>
                  <p className="text-gray-300 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
