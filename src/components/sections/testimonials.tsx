"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Quote, Clock } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { testimonialsContent, testimonialsIntro } from "@/content";
import type { Testimonial } from "@/types";

export function Testimonials() {
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const hasRealTestimonials = testimonialsContent.some((t: Testimonial) => !t.isPlaceholder);

  if (!hasRealTestimonials) {
    return (
      <section
        id="testimonials"
        className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
      >
        <Container>
          <SectionHeader
            badge="TESTIMONIALS"
            title={testimonialsIntro.heading}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto mt-12"
          >
            <Card className="bg-card/20 border-border/60 border-dashed">
              <CardContent className="p-8 sm:p-10 flex flex-col items-center text-center space-y-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">Coming Soon</h3>
                <p className="text-sm text-muted-foreground/80 leading-relaxed max-w-xs">
                  {testimonialsIntro.subheading}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <SectionHeader
          badge="TESTIMONIALS"
          title={testimonialsIntro.heading}
          description={testimonialsIntro.subheading}
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
        >
          {testimonialsContent.filter((t: Testimonial) => !t.isPlaceholder).map((testimonial: Testimonial) => (
            <motion.div key={testimonial.id} variants={cardVariants} className="h-full">
              <Card className="group h-full flex flex-col justify-between bg-card/25 hover:bg-card border-border/80 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full space-y-6">
                  <div className="space-y-4">
                    <span className="inline-flex p-2 rounded-xl bg-primary/10 text-primary">
                      <Quote className="h-5 w-5 fill-primary/10" />
                    </span>
                    <p className="text-sm sm:text-base text-muted-foreground/90 italic leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center space-x-3.5 pt-4 border-t border-border/20">
                    <div className="relative h-11 w-11 rounded-full overflow-hidden border border-border/80 flex-shrink-0 bg-secondary flex items-center justify-center font-mono text-xs text-muted-foreground font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-foreground truncate">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground truncate">
                        {testimonial.role},{" "}
                        <span className="font-semibold text-foreground/80">{testimonial.company}</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
