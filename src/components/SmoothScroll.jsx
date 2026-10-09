import { useEffect } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion, setLenis } from '../utils';

/** Rolagem com inércia (Lenis). Desligada se o usuário prefere menos movimento. */
const SmoothScroll = () => {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 } });
    setLenis(lenis);

    let raf = 0;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
};

export default SmoothScroll;
