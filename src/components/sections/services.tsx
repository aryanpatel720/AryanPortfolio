"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Smartphone, Globe, Cpu, Shield, Check } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { servicesContent } from "@/content";
import type { Service } from "@/types";

export function Services() {
  const getIconComponent = (name: string) => {
    const iconProps = {
      className:
        "h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300",
    };
    switch (name.toLowerCase()) {
      case "smartphone":
        return <Smartphone {...iconProps} />;
      case "globe":
        return <Globe {...iconProps} />;
      case "cpu":
        return <Cpu {...iconProps} />;
      case "shield":
        return <Shield {...iconProps} />;
      default:
        return <Cpu {...iconProps} />;
    }
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="services"
      className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        {/* Section Header */}
        <SectionHeader
          badge="CAPABILITIES"
          title="Engineered Solutions Built for Scale"
          description="High-fidelity services that bridge hardware interfaces, secure transactions, mobile screens, and cloud computational layers."
        />

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {servicesContent.map((service: Service) => (
            <motion.div key={service.id} variants={cardVariants} className="h-full">
              <Card className="group card-lift h-full flex flex-col justify-between overflow-hidden bg-card border-border/80 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div>
                  <CardHeader className="p-6 md:p-8 flex flex-row items-center space-x-4 border-b border-border/20">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary border border-border/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                      {getIconComponent(service.iconName)}
                    </div>
                    <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-6 md:p-8 space-y-6">
                    <p className="text-sm md:text-base text-muted-foreground/80 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.technologies.map((tech: string) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Commercial Outcomes */}
                    <div className="pt-4 border-t border-border/20">
                      <h4 className="text-xs uppercase tracking-wider text-foreground font-bold mb-3">
                        Commercial Outcomes
                      </h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit: string, idx: number) => (
                          <li key={idx} className="flex items-start text-sm text-muted-foreground">
                            <span className="flex-shrink-0 mt-0.5 p-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary mr-2.5">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="leading-normal">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
