import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDownToLine, ArrowLeft } from "lucide-react";
import { site } from "@/config/site";
import { education, experience, industries, profile, skills } from "@/content/profile";
import "./resume.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Professional experience, skills and education for ${site.name}.`,
  alternates: { canonical: "/resume" },
  openGraph: { title: `Résumé | ${site.name}`, url: "/resume" },
};

export default function ResumePage() {
  return (
    <main className="shell resume-page" id="main-content" tabIndex={-1}>
      <div className="resume-actions">
        <Link className="button button-outline" href="/"><ArrowLeft size={16} aria-hidden="true" /> Portfolio</Link>
        <a className="button button-primary" href={site.resume} download><ArrowDownToLine size={17} aria-hidden="true" /> Download PDF</a>
      </div>
      <article className="resume-paper" aria-labelledby="resume-name">
        <header>
          <h1 id="resume-name">{site.name}</h1>
          <p>{profile.headline}</p>
          <p>{site.location} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
          <nav aria-label="Résumé links">
            <a href={site.linkedIn}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <a href={site.url}>Portfolio</a>
          </nav>
        </header>
        <section aria-labelledby="resume-summary">
          <h2 id="resume-summary">Professional summary</h2>
          <p>{profile.summary}</p>
        </section>
        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical skills</h2>
          <ul className="resume-skills">
            {skills.map(({ title, items }) => <li key={title}><strong>{title}</strong> — {items.join(", ")}</li>)}
          </ul>
        </section>
        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Professional experience</h2>
          {experience.map((role) => (
            <div className="resume-entry" key={role.employer}>
              <h3>{role.title} · {role.employer}</h3>
              <p className="resume-period">{role.period}</p>
              <p>{role.summary}</p>
              <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          ))}
        </section>
        <section aria-labelledby="resume-industries">
          <h2 id="resume-industries">Industry and application experience</h2>
          <p>{industries.join(", ")}.</p>
        </section>
        <section aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          {education.map((item) => <div className="resume-entry" key={item.title}><h3>{item.title}</h3><p>{item.school} · {item.status}</p></div>)}
          <p className="resume-languages"><strong>Languages</strong> — {profile.languages.join(" | ")}</p>
        </section>
      </article>
    </main>
  );
}
