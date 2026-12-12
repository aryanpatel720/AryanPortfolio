"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useTheme } from "next-themes";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { navigation, site } from "@/config/site";
import { cn } from "@/lib/utils";

const sectionIds = ["home", ...navigation.map((n) => n.id)];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const activeSection = useScrollSpy(sectionIds, 140);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [isOpen]);

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      e.preventDefault();
      const hash = href.slice(1);
      const target = document.querySelector(hash);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setIsOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border/80 shadow-xs"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <Container className="flex h-16 md:h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-foreground flex items-center space-x-2 shrink-0"
          aria-label={site.name + " home"}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-mono text-sm font-bold shadow-xs">
            AS
          </span>
          <span>{site.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-6" aria-label="Primary">
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-2 nav-underline whitespace-nowrap",
                  isActive ? "text-primary font-semibold" : "text-muted-foreground"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center space-x-3 shrink-0">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border/80 bg-secondary/70 text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle color theme"
          >
            <Sun className="h-4.5 w-4.5 hidden dark:block" />
            <Moon className="h-4.5 w-4.5 block dark:hidden" />
          </button>
          <Button
            href="/#contact"
            variant="primary"
            size="sm"
            className="glow-ring"
            onClick={(e) => handleNavClick(e, "/#contact")}
          >
            Hire Me
          </Button>
        </div>

        <div className="flex items-center space-x-2.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle color theme"
          >
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 block dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <div className="fixed inset-x-0 top-16 h-[calc(100vh-64px)] bg-background/95 backdrop-blur-lg border-b border-border/50 z-40 md:hidden flex flex-col">
          <div className="flex-1 px-6 py-8 flex flex-col space-y-4 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "text-lg font-semibold border-b border-border/40 pb-3 transition-colors",
                    isActive ? "text-primary border-primary/25" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/resume"
              onClick={() => setIsOpen(false)}
              className="text-lg font-semibold border-b border-border/40 pb-3 text-muted-foreground flex items-center gap-2"
            >
              <FileText className="h-4 w-4 text-primary" />
              <span>Résumé (PDF &amp; Web)</span>
            </Link>
            <div className="pt-4">
              <Button
                href="/#contact"
                variant="primary"
                className="w-full text-center py-4"
                onClick={(e) => handleNavClick(e, "/#contact")}
              >
                Hire Me / Project Brief
              </Button>
            </div>
          </div>
          <div className="p-5 border-t border-border/40 text-center text-xs text-muted-foreground bg-muted/20">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
        </div>
      )}
    </header>
  );
}
