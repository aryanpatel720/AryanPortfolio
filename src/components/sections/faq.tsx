"use client";

import React from "react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Accordion } from "@/components/ui/accordion";
import { faqContent } from "@/content";

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200">
      <Container>
        {/* Section Header */}
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked Inquiries"
          description="Clarifying terms, expectations, and standard working operational parameters for startup founders and business leaders."
        />

        {/* FAQ Accordion list */}
        <div className="max-w-3xl mx-auto mt-12 bg-card border border-border/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
          <Accordion items={faqContent} />
        </div>
      </Container>
    </section>
  );
}
