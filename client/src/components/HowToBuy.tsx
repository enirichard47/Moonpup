import { motion } from "framer-motion";
import { ExternalLink, TrendingUp, DollarSign, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useToast } from "@/hooks/use-toast";

export default function HowToBuy() {
  const { copyToClipboard } = useCopyToClipboard();
  const { toast } = useToast();
  
  const contractAddress = "0x1234567890abcdef1234567890abcdef12345678";

  const handleCopyContract = async () => {
    const success = await copyToClipboard(contractAddress);
    if (success) {
      toast({
        title: "Contract Address Copied!",
        description: "The contract address has been copied to your clipboard.",
      });
    }
  };

  const steps = [
    {
      number: 1,
      title: "Install MetaMask",
      description: "Download and install MetaMask wallet extension for your browser or mobile app."
    },
    {
      number: 2,
      title: "Buy Ethereum (ETH)",
      description: "Purchase ETH from any exchange and transfer it to your MetaMask wallet."
    },
    {
      number: 3,
      title: "Go to Uniswap",
      description: "Visit app.uniswap.org and connect your MetaMask wallet."
    },
    {
      number: 4,
      title: "Paste Contract Address",
      description: "Copy our contract address and paste it in the token selection field."
    },
    {
      number: 5,
      title: "Swap ETH for MOONPUP",
      description: "Set slippage to 10%, enter your ETH amount, and click swap!"
    }
  ];

  return (
    <section id="buy" className="py-20 bg-dark-navy">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            How to Buy MoonPup 💸
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Step-by-step instructions */}
            <div className="space-y-6">
              <motion.h3
                className="font-comic text-2xl font-bold text-warning-yellow mb-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Follow These Simple Steps:
              </motion.h3>
              
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4 bg-gray-800 rounded-xl p-6"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className="bg-electric-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-bold"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {step.number}
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                    <p className="text-gray-300">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Quick buy section */}
            <div className="space-y-6">
              <motion.div
                className="bg-gray-800 rounded-2xl p-8 border border-electric-blue/30"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="font-comic text-2xl font-bold text-center mb-6 text-electric-blue">Quick Buy</h3>
                
                {/* Contract Address */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2 text-gray-300">Contract Address:</label>
                  <div className="flex items-center space-x-2 bg-gray-900 rounded-lg p-3">
                    <code className="text-sm flex-1 text-electric-blue font-mono">
                      {contractAddress}
                    </code>
                    <motion.button
                      onClick={handleCopyContract}
                      className="bg-electric-blue hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Copy className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
                
                {/* Buy buttons */}
                <div className="space-y-4">
                  <motion.a
                    href="#"
                    className="block w-full bg-meme-orange hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                    Buy on Uniswap
                  </motion.a>
                  
                  <motion.a
                    href="#"
                    className="block w-full bg-cosmic-purple hover:bg-purple-600 text-white font-bold py-4 px-6 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <TrendingUp className="w-5 h-5" />
                    View on DexTools
                  </motion.a>
                  
                  <motion.a
                    href="#"
                    className="block w-full bg-success-green hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <DollarSign className="w-5 h-5" />
                    View on CoinGecko
                  </motion.a>
                </div>
                
                {/* Security badges */}
                <div className="mt-8 text-center">
                  <h4 className="text-sm font-bold mb-4 text-gray-300">Security & Audits</h4>
                  <div className="flex justify-center space-x-4">
                    <motion.div
                      className="bg-success-green/20 border border-success-green rounded-lg px-3 py-2"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-xs text-success-green font-bold">✓ Liquidity Locked</span>
                    </motion.div>
                    <motion.div
                      className="bg-success-green/20 border border-success-green rounded-lg px-3 py-2"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-xs text-success-green font-bold">✓ Contract Verified</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
              
              {/* Live Chart placeholder */}
              <motion.div
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h4 className="font-bold text-center mb-4">Live Chart</h4>
                <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                  <motion.div
                    className="text-center text-gray-500"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                    <p>DEXTools Widget</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
