"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "../../ui/Section";
import { BigDisplay } from "../../ui/Typography";
import { FadeIn } from "../../ui/FadeIn";
import { portfolioConfig } from "../../../config/portfolio";

export const SkillsDesktop = () => {
  const { skills } = portfolioConfig;
  const [hoveredSkill, setHoveredSkill] = useState<typeof skills.items[0] | null>(null);

  return (
    <Section className="flex flex-col items-center justify-center relative overflow-hidden w-full">
      
      {/* BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <FadeIn delay={0.2} duration={1.5}>
          <BigDisplay className="text-[clamp(15rem,35vw,30rem)] leading-none text-brand-pink/20 select-none tracking-tighter drop-shadow-[0_35px_60px_rgba(0,0,0,0.3)]">
            {skills.heading}
          </BigDisplay>
        </FadeIn>
      </div>

      {/* MAIN CONTENT */}
      <div className="z-10 w-full flex flex-col items-center gap-16 short:gap-8">
        
        {/* ALL SKILLS AT ONCE — names always visible, hover for details */}
        <div className="flex justify-center gap-6 xl:gap-10 px-8 py-6">
            {skills.items.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={index}
                  onHover={setHoveredSkill}
                  isHovered={hoveredSkill?.name === skill.name}
                />
            ))}
        </div>

        {/* INFO DISPLAY SECTION */}
        <SkillInfoDisplay activeSkill={hoveredSkill} />

      </div>
    </Section>
  );
};

// --- SUB-COMPONENTS ---

interface SkillCardProps {
  skill: typeof portfolioConfig.skills.items[number];
  index: number;
  onHover: (skill: typeof portfolioConfig.skills.items[number]) => void;
  isHovered: boolean;
}

const SkillCard = ({ skill, index, onHover, isHovered }: SkillCardProps) => (
  <motion.div
      className="relative group shrink-0 z-10 flex flex-col items-center"
      onMouseEnter={() => onHover(skill)}
      initial={{ opacity: 0, y: 100, rotate: 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: false, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: "backOut", delay: index * 0.05 }}
  >
      <motion.div
          whileHover={{ y: -15, scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`
              relative w-24 h-24 xl:w-32 xl:h-32 short:w-24 short:h-24 rounded-3xl overflow-hidden
              transition-all duration-300
              ${isHovered 
              ? "shadow-[0_20px_30px_-10px_rgba(0,0,0,0.3)] opacity-100 grayscale-0" 
              : "shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] opacity-90 grayscale-[0.3]"
              }
          `}
      >
          <Image 
              src={skill.icon} 
              alt={skill.name}
              fill
              className="object-cover"
              draggable={false}
              sizes="128px"
          />
      </motion.div>
      <span className={`mt-4 font-display font-bold text-xs xl:text-sm uppercase tracking-widest whitespace-nowrap transition-colors ${isHovered ? "text-brand-pink" : "text-brand-text/60"}`}>
          {skill.name.replace(/^Adobe /, "")}
      </span>
  </motion.div>
);

const SkillInfoDisplay = ({ activeSkill }: { activeSkill: typeof portfolioConfig.skills.items[number] | null }) => (
  <div className="w-full max-w-4xl px-6 relative z-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.5, delay: 0.5 }} 
      className="surface-raised p-10 short:p-6 rounded-[2.5rem] h-[300px] short:h-[240px] flex flex-col justify-center items-center text-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {activeSkill ? (
          <motion.div
            key={activeSkill.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center justify-center h-full"
          >
            <h3 className="font-display font-bold text-5xl short:text-4xl text-brand-pink uppercase drop-shadow-sm mb-4">
              {activeSkill.name}
            </h3>
            <div className="w-24 h-1.5 bg-brand-pink/20 rounded-full mb-6 shrink-0" />
            <p className="font-sans text-brand-text text-2xl short:text-xl leading-relaxed font-light max-w-3xl">
              {activeSkill.description}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full flex items-center"
          >
              <p className="font-display text-xl uppercase tracking-[0.2em] text-brand-text">
              Hover a tool for details
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  </div>
);