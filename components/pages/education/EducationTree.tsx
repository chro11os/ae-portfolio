"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioConfig } from "../../../config/portfolio";
import { FadeIn } from "../../ui/FadeIn";

interface EducationTreeProps {
  items: typeof portfolioConfig.education.items;
  selectedId: string;
  onSelect: (id: string) => void;
  university: string;
}

export const EducationTree = ({ items, selectedId, onSelect, university }: EducationTreeProps) => (
  <FadeIn direction="right" delay={0.1}>
    <h3 className="inline-block border-b-4 border-brand-pink pb-2 mb-4 short:mb-2 font-display font-bold text-brand-pink text-2xl tracking-widest uppercase">
      {university}
    </h3>

    {/* Rows have no gaps between them: each draws its own piece of the rail, so the pieces join up */}
    <ul>
      {items.map((item, index) => {
        const isActive = selectedId === item.id;
        const isFirst = index === 0;
        const isLast = index === items.length - 1;
        const startsGroup = isFirst || items[index - 1].category !== item.category;

        return (
          <li key={item.id}>
            {startsGroup && (
              <div className="relative pl-12 pt-4 pb-1 short:pt-2">
                {!isFirst && <span className="absolute left-[23px] inset-y-0 w-0.5 bg-brand-pink/25" />}
                <span className="font-sans font-bold text-[11px] text-brand-pink uppercase tracking-[0.2em]">
                  {item.category}
                </span>
              </div>
            )}

            <button
              type="button"
              aria-pressed={isActive}
              onMouseEnter={() => onSelect(item.id)}
              onFocus={() => onSelect(item.id)}
              onClick={() => onSelect(item.id)}
              className="relative w-full pl-12 pr-4 py-3 short:py-2 text-left rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-pink"
            >
              {isActive && (
                <motion.span
                  layoutId="education-active"
                  className="absolute inset-0 surface-inset rounded-xl"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span
                className={`absolute left-[23px] w-0.5 bg-brand-pink/25 ${isFirst ? "top-1/2" : "top-0"} ${isLast ? "bottom-1/2" : "bottom-0"}`}
              />
              {/* Opaque dot (mixed, not alpha), so the rail never shows through it */}
              <span
                className={`absolute left-6 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-[background-color,scale] duration-200
                  ${isActive ? "bg-brand-pink scale-125" : "bg-[color-mix(in_srgb,var(--color-brand-pink)_45%,var(--color-brand-bg))]"}`}
              />
              <span
                className={`relative block font-display font-bold text-base xl:text-lg leading-tight uppercase tracking-wider transition-colors duration-200
                  ${isActive ? "text-brand-pink" : "text-brand-text/65"}`}
              >
                {item.title}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  </FadeIn>
);
