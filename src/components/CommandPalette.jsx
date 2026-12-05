import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CornerDownLeft, Hash, MessageCircle, Github, Linkedin, Link2, ArrowUp } from 'lucide-react';
import { navItems, whatsappLink, GITHUB_URL, LINKEDIN_URL } from '../data';
import { scrollToId, scrollToTop } from '../utils';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const open = (url) => window.open(url, '_blank', 'noopener,noreferrer');

/** Paleta de comandos estilo Ctrl+K */
const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const returnFocusRef = useRef(null);

  const close = () => setIsOpen(false);
  // o aviso some sozinho; o timer é cancelado se o componente desmontar ou o aviso mudar
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const commands = useMemo(() => {
    const list = [
      ...navItems.map(({ label, id }) => ({ group: 'Ir para', label, icon: Hash, run: () => scrollToId(id) })),
      { group: 'Ir para', label: 'Qual plano é ideal pra mim?', icon: Hash, run: () => scrollToId('plano-ideal') },
      { group: 'Ir para', label: 'Terminal interativo', icon: Hash, run: () => scrollToId('terminal') },
      { group: 'Ir para', label: 'Topo', icon: ArrowUp, run: scrollToTop },
      { group: 'Ações', label: 'Pedir orçamento no WhatsApp', icon: MessageCircle, run: () => open(whatsappLink('Olá! Vim pelo seu portfólio e quero um orçamento.')) },
      { group: 'Ações', label: 'Abrir GitHub', icon: Github, run: () => open(GITHUB_URL) },
      { group: 'Ações', label: 'Abrir LinkedIn', icon: Linkedin, run: () => open(LINKEDIN_URL) },
      {
        group: 'Ações', label: 'Copiar link do site', icon: Link2,
        run: async () => {
          try { await navigator.clipboard.writeText(window.location.origin); setToast('Link copiado!'); } catch { setToast('Não foi possível copiar'); }
        },
      },
    ];
    return list.map((c) => ({ ...c, run: () => { setIsOpen(false); setTimeout(c.run, 50); } }));
  }, []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    return q ? commands.filter((c) => normalize(c.label).includes(q) || normalize(c.group).includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    const toggle = () => { setQuery(''); setIndex(0); setIsOpen((o) => !o); };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggle(); }
      else if (e.key === 'Escape') setIsOpen(false);
    };
    const onOpen = () => { setQuery(''); setIndex(0); setIsOpen(true); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', onOpen);
    };
  }, []);

  // ao abrir, guarda quem tinha o foco; ao fechar, devolve o foco para lá
  useEffect(() => {
    if (isOpen) {
      returnFocusRef.current = document.activeElement;
      inputRef.current?.focus();
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus?.({ preventScroll: true });
      returnFocusRef.current = null;
    }
  }, [isOpen]);

  const onInputKey = (e) => {
    const n = Math.max(results.length, 1);
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => (i + 1) % n); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => (i - 1 + n) % n); }
    if (e.key === 'Enter') { e.preventDefault(); results[index]?.run(); }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog" aria-modal="true" aria-label="Paleta de comandos"
              initial={{ opacity: 0, y: -16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-xl bg-[#0b0b0b] border border-white/10 rounded-xl shadow-[0_0_60px_rgba(0,242,255,0.12)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 border-b border-white/10">
                <Search size={18} className="text-gray-500" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                  onKeyDown={onInputKey}
                  placeholder="Digite um comando ou seção…"
                  className="w-full bg-transparent py-4 text-sm text-white placeholder-gray-500 outline-none focus-visible:outline-none"
                  aria-label="Buscar comando"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-list"
                  aria-autocomplete="list"
                  aria-activedescendant={results[index] ? `command-${index}` : undefined}
                />
                <kbd className="text-[10px] font-mono text-gray-500 border border-white/10 rounded px-1.5 py-0.5">ESC</kbd>
              </div>

              {/* padrão combobox: o foco fica no input e a opção ativa é indicada por aria-activedescendant */}
              <ul id="command-list" className="max-h-[50vh] overflow-y-auto py-2" role="listbox" aria-label="Comandos">
                {results.length === 0 && <li role="presentation" className="px-4 py-6 text-center text-sm text-gray-500">Nada encontrado</li>}
                {results.map((c, i) => {
                  const Icon = c.icon;
                  const showGroup = i === 0 || results[i - 1].group !== c.group;
                  return [
                    showGroup && (
                      <li key={`group-${c.group}`} role="presentation" className="px-4 pt-2 pb-1 text-[10px] uppercase tracking-widest text-gray-600">
                        {c.group}
                      </li>
                    ),
                    <li
                      key={c.group + c.label}
                      id={`command-${i}`}
                      role="option"
                      aria-selected={i === index}
                      onMouseEnter={() => setIndex(i)}
                      onClick={c.run}
                      className={`flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer transition-colors ${i === index ? 'bg-brand-primary/10 text-brand-primary' : 'text-gray-300'}`}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span className="flex-1">{c.label}</span>
                      {i === index && <CornerDownLeft size={14} className="opacity-60" aria-hidden="true" />}
                    </li>,
                  ];
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            // centraliza pelo framer (x: -50%): uma classe -translate-x seria sobrescrita pelo transform animado
            initial={{ opacity: 0, x: '-50%', y: 20 }} animate={{ opacity: 1, x: '-50%', y: 0 }} exit={{ opacity: 0, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-[110] bg-brand-primary text-black text-xs font-bold px-4 py-2 rounded-full"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
