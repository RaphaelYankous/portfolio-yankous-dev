import { describe, expect, it } from 'vitest';
import { CHIPS, runCommand } from './terminal';

describe('runCommand', () => {
  it('ignora entrada vazia', () => {
    expect(runCommand('   ')).toBeNull();
  });

  it('normaliza espaços e maiúsculas', () => {
    expect(runCommand('  HELP ').input).toBe('help');
  });

  it('help lista os comandos', () => {
    const text = runCommand('help').output.map((l) => l.text).join('\n');
    ['sobre', 'skills', 'projetos', 'planos', 'contato', 'orcamento', 'clear'].forEach((c) => expect(text).toContain(c));
  });

  it('todo atalho da interface é um comando válido', () => {
    CHIPS.forEach((c) => expect(runCommand(c).output[0].text).not.toMatch(/não encontrado/));
  });

  it('clear pede para limpar a tela', () => {
    expect(runCommand('clear')).toEqual({ input: 'clear', clear: true });
  });

  it('orcamento devolve o link do WhatsApp sem abrir nada (função pura)', () => {
    expect(runCommand('orcamento').openUrl).toMatch(/^https:\/\/wa\.me\//);
  });

  it('contato traz links clicáveis', () => {
    expect(runCommand('contato').output.every((l) => l.href)).toBe(true);
  });

  it('sudo é negado', () => {
    expect(runCommand('sudo rm -rf /').output[0].text).toMatch(/permissão negada/);
  });

  it('comando desconhecido avisa e sugere help', () => {
    expect(runCommand('xyz').output[0].text).toBe("comando não encontrado: xyz. Digite 'help'.");
  });

  // regressão: COMMANDS['constructor'] apontava para Object e derrubava a página
  it.each(['constructor', 'tostring', '__proto__', 'hasownproperty'])('"%s" não acessa o protótipo de Object', (cmd) => {
    expect(runCommand(cmd).output[0].text).toMatch(/não encontrado/);
  });
});
