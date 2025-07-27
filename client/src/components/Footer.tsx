import { motion } from "framer-motion";
import { Twitter, MessageCircle, Users } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { label: "About", href: "about" },
    { label: "Tokenomics", href: "tokenomics" },
    { label: "Roadmap", href: "roadmap" },
    { label: "Community", href: "community" },
    { label: "How to Buy", href: "buy" }
  ];

  const resources = [
    { label: "Whitepaper", href: "#" },
    { label: "Audit Report", href: "#" },
    { label: "Smart Contract", href: "#" },
    { label: "DEXTools", href: "#" },
    { label: "CoinGecko", href: "#" }
  ];

  const socialIcons = [
    { icon: Twitter, href: "#", color: "text-blue-400" },
    { icon: MessageCircle, href: "#", color: "text-blue-500" },
    { icon: Users, href: "#", color: "text-indigo-400" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and description */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <motion.img
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
                alt="MoonPup Logo"
                className="w-12 h-12 rounded-full"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <span className="font-press-start text-xl text-electric-blue">MoonPup</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              The most legendary meme coin taking the crypto world by storm. Join our pack and ride the rocket to the moon! 🚀
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`${social.color} hover:text-electric-blue transition-colors`}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-comic font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-electric-blue transition-colors"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-comic font-bold text-lg mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              {resources.map((resource, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a href={resource.href} className="hover:text-electric-blue transition-colors">
                    {resource.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        {/* Bottom section */}
        <motion.div
          className="border-t border-gray-800 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 MoonPup. All rights reserved. | Not financial advice. DYOR.
            </div>
            <motion.div
              className="text-gray-400 text-sm text-center md:text-right"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <strong className="text-warning-yellow">⚠️ RUG DISCLAIMER:</strong> 
              We promise not to rug, but we can't promise we won't crash land on the moon! 🌙💥
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
