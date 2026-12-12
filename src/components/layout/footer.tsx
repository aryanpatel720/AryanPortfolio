"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, Mail, MessageCircle, FileText } from "lucide-react";
import { Container } from "@/components/shared/container";
import { navigation, site } from "@/config/site";
import { profile } from "@/content/profile";

export function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(formatter.format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-border/70 bg-background/90 backdrop-blur-md text-muted-foreground py-14 md:py-18 transition-colors duration-200">
      <Container className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-border/50">
          <div className="space-y-2.5 max-w-xl">
            <Link href="/" className="inline-flex items-center gap-2.5 text-2xl font-bold tracking-tight text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-mono text-sm font-bold">
                AS
              </span>
              <span>{site.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {site.role} — engineering Android, iOS, web platforms, and custom business software from {site.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/70 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all duration-200"
              aria-label="GitHub"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a
              href={site.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/70 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.76-2.05C21.6 8.65 22 11.15 22 14.4V21h-4v-5.85c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21h-4V9Z" />
              </svg>
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/70 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all duration-200"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/70 text-foreground/80 hover:text-primary hover:border-primary/50 transition-all duration-200"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <Link
              href="/resume"
              className="glow-ring inline-flex h-10 px-4 items-center gap-1.5 rounded-full bg-secondary border border-border/70 text-xs font-semibold text-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
            >
              <FileText className="h-3.5 w-3.5 text-primary" />
              <span>Résumé</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm pb-4">
          <div className="space-y-2.5">
            <h4 className="text-foreground font-semibold tracking-wide uppercase text-xs">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-foreground font-semibold tracking-wide uppercase text-xs">
              Direct Contact
            </h4>
            <p>
              <a href={`mailto:${site.email}`} className="text-foreground/90 hover:text-primary transition-colors break-all">
                {site.email}
              </a>
            </p>
            <p className="text-muted-foreground">{site.location}</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-foreground font-semibold tracking-wide uppercase text-xs">
              Availability &amp; Languages
            </h4>
            <p className="text-foreground/90">Open to remote &amp; freelance work</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {profile.languages.join(" · ")}
            </p>
          </div>

          <div className="flex flex-col justify-between items-start lg:items-end space-y-4">
            <div className="text-left lg:text-right">
              <h4 className="text-foreground font-semibold mb-1.5 tracking-wide uppercase text-xs">
                Local Time
              </h4>
              <p className="font-mono text-base text-foreground font-semibold">
                {time ? `${time} IST` : "--:--:-- IST"}
              </p>
              <p className="text-xs text-muted-foreground">Surat, India (GMT+5:30)</p>
            </div>

            <button
              type="button"
              onClick={handleScrollToTop}
              className="group inline-flex items-center gap-2 text-foreground/90 hover:text-primary transition-colors font-medium text-xs focus:outline-none cursor-pointer"
            >
              <span>Back to top</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary border border-border/70 group-hover:-translate-y-0.5 group-hover:border-primary/50 transition-all duration-200">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between items-center text-xs text-muted-foreground border-t border-border/40 pt-6 gap-3">
          <p>© {new Date().getFullYear()} {site.name}. Built with Next.js &amp; TypeScript.</p>
          <div className="flex items-center space-x-6">
            <Link href="/resume" className="hover:text-primary transition-colors">
              Web Résumé
            </Link>
            <a href={site.resume} download className="hover:text-primary transition-colors">
              Download PDF
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
