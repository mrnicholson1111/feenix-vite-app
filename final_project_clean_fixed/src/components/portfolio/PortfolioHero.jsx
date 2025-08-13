import React from "react";
import { motion } from "framer-motion";
import { Dna, Coins, Globe, Zap } from "lucide-react";

export default function PortfolioHero() {
  const sectors = [
    { icon: Dna, name: "Biotech", color: "text-green-400" },
    { icon: Coins, name: "Blockchain", color: "text-blue-400" },
    { icon: Globe, name: "Experiential Media", color: "text-purple-400" },
    { icon: Zap, name: "Deep Tech", color: "text-orange-400" }
  ];

  return (
    <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black">
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 right-20 w-64 h-64 rounded-full bg-green-500/5 blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2] 
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.1, 0.3] 
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Our </span>
            <span className="feenix-text-gradient">Portfolio</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Culture-shifting ventures at the intersection of breakthrough science, transformative technology, and immersive experiences
          </p>
        </motion.div>

        {/* Sector Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {sectors.map((sector, index) => {
            const IconComponent = sector.icon;
            return (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gray-900/50 border border-gray-700 flex items-center justify-center mb-4 group-hover:border-green-500/50 transition-all duration-300">
                  <IconComponent className={`w-10 h-10 ${sector.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-gray-300">{sector.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}