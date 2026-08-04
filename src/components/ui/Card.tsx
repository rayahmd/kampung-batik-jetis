import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "hover-lift";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg bg-white border border-stone-200 overflow-hidden",
        variant === "hover-lift" && "transition-shadow hover:shadow-lg hover:-translate-y-1",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";