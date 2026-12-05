import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge } from 'lucide-react';

// Limiares oficiais do Core Web Vitals (web.dev): [bom, ruim]
const METRICS = [
  { key: 'fcp', label: 'FCP', hint: 'Primeira renderização', unit: 's', limits: [1.8, 3.0], digits: 2 },
  { key: 'lcp', label: 'LCP', hint: 'Maior elemento visível', unit: 's', limits: [2.5, 4.0], digits: 2 },
  { key: 'cls', label: 'CLS', hint: 'Estabilidade do layout (até agora)', unit: '', limits: [0.1, 0.25], digits: 3 },
  { key: 'ttfb', label: 'TTFB', hint: 'Resposta do servidor', unit: 's', limits: [0.8, 1.8], digits: 2 },
];

const rate = (value, [good, poor]) => (value <= good ? 'good' : value <= poor ? 'mid' : 'bad');
const COLORS = {
  good: { text: 'text-green-400', bar: 'bg-green-400', label: 'Bom' },
  mid: { text: 'text-yellow-400', bar: 'bg-yellow-400', label: 'Regular' },
  bad: { text: 'text-red-400', bar: 'bg-red-400', label: 'Lento' },
};

/** Mede esta página no navegador do visitante, ao vivo (PerformanceObserver). Nada é inventado. */
const PerformanceLive = () => {
  const [m, setM] = useState({});

  useEffect(() => {
    const set = (patch) => setM((prev) => ({ ...prev, ...patch }));
    const observers = [];
    const observe = (type, cb, opts = {}) => {
      try {
        const po = new PerformanceObserver((list) => cb(list.getEntries()));
        po.observe({ type, buffered: true, ...opts });
        observers.push(po);
      } catch { /* navegador sem suporte: a métrica fica como "—" */ }
    };

    const nav = performance.getEntriesByType('navigation')[0];
    if (nav) set({ ttfb: nav.responseStart / 1000 });

    observe('paint', (entries) => {
      const fcp = entries.find((e) => e.name === 'first-contentful-paint');
      if (fcp) set({ fcp: fcp.startTime / 1000 });
    });
    // como no web-vitals: o LCP para de ser atualizado na primeira interação do usuário
    let lcpFinal = false;
    const finalizeLcp = () => { lcpFinal = true; };
    const inputEvents = ['keydown', 'pointerdown'];
    inputEvents.forEach((ev) => window.addEventListener(ev, finalizeLcp, { once: true, capture: true }));
    observe('largest-contentful-paint', (entries) => {
      const last = entries[entries.length - 1];
      if (last && !lcpFinal) set({ lcp: last.startTime / 1000 });
    });

    let cls = 0;
    observe('layout-shift', (entries) => {
      entries.forEach((e) => { if (!e.hadRecentInput) cls += e.value; });
      set({ cls });
    });
    set({ cls: 0 });

    return () => {
      observers.forEach((o) => o.disconnect());
      inputEvents.forEach((ev) => window.removeEventListener(ev, finalizeLcp, { capture: true }));
    };
  }, []);

  // a seção é renderizada desde o início (com "—") para não empurrar o conteúdo quando as métricas chegam

  return (
    <section aria-label="Desempenho desta página" className="py-20 relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}>
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-brand-primary font-bold tracking-widest uppercase text-xs">
              <Gauge size={14} /> Transparência
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Este site, medido agora no seu navegador</h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
              Sem print editado: são métricas reais (Core Web Vitals) coletadas neste instante, no seu aparelho e na sua conexão.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {METRICS.map((x) => {
              const v = m[x.key];
              const c = v === undefined ? null : COLORS[rate(v, x.limits)];
              return (
                <div key={x.key} className="bg-white/5 border border-white/5 rounded-xl p-5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-xs text-gray-400">{x.label}</span>
                    {c && <span className={`text-[10px] uppercase tracking-widest font-bold ${c.text}`}>{c.label}</span>}
                  </div>
                  <div className={`text-3xl font-black ${c ? c.text : 'text-gray-600'}`}>
                    {v === undefined ? '—' : `${v.toFixed(x.digits)}${x.unit}`}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-1">{x.hint}</div>
                  <div className="h-1 rounded-full bg-white/10 mt-4 overflow-hidden">
                    <div className={`h-full ${c ? c.bar : ''}`} style={{ width: v === undefined ? 0 : `${Math.min(100, (v / x.limits[1]) * 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceLive;
