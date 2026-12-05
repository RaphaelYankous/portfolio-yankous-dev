import { describe, expect, it } from 'vitest';
import { WHATSAPP_NUMBER, navItems, plans, projects, whatsappLink } from './data';

describe('whatsappLink', () => {
  it('sem texto gera só o link do número', () => {
    expect(whatsappLink()).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
  });

  it('codifica acentos, espaços e quebras de linha', () => {
    const url = new URL(whatsappLink('Olá! Orçamento\nlinha 2 & mais'));
    expect(url.searchParams.get('text')).toBe('Olá! Orçamento\nlinha 2 & mais');
    expect(url.search).not.toMatch(/[ \n]/);
  });
});

describe('dados do site', () => {
  it('ids de navegação são únicos', () => {
    const ids = navItems.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('exatamente um plano em destaque', () => {
    expect(plans.filter((p) => p.highlight)).toHaveLength(1);
  });

  it('cada plano acima do START inclui o plano anterior', () => {
    expect(plans[0].includes).toBeUndefined();
    plans.slice(1).forEach((p, i) => expect(p.includes).toBe(plans[i].name));
  });

  it('todo projeto tem link https e capa', () => {
    projects.forEach((p) => {
      expect(p.link).toMatch(/^https:\/\//);
      expect(p.image).toMatch(/^\/.+\.(jpg|png|webp)$/);
    });
  });
});
