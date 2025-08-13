import React from "react";
import { TrendingUp, Users, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: TrendingUp,
    value: "$50M+",
    label: "Capital Facilitated",
    description: "Across biotech, blockchain, and experiential media ventures"
  },
  {
    icon: Users,
    value: "25+",
    label: "Ventures Launched",
    description: "From concept to institutional scale"
  },
  {
    icon: Globe,
    value: "3",
    label: "Core Verticals",
    description: "Deep expertise in emerging technology sectors"
  },
  {
    icon: Zap,
    value: "98%",
    label: "Success Rate",
    description: "Ventures achieving next funding milestone"
  }
];

export default function StatsSection() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Proven </span>
            <span className="feenix-text-gradient">Results</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our track record speaks to our commitment to accelerating culture-shifting ventures
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800 hover:border-green-500/30 transition-all duration-500 group-hover:bg-gray-900/50">
                  <div className="w-16 h-16 mx-auto rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-green-400" />
                  </div>
                  
                  <div className="text-4xl font-bold text-white mb-2 group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-green-400 mb-4">
                    {stat.label}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}