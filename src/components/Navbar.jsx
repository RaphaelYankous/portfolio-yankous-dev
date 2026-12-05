import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Menu, X } from 'lucide-react';
import { navItems, whatsappLink } from '../data';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Destaca o link da seção visível
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Esc fecha o menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav
      className={`fixed w-full z-50 top-0 px-6 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? 'py-3 bg-black/70 border-white/10' : 'py-5 bg-black/30 border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter text-white flex items-center gap-2" aria-label="Raphael Yankous - início">
          <Code2 size={24} className="text-brand-primary" />
          <span>
            Raphael<span className="text-brand-primary">Yankous</span>
            <span className="text-brand-secondary">.dev</span>
          </span>
        </a>

        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
          {navItems.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative py-1 transition-colors hover:text-brand-primary ${
                active === id ? 'text-brand-primary' : 'text-gray-400'
              }`}
            >
              {label}
              {active === id && (
                <motion.span layoutId="nav-underline" className="absolute left-0 right-0 -bottom-0.5 h-px bg-brand-primary" />
              )}
            </a>
          ))}
        </div>

        <button
          onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
          aria-label="Abrir paleta de comandos"
          className="hidden lg:flex items-center gap-1 text-xs font-mono text-gray-500 border border-white/10 rounded px-2 py-1.5 hover:text-brand-primary hover:border-brand-primary/40 transition-colors"
        >
          <kbd>Ctrl</kbd>
          <kbd>K</kbd>
        </button>

        <a
          href={whatsappLink('Olá! Vim pelo seu portfólio e quero um orçamento.')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex border border-brand-primary/50 text-brand-primary hover:bg-brand-primary hover:text-black px-6 py-2 rounded text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_0_15px_rgba(0,242,255,0.1)] hover:shadow-[0_0_20px_rgba(0,242,255,0.4)]"
        >
          Orçamento
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden text-white hover:text-brand-primary transition-colors"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-white/10 p-6 flex flex-col gap-4 text-center"
          >
            {navItems.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-brand-primary py-2"
              >
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
