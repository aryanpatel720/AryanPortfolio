import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col max-w-3xl mb-12 md:mb-16",
        align === "center" ? "mx-auto text-center items-center" : "text-left items-start",
        className
      )}
      {...props}
    >
      {badge && (
        <Badge variant="accent" className="mb-4 font-semibold uppercase tracking-wider">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary via-teal-400 to-transparent",
          align === "center" && "mx-auto"
        )}
        aria-hidden="true"
      />
      {description && (
        <p className="mt-4 text-base sm:text-lg text-muted-foreground/80 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
