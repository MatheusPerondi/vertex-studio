export interface Localized {
  pt: string;
  en: string;
}

export interface ProjectProcessStep {
  title: Localized;
  desc: Localized;
}

export interface Project {
  slug: string;
  name: string;
  /** Short tagline shown on the card/hero. */
  tagline: Localized;
  category: Localized;
  /** Two-color brand theme used to render the project's visual mockups. */
  theme: { from: string; to: string; accent: string };
  objective: Localized;
  problem: Localized;
  solution: Localized;
  result: Localized;
  technologies: string[];
  process: ProjectProcessStep[];
  /** Visual variants for the generated gallery mockups. */
  gallery: Array<'hero' | 'features' | 'pricing' | 'gallery' | 'contact' | 'stats'>;
}

const commonProcess: ProjectProcessStep[] = [
  {
    title: { pt: 'Imersão na marca', en: 'Brand immersion' },
    desc: {
      pt: 'Estudamos o posicionamento, o público e os concorrentes para definir a direção certa.',
      en: 'We studied the positioning, audience and competitors to define the right direction.',
    },
  },
  {
    title: { pt: 'Arquitetura e copy', en: 'Architecture & copy' },
    desc: {
      pt: 'Estruturamos as seções e escrevemos textos focados em conduzir o visitante à ação.',
      en: 'We structured the sections and wrote copy focused on guiding the visitor to action.',
    },
  },
  {
    title: { pt: 'Design de alta conversão', en: 'High-conversion design' },
    desc: {
      pt: 'Criamos uma identidade visual única, com hierarquia clara e chamadas irresistíveis.',
      en: 'We created a unique visual identity with clear hierarchy and irresistible CTAs.',
    },
  },
  {
    title: { pt: 'Desenvolvimento e entrega', en: 'Development & delivery' },
    desc: {
      pt: 'Codamos com performance e SEO, testamos em todos os dispositivos e publicamos.',
      en: 'We coded for performance and SEO, tested on every device and shipped.',
    },
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'lumina-estetica',
    name: 'Lumina Estética',
    tagline: {
      pt: 'Clínica de estética premium com agendamento sem fricção.',
      en: 'Premium aesthetics clinic with frictionless booking.',
    },
    category: { pt: 'Estética & Beleza', en: 'Aesthetics & Beauty' },
    theme: { from: '#f472b6', to: '#a855f7', accent: '#fbcfe8' },
    objective: {
      pt: 'Posicionar a Lumina como referência em estética avançada e aumentar os agendamentos.',
      en: 'Position Lumina as a reference in advanced aesthetics and increase bookings.',
    },
    problem: {
      pt: 'O site antigo era genérico, lento e não transmitia o padrão premium da clínica.',
      en: 'The old site was generic, slow and did not convey the clinic’s premium standard.',
    },
    solution: {
      pt: 'Uma Landing Page elegante com foco em confiança, antes e depois e botão de agendamento fixo.',
      en: 'An elegant Landing Page focused on trust, before-and-after and a sticky booking button.',
    },
    result: {
      pt: 'Uma experiência sofisticada que valoriza o serviço e conduz o visitante direto ao agendamento.',
      en: 'A sophisticated experience that elevates the service and drives visitors straight to booking.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    process: commonProcess,
    gallery: ['hero', 'features', 'gallery', 'contact'],
  },
  {
    slug: 'odonto-prime',
    name: 'Odonto Prime',
    tagline: {
      pt: 'Odontologia moderna que inspira confiança à primeira vista.',
      en: 'Modern dentistry that inspires trust at first glance.',
    },
    category: { pt: 'Odontologia', en: 'Dentistry' },
    theme: { from: '#22d3ee', to: '#3b82f6', accent: '#a5f3fc' },
    objective: {
      pt: 'Atrair novos pacientes e comunicar os diferenciais dos tratamentos.',
      en: 'Attract new patients and communicate the treatment differentials.',
    },
    problem: {
      pt: 'A clínica dependia só de indicações e não tinha presença digital profissional.',
      en: 'The clinic relied only on referrals and had no professional digital presence.',
    },
    solution: {
      pt: 'Site institucional limpo, com seção de tratamentos, equipe e formulário direto para o WhatsApp.',
      en: 'A clean institutional site with treatments, team and a direct-to-WhatsApp form.',
    },
    result: {
      pt: 'Presença digital confiável que transforma buscas no Google em consultas agendadas.',
      en: 'A trustworthy digital presence that turns Google searches into booked appointments.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'SEO'],
    process: commonProcess,
    gallery: ['hero', 'features', 'stats', 'contact'],
  },
  {
    slug: 'atlas-advocacia',
    name: 'Atlas Advocacia',
    tagline: {
      pt: 'Autoridade jurídica traduzida em um site sóbrio e imponente.',
      en: 'Legal authority translated into a sober, commanding website.',
    },
    category: { pt: 'Advocacia', en: 'Law Firm' },
    theme: { from: '#f59e0b', to: '#78350f', accent: '#fde68a' },
    objective: {
      pt: 'Transmitir seriedade e captar clientes de alto valor para o escritório.',
      en: 'Convey seriousness and capture high-value clients for the firm.',
    },
    problem: {
      pt: 'A comunicação era amadora e não refletia a competência dos advogados.',
      en: 'The communication was amateur and did not reflect the lawyers’ competence.',
    },
    solution: {
      pt: 'Design institucional sóbrio, com áreas de atuação, cases e uma copy que inspira confiança.',
      en: 'A sober institutional design with practice areas, cases and trust-building copy.',
    },
    result: {
      pt: 'Uma imagem de autoridade que qualifica os contatos e valoriza os honorários.',
      en: 'An authority image that qualifies leads and justifies the firm’s fees.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'React Helmet'],
    process: commonProcess,
    gallery: ['hero', 'features', 'stats', 'contact'],
  },
  {
    slug: 'solartech-energia',
    name: 'SolarTech Energia',
    tagline: {
      pt: 'Energia solar vendida com clareza, dados e economia.',
      en: 'Solar energy sold with clarity, data and savings.',
    },
    category: { pt: 'Energia Solar', en: 'Solar Energy' },
    theme: { from: '#facc15', to: '#f97316', accent: '#fef08a' },
    objective: {
      pt: 'Gerar leads qualificados de quem quer economizar na conta de luz.',
      en: 'Generate qualified leads from people wanting to cut their energy bill.',
    },
    problem: {
      pt: 'O público não entendia o retorno do investimento em energia solar.',
      en: 'The audience did not understand the return on investing in solar energy.',
    },
    solution: {
      pt: 'Landing Page com simulador de economia, provas visuais e CTA para orçamento gratuito.',
      en: 'A Landing Page with a savings simulator, visual proof and a free-quote CTA.',
    },
    result: {
      pt: 'Uma página que educa e converte, transformando curiosidade em pedidos de orçamento.',
      en: 'A page that educates and converts, turning curiosity into quote requests.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'React Hook Form'],
    process: commonProcess,
    gallery: ['hero', 'stats', 'pricing', 'contact'],
  },
  {
    slug: 'pulse-fitness',
    name: 'Pulse Fitness',
    tagline: {
      pt: 'Academia com energia que já se sente na primeira dobra.',
      en: 'A gym with energy you feel above the fold.',
    },
    category: { pt: 'Academia & Fitness', en: 'Gym & Fitness' },
    theme: { from: '#84cc16', to: '#16a34a', accent: '#bef264' },
    objective: {
      pt: 'Converter visitantes em matrículas com uma oferta clara.',
      en: 'Convert visitors into memberships with a clear offer.',
    },
    problem: {
      pt: 'A concorrência local era forte e a academia não se destacava online.',
      en: 'Local competition was strong and the gym did not stand out online.',
    },
    solution: {
      pt: 'Landing Page energética com planos, modalidades e prova social em destaque.',
      en: 'An energetic Landing Page with plans, classes and social proof up front.',
    },
    result: {
      pt: 'Uma página vibrante que comunica pertencimento e impulsiona novas matrículas.',
      en: 'A vibrant page that communicates belonging and drives new sign-ups.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    process: commonProcess,
    gallery: ['hero', 'pricing', 'stats', 'contact'],
  },
  {
    slug: 'bella-beauty',
    name: 'Bella Beauty',
    tagline: {
      pt: 'Salão de beleza com estética delicada e agendamento fácil.',
      en: 'A beauty salon with a delicate look and easy booking.',
    },
    category: { pt: 'Salão de Beleza', en: 'Beauty Salon' },
    theme: { from: '#fb7185', to: '#e11d48', accent: '#fecdd3' },
    objective: {
      pt: 'Encher a agenda com serviços de maior valor.',
      en: 'Fill the calendar with higher-value services.',
    },
    problem: {
      pt: 'O agendamento por telefone gerava perdas e desorganização.',
      en: 'Phone booking caused lost clients and disorganization.',
    },
    solution: {
      pt: 'Landing Page delicada com galeria de trabalhos e agendamento por WhatsApp.',
      en: 'A delicate Landing Page with a work gallery and WhatsApp booking.',
    },
    result: {
      pt: 'Uma vitrine encantadora que reflete o cuidado do salão e facilita o agendamento.',
      en: 'A charming showcase that reflects the salon’s care and eases booking.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    process: commonProcess,
    gallery: ['hero', 'gallery', 'features', 'contact'],
  },
  {
    slug: 'prime-engenharia',
    name: 'Prime Engenharia',
    tagline: {
      pt: 'Engenharia sólida com um portfólio que impressiona.',
      en: 'Solid engineering with a portfolio that impresses.',
    },
    category: { pt: 'Engenharia & Construção', en: 'Engineering & Construction' },
    theme: { from: '#38bdf8', to: '#0f172a', accent: '#7dd3fc' },
    objective: {
      pt: 'Apresentar obras e conquistar contratos maiores.',
      en: 'Showcase projects and win larger contracts.',
    },
    problem: {
      pt: 'Os grandes projetos não eram mostrados de forma profissional.',
      en: 'Major projects were not showcased professionally.',
    },
    solution: {
      pt: 'Site institucional robusto com portfólio de obras, números e diferenciais técnicos.',
      en: 'A robust institutional site with a project portfolio, numbers and technical differentials.',
    },
    result: {
      pt: 'Uma imagem de solidez que gera confiança para contratos de maior porte.',
      en: 'An image of solidity that builds trust for higher-value contracts.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'SEO'],
    process: commonProcess,
    gallery: ['hero', 'stats', 'gallery', 'contact'],
  },
  {
    slug: 'vision-consultoria',
    name: 'Vision Consultoria',
    tagline: {
      pt: 'Consultoria de negócios com posicionamento de alto nível.',
      en: 'Business consulting with high-end positioning.',
    },
    category: { pt: 'Consultoria', en: 'Consulting' },
    theme: { from: '#60a5fa', to: '#4f46e5', accent: '#bfdbfe' },
    objective: {
      pt: 'Atrair empresas que buscam crescimento estruturado.',
      en: 'Attract companies seeking structured growth.',
    },
    problem: {
      pt: 'A proposta de valor era complexa e difícil de comunicar.',
      en: 'The value proposition was complex and hard to communicate.',
    },
    solution: {
      pt: 'Landing Page clara com metodologia em etapas, resultados e CTA de diagnóstico.',
      en: 'A clear Landing Page with a step-by-step methodology, results and a diagnosis CTA.',
    },
    result: {
      pt: 'Uma narrativa que simplifica o complexo e gera pedidos de diagnóstico.',
      en: 'A narrative that simplifies the complex and generates diagnosis requests.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    process: commonProcess,
    gallery: ['hero', 'features', 'stats', 'contact'],
  },
  {
    slug: 'urban-arquitetura',
    name: 'Urban Arquitetura',
    tagline: {
      pt: 'Arquitetura autoral com um portfólio visualmente marcante.',
      en: 'Signature architecture with a visually striking portfolio.',
    },
    category: { pt: 'Arquitetura', en: 'Architecture' },
    theme: { from: '#a3a3a3', to: '#171717', accent: '#e5e5e5' },
    objective: {
      pt: 'Valorizar o portfólio e atrair projetos de alto padrão.',
      en: 'Elevate the portfolio and attract high-end projects.',
    },
    problem: {
      pt: 'As imagens incríveis se perdiam em um layout comum.',
      en: 'The incredible imagery was lost in an ordinary layout.',
    },
    solution: {
      pt: 'Site minimalista com foco total nas imagens, tipografia refinada e muito respiro.',
      en: 'A minimalist site with total focus on imagery, refined typography and generous whitespace.',
    },
    result: {
      pt: 'Uma vitrine sofisticada que coloca o trabalho no centro das atenções.',
      en: 'A sophisticated showcase that puts the work center stage.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    process: commonProcess,
    gallery: ['hero', 'gallery', 'features', 'contact'],
  },
  {
    slug: 'elite-imoveis',
    name: 'Elite Imóveis',
    tagline: {
      pt: 'Imobiliária de alto padrão com captação de leads inteligente.',
      en: 'High-end real estate with smart lead capture.',
    },
    category: { pt: 'Imobiliária', en: 'Real Estate' },
    theme: { from: '#34d399', to: '#0f766e', accent: '#a7f3d0' },
    objective: {
      pt: 'Gerar leads qualificados para imóveis de alto valor.',
      en: 'Generate qualified leads for high-value properties.',
    },
    problem: {
      pt: 'Os imóveis premium eram anunciados sem o devido destaque.',
      en: 'Premium properties were listed without proper prominence.',
    },
    solution: {
      pt: 'Landing Page luxuosa com destaques de imóveis, tour visual e formulário de interesse.',
      en: 'A luxurious Landing Page with featured properties, a visual tour and an interest form.',
    },
    result: {
      pt: 'Uma apresentação premium que atrai compradores certos e qualifica o contato.',
      en: 'A premium presentation that attracts the right buyers and qualifies the lead.',
    },
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'React Hook Form'],
    process: commonProcess,
    gallery: ['hero', 'gallery', 'pricing', 'contact'],
  },
];

/** Build an optimized Unsplash CDN URL. */
export function unsplash(id: string, w = 900, h?: number): string {
  const size = h ? `&w=${w}&h=${h}` : `&w=${w}`;
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80${size}`;
}

/** Verified, topical photos per project (hero + gallery). */
export const PROJECT_IMAGES: Record<string, { hero: string; gallery: string[] }> = {
  'lumina-estetica': {
    hero: 'photo-1570172619644-dfd03ed5d881',
    gallery: ['photo-1616394584738-fc6e612e71b9', 'photo-1512290923902-8a9f81dc236c', 'photo-1487412947147-5cebf100ffc2'],
  },
  'odonto-prime': {
    hero: 'photo-1588776814546-1ffcf47267a5',
    gallery: ['photo-1629909613654-28e377c37b09', 'photo-1512290923902-8a9f81dc236c'],
  },
  'atlas-advocacia': {
    hero: 'photo-1589829545856-d10d557cf95f',
    gallery: ['photo-1521737604893-d14cc237f11d', 'photo-1450101499163-c8848c66ca85', 'photo-1497366216548-37526070297c'],
  },
  'solartech-energia': {
    hero: 'photo-1509391366360-2e959784a276',
    gallery: ['photo-1605980776566-0486c3ac7617', 'photo-1454165804606-c3d57bc86b40'],
  },
  'pulse-fitness': {
    hero: 'photo-1534438327276-14e5300c3a48',
    gallery: ['photo-1571019614242-c5c5dee9f50b', 'photo-1454165804606-c3d57bc86b40'],
  },
  'bella-beauty': {
    hero: 'photo-1560066984-138dadb4c035',
    gallery: ['photo-1522337660859-02fbefca4702', 'photo-1552693673-1bf958298935'],
  },
  'prime-engenharia': {
    hero: 'photo-1541888946425-d81bb19240f5',
    gallery: ['photo-1503387762-592deb58ef4e', 'photo-1497366216548-37526070297c'],
  },
  'vision-consultoria': {
    hero: 'photo-1600880292089-90a7e086ee0c',
    gallery: ['photo-1552664730-d307ca884978', 'photo-1454165804606-c3d57bc86b40'],
  },
  'urban-arquitetura': {
    hero: 'photo-1600585154340-be6161a56a0c',
    gallery: ['photo-1487958449943-2429e8be8625', 'photo-1503387762-592deb58ef4e'],
  },
  'elite-imoveis': {
    hero: 'photo-1560518883-ce09059eeffa',
    gallery: ['photo-1600596542815-ffad4c1539a9', 'photo-1600585154340-be6161a56a0c'],
  },
};

export function getProjectImages(slug: string) {
  return PROJECT_IMAGES[slug] ?? { hero: '', gallery: [] };
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
