import React from "react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Accordion } from "@/components/ui/accordion";
import { faq } from "@/content/profile";

export function FAQ() {
  return (
    <section
      id="faq"
      className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers on collaboration, store publishing, platforms, and getting started."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="max-w-3xl mx-auto mt-10 bg-card/85 backdrop-blur-xs border border-border/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
            <Accordion items={faq} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
