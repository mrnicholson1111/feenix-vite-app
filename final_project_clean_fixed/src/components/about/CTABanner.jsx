import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="bg-gradient-to-r from-green-500/10 via-gray-900 to-black rounded-2xl p-12 text-center border border-green-500/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Have a project that could shift culture?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            We're seeking ambitious founders at the edge of innovation. If you're building the future in biotech, blockchain, or experiential media, we want to hear from you.
          </p>
          <Link to={createPageUrl("Contact")}>
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/25"
            >
              Partner With Us
              <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}