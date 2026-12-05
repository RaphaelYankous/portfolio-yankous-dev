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
  whoami: () => [t('visitante (talvez um futuro cliente?)')],
  ls: () => [t('sobre  skills  projetos  planos  contato')],
};

export const CHIPS = ['help', 'sobre', 'skills', 'projetos', 'planos', 'contato'];
export const BOOT = [
  t('Bem-vindo ao terminal de Raphael Yankous.'),
  t("Digite 'help' para ver os comandos, ou toque em um atalho abaixo."),
];

/**
 * Interpreta um comando digitado. Função pura: não mexe no DOM nem abre janelas.
 * @returns {null | { input: string, clear?: true, output?: {text, href?}[], openUrl?: string }}
 */
export function runCommand(raw) {
  const input = raw.trim().toLowerCase();
  if (!input) return null;
  if (input === 'clear') return { input, clear: true };
  if (input === 'orcamento' || input === 'orçamento') {
    return {
      input,
      output: [t('Abrindo o WhatsApp… 🚀')],
      openUrl: whatsappLink('Olá! Vim pelo terminal do seu site e quero um orçamento.'),
    };
  }
  // hasOwnProperty: sem isso, "constructor" ou "tostring" acessariam o protótipo de Object
  if (Object.prototype.hasOwnProperty.call(COMMANDS, input)) return { input, output: COMMANDS[input]() };
  if (input.startsWith('sudo')) return { input, output: [t('Boa tentativa 😏 permissão negada.')] };
  return { input, output: [t(`comando não encontrado: ${input}. Digite 'help'.`)] };
}
