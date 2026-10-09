import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stack, projects, plans, GITHUB_URL, LINKEDIN_URL, whatsappLink } from '../data';

const t = (text, href) => ({ text, href });

const COMMANDS = {
  help: () => [
    t('Comandos disponíveis:'),
    t('  sobre      quem sou eu'),
    t('  skills     tecnologias que uso'),
    t('  projetos   cases publicados'),
    t('  planos     pacotes e valores'),
    t('  contato    onde me achar'),
    t('  orcamento  abrir conversa no WhatsApp'),
    t('  clear      limpar a tela'),
  ],
  sobre: () => [
    t('Raphael Yankous · Desenvolvedor Web Full Stack'),
    t('Crio sites e sistemas rápidos, responsivos e focados em conversão,'),
    t('com design futurista e performance como padrão.'),
  ],
  skills: () => [t(stack.join(' · '))],
  projetos: () => projects.map((p) => t(`▸ ${p.title} — ${p.category} (${p.stack})`)),
  planos: () => plans.map((p) => t(`▸ ${p.name.padEnd(10)} R$ ${p.price},00  ${p.features[0]}`)),
  contato: () => [
    t('WhatsApp  → abrir conversa', whatsappLink('Olá! Vim pelo terminal do seu site.')),
    t('GitHub    → ' + GITHUB_URL, GITHUB_URL),
    t('LinkedIn  → perfil profissional', LINKEDIN_URL),
  ],
  orcamento: () => {
    window.open(whatsappLink('Olá! Vim pelo terminal do seu site e quero um orçamento.'), '_blank', 'noopener,noreferrer');
    return [t('Abrindo o WhatsApp… 🚀')];
  },
  whoami: () => [t('visitante (talvez um futuro cliente?)')],
  ls: () => [t('sobre  skills  projetos  planos  contato')],
};

const CHIPS = ['help', 'sobre', 'skills', 'projetos', 'planos', 'contato'];
const BOOT = [t('Bem-vindo ao terminal de Raphael Yankous.'), t("Digite 'help' para ver os comandos, ou toque em um atalho abaixo.")];

/** Terminal interativo: o visitante explora o portfólio digitando comandos */
const TerminalSection = () => {
  const [lines, setLines] = useState(BOOT.map((l) => ({ kind: 'out', ...l })));
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  // rola só o terminal, nunca a página
  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h]);
    setHIndex(-1);
    if (cmd === 'clear') { setLines([]); return; }

    let out;
    if (COMMANDS[cmd]) out = COMMANDS[cmd]();
    else if (cmd.startsWith('sudo')) out = [t('Boa tentativa 😏 permissão negada.')];
    else out = [t(`comando não encontrado: ${cmd}. Digite 'help'.`)];

    setLines((l) => [...l, { kind: 'in', text: cmd }, ...out.map((o) => ({ kind: 'out', ...o }))]);
  };

  const onSubmit = (e) => { e.preventDefault(); run(value); setValue(''); };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(hIndex + 1, history.length - 1);
      if (history[next] !== undefined) { setHIndex(next); setValue(history[next]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = hIndex - 1;
      setHIndex(next);
      setValue(next >= 0 ? history[next] : '');
    }
  };

  return (
    <section id="terminal" className="py-24 border-t border-white/5 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-10">
          <span className="text-brand-secondary font-bold tracking-widest uppercase text-xs">Para quem gosta de código</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Explore pelo terminal</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
          className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(189,0,255,0.08)] cursor-text"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs font-mono text-gray-500">visitante@yankous:~</span>
          </div>

          <div ref={boxRef} className="h-72 overflow-y-auto p-4 font-mono text-sm leading-relaxed" aria-live="polite">
            {lines.map((l, i) =>
              l.kind === 'in' ? (
                <div key={i} className="text-gray-200"><span className="text-brand-primary">$</span> {l.text}</div>
              ) : l.href ? (
                <a key={i} href={l.href} target="_blank" rel="noopener noreferrer" className="block text-brand-primary underline-offset-2 hover:underline whitespace-pre-wrap">{l.text}</a>
              ) : (
                <div key={i} className="text-gray-400 whitespace-pre-wrap">{l.text}</div>
              )
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-white/5 font-mono text-sm">
            <span className="text-brand-primary">$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Digite um comando"
              autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
              placeholder="digite um comando…"
              className="flex-1 bg-transparent text-white placeholder-gray-600 outline-none focus-visible:outline-none"
            />
          </form>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {CHIPS.map((c) => (
            <button
              key={c}
              onClick={() => run(c)}
              className="px-3 py-1.5 rounded border border-white/10 text-xs font-mono text-gray-400 hover:text-brand-primary hover:border-brand-primary/40 transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TerminalSection;
