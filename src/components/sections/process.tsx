"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { processContent } from "@/content";
import type { ProcessStep } from "@/types";

export function Process() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="process"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container className="relative">
        {/* Section Header */}
        <SectionHeader
          badge="WORKFLOW"
          title="The Product Delivery Lifecycle"
          description="A structured, transparent engineering pipeline that ensures absolute alignment, predictability, and stability."
        />

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto mt-16 md:mt-24">
          {/* Vertical line — desktop */}
          <div className="absolute left-1/2 top-2 bottom-2 w-0.5 bg-border/60 -translate-x-1/2 pointer-events-none hidden sm:block" />
          {/* Vertical line — mobile */}
          <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-border/60 pointer-events-none sm:hidden" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 md:space-y-20"
          >
            {processContent.map((step: ProcessStep, index: number) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  variants={itemVariants}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 flex items-center justify-center h-12 w-12 rounded-full bg-card border-2 border-primary/50 text-foreground font-mono font-bold shadow-md z-10">
                    {step.step}
                  </div>

                  {/* Left placeholder for alternating layout */}
                  <div
                    className={`hidden sm:block sm:w-1/2 pr-12 ${
                      isEven ? "order-1" : "order-2 opacity-0"
                    }`}
                  />

                  {/* Content */}
                  <div
                    className={`w-full sm:w-1/2 pl-14 order-1 ${
                      isEven
                        ? "sm:order-2 sm:pl-12"
                        : "sm:order-1 sm:pr-12 sm:pl-0 sm:text-right"
                    }`}
                  >
                    <div className="flex flex-col space-y-3">
                      <div>
                        <Badge variant="accent" className="mb-2">
                          {step.phase}
                        </Badge>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm md:text-base text-muted-foreground/80 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Deliverables */}
                      <div
                        className={`flex flex-col pt-3 space-y-2 ${
                          !isEven && "sm:items-end"
                        }`}
                      >
                        <span className="text-xs uppercase tracking-wider text-foreground font-bold mb-1">
                          Deliverables
                        </span>
                        <div
                          className={`flex flex-wrap gap-2.5 ${
                            !isEven && "sm:justify-end"
                          }`}
                        >
                          {step.deliverables.map((item: string) => (
                            <div
                              key={item}
                              className="inline-flex items-center text-xs text-muted-foreground bg-secondary/80 border border-border/40 px-3 py-1.5 rounded-lg"
                            >
                              <CheckCircle2 className="h-3 w-3 text-primary mr-1.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
