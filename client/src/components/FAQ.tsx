import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is this just another joke coin?",
      answer: "While we love our memes, MoonPup is built on solid fundamentals with a strong community, locked liquidity, and a clear roadmap. We're serious about taking this to the moon! 🚀"
    },
    {
      question: "How do I buy MoonPup tokens?",
      answer: "You can buy MoonPup on Uniswap! Connect your MetaMask wallet, paste our contract address, and swap your ETH for MOONPUP. Check our \"How to Buy\" section for detailed instructions."
    },
    {
      question: "Is the liquidity locked?",
      answer: "Yes! Our liquidity is locked for 2 years to ensure long-term stability and protect our community. You can verify this on the blockchain - we're 100% transparent!"
    },
    {
      question: "When moon?",
      answer: "Soon™! But seriously, we're building for long-term success. With our strong community, upcoming partnerships, and solid tokenomics, the moon is inevitable. Just HODL and enjoy the ride! 🌙"
    },
    {
      question: "Are there any taxes on transactions?",
      answer: "MoonPup has a low 5% transaction tax: 2% goes to holders as rewards, 2% to marketing for growth, and 1% to liquidity. We keep it simple and beneficial for everyone!"
    },
    {
      question: "Can I stake my MoonPup tokens?",
      answer: "Staking is coming in Phase 3 of our roadmap! Holders will be able to stake their tokens to earn additional rewards and exclusive access to our NFT drops and merchandise."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions ❓
          </motion.h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-750 transition-colors"
                  whileHover={{ backgroundColor: "rgba(55, 65, 81, 0.5)" }}
                >
                  <h3 className="font-comic text-lg font-bold">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-electric-blue" />
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        className="px-6 pb-6"
                        initial={{ y: -10 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <p className="text-gray-300">{faq.answer}</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
