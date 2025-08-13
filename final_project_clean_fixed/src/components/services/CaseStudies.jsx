import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const caseStudies = [
  {
    title: "Biotech Breakthrough",
    company: "Empiriko",
    challenge: "Transform cutting-edge metabolomics research into institutional-grade venture",
    solution: "Architected comprehensive brand strategy and capital structure leading to FDA breakthrough designation",
    result: "$15M Series A, FDA Breakthrough Device, Strategic pharma partnerships",
    category: "Brand Strategy + Capital Structure",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop"
  },
  {
    title: "Web3 Creator Economy",
    company: "Punkvism", 
    challenge: "Build sustainable creator economy platform in emerging Web3 landscape",
    solution: "Developed go-to-market strategy and facilitated key partnership introductions",
    result: "10K+ creators, $5M GMV, Multi-chain deployment",
    category: "Venture Development + Dealflow",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop"
  },
  {
    title: "Experiential Tourism",
    company: "The Giant",
    challenge: "Scale immersive cultural experiences across global markets",
    solution: "Structured strategic partnerships and operational scaling framework",
    result: "50+ countries, 1M+ experiences, UNESCO partnership",
    category: "Dealflow + Venture Development", 
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Success </span>
            <span className="feenix-text-gradient">Stories</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Real ventures, real results—how our integrated approach drives institutional-scale outcomes
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-green-500/30 transition-all duration-500 h-full group overflow-hidden">
                <div className="relative">
                  <img 
                    src={study.image} 
                    alt={study.company}
                    className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs text-green-400 font-medium">
                      {study.category}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-white mb-2">{study.title}</h3>
                  <p className="text-green-400 font-medium mb-4">{study.company}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 mb-1">Challenge</h4>
                      <p className="text-gray-300 text-sm">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 mb-1">Solution</h4>
                      <p className="text-gray-300 text-sm">{study.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 mb-1">Result</h4>
                      <p className="text-green-400 text-sm font-medium">{study.result}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Case Study</span>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-green-400 group-hover:scale-110 transition-all duration-300" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}