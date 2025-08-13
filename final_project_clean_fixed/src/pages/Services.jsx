import React from "react";
import { motion } from "framer-motion";

import ServicesHero from "../components/services/ServicesHero";
import ServiceDetails from "../components/services/ServiceDetails";
import ProcessOverview from "../components/services/ProcessOverview";
import CaseStudies from "../components/services/CaseStudies";
import ServicesCTA from "../components/services/ServicesCTA";

export default function Services() {
  return (
    <div className="bg-black text-white">
      <ServicesHero />
      <ServiceDetails />
      <ProcessOverview />
      <CaseStudies />
      <ServicesCTA />
    </div>
  );
}