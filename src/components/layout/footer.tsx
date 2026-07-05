"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { Container } from "@/components/shared/container";
import { contactContent, footerContent } from "@/content";

export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatted = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "github":
        return <FaGithub className="h-4 w-4" />;
      case "linkedin":
        return <FaLinkedinIn className="h-4 w-4" />;
      case "twitter":
        return <FaXTwitter className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="w-full bg-background border-t border-border/40 py-12 md:py-16 text-muted-foreground transition-colors duration-200">
      <Container className="flex flex-col space-y-10 md:space-y-12">
        {/* Top row: branding + socials */}
        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center space-y-6 md:space-y-0 pb-10 border-b border-border/30">
          <div className="flex flex-col space-y-3">
            <div className="flex items-center space-x-2 text-foreground font-mono text-xl font-bold">
              <span>ARYAN</span>
              <span className="h-2 w-2 rounded-full bg-primary" />
            </div>
            <div className="space-y-1">
              {footerContent.tagline.map((line, idx) => (
                <p key={idx} className={`text-sm leading-relaxed ${idx === footerContent.tagline.length - 1 ? "text-foreground/80 font-medium" : "text-muted-foreground/60"}`}>
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            {contactContent.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-200"
                aria-label={social.platform}
              >
                {getSocialIcon(social.iconName)}
              </a>
            ))}
          </div>
        </div>

        {/* Middle row: contact info + clock */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 text-sm pb-6">
          <div>
            <h4 className="text-foreground font-semibold mb-4 tracking-wide uppercase text-xs">
              Direct Contact
            </h4>
            <p className="mb-2 hover:text-foreground transition-colors">
              <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
            </p>
            <p className="text-muted-foreground/70">{contactContent.location}</p>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4 tracking-wide uppercase text-xs">
              Operating Hours
            </h4>
            <p className="mb-1">{contactContent.workingHours}</p>
            <p className="text-xs text-muted-foreground/60">Typically reply within 6-12 hours</p>
          </div>

          <div className="flex flex-col justify-between items-start md:items-end">
            <div className="text-left md:text-right mb-4">
              <h4 className="text-foreground font-semibold mb-2 tracking-wide uppercase text-xs">
                Local Time
              </h4>
              <p className="font-mono text-base text-foreground font-medium">
                {time ? `${time} IST` : "--:--:-- IST"}
              </p>
              <p className="text-xs text-muted-foreground/60">Mumbai, India (GMT+5:30)</p>
            </div>

            <button
              onClick={handleScrollToTop}
              className="group flex items-center space-x-1.5 hover:text-foreground transition-colors font-medium text-xs focus:outline-none cursor-pointer"
            >
              <span>Back to top</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary border border-border/50 group-hover:-translate-y-0.5 transition-transform duration-200">
                <ArrowUp className="h-3 w-3" />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom row: copyright */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-center text-xs text-muted-foreground/60 border-t border-border/20 pt-6">
          <p>{footerContent.copyright}</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
