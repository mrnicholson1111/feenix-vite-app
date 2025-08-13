import React from "react";
import { Target, TrendingUp, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Target,
    title: "Brand Strategy",
    description: "Architect compelling narratives that attract partners, press, and institutional investment",
    features: ["Market Positioning", "Narrative Development", "Competitive Analysis", "Brand Architecture"]
  },
  {
    icon: TrendingUp,
    title: "Capital Structure",
    description: "Design optimal funding strategies from seed to institutional rounds",
    features: ["Funding Strategy", "Investor Relations", "Due Diligence", "Valuation Modeling"]
  },
  {
    icon: Zap,
    title: "Dealflow",
    description: "Connect ventures with strategic partners and investment opportunities",
    features: ["Partnership Development", "Investment Facilitation", "M&A Advisory", "Strategic Alliances"]
  },
  {
    icon: Users,
    title: "Venture Development",
    description: "End-to-end support from concept validation to market scale",
    features: ["Product Strategy", "Go-to-Market", "Operational Excellence", "Growth Scaling"]
  }
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-gray-900">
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
            <span className="feenix-text-gradient">Services</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            We take founders from concept to scale with execution tailored to attract institutional investment
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                className="group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-black/50 rounded-2xl p-8 h-full border border-gray-800 hover:border-green-500/50 transition-all duration-500 group-hover:bg-black/70">
                  <div className="w-14 h-14 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 text-green-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}