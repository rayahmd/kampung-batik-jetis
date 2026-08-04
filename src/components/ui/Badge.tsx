import { cn } from "@/lib/utils";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "amber" | "outline";
  className?: string;
}

export const Badge = ({ children, variant = "amber", className }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
      variant === "amber" &&
        "bg-amber-100 text-amber-700 border border-amber-200",
      variant === "outline" && "border border-stone-300 text-stone-600",
      className
    )}
  >
    {children}
  </span>
);