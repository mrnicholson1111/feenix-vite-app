import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowUpRight, Dna, Coins, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const featuredProjects = [
  {
    name: "Empiriko",
    category: "Biotech",
    description: "Metabolomic breakthroughs revolutionizing personalized healthcare and diagnostics",
    icon: Dna,
    color: "from-green-500 to-emerald-600",
    accent: "text-green-400",
    achievements: ["$15M Series A", "FDA Breakthrough Device", "3 Patent Families"]
  },
  {
    name: "Punkvism",
    category: "Blockchain",
    description: "Web3 creator economy platform empowering digital artists and content creators",
    icon: Coins,
    color: "from-blue-500 to-cyan-600",
    accent: "text-blue-400",
    achievements: ["10K+ Creators", "$5M GMV", "Multi-chain Support"]
  },
  {
    name: "The Giant",
    category: "Experiential Media",
    description: "Global tourism icon creating immersive cultural experiences",
    icon: Globe,
    color: "from-purple-500 to-pink-600",
    accent: "text-purple-400",
    achievements: ["50+ Countries", "1M+ Experiences", "Cultural Impact Award"]
  }
];

export default function PortfolioPreview() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Portfolio </span>
            <span className="feenix-text-gradient">Highlights</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From metabolomic breakthroughs to Web3 creator platforms, we architect ventures that define tomorrow's industries
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-900/50 border-gray-700 hover:border-gray-600 transition-all duration-500 h-full group hover:scale-105">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{project.name}</h3>
                        <p className={`text-sm ${project.accent} font-medium`}>{project.category}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {project.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                          <span className="text-sm text-gray-400">{achievement}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">Case Study</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link to={createPageUrl("Portfolio")}>
            <Button 
              variant="outline" 
              size="lg"
              className="border-green-500/50 text-green-400 hover:bg-green-500 hover:text-black px-8 py-3 transition-all duration-300 hover:scale-105"
            >
              View Full Portfolio
              <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}