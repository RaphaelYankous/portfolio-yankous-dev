import { plans } from '../data';

// Cada resposta tem um "peso" 0..2 que aponta para START, PRO ou AUTHORITY
export const questions = [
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

/** Recebe { [questionId]: { weight } } e devolve o plano recomendado. */
export function recommend(answers) {
  // SEO técnico só existe no AUTHORITY: se é essencial, a escolha já está feita
  if (answers.seo?.weight === 2) return plans[2];
  // soma inteira dos pesos (0..6): evita erro de arredondamento de média (2/3 = 0,666… < 0,67)
  const score = Object.values(answers).reduce((sum, a) => sum + a.weight, 0);
  if (score <= 1) return plans[0]; // START
  if (score <= 4) return plans[1]; // PRO
  return plans[2]; // AUTHORITY
}

/** Mensagem pronta para o WhatsApp com o resultado do quiz. */
export function buildMessage(plan, answers) {
  return [
    `Olá! Usei o quiz do seu site e o plano recomendado foi o ${plan.name} (R$ ${plan.price}).`,
    ...questions.map((q) => `• ${q.title} ${answers[q.id].label}`),
    'Podemos conversar?',
  ].join('\n');
}
