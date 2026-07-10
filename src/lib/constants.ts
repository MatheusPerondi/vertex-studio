/** Central place for business/contact info. Update these once and it flows everywhere. */

export const SITE = {
  name: 'Vertex Studio',
  url: 'https://vertexstudio-br.vercel.app',
  email: 'mathsap40@outlook.com',
  // Digits only, international format (no + or spaces) for wa.me links.
  whatsappNumber: '5546988037234',
  whatsappDisplay: '+55 (46) 98803-7234',
} as const;

const WHATSAPP_MESSAGE = {
  pt: 'Olá! Vim pelo site da Vertex Studio e gostaria de solicitar um orçamento.',
  en: "Hi! I came from the Vertex Studio website and I'd like to request a quote.",
} as const;

export function whatsappLink(lang: string = 'pt', customMessage?: string): string {
  const message =
    customMessage ?? WHATSAPP_MESSAGE[lang === 'en' ? 'en' : 'pt'];
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ROUTES = {
  home: '/',
  projects: '/projetos',
  services: '/servicos',
  process: '/processo',
  about: '/sobre',
  contact: '/contato',
  project: (slug: string) => `/projetos/${slug}`,
} as const;

export const SOCIAL = {
  instagram: 'https://instagram.com/vertexstudio',
  linkedin: 'https://linkedin.com/company/vertexstudio',
  behance: 'https://behance.net/vertexstudio',
} as const;
