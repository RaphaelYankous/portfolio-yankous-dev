import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor, Smartphone, Zap, ExternalLink, CheckCircle2, MessageCircle, Linkedin, Github,
  Plus, Send,
} from 'lucide-react';
import {
  stats, stack, projects, process, plans, faqs, GITHUB_URL, LINKEDIN_URL, whatsappLink,
} from '../data';
import { CountUp, SpotlightCard, Tilt } from './Effects';
import Scramble from './Scramble';

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

const SectionTitle = ({ kicker, title, subtitle, center, accent = 'text-brand-primary' }) => (
  <div className={`mb-16 ${center ? 'text-center' : ''}`}>
    <span className={`${accent} font-bold tracking-widest uppercase text-xs`}>{kicker}</span>
    <h2 className="text-4xl md:text-5xl font-bold text-white mt-2"><Scramble text={title} /></h2>
    {subtitle && <p className="text-gray-400 mt-4 max-w-xl mx-auto">{subtitle}</p>}
  </div>
);

/* ---------- Faixa infinita de tecnologias ---------- */
export const Marquee = () => (
  <div className="relative py-6 border-y border-white/5 bg-[#070707] overflow-hidden z-10" aria-label="Tecnologias utilizadas">
    <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
      {[...stack, ...stack].map((t, i) => (
        <span key={i} className="text-sm font-mono uppercase tracking-[0.25em] text-gray-500 whitespace-nowrap">
          <span className="text-brand-primary mr-3">/</span>{t}
        </span>
      ))}
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#070707] to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#070707] to-transparent" />
  </div>
);

