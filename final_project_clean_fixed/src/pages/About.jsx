import React from "react";
import { motion } from "framer-motion";

import AboutHero from "../components/about/AboutHero";
import MissionAndValues from "../components/about/MissionAndValues";
import TeamSection from "../components/about/TeamSection";
import CTABanner from "../components/about/CTABanner";

export default function About() {
  return (
    <div className="bg-black text-white">
      <AboutHero />
      <MissionAndValues />
      <TeamSection />
      <CTABanner />
    </div>
  );
}