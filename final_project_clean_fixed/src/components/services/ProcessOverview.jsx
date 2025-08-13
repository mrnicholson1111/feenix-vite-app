import React from "react";
import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";

const processSteps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery & Analysis",
    description: "Deep dive into market dynamics, competitive landscape, and venture positioning to identify key opportunities and challenges.",
    timeline: "2-3 weeks"
  },
  {
    icon: Lightbulb,
    step: "02", 
    title: "Strategy Development",
    description: "Architect comprehensive strategies across brand, capital, partnerships, and operations based on discovery insights.",
    timeline: "3-4 weeks"
  },
  {
    icon: Rocket,
    step: "03",
    title: "Implementation",
    description: "Execute strategic initiatives with hands-on support, leveraging our network and expertise to drive results.",
    timeline: "8-12 weeks"
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Scale & Optimize",
    description: "Continuous optimization and scaling support as your venture achieves key milestones and growth objectives.",
    timeline: "Ongoing"
  }
];

export default function ProcessOverview() {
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
            <span className="feenix-text-gradient">Process</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A systematic approach to venture development, refined through dozens of successful partnerships
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-green-500/50 to-transparent z-0"></div>
                )}
                
                <div className="relative z-10 bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-green-500/30 transition-all duration-300 h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-green-400" />
                    </div>
                    <span className="text-3xl font-bold text-green-400">{step.step}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">{step.description}</p>
                  
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                    <span className="text-sm text-green-400 font-medium">{step.timeline}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}