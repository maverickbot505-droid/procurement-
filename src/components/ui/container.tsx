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
