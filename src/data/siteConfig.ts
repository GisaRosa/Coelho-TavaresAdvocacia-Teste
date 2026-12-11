export interface UnitLocation {
  id: 'santa-cruz' | 'caruaru';
  slug: string;
  route: string;
  city: string;
  state: string;
  stateCode: string;
  roleLabel: string;
  isHeadquarters: boolean;
  headline: string;
  summary: string;
  structureNarrative: string;
  address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    postalCode: string;
    isProvisional: boolean;
    fullDisplay: string;
  };
  phone: {
    display: string;
    rawDigits: string;
    isProvisional: boolean;
  };
  secondaryPhone: {
    display: string;
    rawDigits: string;
  };
  whatsapp: {
    display: string;
    rawDigits: string;
    isProvisional: boolean;
  };
  email: {
    address: string;
    isProvisional: boolean;
  };
  hours: {
    display: string;
    schemaFormat: string;
    isProvisional: boolean;
  };
  mapQuery: string;
  heroImage: string;
  secondaryImage: string;
  imageAlt: string;
  attendanceNotes: string[];
}

export const siteConfig = {
  firmName: 'Coelho & Tavares Advocacia',
  legalName: 'Coelho & Tavares Advocacia Especializada',
  shortName: 'Coelho & Tavares',
  tagline: 'Defesa próxima, humana e firme para quem trabalha e precisa garantir seus direitos.',
  subTagline:
    'Atuação dedicada às pessoas em Salário-Maternidade, Auxílio-Acidente, Rescisão Indireta, Trabalho sem Carteira Assinada e demais direitos essenciais.',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://coelhoetavares.adv.br',
  studioCredit: {
    name: 'OLIGI Digital Studio',
    role: 'Direção de Arte, Design Digital e Tecnologia',
  },
  social: {
    instagramHandle: '@coelhoetavaresadvocacia',
    instagramUrl: 'https://www.instagram.com/coelhoetavaresadvocacia/',
  },
  brandAssets: {
    logoHorizontalDark: '/brand/logo-horizontal-dark.svg',
    logoHorizontalLight: '/brand/logo-horizontal-light.svg',
    logoStackedDark: '/brand/logo-oficial-dark.svg',
    logoStackedLight: '/brand/logo-oficial-light.svg',
    sealDark: '/brand/selo-dark.svg',
    sealLight: '/brand/selo-light.svg',
    monogramGold: '/brand/monograma-ct-gold.svg',
    monogramNavy: '/brand/monograma-ct-navy.svg',
    monogramWhite: '/brand/monograma-ct-white.svg',
  },
  images: {
    heroEscritorio: '/images/hero-escritorio',
    heroEscritorioMobile: '/images/hero-escritorio-mobile',
    atendimentoEstrategico: '/images/atendimento-estrategico',
    escritorioRecepcaoReal: '/images/escritorio-recepcao-real',
    detalheArquitetura: '/images/escritorio-recepcao-real',
    arquiteturaInstitucional: '/images/escritorio-recepcao-real',
    santaCruzPanorama: '/images/santa-cruz-panorama',
    santaCruzUrbano: '/images/santa-cruz-urbano',
    caruaruPanorama: '/images/caruaru-panorama',
    caruaruUrbano: '/images/caruaru-urbano',
  },
  videos: {
    heroInstitucional: '/videos/hero-institucional.mp4',
    heroAmbientMp4: '/videos/hero-institucional.mp4',
    /** Basta adicionar public/videos/institucional.mp4 para o quadro cinematográfico do escritório */
    institutionalMp4: '/videos/institucional.mp4',
  },
  generalContact: {
    email: 'contato@coelhoetavares.adv.br',
    emailIsProvisional: true,
    phoneDisplay: '(81) 99627-8105 • (81) 99608-4689',
    phoneIsProvisional: false,
    whatsappDigits: '5581996278105',
    whatsappSecondaryDigits: '5581996084689',
    phones: [
      {
        display: '(81) 99627-8105',
        rawDigits: '+5581996278105',
        whatsappDigits: '5581996278105',
      },
      {
        display: '(81) 99608-4689',
        rawDigits: '+5581996084689',
        whatsappDigits: '5581996084689',
      },
    ],
  },
  analytics: {
    gtmId: import.meta.env.VITE_GTM_ID || '',
    ga4Id: import.meta.env.VITE_GA4_ID || '',
  },
  units: [
    {
      id: 'santa-cruz',
      slug: 'escritorio-santa-cruz-do-capibaribe',
      route: '/escritorio-santa-cruz-do-capibaribe',
      city: 'Santa Cruz do Capibaribe',
      state: 'Pernambuco',
      stateCode: 'PE',
      roleLabel: 'Sede Principal',
      isHeadquarters: true,
      headline: 'UNIDADE MATRIZ DO ESCRITÓRIO.',
      summary:
        'Nossa sede reúne a coordenação técnica e processual da Coelho & Tavares Advocacia, oferecendo estrutura reservada para atendimento presencial agendado.',
      structureNarrative:
        'Projetada para assegurar confidencialidade, escuta individualizada e análise documental cuidadosa, a sede matriz opera de forma integrada com o atendimento em Caruaru e com as reuniões remotas por videoconferência.',
      address: {
        street: 'Avenida 29 de Dezembro',
        number: '667',
        complement: 'Sala 10',
        neighborhood: 'São Cristóvão',
        postalCode: '55192-265',
        isProvisional: false,
        fullDisplay:
          'Avenida 29 de Dezembro, 667, Sala 10, Bairro São Cristóvão, Santa Cruz do Capibaribe, PE',
      },
      phone: {
        display: '(81) 99627-8105',
        rawDigits: '+5581996278105',
        isProvisional: false,
      },
      secondaryPhone: {
        display: '(81) 99608-4689',
        rawDigits: '+5581996084689',
      },
      whatsapp: {
        display: '(81) 99627-8105',
        rawDigits: '5581996278105',
        isProvisional: false,
      },
      email: {
        address: 'contato@coelhoetavares.adv.br',
        isProvisional: true,
      },
      hours: {
        display: 'Segunda a sexta-feira, mediante agendamento',
        schemaFormat: '',
        isProvisional: true,
      },
      mapQuery:
        'Avenida+29+de+Dezembro,+667,+Sao+Cristovao,+Santa+Cruz+do+Capibaribe,+PE',
      heroImage: '/images/hero-escritorio',
      secondaryImage: '/images/atendimento-estrategico',
      imageAlt:
        'Fachada oficial em vidro e sala de atendimento real da sede Coelho & Tavares Advocacia em Santa Cruz do Capibaribe, PE',
      attendanceNotes: [
        'Atendimento presencial realizado mediante agendamento prévio para estudo dedicado do caso.',
        'Atuação integrada dos sócios em todas as seis áreas jurídicas atendidas pelo escritório.',
        'Disponibilidade de reuniões híbridas ou por videoconferência para clientes de qualquer localidade.',
      ],
    },
    {
      id: 'caruaru',
      slug: 'escritorio-caruaru',
      route: '/escritorio-caruaru',
      city: 'Caruaru',
      state: 'Pernambuco',
      stateCode: 'PE',
      roleLabel: 'Atendimento Regional',
      isHeadquarters: false,
      headline: 'ATENDIMENTO PRESENCIAL EM CARUARU.',
      summary:
        'Atendimento presencial agendado em Caruaru voltado ao acolhimento próximo de trabalhadores, segurados do INSS e famílias em demandas previdenciárias, trabalhistas e cíveis.',
      structureNarrative:
        'O atendimento presencial em Caruaru segue o mesmo padrão ético e técnico da sede matriz, realizado mediante agendamento prévio diretamente com nossa equipe para recepção de documentos e orientação pelos sócios titulares.',
      address: {
        street: 'Praça Deputado Henrique Pinto',
        number: '60',
        complement: 'Sala 307',
        neighborhood: 'Nossa Senhora das Dores',
        postalCode: '55004-190',
        isProvisional: false,
        fullDisplay:
          'Praça Deputado Henrique Pinto, 60, Sala 307, Nossa Senhora das Dores, Caruaru/PE, CEP 55004-190',
      },
      phone: {
        display: '(81) 99627-8105',
        rawDigits: '+5581996278105',
        isProvisional: false,
      },
      secondaryPhone: {
        display: '(81) 99608-4689',
        rawDigits: '+5581996084689',
      },
      whatsapp: {
        display: '(81) 99627-8105',
        rawDigits: '5581996278105',
        isProvisional: false,
      },
      email: {
        address: 'contato@coelhoetavares.adv.br',
        isProvisional: true,
      },
      hours: {
        display: 'Segunda a sexta-feira, mediante agendamento',
        schemaFormat: '',
        isProvisional: true,
      },
      mapQuery:
        'Praca+Deputado+Henrique+Pinto,+60,+Nossa+Senhora+das+Dores,+Caruaru,+PE,+55004-190',
      heroImage: '/images/escritorio-recepcao-real',
      secondaryImage: '/images/caruaru-panorama',
      imageAlt:
        'Ambiente real de atendimento da Coelho & Tavares Advocacia e vista urbana de Caruaru, PE',
      attendanceNotes: [
        'Reuniões presenciais agendadas com privacidade e direcionamento direto ao sócio da especialidade.',
        'Sincronização integral de prontuários e acompanhamento processual com a sede do escritório.',
        'Opção de continuidade remota por videoconferência em todas as etapas do atendimento.',
      ],
    },
  ] as UnitLocation[],
} as const;

export function getUnitById(id: 'santa-cruz' | 'caruaru'): UnitLocation {
  const unit = siteConfig.units.find((u) => u.id === id);
  if (!unit) throw new Error(`Unit not found: ${id}`);
  return unit;
}

export function buildWhatsAppUrl(
  message: string,
  whatsappDigits: string = siteConfig.generalContact.whatsappDigits
): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
