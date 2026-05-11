import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "gold";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        variant === "default" && "bg-primary text-white hover:opacity-90",
        variant === "outline" && "border border-white/40 bg-transparent text-white hover:bg-white/10",
        variant === "gold" && "bg-accent text-primary hover:brightness-95",
        className
      )}
      {...props}
    />
  );
}
