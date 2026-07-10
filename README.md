# Vertex Studio

Site premium de agência de Landing Pages e Sites Institucionais, construído para conversão.

**Slogan:** Landing Pages que transformam visitantes em clientes.

- 🌐 **Produção:** https://vertexstudio-br.vercel.app
- 📦 **Repositório:** https://github.com/MatheusPerondi/vertex-studio
- 🚀 **Deploy:** automático a cada `push` na branch `main` (Vercel).

## Stack

- **React 18 + TypeScript + Vite**
- **TailwindCSS** (design system dark, tokens de marca)
- **Framer Motion** (animações, page transitions, microinterações)
- **React Router** (roteamento + code splitting por página)
- **react-i18next** (PT / EN, persistido em LocalStorage)
- **React Hook Form + Zod** (formulário de contato validado)
- **React Helmet Async** (SEO, Open Graph, JSON-LD)
- **Lucide React** (ícones)

## Scripts

```bash
npm install     # instala dependências
npm run dev     # ambiente de desenvolvimento (http://localhost:5173)
npm run build   # build de produção (typecheck + Vite)
npm run preview # pré-visualiza o build
```

## Estrutura

```
src/
├─ components/
│  ├─ ui/         # design system (Button, Section, Reveal, SectionHeading)
│  ├─ common/     # SEO, LoadingScreen, PageHeader, ProjectMockup
│  ├─ layout/     # Navbar, Footer, WhatsAppFloat, Layout, LanguageSwitcher
│  └─ sections/   # Hero, Benefits, ProcessTimeline, Services, Portfolio, FAQ, ContactForm...
├─ pages/         # Home, Projects, ProjectDetail, Services, Process, About, Contact, NotFound
├─ data/          # projects, services, benefits, process (fonte única de conteúdo)
├─ i18n/          # configuração + locales/pt.json, locales/en.json
├─ hooks/         # useScrolled, useLang
└─ lib/           # constants (contato, rotas), utils
```

## Personalização rápida

- **Contato / WhatsApp / e-mail:** `src/lib/constants.ts`
- **Serviços e preços:** `src/data/services.ts`
- **Projetos do portfólio:** `src/data/projects.ts`
- **Todos os textos:** `src/i18n/locales/pt.json` e `en.json`
- **Cores da marca:** `tailwind.config.js`

> Os projetos do portfólio são conceituais, criados para demonstrar o padrão de design.
> Os mockups são gerados por código (sem imagens externas), garantindo performance máxima.
