"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { heroContent } from "@/content";

export function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % heroContent.rotatingTitles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      {/* Subtle teal spotlight — gently bobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[140px] opacity-45 dark:opacity-30 pointer-events-none animate-float-slow" />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8"
        >
          {/* Status badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            <span>{heroContent.greeting}</span>
          </motion.div>

          {/* Rotating role */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="h-9 sm:h-12 flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={titleIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-lg sm:text-2xl font-mono font-semibold text-muted-foreground/80 tracking-wide"
              >
                {heroContent.rotatingTitles[titleIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight sm:leading-none"
          >
            {heroContent.mainTitlePrefix}{" "}
            <span className="shimmer-text block sm:inline">
              {heroContent.mainTitleHighlight}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-base sm:text-lg font-semibold text-foreground/90"
          >
            {heroContent.subheading}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-base sm:text-lg text-muted-foreground/80 leading-relaxed max-w-2xl"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-4 flex-wrap"
          >
            <Button
              href={heroContent.primaryCta.href}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={(e) => handleCtaClick(e, heroContent.primaryCta.href)}
            >
              <span>{heroContent.primaryCta.text}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              href={heroContent.secondaryCta.href}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={(e) => handleCtaClick(e, heroContent.secondaryCta.href)}
            >
              {heroContent.secondaryCta.text}
            </Button>
            <Button
              href={heroContent.outlineCta.href}
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-muted-foreground hover:text-foreground"
              onClick={(e) => handleCtaClick(e, heroContent.outlineCta.href)}
            >
              {heroContent.outlineCta.text}
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 pt-16 md:pt-24 border-t border-border/30 mt-12"
          >
            {heroContent.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center md:items-start text-center md:text-left space-y-1"
              >
                <span className="text-2xl sm:text-3xl font-bold text-foreground font-mono tracking-tight">
                  {metric.value}
                </span>
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
