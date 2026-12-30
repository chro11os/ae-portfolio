import { FadeIn } from "./FadeIn";
import { portfolioConfig } from "../../config/portfolio";

export const Signature = () => (
  <FadeIn 
    delay={0.8} 
    className="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-50 text-right pointer-events-none"
  >
    {/* LINE 1 */}
    <p className="font-sans text-brand-pink text-[10px] md:text-sm tracking-[0.3em] uppercase mb-0.5 md:mb-1 opacity-80">
      Presented By
    </p>
    
    {/* LINE 2: wraps on phones so it clears the portrait */}
    <div className="ml-auto max-w-28 sm:max-w-none sm:whitespace-nowrap">
      <h2 className="font-display font-bold text-brand-pink text-[min(4.5vw,1.2rem)] md:text-xl lg:text-2xl uppercase leading-none tracking-tighter">
        {portfolioConfig.personal.name}
      </h2>
    </div>
  </FadeIn>
);