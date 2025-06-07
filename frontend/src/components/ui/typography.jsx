import React from "react";
import { cn } from "@/lib/utils"; // Make sure this exists or replace with your own cn utility

export function Heading({ children, className, level = 1, ...props }) {
  const Tag = `h${level}`;
  const baseStyles = "font-semibold tracking-tight";
  const sizeStyles = {
    1: "text-4xl",
    2: "text-3xl",
    3: "text-2xl",
    4: "text-xl",
    5: "text-lg",
    6: "text-base",
  };

  return (
    <Tag className={cn(baseStyles, sizeStyles[level], className)} {...props}>
      {children}
    </Tag>
  );
}

export function Text({ children, className, muted = false, ...props }) {
  return (
    <p
      className={cn(
        "text-sm leading-6",
        muted ? "text-muted-foreground" : "text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
