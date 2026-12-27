import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio.js';
import { MagneticWrap, SPRING_SNAPPY, STUDIO_EASE } from './MotionPrimitives.jsx';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter(Boolean);

    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 260) {
        setActiveHref('');
        return;
      }

      const midpoint = window.scrollY + window.innerHeight * 0.36;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const sec = sections[i];
        if (sec.offsetTop <= midpoint) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setTimeout(() => {
      setMenuOpen(false);
}, 600);
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: STUDIO_EASE }}
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F2F3F4]/95 backdrop-blur-md border-b border-black/[0.08]'
          : 'bg-[#EFEFF1]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* شريط تقدم القراءة من اليمين إلى اليسار */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: 'right center' }}
        className="absolute bottom-0 right-0 left-0 h-[2px] bg-[#1F362C] pointer-events-none"
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        <motion.a
          href="#top"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_SNAPPY}
          className="font-display text-lg font-semibold tracking-tight text-[#141414] whitespace-nowrap shrink-0"
        >
          {PROFILE.brandWordmark}
        </motion.a>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B4E52]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 ${
                  isActive ? 'text-[#141414]' : 'hover:text-[#141414]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute bottom-0 right-0 left-0 h-[1.5px] bg-[#1F362C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <MagneticWrap strength={0.22}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#141414] hover:bg-[#1F362C] transition-colors whitespace-nowrap shrink-0"
              >
                تواصل معي
              </motion.a>
            </MagneticWrap>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141414] hover:bg-black/[0.04] transition-colors cursor-pointer"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            className="md:hidden bg-white border-t border-black/[0.08] overflow-hidden shadow-spread"
          >
            <nav aria-label="قائمة الجوال" className="flex flex-col gap-1 px-5 py-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3, ease: STUDIO_EASE }}
                  className="py-3 text-base font-medium text-[#141414] border-b border-black/[0.06] last:border-b-0"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.3, ease: STUDIO_EASE }}
                className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#141414] hover:bg-[#1F362C] transition-colors"
              >
                تواصل معي
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
