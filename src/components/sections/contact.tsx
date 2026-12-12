"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, FileText, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Card } from "@/components/ui/card";
import { site } from "@/config/site";
import { ProjectBrief } from "./project-brief";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="GET IN TOUCH"
            title="Let’s Build Something Reliable Together"
            description="Open to remote software roles and freelance engagements. Share a project brief or reach out directly."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mt-10">
          <Reveal className="lg:col-span-5 space-y-6">
            <Card className="bg-card/55 backdrop-blur-xs border-border/80 p-6 md:p-8 space-y-6">
              <h3 className="text-xl font-bold text-foreground">Direct Contact &amp; Links</h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary border border-border/60 text-primary">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                        Direct Email
                      </span>
                      <a href={`mailto:${site.email}`} className="text-foreground font-semibold hover:text-primary break-all">
                        {site.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-secondary text-xs font-mono text-muted-foreground hover:text-primary hover:border-primary/40 cursor-pointer shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? <><Check className="h-3 w-3 text-primary" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
                  </button>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary border border-border/60 text-primary">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Location
                    </span>
                    <span className="text-foreground font-medium">{site.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary border border-border/60 text-primary">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      Availability
                    </span>
                    <span className="text-foreground font-medium">Open to remote &amp; freelance work</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-primary/10 border border-primary/25 text-primary text-sm font-semibold hover:bg-primary/15 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={site.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-secondary border border-border/60 text-foreground text-sm font-semibold hover:border-primary/40 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
                <Link href="/resume" className="inline-flex items-center gap-1.5 hover:text-primary">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  <span>View HTML Résumé</span>
                </Link>
                <a href={site.resume} download className="inline-flex items-center gap-1.5 hover:text-primary">
                  <span>Download PDF Résumé</span>
                </a>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <ProjectBrief />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
