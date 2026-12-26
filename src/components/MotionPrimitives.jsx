import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

export const STUDIO_EASE = [0.22, 1, 0.36, 1];

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 180,
  damping: 26,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};

export const SPRING_MAGNETIC = {
  type: 'spring',
  stiffness: 260,
  damping: 18,
  mass: 0.5,
};

/**
 * بطاقة ورقية ثلاثية الأبعاد تميل بلطف مع لمعة ضوء تتبع مؤشر الماوس.
 */
export function TiltSheet({
  children,
  className = '',
  maxTilt = 4.5,
  sheenOpacity = 0.22,
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const sheenX = useTransform(smoothX, (v) => `${v * 100}%`);
  const sheenY = useTransform(smoothY, (v) => `${v * 100}%`);
  const sheenBg = useMotionTemplate`radial-gradient(520px circle at ${sheenX} ${sheenY}, rgba(255,255,255,${sheenOpacity}), rgba(255,255,255,0) 62%)`;

  const handleMouseMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mouseX.set(Math.min(Math.max(x, 0), 1));
    mouseY.set(Math.min(Math.max(y, 0), 1));
  };

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="perspective-[1200px] h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.28 }}
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 z-10"
        />
      </motion.div>
    </div>
  );
}

/**
 * غلاف مغناطيسي يجعل الأزرار الرئيسية تنجذب برقة نحو المؤشر.
 */
export function MagneticWrap({ children, className = '', strength = 0.26 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const handleMouseMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * كشف العناوين بأسلوب الستار التحريري.
 */
export function MaskLine({
  children,
  delay = 0,
  className = '',
  immediate = false,
}) {
  if (immediate) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ y: '108%', opacity: 0.1 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: STUDIO_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '108%', opacity: 0.1 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * كشف الصور بأسلوب الستارة السينمائية مع تقريب ناعم.
 */
export function ImageCurtain({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const initialState = {
    clipPath: 'inset(100% 0% 0% 0%)',
    scale: 1.09,
    opacity: 0.4,
  };
  const finalState = {
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    opacity: 1,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={finalState}
        transition={{ duration: 1.0, delay, ease: STUDIO_EASE }}
        className={`overflow-hidden will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={finalState}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: STUDIO_EASE }}
      className={`overflow-hidden will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * خط فاصل رقيق يرسم من اليمين إلى اليسار.
 */
export function DrawRule({
  className = 'h-px bg-black/[0.09] w-full',
  delay = 0.08,
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay, ease: STUDIO_EASE }}
      style={{ transformOrigin: 'right center' }}
      className={className}
    />
  );
}

/**
 * ظهور تحريري سلس للعناصر عند التمرير.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  x = 0,
  scale = 0.985,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
