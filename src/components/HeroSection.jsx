/** @format */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, ArrowLeft } from "lucide-react";
import { HERO_TECH_ICONS, PROFILE, PROJECTS } from "../data/portfolio.js";
import {
  EditorialReveal,
  ImageCurtain,
  MagneticWrap,
  MaskLine,
  SPRING_SNAPPY,
  STUDIO_EASE,
  TiltSheet,
} from "./MotionPrimitives.jsx";
import { SafeImage } from "./SafeImage.jsx";
import { TechIcon } from "./TechIcon.jsx";

const INDEX_ENTRIES = [
  { num: "01", label: "نبذة عني", href: "#about" },
  { num: "02", label: "المهارات التقنية", href: "#skills" },
  { num: "03", label: "أعمال مختارة", href: "#projects" },
  { num: "04", label: "الخبرة والمنهجية", href: "#experience" },
  { num: "05", label: "تواصل معي", href: "#contact" },
];

export function HeroSection({ onSelectProject }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const coverY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const spreadsY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      id='top'
      ref={sectionRef}
      className='editorial-surface border-b border-black/[0.06] pt-8 pb-14 lg:pt-12 lg:pb-20 overflow-x-clip'>
      <div className='max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12'>
        <div
          dir='ltr'
          className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-stretch'>
          {/* اليسار: غلاف المجلة التفاعلي ثلاثي الأبعاد */}
          <motion.div
            style={{ y: coverY }}
            initial={{ opacity: 0, y: 36, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: STUDIO_EASE }}
            className='lg:col-span-5 flex flex-col'>
            <TiltSheet maxTilt={4} sheenOpacity={0.28}>
              <article
                dir='rtl'
                className='bg-white shadow-cover w-full h-full flex flex-col justify-between p-6 sm:p-8 lg:p-9 relative overflow-hidden group/cover'>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: STUDIO_EASE }}
                  className='flex items-start justify-between gap-4 text-[11px] sm:text-xs text-[#6C7076] leading-relaxed'>
                  <div>
                    <p className='font-medium text-[#141414]'>
                      {PROFILE.fullName}
                    </p>
                    <p>{PROFILE.location}</p>
                  </div>
                  <div className='text-left'>
                    <p>تطوير الويب والموبايل</p>
                    <p className='font-mono tabular-nums text-[#141414]'>
                      {PROFILE.year}
                    </p>
                  </div>
                </motion.div>

                <div className='mt-7 mb-6 lg:mt-8 lg:mb-7'>
                  <MaskLine immediate delay={0.18}>
                    <p className='font-display text-2xl sm:text-3xl font-light tracking-tight text-[#141414] flex items-start gap-1.5'>
                      <span>معرض أعمال</span>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.55, ...SPRING_SNAPPY }}
                        className='font-mono tabular-nums text-[11px] font-medium text-[#1F362C] mt-1 inline-block'>
                        26
                      </motion.span>
                    </p>
                  </MaskLine>
                  <MaskLine immediate delay={0.28}>
                    <h1 className='font-display text-[clamp(2.35rem,4vw,3.5rem)] font-bold leading-[1.2] tracking-tight text-[#141414] py-4 text-balance'>
                      زيد الطائي
                    </h1>
                  </MaskLine>
                  <motion.p
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.46,
                      duration: 0.65,
                      ease: STUDIO_EASE,
                    }}
                    className='text-xs sm:text-sm text-[#55575B] mt-3 max-w-[34ch] leading-relaxed'>
                    {PROFILE.title}
                  </motion.p>
                </div>

                <div className='flex-1 flex items-end justify-end -mb-6 sm:-mb-8 lg:-mb-9 -mx-2 sm:-mx-3 lg:mr-0 lg:ml-6'>
                  <ImageCurtain
                    immediate
                    delay={0.34}
                    className='relative w-[86%] sm:w-[82%] lg:w-[88%] aspect-[3/4] max-h-[390px] bg-[#E8EAEB]'>
                    <motion.div
                      style={{ y: portraitY, scale: portraitScale }}
                      className='w-full h-full will-change-transform'>
                      <SafeImage
                        src={PROFILE.portrait}
                        alt={PROFILE.portraitAlt}
                        fallbackTitle={PROFILE.fullName}
                        loading='eager'
                        className='w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/cover:scale-[1.04]'
                      />
                    </motion.div>
                  </ImageCurtain>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.72, duration: 0.5 }}
                  className='absolute bottom-6 right-6 sm:bottom-8 sm:right-8 hidden sm:block'>
                  <p className='font-mono tabular-nums text-[10px] text-[#6C7076] leading-tight tracking-wide'>
                    01—05
                  </p>
                </motion.div>
              </article>
            </TiltSheet>
          </motion.div>

          {/* اليمين: شريط أيقونات التقنيات + شبكة الصفحات المفتوحة */}
          <motion.div
            style={{ y: spreadsY }}
            className='lg:col-span-7 flex flex-col justify-between gap-6'>
            <div
              dir='rtl'
              className='flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-4'>
              <motion.p
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.16, duration: 0.6, ease: STUDIO_EASE }}
                className='text-xs font-medium text-[#55575B]'>
                مختارات من المشاريع الرقمية
              </motion.p>
              <div
                className='flex items-center gap-2.5'
                aria-label='التقنيات الرئيسية'>
                {HERO_TECH_ICONS.map((tech, idx) => (
                  <motion.div
                    key={tech.key}
                    title={tech.name}
                    aria-label={tech.name}
                    initial={{ opacity: 0, y: -14, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.2 + idx * 0.065, ...SPRING_SNAPPY }}
                    whileHover={{
                      y: -5,
                      scale: 1.12,
                      rotate: idx % 2 === 0 ? -4 : 4,
                    }}
                    whileTap={{ scale: 0.94 }}
                    className='w-9 h-9 sm:w-10 sm:h-10 bg-white shadow-spread flex items-center justify-center cursor-default'>
                    <TechIcon
                      name={tech.key}
                      className='w-4 h-4 sm:w-[18px] sm:h-[18px]'
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 flex-1'>
              {/* الصفحة الأولى: الفهرس */}
              <motion.div
                initial={{ opacity: 0, y: 24, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.26, duration: 0.7, ease: STUDIO_EASE }}
                className='h-full'>
                <TiltSheet maxTilt={5.5} sheenOpacity={0.2}>
                  <div
                    dir='rtl'
                    className='bg-white shadow-spread mini-spread-fold grid grid-cols-2 min-h-[168px] sm:min-h-[176px] h-full overflow-hidden'>
                    <div className='p-3.5 sm:p-4 flex flex-col justify-between'>
                      <div>
                        <h2 className='font-display text-sm font-bold text-[#141414] tracking-tight mb-2.5'>
                          الفهرس
                        </h2>
                        <ul className='space-y-1.5'>
                          {INDEX_ENTRIES.map((entry, idx) => (
                            <motion.li
                              key={entry.num}
                              initial={{ opacity: 0, x: 8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: 0.4 + idx * 0.055,
                                duration: 0.4,
                                ease: STUDIO_EASE,
                              }}>
                              <a
                                href={entry.href}
                                className='flex items-center justify-between text-[11px] text-[#4B4E52] hover:text-[#1F362C] transition-all duration-200 hover:-translate-x-1 group'>
                                <span className='truncate'>{entry.label}</span>
                                <span className='font-mono tabular-nums text-[10px] text-[#8A8E95] group-hover:text-[#1F362C]'>
                                  {entry.num}
                                </span>
                              </a>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className='p-3.5 sm:p-4 flex flex-col justify-between bg-[#FCFCFD]'>
                      <div>
                        <p className='text-[10px] font-medium text-[#6C7076] mb-1'>
                          نبذة سريعة
                        </p>
                        <p className='text-[11px] text-[#4B4E52] leading-relaxed'>
                          مطور واجهات أمامية وتطبيقات موبايل متخصص في React.js و
                          React Native.
                        </p>
                      </div>
                      <a
                        href='#about'
                        className='inline-flex items-center gap-1 text-[11px] font-medium text-[#141414] hover:text-[#1F362C] transition-colors mt-2 group'>
                        <span>اقرأ المزيد</span>
                        <ArrowLeft
                          className='w-3 h-3 transition-transform duration-200 group-hover:-translate-x-1'
                          aria-hidden='true'
                        />
                      </a>
                    </div>
                  </div>
                </TiltSheet>
              </motion.div>

              {/* الصفحات 2–6: المشاريع الخمسة المختارة */}
              {PROJECTS.map((project, idx) => {
                const isImageRight = idx % 2 === 1;
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 26, rotateX: 8 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      delay: 0.34 + idx * 0.08,
                      duration: 0.72,
                      ease: STUDIO_EASE,
                    }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.975 }}
                    className='h-full'>
                    <TiltSheet maxTilt={6} sheenOpacity={0.22}>
                      <button
                        type='button'
                        dir='rtl'
                        onClick={() => onSelectProject(project)}
                        className='w-full h-full bg-white shadow-spread hover:shadow-[0_24px_40px_-14px_rgba(17,17,17,0.18)] transition-shadow duration-300 mini-spread-fold grid grid-cols-2 min-h-[168px] sm:min-h-[176px] overflow-hidden text-right group cursor-pointer focus-visible:outline-[#1F362C]'
                        aria-label={`استعراض مشروع ${project.title}`}>
                        <div
                          className={`p-3.5 sm:p-4 flex flex-col justify-between ${
                            isImageRight ? "order-2" : "order-1"
                          }`}>
                          <div>
                            <p className='font-mono tabular-nums text-[10px] text-[#6C7076] mb-1'>
                              {project.index} · {project.year}
                            </p>
                            <h3 className='font-display text-[13px] font-semibold text-[#141414] leading-snug line-clamp-2 group-hover:text-[#1F362C] transition-colors'>
                              {project.title}
                            </h3>
                            <p className='text-[10px] text-[#6C7076] mt-1 line-clamp-2 leading-relaxed'>
                              {project.categoryLabel}
                            </p>
                          </div>

                          <div className='flex items-center justify-between pt-2 mt-2 border-t border-black/[0.06] text-[10px] font-medium text-[#141414]'>
                            <span className='truncate text-[#55575B]'>
                              {project.technologies[0]}
                            </span>
                            <ArrowDownLeft
                              className='w-3.5 h-3.5 shrink-0 text-[#141414] transition-transform duration-200 group-hover:-translate-x-1 group-hover:translate-y-1'
                              aria-hidden='true'
                            />
                          </div>
                        </div>

                        <div
                          className={`relative bg-[#EAECEE] overflow-hidden ${
                            isImageRight ? "order-1" : "order-2"
                          }`}>
                          <SafeImage
                            src={project.image}
                            alt={project.imageAlt}
                            fallbackTitle={project.title}
                            loading='eager'
                            className='w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.09]'
                          />
                        </div>
                      </button>
                    </TiltSheet>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <EditorialReveal delay={0.12} y={18}>
          <div
            dir='rtl'
            className='mt-10 lg:mt-12 pt-7 border-t border-black/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6'>
            <p className='text-sm sm:text-base text-[#4B4E52] leading-relaxed max-w-[62ch]'>
              {PROFILE.introLead}
            </p>
            <div className='flex flex-wrap items-center gap-5 shrink-0'>
              <MagneticWrap strength={0.22}>
                <motion.a
                  href='#projects'
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  className='inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#141414] hover:bg-[#1F362C] transition-colors whitespace-nowrap group'>
                  <span>استعرض المشاريع</span>
                  <ArrowLeft
                    className='w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1'
                    aria-hidden='true'
                  />
                </motion.a>
              </MagneticWrap>
              <motion.a
                href='#contact'
                whileHover={{ x: -3 }}
                transition={SPRING_SNAPPY}
                className='text-sm font-medium text-[#141414] border-b border-[#141414]/40 pb-0.5 hover:border-[#1F362C] hover:text-[#1F362C] transition-colors whitespace-nowrap'>
                ناقش مشروعك القادم
              </motion.a>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
