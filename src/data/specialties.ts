export interface SpecialtyFAQ {
  question: string;
  answer: string;
  /** Sinaliza respostas com critérios legais/jurisprudenciais que recomendam revisão final dos sócios */
  requiresLegalValidation?: boolean;
}

export interface PriorityDemandItem {
  id: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  specialtySlug: 'direito-previdenciario' | 'direito-trabalhista';
  specialtyName: string;
  articleRoute: string;
  clientQuestion: string;
  description: string;
  highlights: string[];
}

export interface SpecialtyItem {
  slug: string;
  route: string;
  name: string;
  shortName: string;
  featured: boolean;
  eyebrow: string;
  heroHeadline: string;
  heroLead: string;
  homeSummary: string;
  clientRelevance: string;
  heroImage: string;
  heroImageAlt: string;
  overviewParagraphs: string[];
  services: string[];
  servicesProvisionalNote?: string;
  pertinentSituations: string[];
  faqs: SpecialtyFAQ[];
  relatedArticleSlugs: string[];
  leadPartnerSlug: string;
  leadPartnerRoleLabel: string;
  seoTitle: string;
  seoDescription: string;
}

export const priorityDemands: PriorityDemandItem[] = [
  {
    id: 'salario-maternidade',
    title: 'Salário-Maternidade',
    shortLabel: 'Salário-Maternidade',
    eyebrow: 'Direito Previdenciário • Proteção à Maternidade',
    specialtySlug: 'direito-previdenciario',
    specialtyName: 'Direito Previdenciário',
    articleRoute: '/artigos/salario-maternidade-desempregada-autonoma-mei-direitos-inss',
    clientQuestion:
      'Teve bebê, adotou ou está gestante, mesmo estando desempregada, autônoma, MEI ou trabalhadora rural?',
    description:
      'Em determinadas situações, quem trabalhou de carteira assinada antes de ficar desempregada (período de graça), contribuiu como autônoma/MEI ou exerceu atividade rural pode manter a proteção previdenciária, sendo fundamental analisar o histórico contributivo individual.',
    highlights: [
      'Avaliação do período de graça e da qualidade de segurada para mães desempregadas',
      'Orientação para autônomas, MEI, contribuintes facultativas e seguradas especiais (rurais)',
      'Análise técnica de pedidos indeferidos administrativamente pelo INSS',
    ],
  },
  {
    id: 'auxilio-acidente',
    title: 'Auxílio-Acidente no INSS',
    shortLabel: 'Auxílio-Acidente',
    eyebrow: 'Direito Previdenciário • Benefício Indenizatório',
    specialtySlug: 'direito-previdenciario',
    specialtyName: 'Direito Previdenciário',
    articleRoute: '/artigos/auxilio-acidente-inss-sequela-quem-tem-direito',
    clientQuestion:
      'Sofreu acidente de trabalho, de trânsito ou doméstico e ficou com sequela permanente que reduziu sua capacidade laboral?',
    description:
      'Previsto na legislação previdenciária para categorias específicas de segurados, o Auxílio-Acidente possui natureza indenizatória quando, após a consolidação das lesões, permanece redução definitiva da capacidade para o trabalho habitual.',
    highlights: [
      'Análise de acidentes de trabalho, de trajeto ou de qualquer natureza conforme a categoria do segurado',
      'Verificação de possibilidade legal de recebimento sem afastamento do emprego formal',
      'Avaliação documental e médica após cessação de benefício por incapacidade temporária',
    ],
  },
  {
    id: 'rescisao-indireta',
    title: 'Rescisão Indireta do Trabalho',
    shortLabel: 'Rescisão Indireta',
    eyebrow: 'Direito Trabalhista • Descumprimento Grave do Contrato',
    specialtySlug: 'direito-trabalhista',
    specialtyName: 'Direito Trabalhista',
    articleRoute: '/artigos/rescisao-indireta-falta-grave-empregador-direitos-trabalhador',
    clientQuestion:
      'Enfrenta atrasos reiterados de salário, ausência de depósitos de FGTS ou descumprimento grave das obrigações pelo empregador?',
    description:
      'Prevista no artigo 483 da CLT, a rescisão indireta permite discutir judicialmente o encerramento do contrato quando o empregador comete falta grave, resguardando, se reconhecida, as verbas equivalentes à dispensa sem justa causa.',
    highlights: [
      'Análise prévia de extratos de FGTS, recibos salariais e provas da falta contratual',
      'Apuração das verbas rescisórias, aviso prévio, multa fundiária e seguro-desemprego aplicáveis',
      'Orientação jurídica reservada antes de qualquer pedido de desligamento',
    ],
  },
  {
    id: 'trabalho-sem-carteira-assinada',
    title: 'Trabalho sem Carteira Assinada',
    shortLabel: 'Trabalho sem Registro',
    eyebrow: 'Direito Trabalhista • Reconhecimento de Vínculo',
    specialtySlug: 'direito-trabalhista',
    specialtyName: 'Direito Trabalhista',
    articleRoute: '/artigos/trabalho-sem-carteira-assinada-vinculo-informal-direitos',
    clientQuestion:
      'Trabalha ou trabalhou na informalidade, cumprindo horário e ordens sem registro formal na Carteira de Trabalho?',
    description:
      'Quando presentes os requisitos legais da relação de emprego, é possível pleitear na Justiça do Trabalho o reconhecimento do vínculo, a anotação retroativa em carteira e a apuração das verbas trabalhistas e reflexos previdenciários cabíveis.',
    highlights: [
      'Estudo dos elementos de prova disponíveis (documentos, registros digitais e testemunhas)',
      'Cálculo técnico de férias, 13º salário, FGTS, horas extras e verbas rescisórias discutidas',
      'Orientação sobre reflexos do vínculo reconhecido junto ao histórico previdenciário no INSS',
    ],
  },
];

