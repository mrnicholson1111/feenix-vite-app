import React from "react";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black">
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">We are the </span>
            <span className="feenix-text-gradient">Architects</span>
            <span className="text-white"> of </span>
            <span className="feenix-text-gradient">Impact</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Custom App is more than a firm; it's a thesis. We believe the most significant cultural and economic value is created at the bleeding edge of innovation—where technology, art, and science converge.
          </p>
        </motion.div>
      </div>
    </section>
  );
}