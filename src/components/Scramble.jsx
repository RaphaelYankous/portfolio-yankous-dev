import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { prefersReducedMotion } from '../utils';

const GLYPHS = '!<>-_/[]{}=+*^?#01';

/** Texto que "decodifica" caracteres aleatórios até o valor final ao entrar na tela */
const Scramble = ({ text }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let frame = 0;
    let raf = 0;
    const total = 28;
    const tick = () => {
      const progress = frame / total;
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < progress * text.length ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      );
      if (frame++ < total) raf = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text]);

  return (
    // texto real para leitores de tela (aria-label em <span> é ignorado); a animação é só visual
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
};

export default Scramble;
