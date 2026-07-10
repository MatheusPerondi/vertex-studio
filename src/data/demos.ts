/**
 * Demonstrações reais e navegáveis — cada uma é uma landing page completa,
 * com identidade visual própria, renderizada por `DemoLanding` a partir desta
 * config. Servem como prova de qualidade no portfólio ("Ver demonstração ao vivo").
 * São conceituais (negócios fictícios), mas 100% funcionais.
 */

export interface DemoService {
  title: string;
  desc: string;
}

export interface DemoTheme {
  mode: 'light' | 'dark';
  bg: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  headingFont: string;
  bodyFont: string;
  radius: string;
}

export interface DemoImages {
  hero: string;
  about: string;
  gallery: string[];
}

export interface DemoConfig {
  slug: string;
  business: string;
  domain: string;
  theme: DemoTheme;
  images: DemoImages;
  nav: string[];
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  stats: { value: string; label: string }[];
  servicesTitle: string;
  servicesSubtitle: string;
  services: DemoService[];
  aboutTitle: string;
  aboutText: string;
  aboutPoints: string[];
  galleryTitle: string;
  testimonial: { quote: string; author: string; role: string };
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
  footerNote: string;
}

/** Structural layout styles a demo can be rendered in. */
export type LayoutVariant = 'split' | 'overlay' | 'centered' | 'editorial' | 'minimal';

export const LAYOUT_VARIANTS: { id: LayoutVariant; label: string }[] = [
  { id: 'split', label: 'Split' },
  { id: 'overlay', label: 'Overlay' },
  { id: 'centered', label: 'Centralizado' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'minimal', label: 'Minimal' },
];

