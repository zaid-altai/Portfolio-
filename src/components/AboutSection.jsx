import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio.js';
import {
  DrawRule,
  EditorialReveal,
  MaskLine,
  SPRING_SNAPPY,
  STUDIO_EASE,
  TiltSheet,
} from './MotionPrimitives.jsx';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F2F3F4]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal y={34} scale={0.975}>
          <TiltSheet maxTilt={2.2} sheenOpacity={0.14}>
            <div className="bg-white shadow-spread magazine-fold grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between">
                <div>
                  <motion.p
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: STUDIO_EASE }}
                    className="text-xs font-medium text-[#6C7076] mb-3"
                  >
                    <span className="font-mono tabular-nums ml-2">01.</span>
                    <span>نبذة تعريفية</span>
                  </motion.p>

                  <MaskLine delay={0.08}>
                    <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#141414] leading-tight text-balance">
                      {PROFILE.fullName}
                    </h2>
                  </MaskLine>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: STUDIO_EASE }}
                    className="text-sm sm:text-base font-medium text-[#1F362C] mt-2"
                  >
                    {PROFILE.title}
                  </motion.p>

                  <DrawRule delay={0.28} className="h-px bg-black/[0.08] w-24 mt-6" />

                  <div style={{paddingLeft:60}} className="mt-7 space-y-5 text-[15px] sm:text-base text-[#4B4E52] leading-[1.85] max-w-[60ch] ">
                    {PROFILE.aboutParagraphs.map((paragraph, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          delay: 0.24 + index * 0.14,
                          duration: 0.7,
                          ease: STUDIO_EASE,
                        }}
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-14 bg-[#FCFCFD] border-t lg:border-t-0 lg:border-r border-black/[0.06] flex flex-col justify-between">
                <div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-medium text-[#6C7076] mb-6"
                  >
                    بطاقة تعريف موجزة
                  </motion.p>
                  <dl className="divide-y divide-black/[0.07]">
                    {PROFILE.aboutLedger.map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          delay: 0.18 + idx * 0.09,
                          duration: 0.6,
                          ease: STUDIO_EASE,
                        }}
                        whileHover={{ x: -6 }}
                        className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1 cursor-default group"
                      >
                        <dt className="text-xs text-[#6C7076] group-hover:text-[#1F362C] transition-colors">
                          {item.label}
                        </dt>
                        <dd className="text-sm sm:text-[15px] font-medium text-[#141414]">
                          {item.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.48, ...SPRING_SNAPPY }}
                  className="mt-10 pt-6 border-t border-black/[0.07] flex items-center justify-between text-xs text-[#6C7076]"
                >
                  <span>{PROFILE.englishName}</span>
                  <span className="font-mono tabular-nums">{PROFILE.year}</span>
                </motion.div>
              </div>
            </div>
          </TiltSheet>
        </EditorialReveal>
      </div>
    </section>
  );
}
