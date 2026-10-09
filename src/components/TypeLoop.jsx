import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils';

const TYPE_MS = 45;
const DELETE_MS = 25;
const PAUSE_MS = 2200;
const REDUCED_SWAP_MS = 4000;

/**
 * Typewriter sem layout shift: a frase completa é renderizada desde o início e a parte
 * ainda não digitada fica invisível. As quebras de linha nunca mudam durante a animação.
 * O grid reserva a altura da frase mais alta, então a página também não se mexe ao trocar de frase.
 */
const TypeLoop = ({ strings }) => {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    // movimento reduzido: sem digitar/apagar, só troca a frase inteira de tempos em tempos
    if (!reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % strings.length), REDUCED_SWAP_MS);
    return () => clearInterval(id);
  }, [reduced, strings.length]);

  useEffect(() => {
    if (reduced) return;
    const full = strings[index].length;
    let timer;
    if (!deleting && count < full) timer = setTimeout(() => setCount((c) => c + 1), TYPE_MS);
    else if (!deleting) timer = setTimeout(() => setDeleting(true), PAUSE_MS);
    else if (count > 0) timer = setTimeout(() => setCount((c) => c - 1), DELETE_MS);
    else {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % strings.length);
      }, 300);
    }
    return () => clearTimeout(timer);
  }, [count, deleting, index, strings, reduced]);

  const text = strings[index];
  const typed = reduced ? text : text.slice(0, count);
  const rest = reduced ? '' : text.slice(count);

  return (
    <span aria-hidden="true" className="hero-gradient grid">
      {strings.map((s) => (
        <span key={s} className="invisible col-start-1 row-start-1">{s}</span>
      ))}
      <span className="col-start-1 row-start-1">
        {typed}
        <span className="type-caret" />
        <span className="invisible">{rest}</span>
      </span>
    </span>
  );
};

export default TypeLoop;
