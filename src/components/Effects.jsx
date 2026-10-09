import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

import { prefersReducedMotion } from '../utils';

/** Barra de progresso de scroll no topo da página */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-brand-primary to-brand-secondary"
    />
  );
};

/** Luz neon que segue o mouse (só em dispositivos com ponteiro fino) */
export const CursorGlow = () => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 150, damping: 20 });
  const sy = useSpring(y, { stiffness: 150, damping: 20 });
  const [enabled] = useState(
    () => window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion()
  );

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[5] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,242,255,0.10),rgba(189,0,255,0.05)_45%,transparent_70%)] blur-2xl"
    />
  );
};

/** Botão de voltar ao topo */
export const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.button
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={false}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6, pointerEvents: show ? 'auto' : 'none' }}
      className="fixed bottom-6 left-6 z-50 p-3 rounded-full bg-black/70 backdrop-blur border border-white/10 text-brand-primary hover:bg-brand-primary hover:text-black transition-colors"
    >
      <ArrowUp size={18} />
    </motion.button>
  );
};

/** Número que conta até o valor quando entra na tela */
export const CountUp = ({ to, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration: prefersReducedMotion() ? 0 : 1.8, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

/** Card com borda/brilho que acompanha o mouse */
export const SpotlightCard = ({ children, className = '' }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spotlight relative overflow-hidden ${className}`}>
      <div className="spotlight-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
      <div className="relative">{children}</div>
    </div>
  );
};

/** Wrapper com inclinação 3D baseada na posição do mouse */
export const Tilt = ({ children, className = '', max = 8 }) => {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(useTransform(rx, [-0.5, 0.5], [max, -max]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(ry, [-0.5, 0.5], [-max, max]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set((e.clientX - r.left) / r.width - 0.5);
    rx.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
