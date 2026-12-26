import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { SPRING_SNAPPY, STUDIO_EASE } from './MotionPrimitives.jsx';
import { SafeImage } from './SafeImage.jsx';

export function ProjectModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onPrev();
      if (event.key === 'ArrowLeft') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <div
          key="project-modal-portal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141414]/65 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.965 }}
            transition={{ duration: 0.36, ease: STUDIO_EASE }}
            className="relative z-10 w-full max-w-[1120px] max-h-[90vh] overflow-y-auto bg-white shadow-cover"
          >
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-black/[0.08] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#6C7076] min-w-0">
                <span className="font-mono tabular-nums font-medium text-[#141414]">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  onClick={onPrev}
                  className="w-9 h-9 inline-flex items-center justify-center text-[#4B4E52] hover:text-[#141414] hover:bg-black/[0.04] transition-colors cursor-pointer"
                  aria-label="المشروع السابق"
                  title="المشروع السابق"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  onClick={onNext}
                  className="w-9 h-9 inline-flex items-center justify-center text-[#4B4E52] hover:text-[#141414] hover:bg-black/[0.04] transition-colors cursor-pointer"
                  aria-label="المشروع التالي"
                  title="المشروع التالي"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <div className="w-px h-5 bg-black/[0.08] mx-1.5" aria-hidden="true" />
                <motion.button
                  type="button"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  onClick={onClose}
                  className="w-9 h-9 inline-flex items-center justify-center text-[#141414] hover:bg-black/[0.05] transition-colors cursor-pointer"
                  aria-label="إغلاق نافذة المشروع"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-7 bg-[#EAECEE] aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden">
                  <motion.div
                    initial={{ scale: 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.65, ease: STUDIO_EASE }}
                    className="w-full h-full"
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <h2
                      id="project-modal-title"
                      className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#141414] leading-snug text-balance"
                    >
                      {project.title}
                    </h2>
                    <p className="font-mono text-xs text-[#6C7076] mt-1">
                      {project.englishSubtitle}
                    </p>

                    <p className="mt-5 text-sm sm:text-[15px] text-[#4B4E52] leading-[1.85]">
                      {project.overview}
                    </p>

                    <div className="mt-7 pt-6 border-t border-black/[0.07]">
                      <h3 className="text-xs font-semibold text-[#141414] mb-3.5">
                        أبرز الخصائص والمزايا
                      </h3>
                      <ul className="space-y-2.5 text-sm text-[#4B4E52] leading-relaxed">
                        {project.highlights.map((item, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.1 + idx * 0.06,
                              duration: 0.4,
                              ease: STUDIO_EASE,
                            }}
                            className="flex items-start gap-2.5"
                          >
                            <span className="font-mono tabular-nums text-[11px] text-[#1F362C] mt-1 shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/[0.07]">
                    <p className="text-xs text-[#6C7076] mb-1.5">
                      التقنيات المستخدمة
                    </p>
                    <p className="text-sm font-medium text-[#141414] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-white text-sm font-medium hover:bg-[#1F362C] transition-colors"
                        >
                          <span>معاينة المشروع</span>
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </motion.a>
                      )}

                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#141414] border border-black/[0.15] hover:border-[#141414] transition-colors"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          <span>عرض على GitHub</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
