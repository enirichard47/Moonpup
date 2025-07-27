import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { useToast } from "@/hooks/use-toast";

export default function Tokenomics() {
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

  const tokenData = [
    {
      label: "Liquidity Pool (40%)",
      amount: "400,000,000 MOONPUP",
      description: "locked forever",
      color: "success-green",
      percentage: 40
    },
    {
      label: "Community Rewards (30%)",
      amount: "300,000,000 MOONPUP",
      description: "for holders",
      color: "warning-yellow",
      percentage: 30
    },
    {
      label: "Marketing & Partnerships (20%)",
      amount: "200,000,000 MOONPUP",
      description: "for growth",
      color: "hot-pink",
      percentage: 20
    },
    {
      label: "Development Team (10%)",
      amount: "100,000,000 MOONPUP",
      description: "(vested 2 years)",
      color: "cosmic-purple",
      percentage: 10
    }
  ];

  return (
    <section id="tokenomics" className="py-20 bg-dark-navy">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-press-start text-3xl md:text-4xl text-center mb-12 text-electric-blue"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Tokenomics 💰
          </motion.h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Pie Chart Visualization */}
            <motion.div
              className="bg-gray-800 rounded-2xl p-8 glass-effect"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-comic text-2xl font-bold text-center mb-6 text-warning-yellow">
                Token Distribution
              </h3>
              
              <div className="relative w-80 h-80 mx-auto">
                <motion.svg
                  viewBox="0 0 200 200"
                  className="w-full h-full"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {/* Pie chart segments */}
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="var(--success-green)"
                    strokeWidth="40"
                    strokeDasharray="126 377"
                    strokeDashoffset="25"
                    className="rotate-90 origin-center"
                    initial={{ strokeDasharray: "0 503" }}
                    animate={{ strokeDasharray: "126 377" }}
                    transition={{ duration: 2, delay: 0.5 }}
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="var(--warning-yellow)"
                    strokeWidth="40"
                    strokeDasharray="94 409"
                    strokeDashoffset="151"
                    className="rotate-90 origin-center"
                    initial={{ strokeDasharray: "0 503" }}
                    animate={{ strokeDasharray: "94 409" }}
                    transition={{ duration: 2, delay: 1 }}
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="var(--hot-pink)"
                    strokeWidth="40"
                    strokeDasharray="63 440"
                    strokeDashoffset="245"
                    className="rotate-90 origin-center"
                    initial={{ strokeDasharray: "0 503" }}
                    animate={{ strokeDasharray: "63 440" }}
                    transition={{ duration: 2, delay: 1.5 }}
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="var(--cosmic-purple)"
                    strokeWidth="40"
                    strokeDasharray="63 440"
                    strokeDashoffset="308"
                    className="rotate-90 origin-center"
                    initial={{ strokeDasharray: "0 503" }}
                    animate={{ strokeDasharray: "63 440" }}
                    transition={{ duration: 2, delay: 2 }}
                  />
                </motion.svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    className="text-4xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    🐶
                  </motion.span>
                </div>
              </div>
            </motion.div>
            
            {/* Token Details */}
            <div className="space-y-6">
              {tokenData.map((item, index) => (
                <motion.div
                  key={index}
                  className={`bg-gray-800 rounded-xl p-6 border border-${item.color}/30`}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-4 h-4 bg-${item.color} rounded-full`}></div>
                    <h4 className="font-bold text-lg">{item.label}</h4>
                  </div>
                  <p className="text-gray-300">{item.amount} {item.description}</p>
                </motion.div>
              ))}
              
              {/* Contract Address */}
              <motion.div
                className="bg-black/50 rounded-xl p-6 border border-electric-blue/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <h4 className="font-bold text-lg mb-3 text-electric-blue">Contract Address</h4>
                <div className="flex items-center space-x-3">
                  <code className="bg-gray-900 px-3 py-2 rounded text-sm flex-1 font-mono">
                    {contractAddress}
                  </code>
                  <motion.button
                    onClick={handleCopyContract}
                    className="bg-electric-blue hover:bg-blue-600 px-4 py-2 rounded transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Copy className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
