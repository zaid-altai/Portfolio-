import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio.js';
import {
  DrawRule,
  MaskLine,
  SPRING_SNAPPY,
  STUDIO_EASE,
  TiltSheet,
} from './MotionPrimitives.jsx';
import { TechIcon } from './TechIcon.jsx';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-[#EAECEE]/65 border-y border-black/[0.06]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: STUDIO_EASE }}
              className="text-xs font-medium text-[#6C7076] mb-2.5"
            >
              <span className="font-mono tabular-nums ml-2">02.</span>
              <span>الأدوات والخبرات التقنية</span>
            </motion.p>
            <MaskLine delay={0.08}>
              <h2 className="font-display font-semibold tracking-tight text-[#141414]">
                المهارات التقنية
              </h2>
            </MaskLine>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.16, duration: 0.65, ease: STUDIO_EASE }}
            className="text-sm text-[#4B4E52] max-w-[46ch] leading-relaxed"
          >
            مجموعة متوازنة من التقنيات الحديثة لتنفيذ الواجهات الأمامية، وتطبيقات الموبايل، والخدمات الخلفية، والنشر السحابي.
          </motion.p>
          </div>
        </div>

        <DrawRule delay={0.12} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-10 lg:gap-y-12 pt-12">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: (catIdx % 2) * 0.12 + Math.floor(catIdx / 2) * 0.08,
                duration: 0.72,
                ease: STUDIO_EASE,
              }}
              className="h-full"
            >
              <TiltSheet maxTilt={3.2} sheenOpacity={0.18}>
                <div className="bg-white shadow-spread p-7 sm:p-9 flex flex-col h-full group/card">
                  <div className="flex items-baseline justify-between gap-4 pb-5 mb-6 border-b border-black/[0.07]">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#141414] group-hover/card:text-[#1F362C] transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#6C7076] mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                    <motion.span
                      whileHover={{ scale: 1.15 }}
                      transition={SPRING_SNAPPY}
                      className="font-mono tabular-nums text-xs text-[#8A8E95] group-hover/card:text-[#1F362C] transition-colors"
                    >
                      {category.index}
                    </motion.span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {category.items.map((skill, skillIdx) => (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, x: 12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          delay: 0.12 + skillIdx * 0.055,
                          duration: 0.5,
                          ease: STUDIO_EASE,
                        }}
                        whileHover={{ x: -5 }}
                        className="skill-row-interactive flex items-start gap-3 py-1.5 cursor-default group/skill"
                      >
                        <motion.div
                          whileHover={{ scale: 1.16, rotate: -6 }}
                          whileTap={{ scale: 0.92 }}
                          transition={SPRING_SNAPPY}
                          className="skill-icon-box w-9 h-9 shrink-0 bg-[#F5F6F7] border border-black/[0.05] flex items-center justify-center group-hover/skill:bg-[#E9EEEB] group-hover/skill:border-[#1F362C]/25 transition-colors"
                        >
                          <TechIcon name={skill.key} className="w-4 h-4" />
                        </motion.div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#141414] leading-snug group-hover/skill:text-[#1F362C] transition-colors">
                            {skill.name}
                          </p>
                          {skill.note && (
                            <p className="text-xs text-[#6C7076] mt-0.5">
                              {skill.note}
                            </p>
                          )}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltSheet>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
