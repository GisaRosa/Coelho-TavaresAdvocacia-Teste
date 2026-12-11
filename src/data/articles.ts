export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalArticle {
  slug: string;
  route: string;
  title: string;
  excerpt: string;
  specialtySlug: string;
  specialtyName: string;
  authorSlug: string;
  authorName: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  sections: ArticleSection[];
}

export const articles: LegalArticle[] = [
  {
    slug: 'salario-maternidade-desempregada-autonoma-mei-direitos-inss',
    route: '/artigos/salario-maternidade-desempregada-autonoma-mei-direitos-inss',
    title:
      'Salário-Maternidade no INSS: quem tem direito mesmo estando desempregada, autônoma, MEI ou trabalhadora rural',
    excerpt:
      'Saiba como funciona o período de graça para mães desempregadas, quais documentos comprovam o direito e o que fazer quando o INSS nega o benefício.',
    specialtySlug: 'direito-previdenciario',
    specialtyName: 'Direito Previdenciário',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-salario-maternidade',
    coverAlt:
      'Mãe segurando delicadamente a mão do bebê recém-nascido próxima à janela iluminada, simbolizando a proteção do Salário-Maternidade',
    sections: [
      {
        heading: 'Mães desempregadas também podem receber Salário-Maternidade',
        paragraphs: [
          'Uma das dúvidas mais frequentes no escritório é a da mulher que estava sem emprego formal quando o bebê nasceu. A legislação previdenciária garante que quem já trabalhou de carteira assinada ou contribuiu para o INSS mantém a chamada “qualidade de segurada” por um período após sair do emprego, que geralmente varia de 12 a 36 meses, conforme o histórico contributivo e eventual recebimento de seguro-desemprego.',
          'Se o parto, a adoção ou mesmo um aborto espontâneo não criminoso ocorrer dentro desse período de proteção (período de graça), é possível avaliar o cabimento do Salário-Maternidade perante o INSS, observados os requisitos legais e o histórico contributivo de cada segurada.',
        ],
      },
      {
        heading: 'Autônomas, MEI, contribuintes facultativas e trabalhadoras rurais',
        paragraphs: [
          'Além das trabalhadoras que tiveram carteira assinada, contam com proteção previdenciária as mulheres que recolhem como contribuintes individuais (autônomas), microempreendedoras individuais (MEI), seguradas facultativas (donas de casa e estudantes que contribuem) e trabalhadoras rurais em regime de economia familiar.',
          'Após decisão vinculante do Supremo Tribunal Federal (STF), deixou-se de exigir a carência mínima de dez contribuições mensais para autônomas, MEIs e facultativas, bastando comprovar contribuição válida anterior ao nascimento ou fato gerador.',
        ],
      },
      {
        heading: 'Prazo de até 5 anos para pedir e reversão de negativas do INSS',
        paragraphs: [
          'Caso a criança tenha menos de 5 anos de idade e a mãe não tenha recebido o benefício na época do parto, ainda é possível requerer o pagamento integral de todas as parcelas atrasadas com correção monetária.',
          'Quando o INSS indefere o pedido por falha no extrato do CNIS, cálculo incorreto do período de graça ou desconsideração de provas rurais, a análise jurídica especializada permite recorrer ou acionar a Justiça Federal para garantir o direito.',
        ],
      },
    ],
  },
  {
    slug: 'trabalho-sem-carteira-assinada-vinculo-informal-direitos',
    route: '/artigos/trabalho-sem-carteira-assinada-vinculo-informal-direitos',
    title:
      'Trabalho sem carteira assinada: quais são os seus direitos e como provar o vínculo na Justiça',
    excerpt:
      'Trabalhou na informalidade cumprindo horário e ordens? Veja quais verbas a legislação prevê, FGTS, férias, 13º, horas extras e INSS, e quais documentos ajudam a demonstrar o vínculo.',
    specialtySlug: 'direito-trabalhista',
    specialtyName: 'Direito Trabalhista',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-trabalho-sem-carteira',
    coverAlt:
      'Trabalhador em oficina de costura conduzindo tecido azul-marinho ao lado de carteira de trabalho não anotada',
    sections: [
      {
        heading: 'Trabalhar na informalidade não retira nenhum direito previsto na CLT',
        paragraphs: [
          'Em confecções, facções, lojas, entregas, restaurantes e serviços em geral, ainda é muito comum encontrar trabalhadores mantidos meses ou anos sem registro formal (“trabalhando clandestinamente”), recebendo por semana, quinzena ou produção sob a promessa de futura assinatura da carteira.',
          'Na Justiça do Trabalho prevalece o princípio da primazia da realidade: o que vale é a verdade do dia a dia. Sempre que houver trabalho habitual, remunerado, pessoal e sob ordens ou horários definidos pelo patrão, o vínculo de emprego existe por força de lei.',
        ],
      },
      {
        heading: 'Quais verbas o trabalhador sem registro passa a receber',
        paragraphs: [
          'Reconhecido o vínculo empregatício, o empregador é condenado a assinar a Carteira de Trabalho com as datas reais de entrada e saída (assegurando a contagem desse tempo no INSS) e a quitar integralmente férias vencidas e proporcionais com 1/3, todos os 13º salários e os depósitos do FGTS de todo o contrato.',
          'Havendo dispensa sem justa causa ou saída por rescisão indireta, somam-se ainda aviso prévio indenizado, multa de 40% sobre o FGTS, indenização do seguro-desemprego e eventuais horas extras, adicional noturno ou insalubridade.',
        ],
      },
      {
        heading: 'Como comprovar o trabalho mesmo sem contrato assinado',
        paragraphs: [
          'Mensagens e áudios de WhatsApp com ordens ou cobrança de horários, extratos bancários com transferências PIX recorrentes, fardamento, fotos no ambiente de serviço e o depoimento de testemunhas constituem provas sólidas para demonstrar a relação de emprego, respeitado o prazo de até 2 anos após a saída para ingressar com a ação.',
        ],
      },
    ],
  },
  {
    slug: 'bpc-loas-idoso-pessoa-com-deficiencia-requisitos-inss',
    route: '/artigos/bpc-loas-idoso-pessoa-com-deficiencia-requisitos-inss',
    title:
      'BPC/LOAS: quem tem direito a um salário-mínimo mensal para idosos e pessoas com deficiência sem nunca ter pago o INSS',
    excerpt:
      'Entenda os critérios de renda familiar, CadÚnico, avaliação médica e social para pessoas com deficiência, autismo (TEA), doenças graves ou idosos a partir de 65 anos.',
    specialtySlug: 'direito-previdenciario',
    specialtyName: 'Direito Previdenciário',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingTime: '6 min de leitura',
    coverImage: '/images/artigos/artigo-bpc-loas',
    coverAlt:
      'Atendimento jurídico humanizado a cidadão idoso com análise cuidadosa de documentos previdenciários e assistenciais',
    sections: [
      {
        heading: 'O que é o BPC/LOAS e quem pode solicitar',
        paragraphs: [
          'O Benefício de Prestação Continuada (BPC), previsto na Lei Orgânica da Assistência Social (LOAS), garante o pagamento mensal de um salário-mínimo a dois grupos que vivam em situação de vulnerabilidade econômica: pessoas idosas com 65 anos ou mais e pessoas de qualquer idade (inclusive crianças) com deficiência física, mental, intelectual, sensorial ou Transtorno do Espectro Autista (TEA) que gere impedimento de longo prazo.',
          'Por se tratar de benefício assistencial e não de aposentadoria, não é exigido que o requerente tenha trabalhado de carteira assinada ou realizado contribuições anteriores ao INSS.',
        ],
      },
      {
        heading: 'Como é calculada a renda da família e quais gastos podem ser descontados',
        paragraphs: [
          'Muitos pedidos são negados automaticamente pelo INSS sob a alegação de que a renda por pessoa da casa ultrapassa 1/4 do salário-mínimo. Contudo, a Justiça flexibiliza esse critério ao analisar a realidade concreta do lar e permite excluir do cálculo gastos comprovados com medicamentos contínuos, fraldas, alimentação especial e tratamentos de saúde não fornecidos gratuitamente pelo SUS.',
          'Além disso, um BPC ou uma aposentadoria de até um salário-mínimo já recebida por outro idoso ou pessoa com deficiência da mesma residência não entra na conta para prejudicar o novo pedido.',
        ],
      },
      {
        heading: 'Importância do CadÚnico atualizado e dos laudos médicos',
        paragraphs: [
          'Antes do protocolo, é indispensável que o Cadastro Único (CadÚnico) no CRAS esteja atualizado há menos de dois anos e reflita exatamente quem mora sob o mesmo teto. Nos casos de deficiência ou autismo, organizar laudos atualizados com CID, receitas e relatórios multidisciplinares faz toda a diferença tanto na perícia médica quanto na avaliação social.',
        ],
      },
    ],
  },
  {
    slug: 'auxilio-acidente-inss-sequela-quem-tem-direito',
    route: '/artigos/auxilio-acidente-inss-sequela-quem-tem-direito',
    title:
      'Auxílio-Acidente do INSS: o benefício mensal pago a quem ficou com sequela e continua trabalhando',
    excerpt:
      'Sofreu acidente de trabalho, de moto ou doméstico e ficou com redução da força ou movimento? Entenda em quais hipóteses a legislação prevê esse benefício indenizatório no INSS.',
    specialtySlug: 'direito-previdenciario',
    specialtyName: 'Direito Previdenciário',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-auxilio-acidente',
    coverAlt:
      'Trabalhador em atividade cotidiana utilizando órtese discreta no punho após recuperação de acidente',
    sections: [
      {
        heading: 'Uma indenização mensal que muita gente desconhece após a alta do INSS',
        paragraphs: [
          'Muitos segurados acreditam que o INSS só paga benefício enquanto a pessoa está totalmente afastada (auxílio por incapacidade temporária). Ao receberem alta e voltarem ao emprego, mesmo convivendo com pinos cirúrgicos, limitação de movimento, perda parcial de força, encurtamento de membro ou lesão ortopédica permanente, deixam de reivindicar seu direito.',
          'O artigo 86 da Lei nº 8.213/91 assegura o Auxílio-Acidente sempre que, após a consolidação das lesões, restar sequela definitiva que reduza a capacidade para o trabalho habitual ou exija maior esforço físico para realizar as mesmas tarefas.',
        ],
      },
      {
        heading: 'Vale para acidente de qualquer natureza e acumula com o salário',
        paragraphs: [
          'O direito não se limita a acidentes ocorridos dentro da empresa: acidentes de moto ou carro nos fins de semana, quedas domésticas e traumas esportivos também geram direito ao Auxílio-Acidente para empregados de carteira assinada, trabalhadores avulsos e segurados especiais (rurais).',
          'Por ser verba indenizatória, o benefício é pago mensalmente (inclusive com abono anual/13º) até a aposentadoria, permitindo que o trabalhador siga trabalhando normalmente de carteira assinada.',
        ],
      },
    ],
  },
  {
    slug: 'rescisao-indireta-falta-grave-empregador-direitos-trabalhador',
    route: '/artigos/rescisao-indireta-falta-grave-empregador-direitos-trabalhador',
    title:
      'Rescisão Indireta: quando o trabalhador pode sair da empresa recebendo todos os seus direitos',
    excerpt:
      'Atraso de salário, FGTS sem depósito, falta de registro ou humilhações no trabalho? Entenda como funciona a “justa causa no patrão” antes de pedir demissão.',
    specialtySlug: 'direito-trabalhista',
    specialtyName: 'Direito Trabalhista',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-rescisao-indireta',
    coverAlt:
      'Trabalhador conferindo comprovantes e extrato no celular em mesa iluminada antes de buscar orientação trabalhista',
    sections: [
      {
        heading: 'Por que não pedir demissão quando a empresa descumpre a lei',
        paragraphs: [
          'Diante de abusos cotidianos ou descumprimento contratual, muitos trabalhadores chegam ao limite e pedem demissão, abrindo mão do aviso prévio indenizado, da multa de 40% do FGTS, do saque integral do fundo e das parcelas do seguro-desemprego.',
          'O artigo 483 da CLT protege o empregado por meio da Rescisão Indireta, conhecida como a “justa causa aplicada ao empregador”. Quando comprovada a falta grave da empresa, a Justiça declara encerrado o contrato garantindo ao trabalhador 100% das verbas de uma demissão sem justa causa.',
        ],
      },
      {
        heading: 'Faltas graves mais comuns que autorizam a Rescisão Indireta',
        paragraphs: [
          'Entre os motivos amplamente reconhecidos pelos Tribunais do Trabalho estão a ausência ou irregularidade reiterada nos depósitos do FGTS, atrasos frequentes de salário, manutenção do trabalhador sem carteira assinada, não pagamento habitual de horas extras, exposição a perigo sem EPI adequado e tratamento humilhante ou assédio moral.',
          'O passo mais seguro é consultar um advogado trabalhista antes de sair, para auditar o extrato do FGTS, organizar as provas e definir se o afastamento será imediato ou durante o curso da ação.',
        ],
      },
    ],
  },
  {
    slug: 'pensao-alimenticia-guarda-dos-filhos-como-funciona',
    route: '/artigos/pensao-alimenticia-guarda-dos-filhos-como-funciona',
    title:
      'Pensão alimentícia e guarda dos filhos: como a Justiça define o valor justo e o regime de convivência',
    excerpt:
      'Entenda como funcionam os alimentos provisórios fixados logo no início da ação, a guarda compartilhada ou unilateral e a proteção integral da criança.',
    specialtySlug: 'familia-e-sucessoes',
    specialtyName: 'Família e Sucessões',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-pensao-guarda',
    coverAlt:
      'Mão de mãe ou pai segurando com carinho a mão de uma criança sob luz dourada da tarde, simbolizando proteção e cuidado familiar',
    sections: [
      {
        heading: 'Como é calculado o valor da pensão alimentícia',
        paragraphs: [
          'Ao contrário do mito popular de que a pensão é sempre limitada a 30% do salário, a legislação civil determina o equilíbrio entre três fatores: as necessidades reais da criança ou adolescente (alimentação, moradia, escola, saúde, vestuário e lazer), a capacidade financeira real de quem paga e a proporcionalidade entre os genitores.',
          'Logo ao protocolar a ação com a prova do parentesco, o juiz fixa os chamados “alimentos provisórios”, garantindo que o filho comece a receber suporte financeiro imediatamente, inclusive mediante desconto direto em folha de pagamento quando o genitor possui vínculo formal ou benefício previdenciário.',
        ],
      },
      {
        heading: 'Guarda compartilhada, residência fixa e rotina da criança',
        paragraphs: [
          'Na guarda compartilhada, regra geral no Direito brasileiro, pai e mãe dividem as decisões importantes sobre a vida do filho, mas a criança mantém uma residência de referência fixa, evitando uma rotina instável, com dias e horários claros de convivência estabelecidos judicialmente.',
          'Importante destacar que a guarda compartilhada não isenta o pagamento da pensão alimentícia. E, sempre que houver risco ao bem-estar do menor, é possível requerer a guarda unilateral com regime de visitas protegido.',
        ],
      },
    ],
  },
  {
    slug: 'execucao-de-alimentos-pensao-atrasada-prisao-penhora',
    route: '/artigos/execucao-de-alimentos-pensao-atrasada-prisao-penhora',
    title:
      'Execução de alimentos: o que fazer quando a pensão atrasa e quando cabem prisão civil ou penhora de bens',
    excerpt:
      'Basta um único mês de pensão judicial em atraso para acionar a Justiça. Saiba a diferença entre o rito da prisão civil e o da penhora de contas, veículos e FGTS.',
    specialtySlug: 'familia-e-sucessoes',
    specialtyName: 'Família e Sucessões',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-06',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-execucao-alimentos',
    coverAlt:
      'Mãe organizando caderno escolar, material do filho e pasta jurídica sobre mesa de madeira em ambiente residencial',
    sections: [
      {
        heading: 'Não é preciso esperar acumular três meses para cobrar a pensão',
        paragraphs: [
          'Existe uma crença equivocada de que só é possível cobrar pensão alimentícia na Justiça após três meses de inadimplência. Na verdade, havendo sentença ou acordo homologado judicialmente, basta um único dia de atraso em uma parcela para ingressar com o cumprimento de sentença (execução de alimentos).',
          'Importante: acordos feitos apenas “de boca” entre os pais não permitem cobrança direta com pedido de prisão; por isso, formalizar a pensão judicialmente é essencial para a segurança do filho.',
        ],
      },
      {
        heading: 'Rito da prisão civil e rito da penhora de contas e bens',
        paragraphs: [
          'Para cobrar as três últimas parcelas vencidas antes da ação (mais as que vencerem durante o processo), a lei permite o rito de coerção pessoal: o devedor é intimado para pagar em 3 dias, provar que pagou ou justificar impossibilidade absoluta, sob pena de protesto do nome e decretação de prisão civil em regime fechado de 1 a 3 meses, sendo que o cumprimento da prisão não perdoa a dívida.',
          'Já para períodos mais antigos, utiliza-se o rito da penhora, que autoriza bloqueio imediato de valores via sistema Sisbajud (contas e PIX), penhora de veículos, imóveis e, em diversas decisões judiciais, até mesmo saldo de FGTS do devedor para quitar o sustento alimentar da criança.',
        ],
      },
    ],
  },
  {
    slug: 'planejamento-sucessorio-familiar-protecao-patrimonio',
    route: '/artigos/planejamento-sucessorio-familiar-protecao-patrimonio',
    title:
      'Planejamento sucessório: como organizar a transmissão de bens em vida e evitar conflitos no futuro',
    excerpt:
      'Conheça instrumentos legais seguros, como doação com reserva de usufruto, testamento e organização documental, que reduzem custos de inventário e protegem a família.',
    specialtySlug: 'familia-e-sucessoes',
    specialtyName: 'Família e Sucessões',
    authorSlug: 'miriam-da-silva-coelho',
    authorName: 'Míriam da Silva Coelho',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-planejamento-sucessorio',
    coverAlt:
      'Chaves de imóvel e pastas patrimoniais sobre mesa de madeira sob luz suave, simbolizando planejamento sucessório familiar',
    sections: [
      {
        heading: 'Planejar em vida não é privilégio apenas de grandes fortunas',
        paragraphs: [
          'Qualquer família que construiu com esforço uma casa, um terreno, pequenas economias ou um comércio local pode enfrentar anos de desgaste emocional, bloqueio de bens e despesas elevadas caso deixe toda a regularização para um inventário litigioso no futuro.',
          'O planejamento sucessório organiza juridicamente a vontade dos titulares em vida, respeitando a parte legítima obrigatória dos herdeiros necessários (50% do patrimônio) e prevenindo disputas entre filhos e cônjuges.',
        ],
      },
      {
        heading: 'Doação com reserva de usufruto, testamento e regularização prévia',
        paragraphs: [
          'Entre as soluções mais acessíveis e seguras está a doação de imóveis aos filhos com reserva de usufruto vitalício, garantindo aos pais o direito intocável de morar no bem ou receber seus aluguéis enquanto viverem, com cláusulas de impenhorabilidade e incomunicabilidade.',
          'Conforme a realidade de cada família, o testamento público, a previdência privada e a regularização prévia de escrituras completam uma transição patrimonial serena, econômica e juridicamente blindada.',
        ],
      },
    ],
  },
  {
    slug: 'direito-de-vizinhanca-danos-no-imovel-infiltracao-obras',
    route: '/artigos/direito-de-vizinhanca-danos-no-imovel-infiltracao-obras',
    title:
      'Direito de vizinhança e danos no imóvel: infiltrações, rachaduras por obra vizinha e dever de indenizar',
    excerpt:
      'Obra ao lado rachou sua parede, causou infiltração ou colocou sua casa em risco? Veja como o Código Civil protege sua moradia e obriga o reparo imediato.',
    specialtySlug: 'direito-civil',
    specialtyName: 'Direito Civil',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-direito-vizinhanca',
    coverAlt:
      'Inspeção documental de parede residencial com rachaduras e infiltração causadas por construção vizinha',
    sections: [
      {
        heading: 'Limites legais ao uso da propriedade e proteção da sua casa',
        paragraphs: [
          'O Código Civil brasileiro (artigos 1.277 a 1.313) estabelece que nenhum proprietário ou construtor pode utilizar seu terreno de modo a prejudicar a segurança, o sossego e a saúde dos moradores vizinhos. Reforma ou construção que provoca trincas, rachaduras estruturais, queda de reboco, entupimento de calhas ou infiltrações no imóvel ao lado gera responsabilidade direta de reparar.',
          'Também violam o direito de vizinhança a abertura irregular de janelas a menos de um metro e meio da divisa devassando a privacidade alheia, o escoamento indevido de águas e ruídos excessivos fora dos limites toleráveis.',
        ],
      },
      {
        heading: 'Embargo urgente de obra perigosa e reparação integral dos estragos',
        paragraphs: [
          'Quando uma obra vizinha ameaça a estrutura da sua residência ou muro, é possível requerer medida judicial urgente (ação de nunciação de obra nova ou tutela inibitória) para suspender imediatamente os serviços até que sejam adotadas medidas técnicas de contenção e segurança.',
          'Reunir fotos e vídeos datados, laudo ou parecer técnico, orçamentos de conserto e notificações enviadas ao responsável permite exigir na Justiça tanto a reforma completa dos danos no imóvel quanto indenização pelos prejuízos materiais e pelo transtorno moral vivenciado pela família.',
        ],
      },
    ],
  },
  {
    slug: 'indenizacao-danos-materiais-e-morais-quando-cabe',
    route: '/artigos/indenizacao-danos-materiais-e-morais-quando-cabe',
    title:
      'Direito à indenização por danos materiais e morais: quando a lei obriga a reparar prejuízos e ofensas',
    excerpt:
      'Entenda a diferença entre o ressarcimento do que você gastou ou deixou de ganhar (lucros cessantes) e a compensação por violação à honra, saúde e dignidade.',
    specialtySlug: 'direito-civil',
    specialtyName: 'Direito Civil',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-danos-materiais-morais',
    coverAlt:
      'Registros fotográficos de avarias patrimoniais e comprovantes organizados sobre mesa de advocacia cível',
    sections: [
      {
        heading: 'Danos materiais: prejuízos diretos e dias em que você ficou sem trabalhar',
        paragraphs: [
          'Pelos artigos 186 e 927 do Código Civil, todo aquele que, por ação imprudente, negligência ou ato ilícito, causa dano a outra pessoa fica obrigado a repará-lo. O dano material divide-se em duas frentes muito importantes: os danos emergentes (tudo o que saiu do seu bolso imediatamente, como conserto de veículo, reparo de imóvel, remédios e despesas hospitalares) e os lucros cessantes.',
          'Os lucros cessantes garantem o pagamento de tudo o que o trabalhador autônomo, motorista, comerciante ou profissional deixou razoavelmente de ganhar durante os dias em que ficou impossibilitado de trabalhar ou teve sua ferramenta de trabalho danificada por culpa de terceiros.',
        ],
      },
      {
        heading: 'Quando se configura o dano moral indenizável',
        paragraphs: [
          'Já o dano moral protege os direitos da personalidade, a honra, a imagem, o nome limpo, a integridade física e a paz psicológica. Ele vai além de um mero aborrecimento cotidiano: ocorre em situações como acidentes com lesão corporal, exposição vexatória ou difamação, inscrição indevida em cadastros de inadimplentes, perda do tempo útil diante de descaso grave ou privação prolongada de serviços essenciais como água, energia e moradia segura.',
          'Guardar notas fiscais, boletins de ocorrência, orçamentos, conversas e testemunhas é o alicerce para comprovar o nexo entre a conduta do causador e o valor justo da indenização.',
        ],
      },
    ],
  },
  {
    slug: 'vicio-do-produto-prazo-garantia-troca-devolucao',
    route: '/artigos/vicio-do-produto-prazo-garantia-troca-devolucao',
    title:
      'Vício do produto no Código de Defesa do Consumidor: prazo de reparo, troca imediata e devolução do valor',
    excerpt:
      'Comprou celular, eletrodoméstico, móvel ou veículo e apresentou defeito? Saiba quando a loja ou fabricante é obrigada a trocar ou devolver seu dinheiro corrigido.',
    specialtySlug: 'direito-do-consumidor',
    specialtyName: 'Direito do Consumidor',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-vicio-produto',
    coverAlt:
      'Consumidor examinando eletrodoméstico com defeito ao lado da embalagem original sobre mesa residencial',
    sections: [
      {
        heading: 'A regra dos 30 dias e os casos em que a troca deve ser imediata',
        paragraphs: [
          'Quando um produto novo apresenta defeito de fabricação ou mau funcionamento (vício do produto), tanto o fabricante quanto a loja que realizou a venda respondem solidariamente perante o consumidor, ou seja, a loja não pode simplesmente “lavar as mãos” quando você busca solução.',
          'Pelo artigo 18 do Código de Defesa do Consumidor, a assistência técnica tem o prazo máximo de 30 dias corridos para sanar o problema perfeitamente. Passado esse prazo sem solução (ou se o defeito voltar a aparecer), nasce para o consumidor o direito de escolher entre: exigir um produto novo igual, receber de volta todo o valor pago atualizado ou obter abatimento proporcional do preço. Além disso, tratando-se de produto essencial (como geladeira, fogão ou aparelho indispensável à saúde/trabalho), a exigência de troca ou restituição pode ser imediata, sem esperar os 30 dias.',
        ],
      },
      {
        heading: 'Prazos de garantia legal e o chamado “vício oculto”',
        paragraphs: [
          'Mesmo que a loja não dê garantia contratual, a lei garante 30 dias para reclamar de bens não duráveis e 90 dias para bens duráveis (eletrônicos, eletrodomésticos, móveis, automóveis). E atenção: quando o defeito é interno e só se manifesta meses depois do uso normal (vício oculto), o prazo de 90 dias só começa a contar a partir do dia em que o problema ficou evidente para o consumidor.',
        ],
      },
    ],
  },
  {
    slug: 'cobranca-indevida-negativacao-direitos-consumidor',
    route: '/artigos/cobranca-indevida-negativacao-direitos-consumidor',
    title:
      'Cobrança indevida, descontos não autorizados e nome no SPC/Serasa: como se defender e ser restituído',
    excerpt:
      'Veja quando o consumidor tem direito à devolução em dobro dos valores cobrados indevidamente, liminar para limpar o nome e indenização por danos morais.',
    specialtySlug: 'direito-do-consumidor',
    specialtyName: 'Direito do Consumidor',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-cobranca-indevida',
    coverAlt:
      'Análise de fatura e extrato financeiro sobre mesa de madeira com calculadora para identificação de cobrança indevida',
    sections: [
      {
        heading: 'Descontos misteriosos, dívida já paga e repetição do indébito em dobro',
        paragraphs: [
          'Cobranças por serviços nunca contratados, tarifas bancárias embutidas sem autorização, empréstimos consignados ou cartões RMC lançados em benefícios do INSS e cobrança de conta já quitada são abusos recorrentes contra o cidadão.',
          'O parágrafo único do artigo 42 do Código de Defesa do Consumidor estabelece que o consumidor cobrado em quantia indevida tem direito à devolução em dobro do que pagou em excesso, acrescida de correção monetária e juros legais, salvo hipótese de engano justificável comprovado pelo fornecedor.',
        ],
      },
      {
        heading: 'Liminar para exclusão do SPC/Serasa e indenização por dano moral',
        paragraphs: [
          'Quando uma empresa inscreve o nome do consumidor nos órgãos de proteção ao crédito (SPC, Serasa, Boa Vista) por dívida inexistente ou já paga, o prejuízo à credibilidade é imediato. Nesses casos, é possível pleitear tutela de urgência (liminar) para retirar a restrição em poucos dias sob pena de multa diária, além de indenização por danos morais conforme a jurisprudência consolidada dos tribunais.',
        ],
      },
    ],
  },
  {
    slug: 'defesa-trabalhista-empresarial-provas-prevencao-passivos',
    route: '/artigos/defesa-trabalhista-empresarial-provas-prevencao-passivos',
    title:
      'Defesa trabalhista empresarial: organização documental, contestação estratégica e proteção do negócio',
    excerpt:
      'Recebeu notificação da Justiça do Trabalho ou precisa prevenir condenações? Veja como recibos, controle de jornada e defesa técnica protegem o empregador.',
    specialtySlug: 'direito-empresarial',
    specialtyName: 'Direito Empresarial',
    authorSlug: 'arinaldo-tavares-dos-santos-junior',
    authorName: 'Arinaldo Tavares dos Santos Júnior',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    readingTime: '5 min de leitura',
    coverImage: '/images/artigos/artigo-defesa-trabalhista-empresarial',
    coverAlt:
      'Reunião empresarial e jurídica analisando pastas organizadas de conformidade e registros trabalhistas',
    sections: [
      {
        heading: 'O que fazer imediatamente ao receber uma notificação trabalhista',
        paragraphs: [
          'Para comerciantes, oficinas de confecção e pequenas ou médias empresas, uma reclamação trabalhista mal conduzida pode comprometer seriamente o caixa e o patrimônio dos sócios. O maior erro do empregador é deixar para reunir documentos na véspera da audiência ou comparecer sem preparo probatório.',
          'Assim que a notificação chega, a defesa empresarial precisa auditar contratos, cartões ou registros de ponto, recibos salariais discriminados, comprovantes de entrega de EPIs, extratos de FGTS e conversas corporativas, estruturando uma contestação técnica específica para cada pedido.',
        ],
      },
      {
        heading: 'Prevenção de passivos e condução segura em audiências e acordos',
        paragraphs: [
          'No processo do trabalho, grande parte do ônus de provar pagamentos e jornadas recai documentalmente sobre a empresa. Uma assessoria jurídica experiente avalia com realismo os riscos de cada tópico da ação, distinguindo cobranças indevidas que devem ser firmemente impugnadas de situações em que um acordo homologado em juízo, com quitação segura e parcelamento viável, protege a continuidade do negócio.',
          'De modo preventivo, ajustar recibos, prazos rescisórios e contratos de trabalho evita que falhas formais gerem novas ações no futuro.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): LegalArticle | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesBySpecialty(specialtySlug: string): LegalArticle[] {
  return articles.filter((article) => article.specialtySlug === specialtySlug);
}
