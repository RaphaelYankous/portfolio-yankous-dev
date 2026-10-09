import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MessageCircle, RotateCcw, CheckCircle2 } from 'lucide-react';
import { plans, whatsappLink } from '../data';

// Cada resposta tem um "peso" 0..2 que aponta para START, PRO ou AUTHORITY
const questions = [
  {
    id: 'goal',
    title: 'Qual é o principal objetivo do site?',
    options: [
      { label: 'Apresentar meu negócio na internet', weight: 0 },
      { label: 'Captar clientes e gerar contatos', weight: 1 },
      { label: 'Dominar o nicho e ser achado no Google', weight: 2 },
    ],
  },
  {
    id: 'seo',
    title: 'Quanto você precisa aparecer no Google?',
    options: [
      { label: 'Só preciso estar online', weight: 0 },
      { label: 'É importante, mas não é tudo', weight: 1 },
      { label: 'É essencial: quero SEO técnico avançado', weight: 2 },
    ],
  },
  {
    id: 'design',
    title: 'Que nível de design você espera?',
    options: [
      { label: 'Limpo, direto e profissional', weight: 0 },
      { label: 'Exclusivo, que passe autoridade', weight: 1 },
      { label: 'Premium, com animações e página extra', weight: 2 },
    ],
  },
];

function recommend(answers) {
  // SEO técnico só existe no AUTHORITY: se é essencial, a escolha já está feita
  if (answers.seo?.weight === 2) return plans[2];
  const avg = Object.values(answers).reduce((sum, a) => sum + a.weight, 0) / questions.length;
  if (avg < 0.67) return plans[0];
  if (avg < 1.5) return plans[1];
  return plans[2];
}

const PlanFinder = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const done = step >= questions.length;
  const plan = done ? recommend(answers) : null;

  const choose = (q, option) => {
    setAnswers((a) => ({ ...a, [q.id]: { ...option, question: q.title } }));
    setStep((s) => s + 1);
  };
  const reset = () => { setAnswers({}); setStep(0); };

  const message = plan
    ? [
        `Olá! Usei o quiz do seu site e o plano recomendado foi o ${plan.name} (R$ ${plan.price}).`,
        ...questions.map((q) => `• ${q.title} ${answers[q.id].label}`),
        'Podemos conversar?',
      ].join('\n')
    : '';

  return (
    <section id="plano-ideal" className="py-24 border-t border-white/5 bg-[#080808] relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-10">
          <span className="text-brand-primary font-bold tracking-widest uppercase text-xs">Em 30 segundos</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Qual plano é ideal pra você?</h2>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 md:p-8 min-h-[22rem] flex flex-col">
          {!done && (
            <div className="flex items-center gap-3 mb-6" aria-label={`Pergunta ${step + 1} de ${questions.length}`}>
              {questions.map((q, i) => (
                <div key={q.id} className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                    initial={false}
                    animate={{ width: i < step ? '100%' : i === step ? '35%' : '0%' }}
                  />
                </div>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col"
              >
                <h3 className="text-xl font-bold text-white mb-5">{questions[step].title}</h3>
                <div className="space-y-3">
                  {questions[step].options.map((o) => (
                    <button
                      key={o.label}
                      onClick={() => choose(questions[step], o)}
                      className="w-full text-left px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-gray-200 text-sm hover:border-brand-primary hover:bg-brand-primary/10 hover:text-white transition-all"
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button onClick={() => setStep((s) => s - 1)} className="mt-6 self-start inline-flex items-center gap-2 text-xs text-gray-500 hover:text-brand-primary transition-colors">
                    <ArrowLeft size={14} /> Voltar
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col"
              >
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Recomendado para você</p>
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">{plan.name}</h3>
                  <p className="text-white font-bold">R$ {plan.price},00</p>
                </div>
                <p className="text-gray-400 text-sm mb-5">{plan.desc}</p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 size={16} className="text-brand-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded bg-brand-primary text-black font-bold text-sm uppercase tracking-widest hover:bg-white transition-colors"
                  >
                    <MessageCircle size={18} /> Falar sobre este plano
                  </a>
                  <button onClick={reset} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-white/10 text-gray-400 text-sm hover:text-white hover:border-white/30 transition-colors">
                    <RotateCcw size={14} /> Refazer
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PlanFinder;
