import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  clean?: boolean;
}

export function Container({ className, clean = false, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full mx-auto px-6 sm:px-8 lg:px-12",
        !clean && "max-w-7xl",
        className
      )}
      {...props}
    />
  );
}
