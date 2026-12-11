# Coelho & Tavares Advocacia — Portal Institucional

Projeto institucional personalizado desenvolvido por **OLIGI Digital Studio** para o escritório **Coelho & Tavares Advocacia**, com sede em Santa Cruz do Capibaribe e unidade regional ativa em Caruaru, Pernambuco.

## Tecnologias Utilizadas

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@theme inline` tokens semânticos)
- **Framer Motion** (com suporte nativo a `prefers-reduced-motion`)
- **React Router v7** (URLs amigáveis em português, minúsculas e sem acentuação)
- **Lucide Icons**

## Comandos Principais

```bash
# Servidor de desenvolvimento local
npm run dev

# Verificação de tipagem TypeScript
npm run lint

# Build de produção (sincroniza automaticamente public/sitemap.xml + compila TypeScript e Vite)
npm run build

# Pré-visualização da build de produção
npm run preview
```

## Estrutura de Pastas

```text
src/
├── components/
│   ├── home/         # Seções narrativas exclusivas da Home
│   ├── layout/       # Header adaptativo, Footer, CookieBanner (LGPD), Gaveta de Atendimento
│   ├── seo/          # SEOHead (Title, Canonical, OG, Schema.org JSON-LD) e AnalyticsLoader
│   └── ui/           # BrandMarks (SVGs vetoriais oficiais), EditorialPicture (AVIF + WebP), MotionPrimitives
├── data/             # Single Source of Truth (siteConfig, partners, specialties, articles)
├── lib/              # Utilitários de eventos GA4/GTM, validação e sanitização de entradas
├── pages/            # Templates exclusivos por tipo de página do Sitemap
└── styles/           # Design System global, tipografia Anton + Manrope e geometria CT
public/
├── brand/            # Logotipos, monograma CT e selos extraídos sem perdas dos vetores originais
├── images/           # Fotografias documentais otimizadas em pares .avif e .webp
├── _headers          # Cabeçalhos HTTP de segurança e cache imutável
├── _redirects        # Roteamento amigável SPA em produção
├── robots.txt        # Diretrizes para motores de busca
└── sitemap.xml       # Sitemap XML gerado dinamicamente a partir das rotas e artigos
```

## Checklist de Substituição Pré-Publicação (Dados em Confirmação)

Os itens abaixo estão centralizados em `src/data/siteConfig.ts`, `src/data/partners.ts` e `src/data/specialties.ts`, devidamente sinalizados no ambiente de desenvolvimento:

1. **Inscrições OAB/PE e Formação Acadêmica (`src/data/partners.ts`)**: já atualizados com os dados oficiais confirmados (Míriam da Silva Coelho OAB/PE 30.592, UNIVERSO, TJPE, Faculdade Legale, AAPREV; Arinaldo Tavares dos Santos Júnior OAB/PE 28.112, ASCES, especialista em Trabalhista e Civil; sociedade constituída em 2025).
2. **Unidade Caruaru (`src/data/siteConfig.ts`)**: confirmar se a unidade permanece ativa e inserir endereço completo com CEP.
3. **Telefones, WhatsApp e Horários (`src/data/siteConfig.ts`)**: inserir números oficiais confirmados e expediente de atendimento.
4. **E-mail Institucional (`src/data/siteConfig.ts`)**: confirmar o endereço definitivo e definir `emailIsProvisional: false`.
5. **Fotografias Oficiais (`src/data/partners.ts` e `public/images/`)**: adicionar os retratos profissionais dos sócios em `portraitUrl` e as fotografias internas da sede.
6. **Direito Empresarial e Consumidor (`src/data/specialties.ts`)**: confirmar se Direito do Consumidor permanece na grade e validar a lista final de serviços empresariais.
7. **Analytics e Formulário (`.env`)**: configurar `VITE_SITE_URL`, `VITE_GA4_ID`, `VITE_GTM_ID` e, se desejado, `VITE_CONTACT_ENDPOINT`.
