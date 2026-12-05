# 💻 Raphael Yankous - Portfólio (Yankous Dev Web)

Este repositório contém o código-fonte do meu portfólio profissional (**Yankous Dev Web**), desenvolvido para apresentar soluções de engenharia de software de alta performance.

O projeto é uma **Landing Page** com estética "Ultra Tech" (Cyberpunk/Neon), projetada para transmitir autoridade técnica, atrair clientes B2B e exibir cases de sucesso com interatividade avançada.

🌐 **Site no ar:** https://www.yankousdevweb.com.br/

<img width="100%" alt="Preview do Portfólio" src="public/pagina.jpg" />

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando uma stack moderna focada em performance e experiência do usuário:

* **[React](https://react.dev/)**: Biblioteca JavaScript para construção de interfaces reativas.
* **[Vite](https://vitejs.dev/)**: Build tool de última geração para desenvolvimento ágil.
* **[Tailwind CSS](https://tailwindcss.com/)**: Framework utility-first para estilização responsiva e tema Dark Mode.
* **[Framer Motion](https://www.framer.com/motion/)**: Biblioteca para animações de entrada, scroll e micro-interações.
* **[Lenis](https://lenis.darkroom.engineering/)**: Rolagem suave com inércia (desligada para quem prefere menos movimento).
* **WebGL (shader próprio)**: Fundo fluido em ciano/roxo que reage ao mouse, sem bibliotecas extras.
* **[Lucide React](https://lucide.dev/)**: Conjunto de ícones vetoriais modernos e consistentes.

## ✨ Destaques do Projeto

* **Identidade Visual Tech**: Paleta de cores Neon (`brand-primary: #00f2ff`, `brand-secondary: #bd00ff`) sobre fundo Dark profundo, reforçando a inovação.
* **Experiência Interativa (Hover)**: Cards de projetos que revelam **vídeos de preview** (WebM/MP4, carregados sob demanda) ao passar o mouse, simulando o uso real das aplicações.
* **Elemento 3D (Hero)**: Card flutuante com código (`profile.tsx`) na seção inicial, destacando a expertise em desenvolvimento.
* **Fundo Dinâmico**: Shader WebGL carregado sob demanda, que reage ao mouse sem atrasar o primeiro carregamento.
* **Paleta de Comandos (Ctrl+K)**: Navegação rápida entre seções e atalhos para WhatsApp, GitHub e LinkedIn.
* **Seções Estratégicas**:
    * **Hero**: Headline de autoridade com Call-to-Action (CTA) claro para orçamento.
    * **Soluções**: Grid de serviços (Design, Responsividade, Performance).
    * **Case Studies**: Galeria de projetos recentes (Engenharia, Educação, Indústria, Finanças) com links para os sites publicados.
    * **Processo**: As 4 etapas do briefing ao deploy.
    * **Desempenho ao vivo**: Core Web Vitals (FCP, LCP, CLS, TTFB) medidos no navegador do visitante.
    * **Qual plano é ideal?**: Quiz de 3 perguntas que recomenda um plano e já abre a conversa no WhatsApp.
    * **Planos e FAQ**: Pacotes START, PRO e AUTHORITY e perguntas frequentes.
    * **Terminal interativo**: O visitante explora o portfólio digitando comandos (`help`, `projetos`, `planos`...).
    * **Contato**: Formulário que envia a mensagem direto pelo WhatsApp, mais links para GitHub e LinkedIn.

## 📂 Estrutura do Projeto

```bash
├── public/              # Arquivos estáticos (capas e vídeos dos projetos, ícones, Open Graph, sitemap, robots)
├── src/
│   ├── components/      # Seções e efeitos (Hero, Navbar, Sections, PlanFinder, TerminalSection, ShaderBackground...)
│   ├── App.jsx          # Monta a página juntando as seções
│   ├── data.js          # Textos e dados: projetos, planos, FAQ, contatos
│   ├── utils.js         # Rolagem suave e preferência de movimento reduzido
│   ├── index.css        # Configurações globais do Tailwind e Fontes
│   └── main.jsx         # Ponto de entrada da aplicação React
├── index.html           # HTML base com SEO e Meta Tags
├── tailwind.config.cjs  # Configuração de Cores da Marca (Brand Colors)
├── vite.config.js       # Configuração do Vite
└── package.json         # Dependências e scripts
```

## ⚙️ Por trás dos panos

* **SEO**: title/description focados em "Yankous", dados estruturados JSON-LD (Person, WebSite, ProfessionalService), Open Graph 1200x630, canonical, sitemap e robots.
* **Performance**: shader via `lazy` + `requestIdleCallback`, vídeos só baixam no hover, chunks de vendor separados, imagens `lazy`.
* **Deploy (Vercel)**: `vercel.json` com redirect para `www`, headers de segurança e cache imutável em `/assets`.
* **Acessibilidade**: `prefers-reduced-motion`, foco visível, `aria-*`, h1 estável para leitores de tela.

## ▶️ Rodando

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (dist/)
npm run lint
```
