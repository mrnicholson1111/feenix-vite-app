import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowUpRight, Zap, Target, TrendingUp, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

import HeroSection from "../components/home/HeroSection";
import PortfolioPreview from "../components/home/PortfolioPreview";
import ServicesOverview from "../components/home/ServicesOverview";
import StatsSection from "../components/home/StatsSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PortfolioPreview />
      <ServicesOverview />
      <StatsSection />
    </div>
  );
}