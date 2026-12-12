import React from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hawksyn } from "@/content/portfolio";
import { AppCatalog } from "./app-catalog";

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="PORTFOLIO"
            title="Selected Work & Application Catalog"
            description="Production mobile apps, custom operations ERPs, and web products across business, commerce, media, and AI."
          />
        </Reveal>

        {/* Featured Application Spotlight */}
        <Reveal variant="scale" className="mb-16 md:mb-20">
          <Card className="group overflow-hidden border-border/80 bg-card/85 backdrop-blur-xs shadow-lg hover:border-primary/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <CardContent className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <Badge variant="accent" className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Featured Application</span>
                  </Badge>
                  <h3 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                    {hawksyn.name}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {hawksyn.description}
                  </p>
                  <p className="text-sm sm:text-base text-muted-foreground/90 leading-relaxed">
                    {hawksyn.contribution}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {hawksyn.stack.map((item) => (
                      <Badge key={item} variant="secondary" className="font-mono text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button href={hawksyn.googlePlay} variant="primary" size="md" className="glow-ring">
                      Google Play <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </Button>
                    <Button href={hawksyn.ios} variant="outline" size="md">
                      App Store <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </Button>
                    <Button href={hawksyn.website} variant="outline" size="md">
                      Website <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>

              <div className="lg:col-span-5 relative flex flex-col items-center justify-center p-8 sm:p-10 bg-gradient-to-br from-primary/15 via-secondary/50 to-background border-t lg:border-t-0 lg:border-l border-border/60 overflow-hidden min-h-[340px]">
                <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
                <div className="absolute h-56 w-56 rounded-full bg-primary/25 blur-3xl pointer-events-none animate-pulse-slow" />

                <div className="relative z-10 flex items-center justify-center w-full max-w-[360px]">
                  <Image
                    src={hawksyn.screenshots[0].src}
                    width={265}
                    height={520}
                    alt={hawksyn.screenshots[0].alt}
                    className="w-[52%] h-auto rounded-2xl ring-1 ring-white/15 shadow-2xl -rotate-6 translate-x-3 transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:-translate-y-1.5"
                  />
                  <Image
                    src={hawksyn.screenshots[1].src}
                    width={265}
                    height={520}
                    alt={hawksyn.screenshots[1].alt}
                    className="w-[52%] h-auto rounded-2xl ring-1 ring-white/15 shadow-2xl rotate-6 -translate-x-3 translate-y-4 transition-transform duration-500 ease-out group-hover:rotate-2 group-hover:translate-y-1.5"
                  />
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Full Filterable Catalog */}
        <div id="catalog" className="scroll-mt-24">
          <AppCatalog />
        </div>
      </Container>
    </section>
  );
}
