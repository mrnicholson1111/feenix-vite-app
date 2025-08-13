import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dna, Coins, Globe, Grid3X3 } from "lucide-react";

const filters = [
  { key: "all", label: "All Ventures", icon: Grid3X3, color: "text-gray-400" },
  { key: "biotech", label: "Biotech", icon: Dna, color: "text-green-400" },
  { key: "blockchain", label: "Blockchain", icon: Coins, color: "text-blue-400" },
  { key: "experiential_media", label: "Experiential Media", icon: Globe, color: "text-purple-400" }
];

export default function PortfolioFilter({ activeFilter, setActiveFilter }) {
  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-4">
          {filters.map((filter, index) => {
            const IconComponent = filter.icon;
            const isActive = activeFilter === filter.key;
            
            return (
              <motion.div
                key={filter.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Button
                  variant={isActive ? "default" : "outline"}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`
                    flex items-center gap-2 px-6 py-3 transition-all duration-300 hover:scale-105
                    ${isActive 
                      ? 'bg-green-500 text-black hover:bg-green-400 shadow-lg shadow-green-500/25' 
                      : 'border-gray-600 text-gray-300 hover:border-green-500/50 hover:text-white bg-transparent'
                    }
                  `}
                >
                  <IconComponent className={`w-4 h-4 ${isActive ? 'text-black' : filter.color}`} />
                  {filter.label}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}