export const specialties: SpecialtyItem[] = [
  {
    slug: 'direito-previdenciario',
    route: '/areas-de-atuacao/direito-previdenciario',
    name: 'Direito Previdenciário',
    shortName: 'Previdenciário',
    featured: true,
    eyebrow: 'Especialidade Principal • Benefícios do INSS e Assistência Social',
    heroHeadline: 'DIREITO PREVIDENCIÁRIO COM ORIENTAÇÃO CLARA E ANÁLISE INDIVIDUALIZADA.',
    heroLead:
      'Atuação dedicada em Salário-Maternidade, Auxílio-Acidente, BPC/LOAS, benefícios por incapacidade, aposentadorias e pensão por morte, nas esferas administrativa e judicial.',
    homeSummary:
      'Atuação em Salário-Maternidade, Auxílio-Acidente, BPC/LOAS (idoso e pessoa com deficiência), benefícios por incapacidade, aposentadorias e pensão por morte.',
    clientRelevance:
      'Avalia tecnicamente o histórico contributivo e documental do segurado para orientar requerimentos, recursos e medidas judiciais perante o INSS.',
    heroImage: '/images/areas/area-previdenciario',
    heroImageAlt:
      'Família brasileira reunida com documentação previdenciária e carteira de trabalho sob luz natural',
    overviewParagraphs: [
      'Os benefícios previdenciários e assistenciais possuem requisitos próprios de qualidade de segurado, carência, comprovação médica ou socioeconômica que variam conforme a trajetória de cada pessoa.',
      'Muitas vezes, dúvidas sobre o período de graça após o desemprego, sequelas decorrentes de acidentes ou critérios de renda familiar no BPC/LOAS exigem exame técnico cuidadoso antes do protocolo ou diante de um indeferimento administrativo.',
      'Na Coelho & Tavares Advocacia, analisamos o extrato do CNIS, carteiras de trabalho, laudos médicos e provas complementares, orientando o cliente em linguagem clara sobre quais medidas podem ser adotadas diante das particularidades do caso.',
    ],
    services: [
      'Salário-Maternidade para seguradas empregadas, desempregadas em período de graça, autônomas, MEI, facultativas e rurais',
      'Auxílio-Acidente para segurados que permaneceram com sequela definitiva redutora da capacidade habitual de trabalho',
      'Benefício de Prestação Continuada (BPC/LOAS) para idosos a partir de 65 anos e pessoas com deficiência ou impedimento de longo prazo',
      'Benefícios por incapacidade temporária (antigo auxílio-doença) e aposentadoria por incapacidade permanente',
      'Aposentadorias por idade (urbana, rural e híbrida), por tempo de contribuição, regras de transição e aposentadoria especial',
      'Pensão por morte e comprovação documental de união estável ou dependência econômica',
      'Planejamento previdenciário, regularização de vínculos no CNIS, recursos administrativos e ações judiciais previdenciárias',
    ],
    pertinentSituations: [
      'Gestantes ou mães que desejam avaliar se mantêm qualidade de segurada para requerer Salário-Maternidade ou tiveram pedido indeferido',
      'Segurados que sofreram acidente de trabalho ou de qualquer natureza e ficaram com limitação permanente para a atividade habitual',
      'Idosos ou famílias de pessoas com deficiência em situação de vulnerabilidade que buscam orientação sobre os critérios do BPC/LOAS',
      'Segurados com benefício por incapacidade negado ou cessado após perícia do INSS',
      'Trabalhadores que desejam organizar contribuições, tempo rural ou vínculos pendentes antes de solicitar aposentadoria',
    ],
    faqs: [
      {
        question: 'Estou desempregada quando meu bebê nasceu. Ainda assim posso ter direito ao Salário-Maternidade?',
        answer:
          'Sim. Em determinadas situações, mesmo após deixar de trabalhar, a pessoa pode manter a qualidade de segurada do INSS durante o chamado período de graça.\n\nO prazo depende do histórico previdenciário e das condições previstas na legislação. Por isso, é importante analisar as contribuições e a situação individual antes de avaliar o direito ao benefício.',
        requiresLegalValidation: true,
      },
      {
        question: 'Quem sofreu acidente e ficou com sequela pode avaliar o direito ao Auxílio-Acidente mesmo trabalhando?',
        answer:
          'Em determinadas categorias de segurados previstas na Lei nº 8.213/1991 (como empregados, trabalhadores avulsos e segurados especiais), o Auxílio-Acidente tem natureza indenizatória e não exige que o trabalhador permaneça afastado do emprego.\n\nA viabilidade do pedido depende de comprovação pericial de que, após a consolidação das lesões, restou sequela permanente que reduza a capacidade para a função habitual, além da verificação da qualidade de segurado na época do acidente.',
        requiresLegalValidation: true,
      },
      {
        question: 'Quem nunca contribuiu para o INSS pode solicitar o BPC/LOAS?',
        answer:
          'O BPC/LOAS é um benefício assistencial destinado a idosos com 65 anos ou mais e a pessoas com deficiência que apresentem impedimento de longo prazo, não exigindo contribuições prévias ao INSS.\n\nContudo, a legislação exige inscrição atualizada no CadÚnico, avaliação socioeconômica da renda do grupo familiar (e perícia médica e social nos casos de deficiência). Cada situação familiar deve ser examinada individualmente.',
        requiresLegalValidation: true,
      },
      {
        question: 'O que pode ser feito quando o INSS indefere um pedido de benefício?',
        answer:
          'Diante de uma negativa administrativa, o primeiro passo é examinar o processo completo do Meu INSS para identificar o motivo exato do indeferimento.\n\nA partir dessa análise documental, avalia-se se é mais adequado apresentar recurso administrativo, realizar novo requerimento com documentação complementar ou discutir o pedido pela via judicial.',
      },
    ],
    relatedArticleSlugs: [
      'salario-maternidade-desempregada-autonoma-mei-direitos-inss',
      'auxilio-acidente-inss-sequela-quem-tem-direito',
      'bpc-loas-idoso-pessoa-com-deficiencia-requisitos-inss',
    ],
    leadPartnerSlug: 'miriam-da-silva-coelho',
    leadPartnerRoleLabel: 'Referência técnica do atendimento previdenciário',
    seoTitle: 'Direito Previdenciário: Salário-Maternidade, Auxílio-Acidente e BPC | Coelho & Tavares',
    seoDescription:
      'Atuação em Direito Previdenciário pela Coelho & Tavares Advocacia: Salário-Maternidade, Auxílio-Acidente, BPC/LOAS, benefícios por incapacidade e aposentadorias.',
  },
  {
    slug: 'direito-trabalhista',
    route: '/areas-de-atuacao/direito-trabalhista',
    name: 'Direito Trabalhista',
    shortName: 'Trabalhista',
    featured: true,
    eyebrow: 'Especialidade Principal • Tutela dos Direitos nas Relações de Trabalho',
    heroHeadline: 'DIREITO TRABALHISTA COM ANÁLISE PROBATÓRIA E ORIENTAÇÃO RESPONSÁVEL.',
    heroLead:
      'Atuação completa tanto para trabalhadores quanto para empresas: Rescisão Indireta, reconhecimento de vínculo sem carteira assinada, verbas rescisórias, assessoria trabalhista preventiva para empregadores e defesa em reclamações trabalhistas.',
    homeSummary:
      'Atuação para trabalhadores e empresas em Rescisão Indireta, vínculo sem carteira assinada, verbas rescisórias, FGTS, horas extras, assessoria preventiva empresarial e defesa processual.',
    clientRelevance:
      'Examina contratos, jornada, recibos e provas da relação de trabalho para orientar com segurança tanto trabalhadores quanto empregadores.',
    heroImage: '/images/corte-confeccao',
    heroImageAlt:
      'Registro documental de atividade laboral no polo produtivo do Agreste pernambucano',
    overviewParagraphs: [
      'Situações como prestação de serviço sem registro em carteira, ausência de depósitos de FGTS, atrasos salariais reiterados ou encerramento contratual sem quitação correta exigem avaliação técnica criteriosa dos fatos e das provas disponíveis.',
      'Muitas vezes, decisões tomadas sem orientação prévia, como pedir demissão diante de faltas graves do empregador ou deixar transcorrer prazos legais, podem comprometer direitos relevantes previstos na CLT.',
      'Com atuação trabalhista contínua desde 2008, o escritório atende tanto trabalhadores quanto empresas, examinando a realidade contratual de cada cliente com sigilo, apuração técnica das parcelas discutidas, orientação preventiva e informação transparente sobre riscos e etapas do processo.',
    ],
    services: [
      'Ações de reconhecimento de vínculo empregatício em períodos trabalhados sem carteira assinada e cobrança das verbas decorrentes',
      'Rescisão Indireta do contrato de trabalho diante de faltas graves previstas no artigo 483 da CLT',
      'Conferência e cobrança de verbas rescisórias, aviso prévio, férias, 13º salário, diferenças de FGTS e multa de 40%',
      'Demandas relativas a horas extras, intervalos legais, adicional noturno, comissões e valores pagos fora do recibo',
      'Ações envolvendo acidentes de trabalho, doenças ocupacionais, estabilidades provisórias, insalubridade e periculosidade',
      'Assessoria trabalhista preventiva para empregadores, elaboração de documentos internos e defesa técnica em reclamações trabalhistas',
      'Reversão de justa causa indevida e orientação jurídica trabalhista individualizada',
    ],
    pertinentSituations: [
      'Quando houve prestação de trabalho habitual e subordinado sem assinatura da Carteira de Trabalho',
      'Diante de atraso reiterado de salários, ausência de depósitos no FGTS ou descumprimento grave das obrigações pelo empregador',
      'No encerramento do contrato de trabalho, para conferência dos valores pagos e prazos legais de quitação',
      'Em situações de acidente de trabalho, adoecimento relacionado à função ou dispensa em período de estabilidade legal',
      'Quando empresas precisam de assessoria preventiva, estruturação documental ou defesa técnica perante a Justiça do Trabalho',
    ],
    faqs: [
      {
        question: 'Trabalhei sem carteira assinada. Como é avaliada a possibilidade de reconhecimento do vínculo?',
        answer:
          'No Direito do Trabalho, analisa-se a realidade da prestação do serviço, verificando se estavam presentes requisitos como habitualidade, subordinação (cumprimento de ordens e horários), onerosidade (pagamento) e pessoalidade.\n\nA viabilidade de uma ação judicial depende do exame individual das provas disponíveis, como registros de conversas, comprovantes de transferências, documentos de rotina e testemunhas.',
      },
      {
        question: 'Quando cabe avaliar a Rescisão Indireta do contrato de trabalho?',
        answer:
          'A rescisão indireta é prevista no artigo 483 da CLT para hipóteses em que o empregador comete falta grave que torne insustentável a continuidade da relação de emprego, como atrasos salariais reiterados ou ausência prolongada de recolhimento do FGTS, conforme entendimento dos tribunais.\n\nAntes de deixar o serviço ou pedir demissão, é recomendável buscar análise jurídica individualizada das provas, pois cada caso exige estratégia própria.',
        requiresLegalValidation: true,
      },
      {
        question: 'Qual é o prazo para ingressar com reclamação na Justiça do Trabalho?',
        answer:
          'Pela regra constitucional geral, o prazo para ajuizar ação trabalhista é de até dois anos após o término do contrato de trabalho, podendo ser discutidas parcelas referentes aos cinco anos anteriores à data de protocolo do processo.\n\nComo podem existir particularidades conforme a natureza do pedido, recomenda-se consultar um advogado o quanto antes para verificar os prazos aplicáveis.',
      },
      {
        question: 'Valores recebidos “por fora” do contracheque podem ter reflexos nas demais verbas?',
        answer:
          'Quando comprovado que parcelas salariais habituais eram pagas sem registro nos recibos oficiais, é possível pleitear judicialmente sua integração à remuneração para cálculo de reflexos em férias, 13º salário, FGTS e aviso prévio, sempre mediante prova consistente nos autos.',
      },
    ],
    relatedArticleSlugs: [
      'rescisao-indireta-falta-grave-empregador-direitos-trabalhador',
      'trabalho-sem-carteira-assinada-vinculo-informal-direitos',
    ],
    leadPartnerSlug: 'arinaldo-tavares-dos-santos-junior',
    leadPartnerRoleLabel: 'Referência técnica do atendimento trabalhista',
    seoTitle: 'Direito Trabalhista para Trabalhadores e Empresas | Coelho & Tavares',
    seoDescription:
      'Atuação em Direito Trabalhista para trabalhadores e empresas pela Coelho & Tavares Advocacia: Rescisão Indireta, vínculo sem carteira assinada, assessoria preventiva e defesa trabalhista.',
  },
  {
    slug: 'familia-e-sucessoes',
    route: '/areas-de-atuacao/familia-e-sucessoes',
    name: 'Família e Sucessões',
    shortName: 'Família e Sucessões',
    featured: false,
    eyebrow: 'Relações Familiares, Proteção dos Filhos e Sucessão Patrimonial',
    heroHeadline: 'ACOLHIMENTO, SIGILO E RIGOR TÉCNICO EM FAMÍLIA E SUCESSÕES.',
    heroLead:
      'Condução reservada em pensão alimentícia, guarda de filhos, execução de alimentos, divórcios, união estável, inventários e planejamento sucessório.',
    homeSummary:
      'Atuação ética e cuidadosa em pensão alimentícia, guarda, execução de alimentos em atraso, divórcio, união estável, inventário e planejamento sucessório.',
    clientRelevance:
      'Resguarda os direitos dos filhos e a organização patrimonial da família com discrição, buscando soluções consensuais sempre que viáveis.',
    heroImage: '/images/areas/area-familia-sucessoes',
    heroImageAlt:
      'Pais e filho reunidos em ambiente familiar acolhedor representando proteção dos filhos e patrimônio familiar',
    overviewParagraphs: [
      'Demandas de Família e Sucessões envolvem a proteção de filhos menores, a reorganização da vida conjugal e a transmissão de bens construídos ao longo de gerações, exigindo escuta respeitosa, sigilo profissional e precisão técnica.',
      'Sempre que há espaço para diálogo, priorizamos acordos equilibrados e procedimentos extrajudiciais em cartório quando admitidos pela legislação, reduzindo tempo e desgaste emocional.',
      'Nos cenários que exigem intervenção judicial, como fixação ou execução de pensão alimentícia, definição de guarda e partilha litigiosa, atuamos com prontidão e fundamentação documental.',
    ],
    services: [
      'Pensão alimentícia: ações de fixação, revisão de valor e exoneração',
      'Execução de alimentos: cobrança judicial de parcelas em atraso pelos procedimentos previstos em lei (coerção pessoal ou penhora)',
      'Regulamentação de guarda (compartilhada ou unilateral) e regime de convivência familiar',
      'Planejamento sucessório familiar (doação com reserva de usufruto, testamento e organização documental preventiva)',
      'Inventário e partilha de bens pela via judicial ou extrajudicial em cartório',
      'Divórcio consensual ou litigioso e reconhecimento ou dissolução de união estável',
      'Processos de curatela, tutela e investigação de paternidade',
    ],
    pertinentSituations: [
      'Necessidade de regulamentar formalmente a pensão alimentícia e a guarda dos filhos ou cobrar pensão judicial em atraso',
      'Separação do casal ou término de união estável com necessidade de formalização e partilha de bens',
      'Interesse em organizar preventivamente a sucessão patrimonial da família em vida',
      'Abertura de inventário após falecimento de familiar para regularização dos bens deixados',
    ],
    faqs: [
      {
        question: 'Como é definido o valor da pensão alimentícia e quando ela passa a ser devida?',
        answer:
          'A lei não fixa um percentual único obrigatório para todos os casos: o juiz avalia o equilíbrio entre as necessidades comprovadas de quem recebe e as possibilidades financeiras reais de quem paga.\n\nAo ingressar com a ação acompanhada da prova de parentesco, é possível solicitar a fixação de alimentos provisórios, cabendo ao magistrado analisar os elementos apresentados no caso concreto.',
      },
      {
        question: 'Quantos meses de atraso são necessários para cobrar pensão alimentícia na Justiça?',
        answer:
          'Quando já existe pensão fixada por decisão judicial ou acordo homologado, não é necessário aguardar acumular três meses: a partir do vencimento de uma parcela sem pagamento já é possível promover a execução judicial.\n\nA escolha entre o rito com pedido de prisão civil (aplicável às parcelas recentes previstas no CPC) e o rito de penhora de bens depende da análise jurídica do título e do período em aberto.',
        requiresLegalValidation: true,
      },
      {
        question: 'Como o planejamento sucessório pode ajudar a evitar conflitos familiares?',
        answer:
          'Por meio de instrumentos legais como testamento ou doação em vida com reserva de usufruto, respeitada a parte legítima obrigatória dos herdeiros necessários, a família pode organizar previamente a destinação do patrimônio.\n\nA definição do instrumento adequado exige análise individual do regime de bens, da composição familiar e dos custos tributários envolvidos.',
        requiresLegalValidation: true,
      },
    ],
    relatedArticleSlugs: [
      'pensao-alimenticia-guarda-dos-filhos-como-funciona',
      'execucao-de-alimentos-pensao-atrasada-prisao-penhora',
      'planejamento-sucessorio-familiar-protecao-patrimonio',
    ],
    leadPartnerSlug: 'miriam-da-silva-coelho',
    leadPartnerRoleLabel: 'Referência técnica em Família e Sucessões',
    seoTitle: 'Direito de Família e Sucessões | Pensão, Guarda e Planejamento | Coelho & Tavares',
    seoDescription:
      'Atuação em Família e Sucessões pela Coelho & Tavares Advocacia: pensão alimentícia, guarda, execução de alimentos, divórcio, inventário e planejamento sucessório.',
  },
  {
    slug: 'direito-do-consumidor',
    route: '/areas-de-atuacao/direito-do-consumidor',
    name: 'Direito do Consumidor',
    shortName: 'Consumidor',
    featured: false,
    eyebrow: 'Defesa nas Relações de Consumo e Equilíbrio Contratual',
    heroHeadline: 'TUTELA TÉCNICA DO CONSUMIDOR DIANTE DE VÍCIOS DE PRODUTO E COBRANÇAS INDEVIDAS.',
    heroLead:
      'Atuação fundamentada no Código de Defesa do Consumidor em casos de vício do produto, cobrança indevida, negativação ilegítima, descontos não autorizados e negativas de planos de saúde.',
    homeSummary:
      'Atuação em defeitos e vícios de produtos na garantia, cobranças indevidas, negativação irregular em cadastros de crédito, fraudes bancárias e planos de saúde.',
    clientRelevance:
      'Avalia contratos, notas fiscais, faturas e protocolos de atendimento para buscar a reparação prevista na legislação consumerista.',
    heroImage: '/images/areas/area-consumidor',
    heroImageAlt:
      'Consumidor verificando eletrodoméstico com defeito, embalagem e comprovante em ambiente residencial',
    overviewParagraphs: [
      'Problemas com produtos defeituosos sem solução pela assistência técnica, cobranças por serviços não contratados, descontos bancários não reconhecidos e inscrições indevidas em órgãos de proteção ao crédito afetam diretamente o orçamento e a tranquilidade do cidadão.',
      'O Código de Defesa do Consumidor estabelece prazos e deveres objetivos para fabricantes, comerciantes, instituições financeiras e operadoras de serviços, prevendo medidas reparatórias quando comprovada falha ou abuso.',
      'Examinamos os comprovantes, protocolos e registros da relação de consumo para orientar com clareza sobre as providências extrajudiciais ou judiciais cabíveis em cada situação.',
    ],
    services: [
      'Demandas por vício do produto (defeito não sanado no prazo legal, substituição, restituição de valores ou abatimento do preço)',
      'Ações referentes a cobrança indevida, descontos não autorizados em conta ou benefício e inscrição irregular em SPC/Serasa',
      'Discussão judicial de contratos bancários, empréstimos não reconhecidos e falhas de segurança em operações financeiras',
      'Medidas judiciais diante de negativa abusiva de cobertura por planos de saúde',
      'Reparação por falhas na prestação de serviços essenciais, telefonia, energia elétrica e transporte aéreo',
    ],
    pertinentSituations: [
      'Produto novo com defeito que ultrapassou o prazo legal na assistência técnica sem solução adequada',
      'Identificação de cobrança por serviço não contratado, desconto desconhecido ou negativação de dívida já quitada',
      'Recusa injustificada de exame, cirurgia ou tratamento médico prescrito com cobertura contratual ou legal',
    ],
    faqs: [
      {
        question: 'O que diz a lei quando um produto apresenta defeito e não é consertado em até 30 dias?',
        answer:
          'Pela regra geral do artigo 18 do Código de Defesa do Consumidor, não sendo o vício sanado no prazo máximo de 30 dias, o consumidor pode exigir, alternativamente, a substituição do produto por outro da mesma espécie, a restituição da quantia paga atualizada ou o abatimento proporcional do preço.\n\nÉ importante guardar a nota fiscal, a ordem de serviço da assistência técnica com data de entrada e os protocolos de reclamação para análise jurídica do caso.',
      },
      {
        question: 'Fui cobrado indevidamente ou tive desconto não autorizado. Quando cabe devolução ou indenização?',
        answer:
          'O Código de Defesa do Consumidor prevê a restituição de valores pagos indevidamente, podendo ser em dobro quando preenchidos os requisitos legais e jurisprudenciais aplicáveis, além do cancelamento da cobrança irregular.\n\nJá o cabimento de indenização por danos morais (como nos casos de inscrição indevida em cadastros de inadimplentes) depende da análise das circunstâncias concretas e de eventuais anotações preexistentes, conforme entendimento dos tribunais.',
        requiresLegalValidation: true,
      },
      {
        question: 'Quais documentos devo reunir antes de buscar orientação em Direito do Consumidor?',
        answer:
          'Recomenda-se separar notas fiscais, contratos, faturas, comprovantes de pagamento, extratos com os descontos questionados, ordens de serviço, números de protocolo, capturas de tela de atendimentos e eventual comprovante de restrição cadastral.',
      },
    ],
    relatedArticleSlugs: [
      'vicio-do-produto-prazo-garantia-troca-devolucao',
      'cobranca-indevida-negativacao-direitos-consumidor',
    ],
    leadPartnerSlug: 'arinaldo-tavares-dos-santos-junior',
    leadPartnerRoleLabel: 'Referência técnica em Direito do Consumidor',
    seoTitle: 'Direito do Consumidor: Vício do Produto e Cobrança Indevida | Coelho & Tavares',
    seoDescription:
      'Atuação em Direito do Consumidor pela Coelho & Tavares Advocacia: vício do produto, cobrança indevida, negativação irregular e planos de saúde.',
  },
  {
    slug: 'direito-civil',
    route: '/areas-de-atuacao/direito-civil',
    name: 'Direito Civil',
    shortName: 'Civil',
    featured: false,
    eyebrow: 'Direito de Vizinhança, Responsabilidade Civil, Imóveis e Contratos',
    heroHeadline: 'SEGURANÇA JURÍDICA EM IMÓVEIS, DIREITO DE VIZINHANÇA E REPARAÇÃO DE DANOS.',
    heroLead:
      'Atuação consultiva e contenciosa em direito de vizinhança com danos no imóvel, ações de indenização por danos materiais e morais, regularização imobiliária e contratos civis.',
    homeSummary:
      'Direito de vizinhança com danos no imóvel, responsabilidade civil por danos materiais e morais, regularização de imóveis (usucapião), contratos e cobranças.',
    clientRelevance:
      'Protege a moradia e o patrimônio pessoal, fundamentando tecnicamente pedidos de reparação de danos e regularização contratual.',
    heroImage: '/images/areas/area-civil',
    heroImageAlt:
      'Vistoria técnica de rachadura e infiltração em muro residencial representando direito de vizinhança e imóveis',
    overviewParagraphs: [
      'Conflitos cíveis fazem parte do cotidiano patrimonial: obras vizinhas que provocam rachaduras ou infiltrações na residência, acidentes e ilícitos que geram prejuízos financeiros ou morais, contratos de aluguel e imóveis adquiridos sem escritura definitiva.',
      'A correta documentação dos fatos, por meio de vistorias, laudos, fotografias, orçamentos e notificações extrajudiciais, é determinante para resguardar direitos antes ou durante uma demanda judicial.',
      'Na Coelho & Tavares Advocacia, avaliamos a prova documental e a viabilidade jurídica de cada medida, buscando soluções extrajudiciais seguras ou conduzindo o processo cível com rigor técnico.',
    ],
    services: [
      'Direito de vizinhança: medidas urgentes e ações reparatórias por infiltrações, rachaduras e danos estruturais causados por obras ou imóveis vizinhos',
      'Responsabilidade civil: ações de indenização por danos materiais (danos emergentes e lucros cessantes) e danos morais',
      'Regularização de imóveis urbanos e rurais (usucapião judicial ou extrajudicial e adjudicação compulsória)',
      'Elaboração, revisão e rescisão de contratos civis de compra e venda, locação e prestação de serviços',
      'Ações possessórias e cobrança judicial ou extrajudicial de créditos e obrigações',
    ],
    pertinentSituations: [
      'Quando reforma, construção ou vazamento no imóvel vizinho causa avarias, infiltração ou risco à estrutura da sua casa',
      'Em eventos causados por terceiros que gerem despesas comprovadas, perda de renda ou ofensa a direitos da personalidade',
      'Na regularização registral de imóvel adquirido apenas por contrato particular ou posse prolongada',
      'Antes de assinar contratos patrimoniais relevantes de compra, venda ou locação',
    ],
    faqs: [
      {
        question: 'Uma obra ou infiltração do vizinho causou danos no meu imóvel. Como proceder?',
        answer:
          'O Código Civil estabelece limites ao uso da propriedade para preservar a segurança, o sossego e a saúde dos vizinhos. Recomenda-se registrar imediatamente os danos com fotos e vídeos datados, solicitar parecer técnico ou orçamentos de reparo e buscar orientação jurídica.\n\nConforme a gravidade e o risco estrutural, avalia-se desde notificação extrajudicial até pedido judicial urgente para adequação ou suspensão da obra e reparação dos prejuízos comprovados.',
      },
      {
        question: 'Qual é a diferença entre danos materiais e danos morais em uma ação cível?',
        answer:
          'Os danos materiais correspondem ao prejuízo patrimonial efetivo que pode ser demonstrado documentalmente, abrangendo tanto o que foi gasto diretamente (danos emergentes) quanto o que comprovadamente se deixou de auferir (lucros cessantes).\n\nJá o dano moral refere-se à violação relevante a direitos da personalidade (como honra, imagem, integridade física ou dignidade), sendo avaliado pelo Judiciário conforme a gravidade do fato e as provas apresentadas, não se confundindo com meros dissabores cotidianos.',
      },
      {
        question: 'É possível regularizar um imóvel que possui apenas contrato particular de compra e venda?',
        answer:
          'Dependendo do histórico da aquisição, do tempo de posse mansa e pacífica e da documentação existente, a legislação prevê instrumentos como a adjudicação compulsória ou a usucapião (judicial ou em cartório), cuja escolha exige análise prévia da matrícula e dos documentos do imóvel.',
      },
    ],
    relatedArticleSlugs: [
      'direito-de-vizinhanca-danos-no-imovel-infiltracao-obras',
      'indenizacao-danos-materiais-e-morais-quando-cabe',
    ],
    leadPartnerSlug: 'arinaldo-tavares-dos-santos-junior',
    leadPartnerRoleLabel: 'Referência técnica em Direito Civil',
    seoTitle: 'Direito Civil: Direito de Vizinhança e Danos Materiais e Morais | Coelho & Tavares',
    seoDescription:
      'Atuação em Direito Civil pela Coelho & Tavares Advocacia: direito de vizinhança com danos no imóvel, indenização por danos materiais e morais, imóveis e contratos.',
  },
  {
    slug: 'direito-empresarial',
    route: '/areas-de-atuacao/direito-empresarial',
    name: 'Direito Empresarial',
    shortName: 'Empresarial',
    featured: false,
    eyebrow: 'Consultoria Contínua, Contratos, Compliance e Defesa Empresarial',
    heroHeadline: 'DIREITO EMPRESARIAL PARA SEGURANÇA JURÍDICA E PREVENÇÃO DE RISCOS.',
    heroLead:
      'Consultoria jurídica contínua para empresas e empresários, contratos comerciais, compliance, negociação de conflitos e defesa judicial nas esferas cível, trabalhista e consumerista.',
    homeSummary:
      'Consultoria empresarial contínua, contratos comerciais, compliance e prevenção de riscos, negociação de acordos e defesa judicial em demandas comerciais, trabalhistas e de consumo.',
    clientRelevance:
      'Estrutura juridicamente a operação empresarial, adequa rotinas à legislação e reduz passivos judiciais com atuação preventiva e contenciosa integrada.',
    heroImage: '/images/areas/area-empresarial',
    heroImageAlt:
      'Empreendedora e consultor jurídico revisando contratos empresariais e rotinas de compliance',
    overviewParagraphs: [
      'A condução segura de um negócio exige suporte jurídico contínuo capaz de prevenir passivos antes que se transformem em litígios e defender firmemente a empresa quando demandas judiciais são instauradas.',
      'Na Coelho & Tavares Advocacia, oferecemos atuação empresarial estruturada que combina consultoria preventiva, elaboração e revisão criteriosa de contratos, compliance, negociação extrajudicial e defesa técnica perante o Judiciário.',
      'Nossa visão integrada abrange relações comerciais, responsabilidade civil empresarial, Direito do Trabalho para empregadores e defesa em relações de consumo, acompanhando o empresário em cada decisão relevante.',
    ],
    services: [
      'Consultoria jurídica empresarial: orientação jurídica contínua para empresas e empresários',
      'Elaboração e revisão de contratos empresariais: contratos comerciais, prestação de serviços, parcerias e fornecimento',
      'Defesa em processos judiciais: atuação em demandas envolvendo relações comerciais, contratos e responsabilidade civil empresarial',
      'Direito do Trabalho empresarial: assessoria preventiva para empregadores, elaboração de documentos e defesa em reclamações trabalhistas',
      'Compliance e prevenção de riscos: adequação de práticas empresariais à legislação e redução de passivos jurídicos',
      'Negociação e resolução de conflitos: atuação em acordos comerciais e extrajudiciais',
      'Assessoria em relações de consumo: defesa de empresas em demandas consumeristas',
    ],
    pertinentSituations: [
      'Necessidade de orientação jurídica contínua para decisões gerenciais, parcerias e expansão comercial',
      'Elaboração ou revisão de contratos com fornecedores, prestadores de serviços e parceiros comerciais',
      'Adequação de rotinas internas de compliance e prevenção de passivos trabalhistas, cíveis e consumeristas',
      'Recebimento de ações judiciais comerciais, consumeristas ou trabalhistas que exijam defesa técnica estruturada',
      'Condução de negociações comerciais e acordos extrajudiciais para resolução célere de conflitos',
    ],
    faqs: [
      {
        question: 'Como funciona a consultoria jurídica empresarial contínua?',
        answer:
          'Consiste no acompanhamento próximo da rotina da empresa para tirar dúvidas preventivas, revisar contratos antes da assinatura, adequar práticas internas à legislação vigente e agir rapidamente diante de notificações ou conflitos comerciais.',
      },
      {
        question: 'Recebi uma notificação de reclamação trabalhista ou ação de consumo contra minha empresa. Qual deve ser a primeira providência?',
        answer:
          'É fundamental procurar assessoria jurídica imediatamente após o recebimento da notificação, pois há prazos estritos para levantar toda a documentação comprobatória e estruturar a contestação técnica ou avaliar a viabilidade de acordo seguro.',
      },
      {
        question: 'Por que investir em compliance e revisão contratual preventiva?',
        answer:
          'Adequar práticas comerciais, trabalhistas e de atendimento ao consumidor à legislação reduz significativamente a exposição a autuações, nulidades contratuais e condenações judiciais evitáveis.',
      },
    ],
    relatedArticleSlugs: ['defesa-trabalhista-empresarial-provas-prevencao-passivos'],
    leadPartnerSlug: 'arinaldo-tavares-dos-santos-junior',
    leadPartnerRoleLabel: 'Referência técnica em Direito Empresarial',
    seoTitle: 'Direito Empresarial, Contratos e Compliance | Coelho & Tavares Advocacia',
    seoDescription:
      'Consultoria jurídica empresarial, contratos, compliance, negociação de conflitos e defesa judicial trabalhista, cível e consumerista pela Coelho & Tavares Advocacia.',
  },
];

export function getSpecialtyBySlug(slug: string): SpecialtyItem | undefined {
  return specialties.find((item) => item.slug === slug);
}
