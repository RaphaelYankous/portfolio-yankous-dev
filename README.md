# Raphael Yankous · Portfólio (Yankous Dev Web)

[![CI](https://github.com/RaphaelYankous/portfolio-yankous-dev/actions/workflows/ci.yml/badge.svg)](https://github.com/RaphaelYankous/portfolio-yankous-dev/actions/workflows/ci.yml)
[![Licença: MIT (código)](https://img.shields.io/badge/licen%C3%A7a-MIT%20(c%C3%B3digo)-blue.svg)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)

Site pessoal e comercial onde apresento meus projetos para clientes e os serviços que ofereço. É uma landing page em React, sem backend: todo contato vai direto para o WhatsApp.

🌐 **No ar:** https://www.yankousdevweb.com.br/

<img width="100%" alt="Seção inicial do portfólio: headline com efeito de digitação, card de código e fundo escuro com detalhes em ciano e roxo" src="docs/preview.png" />

## O que tem no site

- **Projetos de clientes** (engenharia, educação, indústria, finanças), com vídeo de preview no hover e link para o site publicado.
- **Fundo em WebGL** com um shader de fragmento próprio (fBm com domain warping) que reage ao mouse.
- **Quiz "Qual plano é ideal?"**: 3 perguntas recomendam um plano e já abrem a conversa no WhatsApp com as respostas.
- **Terminal interativo**: o visitante navega pelo portfólio digitando comandos (`help`, `projetos`, `planos`…).
- **Paleta de comandos (Ctrl+K)** para ir a qualquer seção ou abrir contatos.
- **Desempenho ao vivo**: FCP, LCP, CLS e TTFB medidos no navegador do próprio visitante.

## Stack

| Camada | Escolha |
| --- | --- |
| UI | React 19 + Vite 7 |
| Estilo | Tailwind CSS 3 (tema e cores da marca em `tailwind.config.cjs`) |
| Animação | Framer Motion, Lenis (rolagem suave), WebGL puro para o fundo |
| Qualidade | ESLint 9 (com regras do React Compiler), Vitest, GitHub Actions |
| Deploy | Vercel (headers de segurança e cache em `vercel.json`) |

## Decisões técnicas

**Performance**
- O shader WebGL fica fora do bundle inicial (`React.lazy`) e só é carregado quando o navegador fica ocioso (`requestIdleCallback`). Ele roda em meia resolução e **pausa** quando sai da tela ou a aba fica oculta, então não gasta GPU quando ninguém está vendo.
- Os vídeos dos projetos usam `preload="none"`: só baixam no hover (desktop) ou quando o card aparece na tela (celular), com WebM e MP4 como alternativa.
- Os vendors ficam em chunks separados (`react`, `motion`) para aproveitar o cache entre deploys. A separação é feita pelo caminho do pacote, para não colocar o `lucide-react` no chunk do React por engano.
- O efeito de digitação do título **não causa layout shift**: a frase inteira é renderizada desde o início e a parte ainda não digitada fica invisível. Um grid reserva a altura da frase mais longa.

**SEO**
- O `index.html` já traz um conteúdo estático (nome, descrição, links) que buscadores e prévias de redes sociais leem antes do JavaScript. O React substitui esse conteúdo ao carregar.
- JSON-LD (`Person`, `WebSite`, `ProfessionalService`), Open Graph 1200×630, canonical, sitemap e robots.

**Segurança**
- Content-Security-Policy restritiva (`script-src 'self'`, sem scripts de terceiros), HSTS, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`. A CSP foi validada servindo o build com os mesmos headers e conferindo que o console não mostra nenhuma violação.

**Acessibilidade**
- Respeita `prefers-reduced-motion`: desliga a rolagem suave, o shader, o brilho que segue o cursor e o efeito de digitação (a frase aparece parada).
- Os textos animados (digitação e títulos que se "decodificam") têm uma cópia estável em `sr-only`, e a animação fica com `aria-hidden`. Assim o leitor de tela lê o texto real, não os caracteres aleatórios.
- A paleta de comandos segue o padrão ARIA *combobox + listbox* (`aria-activedescendant`) e devolve o foco ao elemento anterior quando fecha. O menu mobile fecha com Esc.

## Testes

A lógica que não depende de interface fica em `src/lib/`, como funções puras, e é testada com Vitest:

- `planFinder`: as regras de recomendação do quiz, incluindo os casos de fronteira entre os planos.
- `terminal`: o interpretador de comandos, incluindo um teste de regressão para nomes como `constructor`, que antes acessavam o protótipo de `Object` e derrubavam a página.
- `data`: a montagem dos links do WhatsApp (acentos e quebras de linha) e a consistência dos dados do site.

O CI roda lint, testes e build em cada push e pull request.

## Estrutura

```
├── .github/workflows/   # CI: lint → test → build
├── docs/                # imagens do README (não vão para o deploy)
├── public/              # capas e vídeos dos projetos, ícones, Open Graph, sitemap, robots
├── src/
│   ├── components/      # seções e efeitos (Hero, Sections, PlanFinder, TerminalSection, ShaderBackground…)
│   ├── lib/             # lógica pura e testada (quiz, terminal)
│   ├── data.js          # conteúdo: projetos, planos, FAQ, contatos
│   ├── utils.js         # rolagem e preferência de movimento reduzido
│   └── main.jsx         # ponto de entrada
├── index.html           # SEO, JSON-LD e conteúdo estático antes do JS
└── vercel.json          # redirect para www, headers de segurança, cache
```

## Rodando localmente

Requer Node 22 ou mais recente (há um `.nvmrc`).

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm test          # testes (Vitest)
npm run lint      # ESLint
npm run build     # build de produção em dist/
npm run check     # lint + testes + build (o mesmo que o CI)
```

## Licença

O **código** está sob a licença [MIT](LICENSE). Os **textos, a marca, a foto e as imagens e vídeos dos projetos de clientes** não estão incluídos e têm todos os direitos reservados.
