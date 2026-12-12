import { BackToTop } from "@/components/layout/back-to-top";
import { BackgroundEffects } from "@/components/layout/background-effects";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { FAQ } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { site } from "@/config/site";
import { applications } from "@/content/portfolio";
import { education, faq, profile, skills } from "@/content/profile";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/portfolio-cover.png`,
      jobTitle: profile.headline,
      description: profile.summary,
      email: `mailto:${site.email}`,
      worksFor: { "@type": "Organization", name: "Xentrix Labs" },
      alumniOf: education.map((item) => ({ "@type": "EducationalOrganization", name: item.school })),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      knowsLanguage: ["Gujarati", "Hindi", "English"],
      knowsAbout: skills.flatMap((group) => [...group.items]),
      sameAs: [site.linkedIn, site.github],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} | ${site.role}`,
      description: site.description,
      publisher: { "@id": `${site.url}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profilepage`,
      url: site.url,
      name: `${site.name} | ${site.role}`,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#applications`,
      name: `${site.name} Software & Mobile Applications`,
      numberOfItems: applications.length,
      itemListElement: applications
        .filter((app) => app.googlePlay || app.ios || app.website || app.caseStudy)
        .map((app, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: app.name,
            applicationCategory: app.category,
            url: app.googlePlay ?? app.ios ?? app.website ?? app.caseStudy,
            author: { "@id": `${site.url}/#person` },
          },
        })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BackgroundEffects />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col relative z-10">
        <Hero />
        <div className="section-divider mx-auto w-3/4" />
        <About />
        <div className="section-divider mx-auto w-3/4" />
        <Experience />
        <div className="section-divider mx-auto w-3/4" />
        <Services />
        <div className="section-divider mx-auto w-3/4" />
        <Process />
        <div className="section-divider mx-auto w-3/4" />
        <Portfolio />
        <div className="section-divider mx-auto w-3/4" />
        <FAQ />
        <div className="section-divider mx-auto w-3/4" />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