/* ---------- Números ---------- */
export const Stats = () => (
  <section className="py-16 relative z-10">
    <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((s, i) => (
        <motion.div key={s.label} {...reveal} transition={{ delay: i * 0.1 }} className="text-center">
          <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            {s.text ?? <CountUp to={s.value} suffix={s.suffix} />}
          </div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mt-2">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ---------- Soluções ---------- */
const services = [
  { icon: <Monitor size={32} />, title: 'Web Design Premium', desc: 'Interfaces imersivas com dark mode nativo e foco total na experiência do usuário (UX/UI).' },
  { icon: <Smartphone size={32} />, title: 'Responsividade Total', desc: 'Seu site perfeito em qualquer dispositivo. Mobile-first development como padrão.' },
  { icon: <Zap size={32} />, title: 'Performance Extrema', desc: 'Códigos otimizados, SEO técnico avançado e carregamento instantâneo.' },
];

export const Services = () => (
  <section id="solucoes" className="py-20 border-b border-white/5 bg-[#080808] relative z-10 scroll-mt-20">
    <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
      {services.map((item, i) => (
        <motion.div key={item.title} {...reveal} transition={{ delay: i * 0.12 }}>
          <SpotlightCard className="h-full bg-white/5 p-8 rounded-xl border border-white/5 hover:border-brand-primary/40 transition-colors duration-300 group">
            <div className="text-gray-400 group-hover:text-brand-primary mb-4 transition-colors">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </SpotlightCard>
        </motion.div>
      ))}
    </div>
  </section>
);

/* Vídeo de preview: só baixa/toca no hover (desktop) ou quando visível (celular) */
const ProjectVideo = ({ src, poster }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest('.group');
    if (!video || !card) return;
    const play = () => { video.preload = 'auto'; video.play().catch(() => {}); };
    const stop = () => video.pause();

    if (window.matchMedia('(hover: hover)').matches) {
      card.addEventListener('mouseenter', play);
      card.addEventListener('mouseleave', stop);
      card.addEventListener('focusin', play);
      card.addEventListener('focusout', stop);
      return () => {
        card.removeEventListener('mouseenter', play);
        card.removeEventListener('mouseleave', stop);
        card.removeEventListener('focusin', play);
        card.removeEventListener('focusout', stop);
      };
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.6 });
    io.observe(card);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-10 ${playing ? 'opacity-100' : 'opacity-0'}`}
    >
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
};

/* ---------- Projetos ---------- */
export const Projects = () => (
  <section id="projetos" className="py-24 relative z-10 scroll-mt-20">
    <div className="container mx-auto px-6">
      <SectionTitle kicker="Case Studies" title="Projetos Recentes" />

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => {
          const Wrapper = project.link && project.link !== '#' ? 'a' : 'div';
          const linkProps = Wrapper === 'a' ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : {};
          return (
            <motion.div key={project.title} {...reveal} transition={{ delay: index * 0.1 }}>
              <Tilt className="h-full">
                <Wrapper
                  {...linkProps}
                  className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 hover:border-brand-primary/50 transition-colors duration-500 flex flex-col h-full"
                >
                  <div className="h-64 overflow-hidden relative bg-gray-900">
                    <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-all duration-500 z-20 pointer-events-none" />
                    <img
                      src={project.image}
                      alt={`Captura do projeto ${project.title}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 z-10"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                    {project.video && <ProjectVideo src={project.video} poster={project.image} />}
                    <div className="absolute top-4 right-4 z-30 bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/10 group-hover:bg-brand-primary group-hover:text-black transition-colors duration-300">
                      <ExternalLink size={16} />
                    </div>
                  </div>

                  <div className="p-8 flex-1 flex flex-col relative z-10 bg-[#0a0a0a]">
                    <div className="mb-4">
                      <span className="text-brand-primary text-[10px] uppercase tracking-widest font-bold border border-brand-primary/20 px-2 py-1 rounded">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-secondary transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">{project.desc}</p>
                    <div className="mt-auto border-t border-white/5 pt-4">
                      <span className="text-xs font-mono text-gray-500">
                        <span className="text-brand-primary">Stack:</span> {project.stack}
                      </span>
                    </div>
                  </div>
                </Wrapper>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

/* ---------- Processo ---------- */
export const Process = () => (
  <section id="processo" className="py-24 border-t border-white/5 bg-[#080808] relative z-10 scroll-mt-20">
    <div className="container mx-auto px-6">
      <SectionTitle kicker="Como funciona" title="Do briefing ao deploy" center accent="text-brand-secondary" subtitle="Um processo claro, sem surpresas e com você no controle em cada etapa." />

      <div className="grid md:grid-cols-4 gap-6 relative">
        <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-brand-primary/0 via-brand-primary/40 to-brand-secondary/0" />
        {process.map((p, i) => (
          <motion.div key={p.step} {...reveal} transition={{ delay: i * 0.15 }} className="relative text-center md:px-2">
            <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-[#0a0a0a] border border-brand-primary/40 flex items-center justify-center font-mono font-bold text-brand-primary shadow-[0_0_25px_rgba(0,242,255,0.15)] relative z-10">
              {p.step}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Planos ---------- */
export const Plans = () => (
  <section id="planos" className="py-24 border-t border-white/5 relative z-10 bg-[#060606] scroll-mt-20">
    <div className="container mx-auto px-6">
      <SectionTitle kicker="Investimento" title="Escolha seu Nível" center accent="text-brand-secondary" subtitle="Valores transparentes. Tecnologia de ponta. Escolha o pacote ideal para sua fase atual." />

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {plans.map((plan, i) => (
          // a elevação do destaque fica num wrapper: o framer-motion sobrescreve o transform do motion.div
          <div key={plan.name} className={plan.highlight ? 'md:-translate-y-4' : undefined}>
          <motion.div
            {...reveal}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -8 }}
            className={`relative h-full bg-[#0a0a0a] rounded-2xl p-8 border ${
              plan.highlight ? 'border-brand-primary shadow-[0_0_40px_rgba(0,242,255,0.12)]' : 'border-white/10'
            } hover:border-brand-primary/50 transition-colors duration-300 flex flex-col`}
          >
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
                Recomendado
              </div>
            )}

            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-sm text-gray-500">R$</span>
              <span className={`text-4xl font-bold ${plan.highlight ? 'text-brand-primary' : 'text-white'}`}>{plan.price}</span>
              <span className="text-sm text-gray-500">,00</span>
            </div>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed min-h-[3rem]">{plan.desc}</p>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.includes && (
                <li className="text-sm font-semibold text-white">Tudo do {plan.includes}, mais:</li>
              )}
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 size={16} className={plan.highlight ? 'text-brand-primary' : 'text-gray-600'} />
                  {feat}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(`Olá, tenho interesse no Pacote ${plan.name} de R$ ${plan.price}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-3 rounded font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                plan.highlight ? 'bg-brand-primary text-black hover:bg-white' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <MessageCircle size={18} /> Contratar
            </a>
          </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- FAQ ---------- */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-xl bg-[#0a0a0a] overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex justify-between items-center gap-4 text-left p-5 font-semibold text-white hover:text-brand-primary transition-colors"
      >
        {q}
        <Plus size={18} className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45 text-brand-primary' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Faq = () => (
  <section id="faq" className="py-24 border-t border-white/5 bg-[#080808] relative z-10 scroll-mt-20">
    <div className="container mx-auto px-6 max-w-3xl">
      <SectionTitle kicker="Dúvidas" title="Perguntas Frequentes" center />
      <div className="space-y-3">
        {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
      </div>
    </div>
  </section>
);

/* ---------- Contato + Footer ---------- */
export const Contact = () => {
  const [form, setForm] = useState({ name: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const text = `Olá! Meu nome é ${form.name.trim()}.\n\n${form.message.trim()}`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  const field = 'w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition';

  return (
    <footer id="contato" className="py-24 border-t border-white/10 relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Vamos construir o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Futuro?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg">
            Conte sua ideia abaixo e a conversa já começa no WhatsApp, sem formulário chato nem espera.
          </p>
        </div>

        <form onSubmit={submit} className="max-w-xl mx-auto space-y-4 bg-[#0a0a0a]/80 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8">
          <label className="block">
            <span className="sr-only">Seu nome</span>
            <input required minLength={2} value={form.name} onChange={set('name')} placeholder="Seu nome" className={field} autoComplete="name" />
          </label>
          <label className="block">
            <span className="sr-only">Sobre o projeto</span>
            <textarea required minLength={10} rows={4} value={form.message} onChange={set('message')} placeholder="Conte um pouco sobre o seu projeto..." className={`${field} resize-none`} />
          </label>
          <button
            type="submit"
            className="group relative w-full bg-[#25D366] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest flex items-center justify-center gap-3 overflow-hidden shadow-lg shadow-green-900/20 hover:scale-[1.02] transition-transform"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Send size={18} className="relative z-10" />
            <span className="relative z-10">Enviar pelo WhatsApp</span>
          </button>
        </form>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-mono">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
              <img src="/perfil.png" alt="Raphael Yankous" loading="lazy" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <p>© {new Date().getFullYear()} Raphael Yankous. Todos os direitos reservados.</p>
          </div>

          <div className="flex gap-5">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors flex items-center gap-1"><Github size={14} /> GITHUB</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors flex items-center gap-1"><Linkedin size={14} /> LINKEDIN</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
