import React from "react";
import { motion } from "framer-motion";
import { Building, DollarSign, TrendingUp, Globe } from "lucide-react";

export default function PortfolioStats({ projects }) {
  const totalFunding = projects.reduce((sum, project) => {
    if (project.name === "Empiriko") return sum + 15000000;
    if (project.name === "Punkvism") return sum + 5000000;
    if (project.name === "The Giant") return sum + 25000000;
    return sum;
  }, 0);

  const stats = [
    {
      icon: Building,
      value: projects.length,
      label: "Active Ventures",
      description: "Across three core verticals"
    },
    {
      icon: DollarSign,
      value: `$${(totalFunding / 1000000).toFixed(0)}M+`,
      label: "Capital Facilitated",
      description: "In funding and revenue generated"
    },
    {
      icon: TrendingUp,
      value: "98%",
      label: "Success Rate",
      description: "Ventures achieving growth milestones"
    },
    {
      icon: Globe,
      value: "50+",
      label: "Markets Entered",
      description: "Global reach and impact"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Portfolio </span>
            <span className="feenix-text-gradient">Impact</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Measurable outcomes across our venture ecosystem
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800 hover:border-green-500/30 transition-all duration-500 group-hover:bg-gray-900/50">
                  <div className="w-16 h-16 mx-auto rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-green-400" />
                  </div>
                  
                  <div className="text-3xl font-bold text-white mb-2 group-hover:scale-105 transition-transform duration-300">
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