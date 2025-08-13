import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Evelyn Reed",
    role: "Managing Partner, Biotech",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=500&fit=crop&q=80",
    bio: "Ph.D. in Computational Biology from MIT. Former lead at Genentech's innovation lab. Specializes in biomarker discovery and therapeutic platform development."
  },
  {
    name: "Julian Cross",
    role: "Partner, Blockchain & Web3",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=500&h=500&fit=crop&q=80",
    bio: "Early Bitcoin adopter and Ethereum developer. Architected two top-50 DeFi protocols. Focused on decentralized identity and creator economies."
  },
  {
    name: "Anya Sharma",
    role: "Partner, Experiential Media",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop&q=80",
    bio: "Award-winning creative director from the immersive art space. Led projects for Meow Wolf and Punchdrunk. Blends physical and digital realities."
  },
  {
    name: "David Chen",
    role: "Head of Capital Formation",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=500&fit=crop&q=80",
    bio: "Ex-Goldman Sachs TMT investment banker. Structured over $10B in technology deals. Connects deep tech ventures with institutional capital."
  }
];

export default function TeamSection() {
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
            <span className="text-white">The </span>
            <span className="feenix-text-gradient">Leadership</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our team's strength lies in its diversity—a hybrid of scientists, engineers, artists, and financiers united by a common goal.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="bg-transparent border-none text-center group">
                <CardContent className="p-0">
                  <div className="relative mb-6">
                    <img src={member.image} alt={member.name} className="w-full h-80 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500" />
                    <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>
                    <div className="absolute bottom-4 right-4 p-2 bg-black/50 rounded-full cursor-pointer hover:bg-green-500 transition-colors duration-300">
                      <Linkedin className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-green-400 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}