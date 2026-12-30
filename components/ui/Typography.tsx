import React from "react";

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

// Callers must pass their own text-[...] size. A default here would compete with it,
// and which of the two wins depends on stylesheet order, not on className order.
export const BigDisplay = ({ children, className = "" }: TypographyProps) => (
  <h1 className={`font-display font-bold uppercase tracking-tight ${className}`}>
    {children}
  </h1>
);

export const BodyText = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <p className={`
    font-sans text-brand-text font-medium leading-relaxed 
    text-sm md:text-base lg:text-lg 
    ${className}
  `}>
    {children}
  </p>
);