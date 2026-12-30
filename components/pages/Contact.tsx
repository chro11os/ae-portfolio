"use client";
import React from "react";
import { Section } from "../ui/Section";
import { BigDisplay, BodyText } from "../ui/Typography";
import { FadeIn } from "../ui/FadeIn";
import { Magnetic } from "../ui/Magnetic";
import { Button } from "../ui/Button";
import { portfolioConfig } from "../../config/portfolio";

// Keyed by link label (contact.socials in config, plus "Email")
const icons: Record<string, React.ReactNode> = {
  Email: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="M2.5 6.5 12 13l9.5-6.5" />
    </g>
  ),
  LinkedIn: (
    <path
      fill="currentColor"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  ),
  Instagram: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" />
        <circle cx="12" cy="12" r="5" />
      </g>
      <circle cx="18.2" cy="5.8" r="1.4" fill="currentColor" />
    </>
  ),
};

const credits = [
  { role: "Web Designer", name: portfolioConfig.personal.name },
  { role: "Web Developer", name: "Neil Brags Guzman" },
];

export const Contact = () => {
  const { contact } = portfolioConfig;
  const mailto = `mailto:${contact.email}`;
  const links = [{ label: "Email", url: mailto }, ...contact.socials];

  return (
    <Section className="flex flex-col items-center justify-between overflow-hidden px-6">
      <div className="flex-grow w-full flex flex-col items-center justify-center text-center">
        <FadeIn direction="down" delay={0.1}>
          <BigDisplay className="text-[clamp(3rem,14vw,9rem)] short:text-[7rem] leading-none text-brand-pink drop-shadow-[0_10px_10px_rgba(0,0,0,0.1)]">
            {contact.heading}
          </BigDisplay>
        </FadeIn>
        <FadeIn direction="up" delay={0.3} className="mt-4">
          <BodyText className="text-brand-text/60 tracking-tight whitespace-pre-line">
            {contact.subHeading}
          </BodyText>
        </FadeIn>

        {/* ICON LINKS */}
        <FadeIn direction="up" delay={0.4} className="mt-10 flex justify-center gap-5 sm:gap-10">
          {links.map(({ label, url }) => (
            <Magnetic key={label} strength={0.2}>
              <a
                href={url}
                {...(url !== mailto && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex flex-col items-center gap-3 text-brand-text/70 hover:text-brand-pink focus-visible:text-brand-pink transition-colors"
              >
                <span className="w-20 h-20 md:w-24 md:h-24 rounded-3xl flex items-center justify-center surface-raised group-hover:surface-inset group-active:surface-inset">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-9 h-9 md:w-11 md:h-11">
                    {icons[label]}
                  </svg>
                </span>
                <span className="font-display font-bold text-xs uppercase tracking-widest">{label}</span>
              </a>
            </Magnetic>
          ))}
        </FadeIn>

        {/* Address in plain text too: mailto does nothing for visitors without a mail app */}
        <FadeIn direction="up" delay={0.5} className="mt-8 flex flex-col items-center gap-6">
          <a href={mailto} className="text-brand-text/70 hover:text-brand-pink transition-colors select-all">
            {contact.email}
          </a>
          <Button href={contact.resumeUrl} download="Gatchalian_Resume.pdf" variant="primary" size="md" rounded="2xl">
            Download CV
          </Button>
        </FadeIn>
      </div>

      {/* FOOTER: Credits & Copyright */}
      <div className="w-full flex flex-col items-center gap-6 mt-12 short:mt-4 pb-4">
        <FadeIn delay={0.6} className="flex justify-center gap-8 sm:gap-16 text-center">
          {credits.map(({ role, name }) => (
            <div key={role}>
              <span className="block text-[10px] text-brand-text/50 uppercase tracking-widest mb-1.5">{role}</span>
              <span className="font-display font-bold text-xs text-brand-pink uppercase tracking-widest">{name}</span>
            </div>
          ))}
        </FadeIn>
        <p className="opacity-40 text-[10px] text-center tracking-[0.3em] uppercase font-bold">{contact.copyright}</p>
      </div>
    </Section>
  );
};