export const DEMOS: DemoConfig[] = [
  {
    slug: 'lumina-estetica',
    business: 'Lumina Estética',
    domain: 'luminaestetica.com.br',
    theme: {
      mode: 'light',
      bg: '#FBF7F5',
      surface: '#FFFFFF',
      text: '#2A2223',
      muted: '#8A7C7E',
      border: 'rgba(42,34,35,0.10)',
      accent: '#B06A82',
      accentSoft: 'rgba(176,106,130,0.10)',
      accentText: '#FFFFFF',
      headingFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '1.25rem',
    },
    images: {
      hero: 'photo-1570172619644-dfd03ed5d881',
      about: 'photo-1512290923902-8a9f81dc236c',
      gallery: [
        'photo-1616394584738-fc6e612e71b9',
        'photo-1487412947147-5cebf100ffc2',
        'photo-1552693673-1bf958298935',
        'photo-1560066984-138dadb4c035',
        'photo-1522337660859-02fbefca4702',
        'photo-1512290923902-8a9f81dc236c',
      ],
    },
    nav: ['Início', 'Tratamentos', 'Sobre', 'Resultados', 'Contato'],
    hero: {
      eyebrow: 'Clínica de estética avançada',
      title: 'A sua melhor versão começa com o',
      highlight: 'cuidado certo.',
      subtitle:
        'Tratamentos faciais e corporais personalizados, com tecnologia de ponta e uma equipe que entende a sua pele como ninguém.',
      primaryCta: 'Agendar avaliação',
      secondaryCta: 'Ver tratamentos',
    },
    stats: [
      { value: '12+', label: 'anos de experiência' },
      { value: '8.000+', label: 'atendimentos realizados' },
      { value: '4,9', label: 'avaliação média das clientes' },
    ],
    servicesTitle: 'Tratamentos sob medida para você',
    servicesSubtitle:
      'Cada protocolo é definido após uma avaliação individual, respeitando o tempo e os objetivos da sua pele.',
    services: [
      { title: 'Limpeza de Pele Profunda', desc: 'Remoção de impurezas e revitalização com acabamento luminoso e natural.' },
      { title: 'Harmonização Facial', desc: 'Realce dos seus traços com naturalidade, equilíbrio e elegância.' },
      { title: 'Rejuvenescimento', desc: 'Protocolos que estimulam o colágeno e devolvem firmeza à pele.' },
      { title: 'Tratamentos Corporais', desc: 'Modelagem, firmeza e cuidado com o corpo em ambiente acolhedor.' },
      { title: 'Depilação a Laser', desc: 'Tecnologia segura para uma pele lisa e livre de pelos por mais tempo.' },
      { title: 'Skincare Personalizado', desc: 'Rotina de cuidados desenhada para a sua pele e o seu dia a dia.' },
    ],
    aboutTitle: 'Um espaço pensado para o seu bem-estar',
    aboutText:
      'Na Lumina, acreditamos que cuidar da beleza é cuidar da autoestima. Unimos ciência, tecnologia e um atendimento humano para que cada cliente se sinta única — antes, durante e depois de cada sessão.',
    aboutPoints: [
      'Avaliação individual sem compromisso',
      'Equipe especializada e certificada',
      'Equipamentos de última geração',
      'Ambiente higienizado e acolhedor',
    ],
    galleryTitle: 'Nosso espaço',
    testimonial: {
      quote:
        'Me senti acolhida desde o primeiro minuto. Os resultados superaram tudo o que eu esperava e hoje não abro mão da minha rotina na Lumina.',
      author: 'Carolina M.',
      role: 'Cliente desde 2022',
    },
    ctaTitle: 'Pronta para começar?',
    ctaSubtitle: 'Agende sua avaliação e descubra o tratamento ideal para você. As primeiras avaliações do mês são gratuitas.',
    ctaButton: 'Agendar minha avaliação',
    footerNote: 'Estética facial e corporal com tecnologia e cuidado humano.',
  },
  {
    slug: 'atlas-advocacia',
    business: 'Atlas Advocacia',
    domain: 'atlasadvocacia.com.br',
    theme: {
      mode: 'dark',
      bg: '#0E0E10',
      surface: '#17171A',
      text: '#F5F3EF',
      muted: '#9A968E',
      border: 'rgba(245,243,239,0.10)',
      accent: '#C9A24B',
      accentSoft: 'rgba(201,162,75,0.12)',
      accentText: '#0E0E10',
      headingFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.5rem',
    },
    images: {
      hero: 'photo-1589829545856-d10d557cf95f',
      about: 'photo-1521737604893-d14cc237f11d',
      gallery: [
        'photo-1450101499163-c8848c66ca85',
        'photo-1497366216548-37526070297c',
        'photo-1454165804606-c3d57bc86b40',
        'photo-1600880292089-90a7e086ee0c',
        'photo-1552664730-d307ca884978',
        'photo-1521737604893-d14cc237f11d',
      ],
    },
    nav: ['Início', 'Áreas de atuação', 'O escritório', 'Equipe', 'Contato'],
    hero: {
      eyebrow: 'Advocacia empresarial e cível',
      title: 'Segurança jurídica para as suas',
      highlight: 'decisões mais importantes.',
      subtitle:
        'Assessoria estratégica e atuação firme para proteger o seu patrimônio, o seu negócio e os seus direitos. Discrição, técnica e resultado.',
      primaryCta: 'Falar com um advogado',
      secondaryCta: 'Áreas de atuação',
    },
    stats: [
      { value: '20+', label: 'anos de atuação' },
      { value: '1.500+', label: 'casos conduzidos' },
      { value: '92%', label: 'de êxito em acordos' },
    ],
    servicesTitle: 'Áreas de atuação',
    servicesSubtitle:
      'Atuação sólida e especializada nas principais frentes do direito empresarial e cível.',
    services: [
      { title: 'Direito Empresarial', desc: 'Assessoria completa para empresas, contratos e operações societárias.' },
      { title: 'Direito Trabalhista', desc: 'Defesa e consultoria preventiva nas relações de trabalho.' },
      { title: 'Direito Tributário', desc: 'Planejamento e defesa para reduzir riscos e otimizar a carga fiscal.' },
      { title: 'Direito Civil', desc: 'Contratos, responsabilidade civil e resolução de conflitos.' },
      { title: 'Recuperação de Crédito', desc: 'Estratégias eficazes para reaver valores e proteger o caixa.' },
      { title: 'Contencioso Estratégico', desc: 'Condução firme de processos de alta complexidade.' },
    ],
    aboutTitle: 'Um escritório construído sobre confiança',
    aboutText:
      'Há mais de duas décadas, a Atlas Advocacia representa empresas e famílias que buscam mais do que um advogado — buscam um parceiro estratégico. Nossa atuação é pautada pela ética, pela técnica apurada e pelo compromisso com o resultado de cada cliente.',
    aboutPoints: [
      'Atendimento reservado e personalizado',
      'Equipe multidisciplinar especializada',
      'Relatórios claros de cada etapa do processo',
      'Atuação em todo o território nacional',
    ],
    galleryTitle: 'O escritório',
    testimonial: {
      quote:
        'Conduziram um processo delicado da nossa empresa com uma serenidade e competência raras. Sempre soubemos exatamente onde estávamos. Confiança total.',
      author: 'Ricardo A.',
      role: 'Diretor — indústria metalúrgica',
    },
    ctaTitle: 'Precisa de orientação jurídica?',
    ctaSubtitle: 'Agende uma reunião confidencial. Analisamos o seu caso com atenção e traçamos a melhor estratégia.',
    ctaButton: 'Agendar reunião',
    footerNote: 'Advocacia empresarial e cível — técnica, discrição e resultado.',
  },

  {
    slug: 'odonto-prime',
    business: 'Odonto Prime',
    domain: 'odontoprime.com.br',
    theme: {
      mode: 'light',
      bg: '#F4F9FC',
      surface: '#FFFFFF',
      text: '#0F2231',
      muted: '#5B7488',
      border: 'rgba(15,34,49,0.10)',
      accent: '#0EA5E9',
      accentSoft: 'rgba(14,165,233,0.10)',
      accentText: '#FFFFFF',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '1rem',
    },
    images: {
      hero: 'photo-1588776814546-1ffcf47267a5',
      about: 'photo-1629909613654-28e377c37b09',
      gallery: ['photo-1629909613654-28e377c37b09', 'photo-1588776814546-1ffcf47267a5', 'photo-1512290923902-8a9f81dc236c', 'photo-1487412947147-5cebf100ffc2'],
    },
    nav: ['Início', 'Tratamentos', 'A clínica', 'Convênios', 'Contato'],
    hero: {
      eyebrow: 'Odontologia moderna',
      title: 'O sorriso que você sempre quis, com quem',
      highlight: 'entende de você.',
      subtitle:
        'Tratamentos odontológicos completos, sem dor e sem complicação. Tecnologia de ponta e um atendimento que coloca você no centro de tudo.',
      primaryCta: 'Agendar consulta',
      secondaryCta: 'Ver tratamentos',
    },
    stats: [
      { value: '15+', label: 'anos cuidando de sorrisos' },
      { value: '10.000+', label: 'pacientes atendidos' },
      { value: '4,9', label: 'avaliação dos pacientes' },
    ],
    servicesTitle: 'Tratamentos para toda a família',
    servicesSubtitle: 'Do check-up de rotina aos tratamentos mais avançados, tudo em um só lugar.',
    services: [
      { title: 'Implantes Dentários', desc: 'Recupere a mastigação e a confiança com implantes de alta qualidade.' },
      { title: 'Ortodontia', desc: 'Aparelhos convencionais e alinhadores invisíveis para o sorriso ideal.' },
      { title: 'Clareamento Dental', desc: 'Um sorriso mais branco e radiante com segurança e conforto.' },
      { title: 'Lentes de Contato', desc: 'Facetas ultrafinas para transformar o seu sorriso em uma sessão.' },
      { title: 'Odontopediatria', desc: 'Atendimento acolhedor e lúdico para os pequenos sorrisos.' },
      { title: 'Prevenção e Limpeza', desc: 'Cuidado contínuo para manter a sua saúde bucal em dia.' },
    ],
    aboutTitle: 'Uma clínica feita para o seu conforto',
    aboutText:
      'Na Odonto Prime, unimos tecnologia de ponta a um atendimento humano e sem julgamentos. Nosso compromisso é fazer você se sentir tranquilo em cada visita — do agendamento ao resultado final.',
    aboutPoints: ['Consultórios modernos e higienizados', 'Profissionais especializados', 'Parcelamento facilitado', 'Emergências e horários flexíveis'],
    galleryTitle: 'Conheça a clínica',
    testimonial: {
      quote: 'Sempre tive medo de dentista, mas aqui foi diferente. Equipe atenciosa, ambiente tranquilo e um resultado que mudou a minha autoestima.',
      author: 'Bruno T.',
      role: 'Paciente desde 2021',
    },
    ctaTitle: 'Agende a sua consulta',
    ctaSubtitle: 'A primeira avaliação é sem compromisso. Vamos montar juntos o plano ideal para o seu sorriso.',
    ctaButton: 'Marcar avaliação',
    footerNote: 'Odontologia moderna, humana e sem dor.',
  },

  {
    slug: 'solartech-energia',
    business: 'SolarTech Energia',
    domain: 'solartechenergia.com.br',
    theme: {
      mode: 'light',
      bg: '#FBFAF6',
      surface: '#FFFFFF',
      text: '#1B1A15',
      muted: '#6E695C',
      border: 'rgba(27,26,21,0.10)',
      accent: '#F59E0B',
      accentSoft: 'rgba(245,158,11,0.12)',
      accentText: '#1B1A15',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.75rem',
    },
    images: {
      hero: 'photo-1509391366360-2e959784a276',
      about: 'photo-1605980776566-0486c3ac7617',
      gallery: ['photo-1605980776566-0486c3ac7617', 'photo-1509391366360-2e959784a276', 'photo-1454165804606-c3d57bc86b40'],
    },
    nav: ['Início', 'Como funciona', 'Economia', 'Projetos', 'Contato'],
    hero: {
      eyebrow: 'Energia solar para sua casa e empresa',
      title: 'Reduza sua conta de luz em até',
      highlight: '95% com energia solar.',
      subtitle:
        'Gere a sua própria energia, valorize o seu imóvel e proteja o seu bolso da inflação energética. Projeto, instalação e homologação — tudo com a gente.',
      primaryCta: 'Simular economia',
      secondaryCta: 'Como funciona',
    },
    stats: [
      { value: '95%', label: 'de redução na conta' },
      { value: '2.500+', label: 'sistemas instalados' },
      { value: '25 anos', label: 'de garantia dos painéis' },
    ],
    servicesTitle: 'Do projeto à economia real',
    servicesSubtitle: 'Cuidamos de tudo para você começar a economizar sem dor de cabeça.',
    services: [
      { title: 'Energia Residencial', desc: 'Economize na conta de casa e valorize o seu imóvel.' },
      { title: 'Energia Empresarial', desc: 'Reduza custos fixos e aumente a competitividade do negócio.' },
      { title: 'Energia Rural', desc: 'Autonomia energética para propriedades e agronegócio.' },
      { title: 'Projeto e Homologação', desc: 'Dimensionamento técnico e toda a burocracia por nossa conta.' },
      { title: 'Instalação Certificada', desc: 'Equipe própria, materiais premium e instalação segura.' },
      { title: 'Monitoramento', desc: 'Acompanhe a sua geração de energia em tempo real pelo app.' },
    ],
    aboutTitle: 'Energia limpa que se paga',
    aboutText:
      'A SolarTech transforma a luz do sol em economia de verdade. Somos especialistas em energia solar fotovoltaica e acompanhamos você em cada etapa, com transparência total sobre o retorno do seu investimento.',
    aboutPoints: ['Simulação de economia gratuita', 'Financiamento em até 84x', 'Equipe técnica certificada', 'Retorno do investimento em ~4 anos'],
    galleryTitle: 'Projetos instalados',
    testimonial: {
      quote: 'Minha conta caiu de R$ 780 para menos de R$ 90. O sistema se paga sozinho e o atendimento foi impecável do orçamento à instalação.',
      author: 'Marcos R.',
      role: 'Cliente residencial',
    },
    ctaTitle: 'Descubra quanto você pode economizar',
    ctaSubtitle: 'Faça uma simulação gratuita e veja em minutos o tamanho da sua economia com energia solar.',
    ctaButton: 'Simular minha economia',
    footerNote: 'Energia solar para casa, empresa e campo.',
  },

  {
    slug: 'pulse-fitness',
    business: 'Pulse Fitness',
    domain: 'pulsefitness.com.br',
    theme: {
      mode: 'dark',
      bg: '#0B0B0C',
      surface: '#161618',
      text: '#F4F4F5',
      muted: '#A1A1AA',
      border: 'rgba(255,255,255,0.10)',
      accent: '#A3E635',
      accentSoft: 'rgba(163,230,53,0.14)',
      accentText: '#0B0B0C',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.5rem',
    },
    images: {
      hero: 'photo-1534438327276-14e5300c3a48',
      about: 'photo-1571019614242-c5c5dee9f50b',
      gallery: ['photo-1571019614242-c5c5dee9f50b', 'photo-1534438327276-14e5300c3a48'],
    },
    nav: ['Início', 'Modalidades', 'Planos', 'Estrutura', 'Contato'],
    hero: {
      eyebrow: 'Academia & studio de treino',
      title: 'Supere seus limites e construa a sua',
      highlight: 'melhor versão.',
      subtitle:
        'Estrutura completa, professores dedicados e uma energia que contagia. Aqui você não treina sozinho — você faz parte de um time.',
      primaryCta: 'Matricule-se agora',
      secondaryCta: 'Ver planos',
    },
    stats: [
      { value: '3.000+', label: 'alunos ativos' },
      { value: '40+', label: 'aulas por semana' },
      { value: '24h', label: 'de acesso à academia' },
    ],
    servicesTitle: 'Treinos para todos os objetivos',
    servicesSubtitle: 'Do iniciante ao avançado, tem sempre um treino certo pra você.',
    services: [
      { title: 'Musculação', desc: 'Equipamentos de ponta e treinos personalizados para os seus objetivos.' },
      { title: 'Cross Training', desc: 'Treinos funcionais de alta intensidade para resultados rápidos.' },
      { title: 'Aulas Coletivas', desc: 'Spinning, dança, jump e muito mais para treinar com energia.' },
      { title: 'Personal Trainer', desc: 'Acompanhamento individual para acelerar a sua evolução.' },
      { title: 'Avaliação Física', desc: 'Meça a sua evolução com avaliações periódicas completas.' },
      { title: 'Nutrição Esportiva', desc: 'Orientação nutricional para potencializar os seus treinos.' },
    ],
    aboutTitle: 'Mais que uma academia, uma comunidade',
    aboutText:
      'Na Pulse, a gente acredita que treinar é muito mais gostoso em grupo. Criamos um ambiente motivador, com profissionais que se importam de verdade com a sua evolução — do primeiro dia ao seu melhor shape.',
    aboutPoints: ['Estrutura climatizada e moderna', 'Professores presentes o tempo todo', 'Planos flexíveis sem fidelidade', 'App de treino incluso'],
    galleryTitle: 'Nossa estrutura',
    testimonial: {
      quote: 'Já passei por várias academias e nunca me senti tão motivado. A energia é outra, os professores acompanham de perto e os resultados apareceram.',
      author: 'Diego S.',
      role: 'Aluno há 1 ano',
    },
    ctaTitle: 'Bora começar hoje?',
    ctaSubtitle: 'Faça uma aula experimental gratuita e sinta a energia da Pulse por dentro.',
    ctaButton: 'Quero minha aula grátis',
    footerNote: 'Academia e studio de treino de alta energia.',
  },

  {
    slug: 'bella-beauty',
    business: 'Bella Beauty',
    domain: 'bellabeauty.com.br',
    theme: {
      mode: 'light',
      bg: '#FDF6F3',
      surface: '#FFFFFF',
      text: '#3A2A2E',
      muted: '#9C8388',
      border: 'rgba(58,42,46,0.10)',
      accent: '#E0699A',
      accentSoft: 'rgba(224,105,154,0.10)',
      accentText: '#FFFFFF',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '1.5rem',
    },
    images: {
      hero: 'photo-1560066984-138dadb4c035',
      about: 'photo-1522337660859-02fbefca4702',
      gallery: ['photo-1522337660859-02fbefca4702', 'photo-1552693673-1bf958298935', 'photo-1616394584738-fc6e612e71b9', 'photo-1560066984-138dadb4c035'],
    },
    nav: ['Início', 'Serviços', 'Sobre', 'Galeria', 'Contato'],
    hero: {
      eyebrow: 'Salão de beleza & estética',
      title: 'Realce a sua beleza com quem faz com',
      highlight: 'amor e capricho.',
      subtitle:
        'Cabelo, unhas, maquiagem e muito mais em um espaço acolhedor, feito para você relaxar e sair ainda mais linda.',
      primaryCta: 'Agendar horário',
      secondaryCta: 'Ver serviços',
    },
    stats: [
      { value: '10+', label: 'anos de dedicação' },
      { value: '15.000+', label: 'clientes atendidas' },
      { value: '4,9', label: 'nota das clientes' },
    ],
    servicesTitle: 'Tudo para você se sentir incrível',
    servicesSubtitle: 'Serviços completos de beleza com produtos de primeira linha.',
    services: [
      { title: 'Cabelo', desc: 'Cortes, coloração, mechas e tratamentos para todos os tipos de fio.' },
      { title: 'Manicure & Pedicure', desc: 'Unhas impecáveis com esmaltação em gel e nail art.' },
      { title: 'Maquiagem', desc: 'Makes para o dia a dia, festas, noivas e ensaios.' },
      { title: 'Design de Sobrancelhas', desc: 'Sobrancelhas alinhadas ao formato do seu rosto.' },
      { title: 'Tratamentos Capilares', desc: 'Hidratação, reconstrução e brilho para o seu cabelo.' },
      { title: 'Dia da Noiva', desc: 'Um pacote completo para você brilhar no seu grande dia.' },
    ],
    aboutTitle: 'Um cantinho feito com carinho',
    aboutText:
      'A Bella Beauty nasceu do sonho de criar um espaço onde cada cliente se sinta especial. Aqui, cada detalhe é pensado para o seu conforto — e cada serviço é feito com técnica, carinho e muito capricho.',
    aboutPoints: ['Profissionais experientes e apaixonadas', 'Produtos de alta qualidade', 'Ambiente acolhedor e higienizado', 'Agendamento fácil pelo WhatsApp'],
    galleryTitle: 'Nossos trabalhos',
    testimonial: {
      quote: 'Amo demais! Sempre saio de lá me sentindo outra pessoa. Atendimento carinhoso, ambiente lindo e um capricho que faz toda a diferença.',
      author: 'Juliana P.',
      role: 'Cliente fiel',
    },
    ctaTitle: 'Vamos cuidar de você?',
    ctaSubtitle: 'Agende o seu horário e viva uma experiência de beleza e bem-estar do começo ao fim.',
    ctaButton: 'Agendar meu horário',
    footerNote: 'Beleza, cuidado e autoestima em um só lugar.',
  },

  {
    slug: 'prime-engenharia',
    business: 'Prime Engenharia',
    domain: 'primeengenharia.com.br',
    theme: {
      mode: 'dark',
      bg: '#0C1015',
      surface: '#151B22',
      text: '#EAF0F6',
      muted: '#93A2B2',
      border: 'rgba(234,240,246,0.10)',
      accent: '#38BDF8',
      accentSoft: 'rgba(56,189,248,0.12)',
      accentText: '#0C1015',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.5rem',
    },
    images: {
      hero: 'photo-1541888946425-d81bb19240f5',
      about: 'photo-1503387762-592deb58ef4e',
      gallery: ['photo-1503387762-592deb58ef4e', 'photo-1541888946425-d81bb19240f5', 'photo-1600585154340-be6161a56a0c'],
    },
    nav: ['Início', 'Serviços', 'Obras', 'A empresa', 'Contato'],
    hero: {
      eyebrow: 'Engenharia & construção civil',
      title: 'Construímos projetos sólidos, do alicerce ao',
      highlight: 'último detalhe.',
      subtitle:
        'Mais de duas décadas erguendo obras residenciais, comerciais e industriais com técnica, segurança e cumprimento de prazos.',
      primaryCta: 'Solicitar orçamento',
      secondaryCta: 'Ver obras',
    },
    stats: [
      { value: '22+', label: 'anos de mercado' },
      { value: '350+', label: 'obras entregues' },
      { value: '100%', label: 'de prazos cumpridos' },
    ],
    servicesTitle: 'Soluções completas em engenharia',
    servicesSubtitle: 'Do projeto à entrega das chaves, com gestão profissional em cada etapa.',
    services: [
      { title: 'Construção Residencial', desc: 'Casas e edifícios com acabamento de alto padrão.' },
      { title: 'Obras Comerciais', desc: 'Espaços comerciais funcionais, entregues no prazo.' },
      { title: 'Projetos Industriais', desc: 'Galpões e estruturas industriais com engenharia robusta.' },
      { title: 'Reformas & Retrofit', desc: 'Modernização de estruturas com segurança e eficiência.' },
      { title: 'Gerenciamento de Obras', desc: 'Gestão completa de prazos, custos e qualidade.' },
      { title: 'Projetos e Laudos', desc: 'Projetos estruturais, laudos técnicos e regularizações.' },
    ],
    aboutTitle: 'Solidez que se constrói com confiança',
    aboutText:
      'A Prime Engenharia transforma projetos em realidade com o rigor técnico que uma obra exige. Nossa equipe multidisciplinar garante segurança, qualidade e transparência — do primeiro traço à entrega final.',
    aboutPoints: ['Engenheiros e mestres de obra experientes', 'Gestão transparente de custos e prazos', 'Materiais certificados', 'Acompanhamento em tempo real da obra'],
    galleryTitle: 'Obras realizadas',
    testimonial: {
      quote: 'Contratamos a Prime para o nosso galpão e a obra foi entregue no prazo, dentro do orçamento e com um acabamento impecável. Profissionalismo do início ao fim.',
      author: 'Fernando L.',
      role: 'Diretor — distribuidora',
    },
    ctaTitle: 'Tem um projeto em mente?',
    ctaSubtitle: 'Fale com a nossa equipe e receba um orçamento detalhado, com escopo e prazo bem definidos.',
    ctaButton: 'Solicitar orçamento',
    footerNote: 'Engenharia e construção com solidez e prazo.',
  },

  {
    slug: 'vision-consultoria',
    business: 'Vision Consultoria',
    domain: 'visionconsultoria.com.br',
    theme: {
      mode: 'light',
      bg: '#F7F8FB',
      surface: '#FFFFFF',
      text: '#14161F',
      muted: '#5A6172',
      border: 'rgba(20,22,31,0.10)',
      accent: '#4F46E5',
      accentSoft: 'rgba(79,70,229,0.10)',
      accentText: '#FFFFFF',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.9rem',
    },
    images: {
      hero: 'photo-1600880292089-90a7e086ee0c',
      about: 'photo-1552664730-d307ca884978',
      gallery: ['photo-1552664730-d307ca884978', 'photo-1600880292089-90a7e086ee0c', 'photo-1454165804606-c3d57bc86b40', 'photo-1521737604893-d14cc237f11d'],
    },
    nav: ['Início', 'Metodologia', 'Serviços', 'Resultados', 'Contato'],
    hero: {
      eyebrow: 'Consultoria empresarial & estratégia',
      title: 'Leve a sua empresa para o próximo',
      highlight: 'nível de crescimento.',
      subtitle:
        'Diagnóstico, estratégia e execução para destravar o crescimento do seu negócio. Transformamos dados e processos em resultados concretos.',
      primaryCta: 'Agendar diagnóstico',
      secondaryCta: 'Nossa metodologia',
    },
    stats: [
      { value: '180+', label: 'empresas atendidas' },
      { value: '+37%', label: 'de crescimento médio' },
      { value: '12', label: 'setores de atuação' },
    ],
    servicesTitle: 'Estratégia que vira resultado',
    servicesSubtitle: 'Uma metodologia clara para tirar o seu negócio do lugar.',
    services: [
      { title: 'Planejamento Estratégico', desc: 'Direção clara e metas realistas para os próximos anos.' },
      { title: 'Gestão Financeira', desc: 'Organização, previsibilidade e saúde do caixa da empresa.' },
      { title: 'Processos & Eficiência', desc: 'Mais produtividade com processos enxutos e bem definidos.' },
      { title: 'Marketing & Vendas', desc: 'Estruturação comercial para vender mais e melhor.' },
      { title: 'Gestão de Pessoas', desc: 'Times engajados e uma cultura organizacional forte.' },
      { title: 'Inteligência de Dados', desc: 'Decisões baseadas em indicadores, não em achismo.' },
    ],
    aboutTitle: 'Parceiros do seu crescimento',
    aboutText:
      'A Vision não entrega apenas relatórios — entrega resultado. Trabalhamos lado a lado com a sua equipe, com uma metodologia testada que simplifica o complexo e transforma estratégia em execução.',
    aboutPoints: ['Diagnóstico inicial sem compromisso', 'Consultores seniores dedicados', 'Metodologia orientada a resultado', 'Acompanhamento contínuo de indicadores'],
    galleryTitle: 'Como trabalhamos',
    testimonial: {
      quote: 'Em seis meses reorganizamos toda a operação e voltamos a crescer. A Vision trouxe clareza e método para algo que era pura intuição. Fez toda a diferença.',
      author: 'Patrícia G.',
      role: 'CEO — rede de varejo',
    },
    ctaTitle: 'Pronto para crescer com método?',
    ctaSubtitle: 'Agende um diagnóstico gratuito e descubra as maiores oportunidades do seu negócio.',
    ctaButton: 'Agendar diagnóstico',
    footerNote: 'Consultoria empresarial orientada a resultado.',
  },

  {
    slug: 'urban-arquitetura',
    business: 'Urban Arquitetura',
    domain: 'urbanarquitetura.com.br',
    theme: {
      mode: 'light',
      bg: '#F4F3F0',
      surface: '#FFFFFF',
      text: '#1A1A18',
      muted: '#74726B',
      border: 'rgba(26,26,24,0.12)',
      accent: '#1A1A18',
      accentSoft: 'rgba(26,26,24,0.06)',
      accentText: '#FFFFFF',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0rem',
    },
    images: {
      hero: 'photo-1600585154340-be6161a56a0c',
      about: 'photo-1487958449943-2429e8be8625',
      gallery: ['photo-1487958449943-2429e8be8625', 'photo-1600585154340-be6161a56a0c', 'photo-1503387762-592deb58ef4e'],
    },
    nav: ['Início', 'Projetos', 'Estúdio', 'Processo', 'Contato'],
    hero: {
      eyebrow: 'Arquitetura & interiores autorais',
      title: 'Espaços que traduzem a sua forma de',
      highlight: 'viver e habitar.',
      subtitle:
        'Projetos de arquitetura e interiores com assinatura própria, onde cada linha tem propósito e cada ambiente conta uma história.',
      primaryCta: 'Iniciar um projeto',
      secondaryCta: 'Ver projetos',
    },
    stats: [
      { value: '90+', label: 'projetos assinados' },
      { value: '14', label: 'prêmios de design' },
      { value: '100%', label: 'projetos autorais' },
    ],
    servicesTitle: 'Do conceito à obra pronta',
    servicesSubtitle: 'Um processo criativo e técnico para materializar o seu espaço ideal.',
    services: [
      { title: 'Arquitetura Residencial', desc: 'Casas e apartamentos projetados sob a sua identidade.' },
      { title: 'Design de Interiores', desc: 'Ambientes funcionais, estéticos e cheios de personalidade.' },
      { title: 'Projetos Comerciais', desc: 'Espaços comerciais que fortalecem a sua marca.' },
      { title: 'Consultoria de Design', desc: 'Orientação especializada para decisões de projeto.' },
      { title: 'Projeto Luminotécnico', desc: 'A luz certa para valorizar cada ambiente.' },
      { title: 'Acompanhamento de Obra', desc: 'Fidelidade total do projeto à execução.' },
    ],
    aboutTitle: 'Arquitetura com assinatura',
    aboutText:
      'O Urban é um estúdio de arquitetura autoral que acredita em espaços atemporais. Projetamos com escuta, técnica e sensibilidade — para que cada obra seja única como quem a habita.',
    aboutPoints: ['Atendimento próximo e personalizado', 'Projetos autorais e atemporais', 'Compatibilização técnica completa', 'Acompanhamento do conceito à entrega'],
    galleryTitle: 'Projetos selecionados',
    testimonial: {
      quote: 'Eles entenderam exatamente o que eu queria — até o que eu não sabia explicar. O resultado é uma casa que é a minha cara. Simplesmente perfeito.',
      author: 'Renata C.',
      role: 'Cliente residencial',
    },
    ctaTitle: 'Vamos projetar o seu espaço?',
    ctaSubtitle: 'Conte a sua ideia. Transformamos o seu sonho em um projeto único e viável.',
    ctaButton: 'Iniciar meu projeto',
    footerNote: 'Arquitetura e interiores autorais e atemporais.',
  },

  {
    slug: 'elite-imoveis',
    business: 'Elite Imóveis',
    domain: 'eliteimoveis.com.br',
    theme: {
      mode: 'dark',
      bg: '#0D0F0E',
      surface: '#161A18',
      text: '#F3F1EC',
      muted: '#9AA09A',
      border: 'rgba(243,241,236,0.10)',
      accent: '#C6A15B',
      accentSoft: 'rgba(198,161,91,0.12)',
      accentText: '#0D0F0E',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: '0.25rem',
    },
    images: {
      hero: 'photo-1560518883-ce09059eeffa',
      about: 'photo-1600596542815-ffad4c1539a9',
      gallery: ['photo-1600596542815-ffad4c1539a9', 'photo-1560518883-ce09059eeffa', 'photo-1600585154340-be6161a56a0c'],
    },
    nav: ['Início', 'Imóveis', 'A imobiliária', 'Vender', 'Contato'],
    hero: {
      eyebrow: 'Imobiliária de alto padrão',
      title: 'Encontre o endereço à altura do seu',
      highlight: 'próximo capítulo.',
      subtitle:
        'Uma seleção exclusiva de imóveis de alto padrão e um atendimento sob medida para quem busca mais do que uma casa — busca um lar excepcional.',
      primaryCta: 'Falar com um consultor',
      secondaryCta: 'Ver imóveis',
    },
    stats: [
      { value: '500+', label: 'imóveis exclusivos' },
      { value: '18+', label: 'anos no mercado' },
      { value: 'R$ 1,2bi', label: 'em negócios realizados' },
    ],
    servicesTitle: 'Um serviço à altura do seu patrimônio',
    servicesSubtitle: 'Assessoria completa para comprar, vender ou investir com tranquilidade.',
    services: [
      { title: 'Compra de Imóveis', desc: 'Curadoria personalizada dos melhores imóveis para você.' },
      { title: 'Venda Assistida', desc: 'Avaliação justa e estratégia para vender com valorização.' },
      { title: 'Locação Premium', desc: 'Imóveis selecionados para locação de alto padrão.' },
      { title: 'Consultoria de Investimento', desc: 'Oportunidades imobiliárias com bom potencial de retorno.' },
      { title: 'Assessoria Jurídica', desc: 'Toda a documentação conduzida com segurança total.' },
      { title: 'Tour Exclusivo', desc: 'Visitas privativas e apresentações sob medida.' },
    ],
    aboutTitle: 'Exclusividade em cada detalhe',
    aboutText:
      'A Elite Imóveis é referência em imóveis de alto padrão. Combinamos um portfólio exclusivo com um atendimento discreto e personalizado, para que cada negociação seja tão especial quanto o imóvel dos seus sonhos.',
    aboutPoints: ['Portfólio exclusivo e selecionado', 'Consultores especialistas em alto padrão', 'Atendimento discreto e sob medida', 'Negociação segura do início ao fim'],
    galleryTitle: 'Imóveis em destaque',
    testimonial: {
      quote: 'Vender e comprar com a Elite foi uma experiência de outro nível. Discrição, agilidade e um cuidado com cada detalhe que faz toda a diferença nesse mercado.',
      author: 'Eduardo M.',
      role: 'Investidor',
    },
    ctaTitle: 'Vamos encontrar o seu novo endereço?',
    ctaSubtitle: 'Fale com um dos nossos consultores e receba uma seleção de imóveis feita sob medida para você.',
    ctaButton: 'Falar com um consultor',
    footerNote: 'Imóveis de alto padrão com atendimento exclusivo.',
  },
];

export function getDemo(slug: string): DemoConfig | undefined {
  return DEMOS.find((d) => d.slug === slug);
}

export function hasDemo(slug: string): boolean {
  return DEMOS.some((d) => d.slug === slug);
}

/** Default (opening) layout per demo — gives the portfolio structural variety. */
const DEFAULT_LAYOUTS: Record<string, LayoutVariant> = {
  'lumina-estetica': 'split',
  'atlas-advocacia': 'overlay',
  'odonto-prime': 'centered',
  'solartech-energia': 'editorial',
  'pulse-fitness': 'overlay',
  'bella-beauty': 'centered',
  'prime-engenharia': 'editorial',
  'vision-consultoria': 'split',
  'urban-arquitetura': 'minimal',
  'elite-imoveis': 'overlay',
};

export function getDefaultLayout(slug: string): LayoutVariant {
  return DEFAULT_LAYOUTS[slug] ?? 'split';
}
