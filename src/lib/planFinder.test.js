import { describe, expect, it } from 'vitest';
import { buildMessage, questions, recommend } from './planFinder';

// monta respostas a partir dos pesos [goal, seo, design]
const answer = (goal, seo, design) => {
  const weights = { goal, seo, design };
  return Object.fromEntries(
    questions.map((q) => [q.id, q.options.find((o) => o.weight === weights[q.id])]),
  );
};

describe('recommend', () => {
  it('recomenda START para quem só quer estar online', () => {
    expect(recommend(answer(0, 0, 0)).name).toBe('START');
    expect(recommend(answer(1, 0, 0)).name).toBe('START'); // 1 ponto
  });

  it('recomenda PRO para respostas intermediárias', () => {
    // regressão: 2 pontos (média 0,666…) caía no START pela comparação com 0,67
    expect(recommend(answer(1, 1, 0)).name).toBe('PRO');
    expect(recommend(answer(1, 1, 1)).name).toBe('PRO');
    expect(recommend(answer(2, 1, 1)).name).toBe('PRO'); // 4 pontos
  });

  it('recomenda AUTHORITY quando a pontuação é alta', () => {
    expect(recommend(answer(2, 1, 2)).name).toBe('AUTHORITY'); // 5 pontos
  });

  it('SEO essencial sempre leva ao AUTHORITY, o único plano com SEO técnico', () => {
    expect(recommend(answer(0, 2, 0)).name).toBe('AUTHORITY');
  });
});

describe('buildMessage', () => {
  it('inclui o plano, o preço e cada resposta', () => {
    const answers = answer(1, 1, 1);
    const plan = recommend(answers);
    const msg = buildMessage(plan, answers);
    expect(msg).toContain(`plano recomendado foi o PRO (R$ ${plan.price})`);
    questions.forEach((q) => expect(msg).toContain(answers[q.id].label));
    expect(msg.split('\n')).toHaveLength(questions.length + 2);
  });
});
