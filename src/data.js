export const WHATSAPP_NUMBER = '5531993790633';
export const GITHUB_URL = 'https://github.com/RaphaelYankous';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/raphael-yankous-machado-clemente-7bb750191/';

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const navItems = [
  { label: 'Soluções', id: 'solucoes' },
  { label: 'Projetos', id: 'projetos' },
  { label: 'Processo', id: 'processo' },
  { label: 'Planos', id: 'planos' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contato', id: 'contato' },
];

export const typewriterStrings = [
  'Sistemas que geram resultado.',
  'Sites que vendem 24h por dia.',
  'Performance que o Google ama.',
  'Design que ninguém esquece.',
];

// Só fatos verificáveis: nada de números inventados.
export const stats = [
  { text: 'Multissetor', label: 'Engenharia, educação e finanças' },
  { value: 3, suffix: '', label: 'Planos sob medida' },
  { value: 100, suffix: '%', label: 'Mobile-first' },
  { value: 1, suffix: ' mês', label: 'Suporte grátis no PRO' },
];

export const stack = [
  'React', 'Next.js', 'Node.js', 'Tailwind', 'TypeScript', 'Vite',
  'Framer Motion', 'PostgreSQL', 'Git', 'Vercel', 'SEO Técnico', 'Figma',
];

export const projects = [
  {
    title: 'Eng. Matheus Ribeiro',
    category: 'Engenharia Civil',
    stack: 'React + BIM',
    desc: 'Portfolio corporativo com foco em infraestrutura e grandes obras.',
    link: 'https://eng-matheusribeiro.vercel.app',
    image: '/projeto1.jpg',
    video: '/projeto1',
  },
  {
    title: 'Luísa Química',
    category: 'Educação',
    stack: 'Gamificação + Motion',
    desc: 'Plataforma interativa para pré-vestibular com alta retenção.',
    link: 'https://luisa-quimica.vercel.app',
    image: '/projeto2.jpg',
    video: '/projeto2',
  },
  {
    title: 'RDP Engenharia',
    category: 'Industrial',
    stack: 'Institucional B2B',
    desc: 'Site focado em captação de orçamentos e credibilidade técnica.',
    link: 'https://rdpengenharia.vercel.app',
    image: '/projeto3.jpg',
    video: '/projeto3',
  },
  {
    title: 'Mattheus Tubertini',
    category: 'Finanças',
    stack: 'High Performance',
    desc: 'Landing page de alta conversão para consultoria de investimentos.',
    link: 'https://site-mattheus.vercel.app',
    image: '/projeto4.jpg',
    video: '/projeto4',
  },
];

export const process = [
  { step: '01', title: 'Briefing', desc: 'Conversa rápida pelo WhatsApp para entender seu negócio, público e objetivo.' },
  { step: '02', title: 'Design', desc: 'Protótipo visual do site para você aprovar antes de qualquer linha de código.' },
  { step: '03', title: 'Desenvolvimento', desc: 'Código limpo, responsivo e otimizado, com acompanhamento durante a construção.' },
  { step: '04', title: 'Lançamento', desc: 'Deploy, domínio, SEO e suporte pós-entrega para tudo rodar perfeito.' },
];

export const plans = [
  {
    name: 'START',
    price: '1.200',
    desc: 'O essencial para colocar seu negócio online com rapidez e qualidade.',
    features: ['Landing Page Padrão', 'Design Responsivo (Mobile)', 'Botão de WhatsApp', 'Hospedagem Inclusa (1º ano)', '1 Rodada de Revisão'],
    highlight: false,
  },
  {
    name: 'PRO',
    price: '1.900',
    desc: 'Foco total em autoridade e conversão, para quem quer transmitir confiança e receber mais contatos.',
    includes: 'START',
    features: ['Design Exclusivo & Premium', 'Botão Flutuante (Alta Conversão)', 'Integração Maps & Social', '1 Mês de Suporte Grátis', '2 Rodadas de Revisão'],
    highlight: true,
  },
  {
    name: 'AUTHORITY',
    price: '2.800',
    desc: 'Para quem quer dominar o nicho com tecnologia de ponta.',
    includes: 'PRO',
    features: ['SEO Técnico (meta tags, schema, sitemap)', 'Página Extra (ex.: Sobre ou Serviços)', 'Animações Premium', 'Configuração de E-mail Pro', '3 Rodadas de Revisão'],
    highlight: false,
  },
];

export const faqs = [
  { q: 'Qual o prazo de entrega?', a: 'Depende do plano e do tamanho do projeto. O prazo exato é combinado no briefing, antes de qualquer pagamento.' },
  { q: 'Como funciona o pagamento?', a: '50% na aprovação da proposta e 50% na entrega. Forma de pagamento e eventual parcelamento são combinados no briefing, tudo por escrito.' },
  { q: 'O site vai funcionar bem no celular?', a: 'Sim. Todo projeto é desenvolvido mobile-first e testado em diferentes tamanhos de tela.' },
  { q: 'Preciso ter domínio e hospedagem?', a: 'Não. Registro o domínio no seu nome (CPF ou CNPJ) e configuro a hospedagem, que vem inclusa no 1º ano em todos os planos. A partir do 2º ano, a manutenção é opcional: a partir de R$ 49/mês, com hospedagem, renovação do domínio, SSL, monitoramento e até 2 pequenas alterações por mês. Se preferir, transfiro tudo para você sem custo.' },
  { q: 'Posso pedir alterações depois?', a: 'Sim. Cada plano tem rodadas de revisão (1, 2 ou 3), que cobrem ajustes de texto, cor, imagem e ordem das seções dentro do layout aprovado. Mudar o layout ou incluir uma seção nova é orçado à parte. Depois do lançamento, as alterações entram na manutenção.' },
  { q: 'O site fica no meu nome?', a: 'Sim. O domínio é registrado no seu nome desde o início e, após a quitação, o site é seu: entrego o código quando você quiser.' },
];
