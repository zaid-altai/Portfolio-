import { motion } from 'framer-motion';
import { EXPERIENCE_PILLARS } from '../data/portfolio.js';
import { DrawRule, MaskLine, STUDIO_EASE } from './MotionPrimitives.jsx';

export function ExperienceSection() {
  return (
    <section
      id="experience"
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
              <span className="font-mono tabular-nums ml-2">04.</span>
              <span>الممارسة العملية</span>
            </motion.p>
            <MaskLine delay={0.08}>
              <h2 className="font-display font-semibold tracking-tight text-[#141414]">
                الخبرة ومنهجية التطوير
              </h2>
            </MaskLine>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15, duration: 0.65, ease: STUDIO_EASE }}
            className="text-sm text-[#4B4E52] max-w-[46ch] leading-relaxed"
          >
            تركيز عملي على تحويل المتطلبات إلى منتجات مستقرة وسريعة وسهلة التطوير والصيانة.
          </motion.p>
          </div>
        </div>

        <DrawRule delay={0.12} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.07] shadow-spread mt-12 border border-black/[0.07]">
          {EXPERIENCE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.075,
                duration: 0.62,
                ease: STUDIO_EASE,
              }}
              whileHover={{ y: -2 }}
              className="relative bg-white p-7 sm:p-9 flex flex-col justify-between gap-5 overflow-hidden group cursor-default hover:bg-[#FAFBFB] transition-colors duration-200"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-[2px] bg-[#1F362C] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />

              <div className="flex items-center justify-between">
                <span className="font-mono tabular-nums text-xs text-[#6C7076] group-hover:text-[#1F362C] group-hover:scale-110 transition-all duration-200 origin-right inline-block">
                  {pillar.index}.
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#141414] leading-snug transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[#1F362C]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B4E52] leading-[1.8]">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
