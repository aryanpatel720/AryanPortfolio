import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const hasPadding = className ? /\b(p|px|py)-/.test(className) : false;
  const hasRadius = className ? /\brounded-/.test(className) : false;
  const baseStyles = cn(
    "inline-flex items-center text-xs font-medium tracking-wide transition-all duration-200 border",
    !hasPadding && "px-3 py-1",
    !hasRadius && "rounded-full"
  );

  const variants = {
    default: "bg-primary/10 text-primary border-primary/20 dark:bg-primary/15",
    secondary: "bg-secondary text-secondary-foreground border-border",
    outline: "bg-transparent text-foreground border-border",
    accent:
      "bg-teal-500/10 text-teal-600 border-teal-500/20 dark:bg-teal-500/15 dark:text-teal-400 dark:border-teal-500/30",
  };

  return <span className={cn(baseStyles, variants[variant], className)} {...props} />;
}
