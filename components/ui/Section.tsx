import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ children, className = "", ...props }, ref) => {
    // overflow-x-clip: FadeIn starts 40px off to the side, which would otherwise widen the page
    return (
      <section
        ref={ref}
        className={`
          /* MOBILE DEFAULT: Flexible height, padding for readability */
          min-h-screen 
          w-full 
          relative 
          py-20
          overflow-x-clip
          
          /* DESKTOP (fit = lg and tall enough): one fixed screen per section */
          fit:h-screen 
          fit:py-0
          fit:overflow-hidden 
          
          ${className}
        `}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";