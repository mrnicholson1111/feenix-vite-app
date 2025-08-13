import React, { useState, useEffect } from "react";
import { Project } from '@/api/index.js';

import PortfolioHero from "../components/portfolio/PortfolioHero";
import PortfolioFilter from "../components/portfolio/PortfolioFilter";
import PortfolioGrid from "../components/portfolio/PortfolioGrid";
import PortfolioStats from "../components/portfolio/PortfolioStats";

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, activeFilter]);

  const loadProjects = async () => {
    try {
      const data = await Project.list("-created_date");
      setProjects(data);
    } catch (error) {
      console.error("Error loading projects:", error);
    }
    setIsLoading(false);
  };

  const filterProjects = () => {
    if (activeFilter === "all") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === activeFilter));
    }
  };

  return (
    <div className="bg-black text-white">
      <PortfolioHero />
      <PortfolioStats projects={projects} />
      <PortfolioFilter activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <PortfolioGrid projects={filteredProjects} isLoading={isLoading} />
    </div>
  );
}