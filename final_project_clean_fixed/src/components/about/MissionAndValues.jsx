import React from "react";
import { motion } from "framer-motion";
import { Eye, ShieldCheck, Zap } from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "Venture Foresight",
    description: "We don't follow trends; we identify and shape future domains. Our interdisciplinary expertise allows us to see connections and opportunities that others miss, positioning our ventures years ahead of the curve."
  },
  {
    icon: ShieldCheck,
    title: "High-Integrity Execution",
    description: "Innovation without integrity is noise. We operate with a radical commitment to transparency, intellectual honesty, and rigorous execution, ensuring our ventures are built on solid foundations for sustainable, long-term impact."
  },
  {
    icon: Zap,
    title: "Catalytic Capital",
    description: "We deploy capital not just as fuel, but as a catalyst. Our strategic investment and network access are designed to unlock critical inflection points, transforming promising concepts into market-defining enterprises."
  }
];

export default function MissionAndValues() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Our </span>
            <span className="feenix-text-gradient">Operating System</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Three core principles guide every decision, partnership, and venture we undertake.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-900/50 p-8 rounded-2xl h-full border border-gray-800 hover:border-green-500/30 transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-8">
                    <IconComponent className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}