import { Navbar } from "@/components/layout/navbar";
import { BackgroundEffects } from "@/components/layout/background-effects";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";

export default function Home() {
  return (
    <>
      {/* Global background orbs + cursor glow (fixed, z-0) */}
      <BackgroundEffects />

      {/* Scroll progress bar (fixed top, z-50) */}
      <ScrollProgress />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="flex-1 flex flex-col relative z-10">
        {/* Hero Landing Section */}
        <Hero />

        <div className="section-divider mx-auto w-3/4" />

        {/* Narrative & Strengths Section */}
        <About />

        <div className="section-divider mx-auto w-3/4" />

        {/* Scalable Engineering Services */}
        <Services />

        <div className="section-divider mx-auto w-3/4" />

        {/* Timeline Process Section */}
        <Process />

        <div className="section-divider mx-auto w-3/4" />

        {/* Filterable Project Showcases */}
        <Portfolio />

        <div className="section-divider mx-auto w-3/4" />

        {/* B2B Testimonials Section */}
        <Testimonials />

        <div className="section-divider mx-auto w-3/4" />

        {/* Frequently Asked Questions */}
        <FAQ />

        <div className="section-divider mx-auto w-3/4" />

        {/* Dynamic Project Brief Form */}
        <Contact />
      </main>

      {/* Footer Branding & Links */}
      <Footer />
    </>
  );
}
