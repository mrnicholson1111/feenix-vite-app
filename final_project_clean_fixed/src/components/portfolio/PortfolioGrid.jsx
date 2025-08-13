import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowUpRight, Dna, Coins, Globe } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const categoryConfig = {
  biotech: { icon: Dna, color: "from-green-500 to-emerald-600", accent: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
  blockchain: { icon: Coins, color: "from-blue-500 to-cyan-600", accent: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  experiential_media: { icon: Globe, color: "from-purple-500 to-pink-600", accent: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  other: { icon: ArrowUpRight, color: "from-gray-500 to-gray-600", accent: "text-gray-400", bg: "bg-gray-500/10", border: "border-gray-500/20" }
};

const statusConfig = {
  concept: { label: "Concept", color: "bg-gray-500/20 text-gray-400 border-gray-500/30" },
  development: { label: "Development", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  scaling: { label: "Scaling", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  launched: { label: "Launched", color: "bg-green-500/20 text-green-400 border-green-500/30" }
};

export default function PortfolioGrid({ projects, isLoading }) {
  if (isLoading) {
    return (
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
                <Skeleton className="w-full h-48 rounded-xl mb-6" />
                <Skeleton className="h-6 w-3/4 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6 mb-6" />
                <div className="flex gap-2 mb-4">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {projects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gray-800 flex items-center justify-center mb-4">
                <ArrowUpRight className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No ventures found</h3>
              <p className="text-gray-500">Try selecting a different category filter</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid lg:grid-cols-3 gap-8"
            >
              {projects.map((project, index) => {
                const config = categoryConfig[project.category] || categoryConfig.other;
                const IconComponent = config.icon;
                const statusInfo = statusConfig[project.status] || statusConfig.concept;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    layout
                  >
                    <Card className="bg-gray-900/50 border-gray-700 hover:border-green-500/30 transition-all duration-500 h-full group overflow-hidden">
                      <div className="relative">
                        {project.image_url ? (
                          <img 
                            src={project.image_url} 
                            alt={project.name}
                            className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          />
                        ) : (
                          <div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <IconComponent className={`w-16 h-16 ${config.accent}`} />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/30"></div>
                        <div className="absolute top-4 left-4">
                          <Badge className={`${config.bg} ${config.border} border`}>
                            <IconComponent className="w-3 h-3 mr-1" />
                            {project.category.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge className={`${statusInfo.color} border`}>
                            {statusInfo.label}
                          </Badge>
                        </div>
                        {project.website_url && (
                          <div className="absolute bottom-4 right-4">
                            <a
                              href={project.website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-black/50 rounded-full hover:bg-green-500 transition-colors duration-300"
                            >
                              <ExternalLink className="w-4 h-4 text-white" />
                            </a>
                          </div>
                        )}
                      </div>

                      <CardContent className="p-8">
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                          {project.name}
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {project.achievements && project.achievements.length > 0 && (
                          <div className="mb-6">
                            <h4 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Key Achievements</h4>
                            <div className="space-y-2">
                              {project.achievements.slice(0, 3).map((achievement, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0"></div>
                                  <span className="text-gray-400 text-xs">{achievement}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.technologies.slice(0, 3).map((tech, i) => (
                              <span key={i} className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 3 && (
                              <span className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
                                +{project.technologies.length - 3} more
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">Portfolio Company</span>
                          <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-green-400 group-hover:scale-110 transition-all duration-300" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}