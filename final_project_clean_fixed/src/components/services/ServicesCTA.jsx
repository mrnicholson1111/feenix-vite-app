import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesCTA() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to architect your venture's future?
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12">
            Whether you're at concept stage or ready to scale, our integrated approach can accelerate your path to institutional investment and market leadership.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("Contact")}>
              <Button 
                size="lg" 
                className="bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
              >
                Start Your Project
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-gray-600 text-white hover:bg-white hover:text-black px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Schedule Consultation
              <Calendar className="w-5 h-5 ml-2" />
            </Button>
          </div>
          
          <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-green-400 mb-2">48 hours</div>
              <div className="text-gray-400">Initial response time</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400 mb-2">2-3 weeks</div>
              <div className="text-gray-400">Strategy development</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400 mb-2">98%</div>
              <div className="text-gray-400">Client satisfaction rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}