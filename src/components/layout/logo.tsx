import * as React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md";
}

export function Logo({ className, showWordmark = true, size = "md" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <svg aria-hidden="true" viewBox="0 0 32 32" className={cn("shrink-0", size === "sm" ? "h-7 w-7" : "h-8 w-8")} fill="none">
        <rect x="1" y="1" width="30" height="30" rx="8" className="fill-primary" />
        <path d="M9 7.5v17M9.5 16.5 20.5 7.5M13.5 18l8 6.5" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23.5 8.5h1" stroke="#36B69A" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display font-semibold tracking-[-0.045em] text-primary leading-none",
            size === "sm" ? "text-[18px]" : "text-[21px]"
          )}
        >
          kariyol
        </span>
      )}
    </span>
  );
}
