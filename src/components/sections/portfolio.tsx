"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ExternalLink, GitBranch, ShoppingBag, Globe, Sparkles, AlertCircle, Trophy, Apple } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioContent, portfolioIntro } from "@/content";
import type { Project } from "@/types";

const CATEGORIES = [
  { label: "All Projects", filter: "all" },
  { label: "Mobile / Flutter", filter: "mobile" },
  { label: "Web / SaaS", filter: "web" },
  { label: "AI Integrations", filter: "ai" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = portfolioContent.filter((project: Project) => {
    if (activeCategory === "all") return true;
    const cat = project.category.toLowerCase();
    if (activeCategory === "mobile") return cat.includes("mobile") || cat.includes("flutter");
    if (activeCategory === "web") return cat.includes("web") || cat.includes("full-stack") || cat.includes("saas");
    if (activeCategory === "ai") return cat.includes("ai");
    return true;
  });

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <SectionHeader
          badge="PORTFOLIO"
          title={portfolioIntro.heading}
          description={portfolioIntro.subheading}
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 md:mb-16">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.filter;
            return (
              <button
                key={cat.filter}
                onClick={() => setActiveCategory(cat.filter)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer focus:outline-none ${
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.div
                layout
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.96 }}
                className="h-full"
              >
                <Card className="group card-lift h-full flex flex-col overflow-hidden bg-card border-border/80 hover:border-primary/45 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                  {/* Status Bar */}
                  {project.status && (
                    <div className="px-4 pt-4">
                      <Badge variant="accent" className="text-xs bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                        {project.status}
                      </Badge>
                    </div>
                  )}

                  <CardContent className="p-5 flex flex-col flex-1 space-y-4">
                    {/* Header */}
                    <div className="space-y-1.5">
                      <Badge variant="secondary" className="text-xs">{project.category}</Badge>
                      <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
                        {project.title}
                      </h3>
                    </div>

                    {/* Problem → Solution → Result */}
                    <div className="flex-1 space-y-3 text-xs">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="h-3.5 w-3.5 text-destructive flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground/80 leading-relaxed">{project.problem}</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Sparkles className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground/80 leading-relaxed">{project.solution}</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Trophy className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <p className="text-foreground/80 font-medium leading-relaxed">{project.result}</p>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/20">
                      {project.technologies.map((tech: string) => (
                        <Badge key={tech} variant="secondary" className="text-[10px] px-2 py-0.5">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.playStoreLink && (
                        <a
                          href={project.playStoreLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                        >
                          <ShoppingBag className="h-3 w-3" />
                          <span>Play Store</span>
                        </a>
                      )}
                      {project.appStoreLink && (
                        <a
                          href={project.appStoreLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                        >
                          <Apple className="h-3.5 w-3.5" />
                          <span>App Store</span>
                        </a>
                      )}
                      {project.websiteLink && (
                        <a
                          href={project.websiteLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                        >
                          <Globe className="h-3 w-3" />
                          <span>Website</span>
                        </a>
                      )}
                      {project.liveUrl && project.liveUrl !== "#" && !project.websiteLink && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && project.githubUrl !== "#" && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
                        >
                          <GitBranch className="h-3 w-3" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
