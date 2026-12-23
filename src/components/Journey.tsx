import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skillGroupsData } from "../data/skills";

export const Journey: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-28 md:py-32 relative border-t border-black/[0.06] dark:border-white/[0.06] transition-colors">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-[#3f3d38] dark:text-[#8d8a82] uppercase mb-4"
        >
          <span>04 · Toolbox</span>
          <span className="h-px w-24 bg-black/15 dark:bg-white/15" />
        </motion.div>

        <motion.h2
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-[42px] sm:text-[54px] md:text-[64px] text-[#141312] dark:text-[#EDE9E0] leading-tight mb-10 md:mb-14 tracking-tight transition-colors"
        >
          What I build with
        </motion.h2>

        <div>
          {skillGroupsData.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-3 md:gap-8 py-6 border-t border-black/[0.08] dark:border-white/[0.08] last:border-b"
            >
              <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#3f3d38] dark:text-[#8d8a82] pt-2">
                {group.title}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-black/[0.09] dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-[#2b2926] dark:text-[#EDE9E0] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-[#557000]/40 dark:hover:border-[#D6FF4D]/40 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {skill.icon && (
                      <img src={skill.icon} alt="" width={16} height={16} loading="lazy" className="h-4 w-4 shrink-0" />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
