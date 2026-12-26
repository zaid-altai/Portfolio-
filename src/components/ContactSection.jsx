import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpLeft,
  Check,
  Copy,
  Github,
  Instagram,
  Facebook,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';
import {
  EditorialReveal,
  MagneticWrap,
  MaskLine,
  SPRING_SNAPPY,
  STUDIO_EASE,
  TiltSheet,
} from './MotionPrimitives.jsx';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  const socialLinks = [
    {
      name: 'GitHub',
      label: 'المشاريع البرمجية',
      href: PROFILE.contact.github,
      icon: Github,
    },
    {
      name: 'facebook',
      label: 'التواصل الاجتماعي',
      href: PROFILE.contact.facebook,
      icon: Facebook,
    },
    {
      name: 'Instagram',
      label: 'التواصل الاجتماعي',
      href: PROFILE.contact.instagram,
      icon: Instagram,
    },
  ];

  return (
    <footer id="contact" className="bg-[#F2F3F4] pt-20 pb-12 lg:pt-28 lg:pb-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal y={34} scale={0.975}>
          <TiltSheet maxTilt={2.2} sheenOpacity={0.14}>
            <div className="bg-white shadow-spread magazine-fold grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
                <div>
                  <motion.p
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: STUDIO_EASE }}
                    className="text-xs font-medium text-[#6C7076] mb-3"
                  >
                    <span className="font-mono tabular-nums ml-2">05.</span>
                    <span>التواصل والتعاون</span>
                  </motion.p>
                  <MaskLine delay={0.08}>
                    <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-tight text-[#141414] leading-[1.2] text-balance">
                      هل لديك فكرة مشروع أو فرصة تعاون؟
                    </h2>
                  </MaskLine>
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.22, duration: 0.65, ease: STUDIO_EASE }}
                    className="mt-4 text-[15px] text-[#4B4E52] leading-[1.85] max-w-[52ch]"
                  >
                    يسعدني التواصل ومناقشة مشاريع تطوير الويب وتطبيقات الموبايل والحلول الرقمية المخصصة.
                  </motion.p>
                </div>

                <div className="mt-10 pt-7 border-t border-black/[0.07] flex flex-wrap items-center gap-4">
                  <MagneticWrap strength={0.22}>
                    <motion.a
                      href={`mailto:${PROFILE.contact.email}`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#141414] text-white text-sm font-medium hover:bg-[#1F362C] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span className="font-mono text-[13px]" dir="ltr">
                        {PROFILE.contact.email}
                      </span>
                    </motion.a>
                  </MagneticWrap>

                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_SNAPPY}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#4B4E52] border border-black/[0.12] hover:border-[#141414] hover:text-[#141414] transition-colors cursor-pointer min-w-[118px] justify-center"
                    aria-label="نسخ البريد الإلكتروني"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.75, y: 4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.75, y: -4 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-2 text-[#1F362C]"
                        >
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>تم النسخ</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.85, y: 4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.85, y: -4 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>نسخ البريد</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 bg-[#FCFCFD] border-t lg:border-t-0 lg:border-r border-black/[0.06] flex flex-col justify-between">
                <div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-xs font-medium text-[#6C7076] mb-6"
                  >
                    حساباتي الرقمية
                  </motion.p>
                  <ul className="divide-y divide-black/[0.07]">
                    {socialLinks.map((social, idx) => {
                      const Icon = social.icon;
                      return (
                        <motion.li
                          key={social.name}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            delay: 0.16 + idx * 0.09,
                            duration: 0.6,
                            ease: STUDIO_EASE,
                          }}
                        >
                          <motion.a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ x: -6 }}
                            transition={SPRING_SNAPPY}
                            className="py-4 first:pt-0 flex items-center justify-between gap-4 group"
                          >
                            <div className="flex items-center gap-3.5">
                              <motion.div
                                whileHover={{ scale: 1.12, rotate: -5 }}
                                transition={SPRING_SNAPPY}
                                className="w-9 h-9 bg-white border border-black/[0.07] flex items-center justify-center text-[#141414] group-hover:bg-[#1F362C] group-hover:text-white group-hover:border-[#1F362C] transition-colors"
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </motion.div>
                              <div>
                                <p className="text-sm font-medium text-[#141414]" dir="ltr">
                                  {social.name}
                                </p>
                                <p className="text-xs text-[#6C7076]">{social.label}</p>
                              </div>
                            </div>
                            <ArrowUpLeft
                              className="w-4 h-4 text-[#6C7076] group-hover:text-[#141414] transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1"
                              aria-hidden="true"
                            />
                          </motion.a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </TiltSheet>
        </EditorialReveal>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15, ease: STUDIO_EASE }}
          className="mt-10 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6C7076]"
        >
          <p>
            © <span className="font-mono tabular-nums">{PROFILE.year}</span>{' '}
            {PROFILE.fullName} — جميع الحقوق محفوظة.
          </p>
          <motion.a
            href="#top"
            whileHover={{ y: -2 }}
            transition={SPRING_SNAPPY}
            className="hover:text-[#141414] transition-colors whitespace-nowrap"
          >
            العودة إلى الأعلى
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
