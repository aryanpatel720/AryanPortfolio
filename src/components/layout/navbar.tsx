"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const activeSection = useScrollSpy(
    NAV_ITEMS.map((item) => item.id).concat(["contact"]),
    120
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/70 backdrop-blur-md border-b border-border/40 transition-colors duration-200">
      <Container className="flex h-16 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center space-x-2 font-mono text-lg font-bold tracking-tight text-foreground group"
        >
          <span>ARYAN</span>
          <span className="h-2 w-2 rounded-full bg-primary group-hover:scale-125 transition-transform duration-200" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-foreground/90 py-1.5",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="glow-ring flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Button href="#contact" variant="primary" size="sm" className="glow-ring" onClick={(e) => handleNavClick(e, "#contact")}>
            Hire Me
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center space-x-3 md:hidden">
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 w-full h-[calc(100vh-64px)] bg-background border-b border-border/50 z-40 md:hidden flex flex-col"
          >
            <div className="flex-1 px-6 py-8 flex flex-col space-y-6">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "text-xl font-semibold border-b border-border/30 pb-3 transition-colors",
                      isActive ? "text-primary border-primary/20" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.05 }}
                className="pt-4"
              >
                <Button
                  href="#contact"
                  variant="primary"
                  className="w-full text-center py-4"
                  onClick={(e) => handleNavClick(e, "#contact")}
                >
                  Consultation Call
                </Button>
              </motion.div>
            </div>
            <div className="p-6 border-t border-border/40 text-center text-xs text-muted-foreground bg-muted/20">
              © {new Date().getFullYear()} ARYAN. All rights reserved.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
