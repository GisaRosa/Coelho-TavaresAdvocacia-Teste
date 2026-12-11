export interface PartnerProfile {
  slug: string;
  route: string;
  fullName: string;
  shortName: string;
  roleTitle: string;
  careerStartYear: number;
  primaryArea: string;
  primaryAreaSlug: string;
  oab: {
    label: string;
    isProvisional: boolean;
  };
  academicBackground: {
    summary: string;
    details: string[];
    isProvisional: boolean;
  };
  specialties: {
    name: string;
    route: string;
  }[];
  shortBio: string;
  trajectoryParagraphs: string[];
  practicePhilosophy: string;
  portraitBasePath: string | null;
  portraitUrl: string | null;
  portraitIsProvisional: boolean;
  monogramInitials: string;
}

export const partners: PartnerProfile[] = [
  {
    slug: 'miriam-da-silva-coelho',
    route: '/socios/miriam-da-silva-coelho',
    fullName: 'Míriam da Silva Coelho',
    shortName: 'Míriam Coelho',
    roleTitle: 'Sócia Titular • Advogada desde 2009',
    careerStartYear: 2009,
    primaryArea: 'Direito Previdenciário e Assistencial',
    primaryAreaSlug: 'direito-previdenciario',
    oab: {
      label: 'OAB/PE 30.592',
      isProvisional: false,
    },
    academicBackground: {
      summary:
        'Graduada em Direito pela Universidade Salgado de Oliveira (UNIVERSO) e pós-graduada em Direito da Seguridade Social (Previdenciário e Prática Previdenciária) pela Faculdade Legale (2022).',
      details: [
        'Graduação em Direito pela Universidade Salgado de Oliveira (UNIVERSO), com exercício da advocacia desde 2009',
        'Pós-graduação em Direito da Seguridade Social (Previdenciário e Prática Previdenciária) pela Faculdade Legale, concluída em 2022',
        'Atuação temporária como assessora de magistrado no Tribunal de Justiça de Pernambuco (TJPE), como servidora pública, entre 2019 e 2022',
        'Capacitações práticas em Mentoria Advogado Previdenciário e Benefícios por Incapacidade (2024), Imersão ao Ouro do RGPS e Manual Prático de Acidente do Trabalho (2026)',
        'Associada à AAPREV (Associação dos Advogados Previdenciaristas de Pernambuco) desde 2024, com participação nos Congressos da entidade',
      ],
      isProvisional: false,
    },
    specialties: [
      { name: 'Direito Previdenciário', route: '/areas-de-atuacao/direito-previdenciario' },
      { name: 'Direito Trabalhista', route: '/areas-de-atuacao/direito-trabalhista' },
      { name: 'Família e Sucessões', route: '/areas-de-atuacao/familia-e-sucessoes' },
    ],
    shortBio:
      'Advogada (OAB/PE 30.592) em atuação desde 2009 e ex-assessora de magistrado no TJPE (2019 a 2022). Pós-graduada em Direito Previdenciário e associada à AAPREV, dedica-se intensamente à defesa dos segurados do INSS, com destaque para Salário-Maternidade, Auxílio-Acidente, benefícios por incapacidade, aposentadorias e BPC/LOAS, além de Trabalhista e Família.',
    trajectoryParagraphs: [
      'Graduada em Direito pela Universidade Salgado de Oliveira (UNIVERSO), Míriam da Silva Coelho advoga desde 2009, construindo uma trajetória pautada na escuta humana, na ética e na defesa firme dos direitos das pessoas e famílias.',
      'Entre os anos de 2019 e 2022, exerceu função temporária como assessora de magistrado no Tribunal de Justiça de Pernambuco (TJPE), na condição de servidora pública. Essa vivência interna no Judiciário ampliou sua compreensão sobre a atividade jurisdicional, a dinâmica processual e a construção técnica das decisões.',
      'Desde 2022, dedica sua atuação especialmente ao Direito Previdenciário e Assistencial, com pós-graduação pela Faculdade Legale e associação à AAPREV desde 2024. Possui forte atuação prática em Salário-Maternidade (inclusive para mães desempregadas, autônomas e rurais), Auxílio-Acidente por sequelas, benefícios por incapacidade, aposentadorias e BPC/LOAS, atuando também em Direito Trabalhista e Família e Sucessões.',
    ],
    practicePhilosophy:
      'A advocacia exige escuta atenta, análise individualizada de cada caso e busca incansável por soluções jurídicas seguras, estratégicas e humanizadas.',
    portraitBasePath: '/images/socios/miriam-coelho',
    portraitUrl: '/images/socios/miriam-coelho.webp',
    portraitIsProvisional: false,
    monogramInitials: 'MC',
  },
  {
    slug: 'arinaldo-tavares-dos-santos-junior',
    route: '/socios/arinaldo-tavares-dos-santos-junior',
    fullName: 'Arinaldo Tavares dos Santos Júnior',
    shortName: 'Arinaldo Tavares',
    roleTitle: 'Sócio Titular • Advogado desde 2008',
    careerStartYear: 2008,
    primaryArea: 'Direito Trabalhista',
    primaryAreaSlug: 'direito-trabalhista',
    oab: {
      label: 'OAB/PE 28.112',
      isProvisional: false,
    },
    academicBackground: {
      summary:
        'Graduado em Direito pela Associação Caruaruense de Ensino Superior (ASCES) em 2008. Especialista em Direito Trabalhista e Direito Civil.',
      details: [
        'Graduação em Direito pela Associação Caruaruense de Ensino Superior (ASCES), concluída em 2008',
        'Atuação ininterrupta na advocacia e na área do Direito do Trabalho desde 2008',
        'Especialista em Direito Trabalhista e Direito Civil, desenvolvendo também atividades na área Empresarial',
      ],
      isProvisional: false,
    },
    specialties: [
      { name: 'Direito Trabalhista', route: '/areas-de-atuacao/direito-trabalhista' },
      { name: 'Direito Empresarial', route: '/areas-de-atuacao/direito-empresarial' },
      { name: 'Direito do Consumidor', route: '/areas-de-atuacao/direito-do-consumidor' },
      { name: 'Direito Civil', route: '/areas-de-atuacao/direito-civil' },
    ],
    shortBio:
      'Advogado (OAB/PE 28.112) graduado pela ASCES em 2008, com atuação contínua em Direito do Trabalho para trabalhadores e empresas. Especialista em Direito Trabalhista e Direito Civil, conduz demandas de Rescisão Indireta, reconhecimento de vínculo, consultoria e defesa empresarial, Direito Civil e Direito do Consumidor.',
    trajectoryParagraphs: [
      'Graduado em Direito pela Associação Caruaruense de Ensino Superior (ASCES) em 2008, Arinaldo Tavares dos Santos Júnior atua ininterruptamente na advocacia desde a conclusão da graduação, construindo sólida reputação prática especialmente na Justiça do Trabalho.',
      'Atende tanto trabalhadores quanto empresas, destacando-se em ações de Rescisão Indireta, reconhecimento de vínculo sem carteira assinada, assessoria trabalhista preventiva para empregadores e defesa em reclamações trabalhistas, além de atuar como especialista em Direito Civil, Direito do Consumidor e Direito Empresarial (consultoria contínua, contratos, compliance e resolução de conflitos).',
      'Sua prática profissional é marcada pela proximidade com o cliente, pela responsabilidade no levantamento de provas, pela lealdade processual e pela condução estratégica de cada demanda.',
    ],
    practicePhilosophy:
      'Experiência, responsabilidade, lealdade e condução estratégica são os fundamentos que orientam cada defesa e cada orientação jurídica prestada ao cliente.',
    portraitBasePath: '/images/socios/arinaldo-tavares',
    portraitUrl: '/images/socios/arinaldo-tavares.webp',
    portraitIsProvisional: false,
    monogramInitials: 'AT',
  },
];

export function getPartnerBySlug(slug: string): PartnerProfile | undefined {
  return partners.find((partner) => partner.slug === slug);
}
