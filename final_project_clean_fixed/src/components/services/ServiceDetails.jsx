import React from "react";
import { motion } from "framer-motion";
import { Target, TrendingUp, Zap, Users, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Target,
    title: "Brand Strategy",
    subtitle: "Architect compelling narratives",
    description: "We don't just build brands—we construct intellectual frameworks that position your venture as the inevitable future. Our narrative architecture attracts the right partners, press coverage, and institutional attention.",
    deliverables: [
      "Market positioning and competitive analysis",
      "Narrative framework and messaging architecture", 
      "Brand identity and visual system",
      "Content strategy and thought leadership platform",
      "Stakeholder communication guidelines"
    ],
    outcomes: [
      "Clear market differentiation",
      "Institutional-grade brand presence",
      "Media and press attention",
      "Strategic partnership opportunities"
    ],
    color: "from-green-500 to-emerald-600",
    accent: "text-green-400"
  },
  {
    icon: TrendingUp,
    title: "Capital Structure",
    subtitle: "Design optimal funding strategies",
    description: "Capital isn't just money—it's strategic fuel. We architect funding strategies that optimize for growth trajectory, investor alignment, and long-term value creation from seed through institutional rounds.",
    deliverables: [
      "Funding strategy and timeline planning",
      "Investor targeting and relationship mapping",
      "Financial modeling and valuation analysis",
      "Due diligence preparation and management",
      "Term sheet negotiation support"
    ],
    outcomes: [
      "Optimal capital structure",
      "Strategic investor alignment",
      "Reduced fundraising friction",
      "Enhanced valuation potential"
    ],
    color: "from-blue-500 to-cyan-600",
    accent: "text-blue-400"
  },
  {
    icon: Zap,
    title: "Dealflow",
    subtitle: "Connect with strategic opportunities",
    description: "Our network spans institutional investors, strategic acquirers, and partnership opportunities. We facilitate connections that accelerate growth, reduce risk, and unlock new market opportunities.",
    deliverables: [
      "Partnership development and facilitation",
      "Investment opportunity sourcing",
      "M&A advisory and transaction support",
      "Strategic alliance structuring",
      "Network access and warm introductions"
    ],
    outcomes: [
      "Strategic partnerships",
      "Investment opportunities", 
      "M&A potential",
      "Market expansion access"
    ],
    color: "from-purple-500 to-pink-600",
    accent: "text-purple-400"
  },
  {
    icon: Users,
    title: "Venture Development",
    subtitle: "End-to-end scaling support",
    description: "From product-market fit to operational excellence, we provide hands-on support across every dimension of venture scaling. Our integrated approach ensures sustainable growth at each stage.",
    deliverables: [
      "Product strategy and roadmap development",
      "Go-to-market strategy and execution",
      "Operational framework design",
      "Team building and organizational design",
      "Performance metrics and KPI frameworks"
    ],
    outcomes: [
      "Product-market fit validation",
      "Scalable operational systems",
      "High-performance team culture",
      "Sustainable growth trajectory"
    ],
    color: "from-orange-500 to-red-600",
    accent: "text-orange-400"
  }
];

export default function ServiceDetails() {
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
            <span className="text-white">Our </span>
            <span className="feenix-text-gradient">Service Lines</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Each service is designed to address critical inflection points in your venture's evolution
          </motion.p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                {/* Service Info */}
                <div className="lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-white">{service.title}</h3>
                      <p className={`${service.accent} font-medium`}>{service.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables & Outcomes */}
                <div className="lg:w-1/2">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-gray-900/50 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-lg text-white">Deliverables</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {service.deliverables.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300 text-sm">{item}</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-900/50 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-lg text-white">Key Outcomes</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {service.outcomes.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full ${service.accent.replace('text-', 'bg-')} mt-2 flex-shrink-0`}></div>
                            <span className="text-gray-300 text-sm">{item}</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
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