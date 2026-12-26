
import { motion } from 'framer-motion';
import { ArrowDownLeft, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio.js';
import {
  DrawRule,
  MaskLine,
  SPRING_SNAPPY,
  STUDIO_EASE,
  TiltSheet,
} from './MotionPrimitives.jsx';
import { SafeImage } from './SafeImage.jsx';

export function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#F2F3F4]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="pb-10">
          <motion.p
            initial={{ opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: STUDIO_EASE }}
            className="text-xs font-medium text-[#6C7076] mb-2.5"
          >
            <span className="font-mono tabular-nums ml-2">03.</span>
            <span>معرض الأعمال</span>
          </motion.p>

          <MaskLine delay={0.08}>
            <h2 className="font-display font-semibold tracking-tight text-[#141414]">
              أعمال مختارة
            </h2>
          </MaskLine>
        </div>

        <DrawRule delay={0.12} />

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                delay: idx * 0.085,
                duration: 0.65,
                ease: STUDIO_EASE,
              }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <TiltSheet maxTilt={3.2} sheenOpacity={0.18}>
                <article className="bg-white shadow-spread hover:shadow-[0_26px_44px_-16px_rgba(17,17,17,0.17)] transition-shadow duration-300 flex flex-col h-full overflow-hidden group">

                  {/* Project Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="block w-full aspect-[4/3] bg-[#EAECEE] overflow-hidden cursor-pointer"
                    aria-label={`عرض تفاصيل ${project.title}`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                  </button>

                  {/* Project Details */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6C7076] mb-3">
                        <span className="font-mono tabular-nums text-[#141414] font-medium">
                          {project.index}
                        </span>

                        <span aria-hidden="true">·</span>

                        <span>{project.categoryLabel}</span>

                        <span aria-hidden="true">·</span>

                        <span className="font-mono tabular-nums">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#141414] leading-snug group-hover:text-[#1F362C] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm text-[#4B4E52] leading-[1.8]">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Technologies & Actions */}
                    <div className="mt-6 pt-5 border-t border-black/[0.07]">
                      <p className="text-xs text-[#6C7076] mb-4 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <motion.button
                          type="button"
                          whileHover={{ x: -4 }}
                          whileTap={{ scale: 0.96 }}
                          transition={SPRING_SNAPPY}
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141414] hover:text-[#1F362C] transition-colors cursor-pointer group/btn"
                        >
                          <span>عرض المشروع</span>

                          <ArrowDownLeft
                            className="w-4 h-4 transition-transform duration-200 group-hover/btn:-translate-x-1 group-hover/btn:translate-y-1"
                            aria-hidden="true"
                          />
                        </motion.button>

                        {project.githubUrl && (
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            transition={SPRING_SNAPPY}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55575B] hover:text-[#141414] transition-colors"
                          >
                            <Github className="w-4 h-4" aria-hidden="true" />
                            <span>GitHub</span>
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </TiltSheet>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
