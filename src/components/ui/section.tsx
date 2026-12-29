import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  full?: boolean;
}

export function Container({ children, className, full = false, ...props }: ContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        "w-full mx-auto",
        full ? "max-w-full px-4" : "max-w-[1320px] px-6",
        className
      )}
    >
      {children}
    </div>
  );
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  padding?: "xs" | "sm" | "md" | "lg" | "xl";
  background?: "white" | "surface" | "primary" | "none";
}

export function Section({
  children,
  className,
  padding = "lg",
  background = "white",
  ...props
}: SectionProps) {
  const paddingMap: Record<string, string> = {
    xs: "py-10 px-6",
    sm: "py-14 px-6",
    md: "py-20 px-6",
    lg: "py-28 px-6",
    xl: "py-40 px-6",
  };

  const bgMap: Record<string, string> = {
    white: "bg-white",
    surface: "bg-surface",
    primary: "bg-primary",
    none: "",
  };

  return (
    <section
      {...props}
      className={cn("relative overflow-hidden", paddingMap[padding], bgMap[background], className)}
    >
      {children}
    </section>
  );
}
