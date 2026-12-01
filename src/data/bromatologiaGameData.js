// ============================================================================
// BANCO DE DESAFIOS DO JOGO EDUCATIVO — BROMATOLOGIA E TECNOLOGIA DE ALIMENTOS
// Todo conteúdo, resposta, explicação e referência foi conferido nas apostilas:
// - Aula 02 - Amostragem (Análises de Alimentos)
// - Aula 03 - Água nos Alimentos
// - Aula 05 - Proteínas
// - Aula 06 - Lipídeos
// - Aula 07 - Deterioração dos Alimentos
// - Apostila Aula 7 - Princípios de Conservação de Alimentos
// ============================================================================

export const GAME_EXAM_TOPICS = [
  {
    id: 'deterioracao',
    nome: 'Deterioração dos alimentos',
    descricao: 'Sinais, características, causas e consequências',
  },
  {
    id: 'contaminacao',
    nome: 'Contaminação microbiana',
    descricao: 'Conceito, princípios, causas e consequências',
  },
  {
    id: 'fisico_quimica',
    nome: 'Determinações físico-químicas',
    descricao: 'Umidade, Aw, proteínas (Kjeldahl), amostragem e lacunas informadas',
  },
  {
    id: 'conservacao',
    nome: 'Conservação dos alimentos',
    descricao: 'Conceitos, tipos, vantagens, limitações e barreiras',
  },
  {
    id: 'proteinas',
    nome: 'Proteínas',
    descricao: 'Composição, estruturas, desnaturação e propriedades funcionais',
  },
]

export const CONTENT_GAPS_NOTICE = [
  {
    assunto: 'Determinação físico-química de lipídeos (ex.: extração por Soxhlet/Bligh-Dyer)',
    detalhe:
      'A apostila "Aula 06 - Lipídeos" aborda classificação, ácidos graxos, cis/trans, hidrogenação, transesterificação, saponificação e rancificação, mas não apresenta método laboratorial de quantificação de lipídeos.',
  },
  {
    assunto: 'Determinação de cinzas (Resíduo Mineral Fixo em mufla)',
    detalhe:
      'A apostila "Aula 02 - Amostragem" cita apenas o limite "Resíduo Mineral Fixo: máximo de 8% (T)" para leite em pó (slide 15), sem descrever o procedimento de incineração em mufla.',
  },
  {
    assunto: 'Protocolo detalhado de determinação de pH',
    detalhe:
      'As apostilas citam "pHmetros de bancada e portáteis" (Aula 03, slide 25), a barreira "pH baixo" (Princípios de Conservação, p. 2) e "medir pH de equilíbrio" (p. 7), mas sem protocolo passo a passo de calibração/leitura.',
  },
]

export const MECHANIC_GUIDE = {
  match: {
    label: 'Associação por toques',
    instrucao: 'Toque em um cartão da lista de itens e depois toque no correspondente para conectá-los.',
    exemplo: 'Exemplo: toque em "Leite azedo" e depois toque em "Azedamento por bactérias do ácido lático". No teclado, use Tab + Enter.',
  },
  classify: {
    label: 'Classificação em grupos',
    instrucao: 'Selecione um cartão e toque no grupo (categoria) onde ele se encaixa.',
    exemplo: 'Exemplo: toque em "Farinha" e depois no grupo "Estáveis / não perecíveis". Para trocar, toque no cartão novamente.',
  },
  order: {
    label: 'Ordenação de etapas',
    instrucao: 'Organize as etapas na sequência correta do procedimento usando os botões Subir (↑) e Descer (↓).',
    exemplo: 'Exemplo: deixe a 1ª etapa no topo (posição 1) e a última etapa na base antes de confirmar.',
  },
  judge: {
    label: 'Julgamento + Justificativa',
    instrucao: 'Decida primeiro se a afirmação é Verdadeira ou Falsa e depois escolha a justificativa correta.',
    exemplo: 'Exemplo: marque "Falsa" e selecione o argumento fundamentado na apostila antes de confirmar.',
  },
}

export const GAME_PHASES = [
  {
    id: 'fase_1',
    numero: 1,
    titulo: 'Detetive dos Alimentos',
    subtitulo: 'Deterioração e contaminação microbiana',
    icone: '🔎',
    cor: '#38bdf8',
  },
  {
    id: 'fase_2',
    numero: 2,
    titulo: 'Laboratório de Bromatologia',
    subtitulo: 'Determinações físico-químicas e amostragem',
    icone: '🧪',
    cor: '#2dd4bf',
    avisoLacuna:
      'Esta fase trabalha umidade, atividade de água (Aw), proteínas (Kjeldahl) e preparo de amostras, que estão detalhados nas apostilas. Métodos específicos de quantificação de lipídeos, cinzas (mufla) e protocolo detalhado de pH não constam nas apostilas anexadas e não foram inventados.',
  },
  {
    id: 'fase_3',
    numero: 3,
    titulo: 'Escudo da Conservação',
    subtitulo: 'Métodos, tecnologia de barreiras, vantagens e limitações',
    icone: '🛡️',
    cor: '#818cf8',
  },
  {
    id: 'fase_4',
    numero: 4,
    titulo: 'Mestre das Proteínas',
    subtitulo: 'Composição, estruturas e propriedades funcionais',
    icone: '🧬',
    cor: '#f472b6',
  },
  {
    id: 'fase_5',
    numero: 5,
    titulo: 'Desafio Final',
    subtitulo: 'Revisão integrada dos assuntos da prova',
    icone: '🏆',
    cor: '#facc15',
  },
]

export const GAME_CHALLENGES = [
  // ==========================================================================
  // FASE 1 — DETETIVE DOS ALIMENTOS (4 DESAFIOS)
  // ==========================================================================
  {
    id: 'f1_match_deterioracao_sinais',
    phaseId: 'fase_1',
    topicId: 'deterioracao',
    type: 'match',
    titulo: 'Investigação de sinais e mecanismos',
    enunciado:
      'Associe cada alimento alterado ao principal mecanismo ou processo de deterioração descrito nas apostilas.',
    pairs: [
      {
        id: 'carne_putrefacao',
        left: 'Carne fresca com superfície pegajosa, cor esverdeada e odor pútrido',
        right: 'Putrefação por bactérias proteolíticas (forma putrescina, cadaverina, H₂S e NH₃)',
        explicacao:
          'Em alimentos ricos em proteínas (como carnes), bactérias proteolíticas degradam proteínas gerando putrescina, cadaverina, H₂S e NH₃, além de cor esverdeada e limo.',
      },
      {
        id: 'leite_azedamento',
        left: 'Leite com odor ácido e formação de coágulo (talhado)',
        right: 'Azedamento e coagulação por bactérias do ácido lático (lactose → ácido lático)',
        explicacao:
          'No leite, bactérias do ácido lático fermentam a lactose em ácido lático e outros ácidos, causando azedamento e coagulação.',
      },
      {
        id: 'gordura_ranco',
        left: 'Manteiga ou óleo exposto ao ar e à luz com odor rançoso',
        right: 'Rancidez oxidativa (quebra de cadeias insaturadas com O₂ formando peróxidos e aldeídos)',
        explicacao:
          'O oxigênio atmosférico reage com cadeias insaturadas de ácidos graxos (autoxidação), acelerada por luz, calor e metais, formando peróxidos, aldeídos e odor desagradável.',
      },
      {
        id: 'sorvete_recristalizacao',
        left: 'Sorvete com textura arenosa após oscilações de temperatura no armazenamento',
        right: 'Alteração física: precipitação da lactose e recristalização do sorvete',
        explicacao:
          'Mudanças de temperatura durante o armazenamento provocam alteração física no sorvete caracterizada pela precipitação da lactose (açúcar) e recristalização.',
      },
    ],
    referencia: {
      apostila: 'Aula 07 - Deterioração dos Alimentos & Princípios de Conservação de Alimentos',
      local: 'Deterioração: slides 11, 12, 24 e 26 · Conservação: p. 1 (seção 1.1)',
      trecho:
        '"Putrefação: alimentos ricos em proteínas (p.ex. carnes), bactérias proteolíticas → Putrescina, cadaverina, H₂S, NH₃. Azedamento e coagulação: leite, bactérias do ácido lático. Mudanças de temperatura: precipitação da lactose (recristalização do sorvete)."',
    },
  },
  {
    id: 'f1_classify_perecibilidade',
    phaseId: 'fase_1',
    topicId: 'deterioracao',
    type: 'classify',
    titulo: 'Classificação por perecibilidade',
    enunciado:
      'Classifique os alimentos abaixo conforme a facilidade de alteração/deterioração apresentada na apostila.',
    buckets: [
      { id: 'estaveis', label: 'Estáveis (não perecíveis)', descricao: 'Não são alterados facilmente' },
      { id: 'semipereciveis', label: 'Semiperecíveis', descricao: 'Permanecem sem alteração se bem conservados/manipulados' },
      { id: 'pereciveis', label: 'Perecíveis', descricao: 'Alteram-se com facilidade no consumo cotidiano' },
    ],
    items: [
      {
        id: 'acucar',
        label: 'Açúcar',
        bucketId: 'estaveis',
        explicacao: 'O açúcar é citado diretamente como alimento estável ou não perecível.',
      },
      {
        id: 'farinha',
        label: 'Farinha',
        bucketId: 'estaveis',
        explicacao: 'A farinha é classificada como alimento estável ou não perecível.',
      },
      {
        id: 'batatas',
        label: 'Batatas',
        bucketId: 'semipereciveis',
        explicacao: 'Batatas são semiperecíveis: conservadas e manipuladas de forma apropriada permanecem sem alteração.',
      },
      {
        id: 'macas',
        label: 'Maçãs',
        bucketId: 'semipereciveis',
        explicacao: 'Maçãs integram o grupo de alimentos semiperecíveis na classificação da apostila.',
      },
      {
        id: 'carnes',
        label: 'Carnes',
        bucketId: 'pereciveis',
        explicacao: 'Carnes são perecíveis e destacadas na apostila como os alimentos mais facilmente deteriorados.',
      },
      {
        id: 'leite',
        label: 'Leite',
        bucketId: 'pereciveis',
        explicacao: 'O leite possui alta disponibilidade de água e nutrientes, alterando-se com facilidade (perecível).',
      },
    ],
    referencia: {
      apostila: 'Aula 07 - Deterioração dos Alimentos',
      local: 'Slides 2 e 4 (Classificação quanto à facilidade de alteração/deterioração)',
      trecho:
        '"Alimentos estáveis ou não perecíveis (açúcar, farinha); semiperecíveis (batatas, maçãs, nabos, nozes sem casca); perecíveis (carnes, pescados, a maioria das frutas, hortaliças, ovos, leite)."',
    },
  },
  {
    id: 'f1_match_microrganismos',
    phaseId: 'fase_1',
    topicId: 'contaminacao',
    type: 'match',
    titulo: 'Papéis dos microrganismos nos alimentos',
    enunciado:
      'Relacione cada grupo ou exemplo microbiológico ao efeito principal descrito na apostila.',
    pairs: [
      {
        id: 'salmonella',
        left: 'Salmonella (patogênico)',
        right: 'Infecções alimentares associadas a falhas de higiene na produção, armazenamento ou manuseio',
        explicacao:
          'No slide 19, Salmonella é citada como exemplo de microrganismo patogênico ligado a infecções alimentares decorrentes de condições irregulares de higiene.',
      },
      {
        id: 'clostridium',
        left: 'Clostridium (patogênico)',
        right: 'Intoxicação alimentar (ligada à produção de toxinas de alta periculosidade)',
        explicacao:
          'A apostila cita Clostridium como exemplo clássico de intoxicação alimentar e destaca o risco de toxinas de alta periculosidade.',
      },
      {
        id: 'deteriorativos',
        left: 'Microrganismos deteriorativos',
        right: 'Decomposição com modificação de cor, odor, sabor, textura e aspecto do alimento',
        explicacao:
          'Microrganismos deteriorativos utilizam o alimento como fonte de energia e provocam decomposição, destruindo características organolépticas.',
      },
      {
        id: 'fermentativos',
        left: 'Microrganismos fermentativos bem conduzidos',
        right: 'Alteração benéfica que origina novos produtos de interesse econômico',
        explicacao:
          'Quando intencionalmente adicionados ou estimulados seletivamente e bem conduzidos, microrganismos fermentativos transformam a matéria-prima em novos produtos.',
      },
    ],
    referencia: {
      apostila: 'Aula 07 - Deterioração dos Alimentos',
      local: 'Slides 15, 16, 17, 19, 20 e 21',
      trecho:
        '"Deteriorativos: provocam decomposição. Patogênicos: causam doenças ou toxiinfecções alimentares (Salmonella – infecções alimentares; Clostridium – intoxicação alimentar). Fermentativos: quando bem conduzidos, levam à formação de novos produtos."',
    },
  },
  {
    id: 'f1_judge_seguranca_aparencia',
    phaseId: 'fase_1',
    topicId: 'contaminacao',
    type: 'judge',
    titulo: 'Alerta sanitário: aparência garante segurança?',
    afirmacao:
      '“Se um alimento pronto para consumo apresenta aparência normal, cheiro agradável e nenhum sinal visível de bolor ou limo, ele pode ser considerado seguro; em caso de dúvida, basta provar uma pequena porção.”',
    gabaritoJulgamento: 'falsa',
    justificativas: [
      {
        id: 'j_correta',
        texto:
          'Deterioração e perigo sanitário não são sinônimos: um alimento pode conter patógenos ou toxinas sem apresentar cheiro, aparência ou sabor anormais, e nunca se deve provar alimento suspeito para decidir se é seguro.',
        correta: true,
        explicacao:
          'Correto! Essa é uma regra central da segurança de alimentos: ausência de sinais sensoriais de deterioração não garante inocuidade, e provar um alimento suspeito expõe o consumidor a patógenos ou toxinas.',
      },
      {
        id: 'j_err1',
        texto:
          'Somente alimentos com bolor visível ou odor pútrido oferecem risco de doenças transmitidas por alimentos (DTAs), pois patógenos sempre alteram o sabor.',
        correta: false,
        explicacao:
          'Incorreto. Muitos patógenos e toxinas não provocam alterações sensoriais perceptíveis; portanto, aparência e cheiro normais não descartam perigo sanitário.',
      },
      {
        id: 'j_err2',
        texto:
          'Provar uma pequena porção é um método aceito na inspeção bromatológica quando o alimento foi mantido em geladeira por menos de 48 horas.',
        correta: false,
        explicacao:
          'Incorreto. A apostila afirma explicitamente que não se deve provar um alimento suspeito para decidir se é seguro.',
      },
    ],
    referencia: {
      apostila: 'Apostila Aula 7 - Princípios de Conservação de Alimentos',
      local: 'Página 1 (seção 1.1 — Deterioração: principais mecanismos)',
      trecho:
        '"Deterioração e perigo sanitário não são sinônimos. Um alimento pode conter patógenos ou toxinas sem apresentar cheiro, aparência ou sabor anormais. Não se deve provar um alimento suspeito para decidir se é seguro."',
    },
  },

  // ==========================================================================
  // FASE 2 — LABORATÓRIO DE BROMATOLOGIA (4 DESAFIOS)
  // ==========================================================================
  {
    id: 'f2_match_analises_equipamentos',
    phaseId: 'fase_2',
    topicId: 'fisico_quimica',
    type: 'match',
    titulo: 'Bancada analítica: método, princípio e ponto de atenção',
    enunciado:
      'Observe os equipamentos laboratoriais da apostila e associe cada determinação/método ao seu princípio e característica principal.',
    imagem: {
      src: '/images/bromatologia/equipamentos_laboratorio.png',
      alt: 'Soluções para laboratórios de alimentos: sistemas de purificação de água, estufas, viscosímetros rotacionais, pHmetros de bancada e portáteis, analisadores de umidade IV e balanças analíticas',
      legenda: 'Aula 03 — Água nos Alimentos, Slide 25 (Soluções para laboratórios de alimentos)',
    },
    pairs: [
      {
        id: 'estufa',
        left: 'Secagem em estufa (Umidade)',
        right: 'Perda de massa por aquecimento; método simples e amplo, com atenção à perda de outros voláteis',
        explicacao:
          'A secagem em estufa estima umidade pela perda de massa ao aquecer, mas compostos voláteis diferentes da água podem evaporar e interferir no resultado.',
      },
      {
        id: 'infravermelho',
        left: 'Analisador por infravermelho (Umidade)',
        right: 'Secagem rápida com leitura gravimétrica; exige padronização por matriz alimentar',
        explicacao:
          'O analisador de umidade por infravermelho alia secagem rápida à pesagem (gravimetria), tendo como ponto de atenção a padronização para cada matriz.',
      },
      {
        id: 'karl_fischer',
        left: 'Método de Karl Fischer (Umidade)',
        right: 'Reação química específica para água, com alta seletividade e reagentes/equipamento específicos',
        explicacao:
          'Karl Fischer não depende de aquecimento gravimétrico; baseia-se em reação química altamente seletiva para água.',
      },
      {
        id: 'medicao_aw',
        left: 'Medição de Atividade de Água (Aw)',
        right: 'Equilíbrio entre água do alimento e vapor em câmara fechada (ponto de orvalho ou sensores) sob temperatura controlada',
        explicacao:
          'A amostra é colocada em câmara fechada até atingir equilíbrio com o vapor do espaço de cabeça; a temperatura deve ser controlada pois afeta a pressão de vapor e a leitura.',
      },
    ],
    referencia: {
      apostila: 'Aula 03 - Água nos Alimentos',
      local: 'Slides 8 (Tabela 3.1 — Métodos para determinação de umidade), 25 e 26 (seção 11)',
      trecho:
        '"Secagem em estufa: perda de massa por aquecimento (pode perder outros voláteis). Infravermelho: secagem rápida com leitura gravimétrica. Karl Fischer: reação química específica para água (alta seletividade). Aw: amostra em câmara fechada, ponto de orvalho ou sensores, temperatura controlada."',
    },
  },
  {
    id: 'f2_order_kjeldahl',
    phaseId: 'fase_2',
    topicId: 'fisico_quimica',
    type: 'order',
    titulo: 'Protocolo em sequência: Método de Kjeldahl (Proteínas)',
    enunciado:
      'Ordene corretamente as 6 etapas da determinação de proteínas pelo método de Kjeldahl (Instituto Adolfo Lutz, 2008), observando a figura do destilador de nitrogênio.',
    imagem: {
      src: '/images/bromatologia/kjeldahl_destilador.png',
      alt: 'Destilador de nitrogênio contendo tubo de digestão com líquido azul (a) e erlenmeyer contendo ácido sulfúrico com líquido vermelho (b)',
      legenda: 'Aula 05 — Proteínas, Slide 23 (Destilador de nitrogênio no Método de Kjeldahl)',
    },
    steps: [
      {
        id: 'kj_1',
        texto: 'Pesar 1 g de amostra em papel de seda e transferir ao tubo de digestão com ácido sulfúrico (25 mL) e mistura catalítica (6 g).',
        explicacao: 'A análise inicia pela pesagem exata da amostra e adição de H₂SO₄ + mistura catalítica no tubo de digestão.',
      },
      {
        id: 'kj_2',
        texto: 'Aquecer em bloco digestor a 350 °C até obter solução de cor azul-esverdeada.',
        explicacao: 'A digestão térmica a 350 °C converte o nitrogênio orgânico da amostra, indicando o término pela solução azul-esverdeada.',
      },
      {
        id: 'kj_3',
        texto: 'Após resfriar, adicionar NaOH concentrado e destilar por arraste de vapor recebendo em H₂SO₄ 0,05 M com vermelho de metila (250–300 mL; solução passa de vermelho a amarelo).',
        explicacao: 'A alcalinização com NaOH permite separar o nitrogênio por arraste de vapor no destilador, capturado em H₂SO₄ 0,05 M com indicador.',
      },
      {
        id: 'kj_4',
        texto: 'Titular o excesso de ácido sulfúrico com NaOH 0,1 M até a solução amarela voltar à cor vermelha.',
        explicacao: 'Na etapa volumétrica (etapa 4), titula-se o excesso de H₂SO₄ com NaOH 0,1 M até o ponto de viragem de amarelo para vermelho.',
      },
      {
        id: 'kj_5',
        texto: 'Anotar os volumes de NaOH 0,1 M gastos na titulação.',
        explicacao: 'O volume gasto de NaOH 0,1 M é registrado para calcular a diferença V em relação ao ácido sulfúrico 0,05 M.',
      },
      {
        id: 'kj_6',
        texto: 'Aplicar a fórmula Proteínas, % (m/m) = (V × 0,14 × f) / P, utilizando o fator de conversão f = 6,25.',
        explicacao: 'Por fim, converte-se o teor de nitrogênio determinado em percentual de proteínas utilizando o fator f = 6,25 e o peso P da amostra.',
      },
    ],
    referencia: {
      apostila: 'Aula 05 - Proteínas (Instituto Adolfo Lutz, 2008)',
      local: 'Slides 20 a 25 (Determinação de Proteínas — Método de Kjeldahl)',
      trecho:
        '"1. Pesar 1 g + H₂SO₄ (25 ml) + mistura catalítica (6 g). 2. Bloco digestor a 350 ºC até cor azul-esverdeada. 3. Resfriar, NaOH concentrado, destilar 250–300 ml em H₂SO₄ 0,05 M (vermelho → amarelo). 4. Titular com NaOH 0,1 M (amarelo → vermelho). 5. Anotar volumes. 6. Proteínas, % (m/m) = (V × 0,14 × f) / P (f = 6,25)."',
    },
  },
  {
    id: 'f2_order_quarteamento',
    phaseId: 'fase_2',
    topicId: 'fisico_quimica',
    type: 'order',
    titulo: 'Preparo de amostra seca: Quarteamento Manual',
    enunciado:
      'Antes das análises físico-químicas, uma amostra bruta seca (em pó ou granular) precisa ser reduzida sem perder representatividade. Ordene as 4 etapas do quarteamento manual.',
    steps: [
      {
        id: 'q_1',
        texto: 'Colocar a amostra sobre uma folha de papel.',
        explicacao: 'Primeiro dispõe-se a amostra bruta seca sobre uma superfície limpa (folha de papel).',
      },
      {
        id: 'q_2',
        texto: 'Misturar bem e espalhar formando um quadrado.',
        explicacao: 'Homogeneizar e espalhar em formato quadrado garante distribuição uniforme antes do corte.',
      },
      {
        id: 'q_3',
        texto: 'Dividir o quadrado em 4 quadrados menores (A, B, C e D).',
        explicacao: 'A divisão em quatro partes iguais (A, B, C, D) prepara a seleção balanceada.',
      },
      {
        id: 'q_4',
        texto: 'Rejeitar 2 quadrados opostos, misturar os 2 restantes e repetir o processo até atingir o tamanho ideal.',
        explicacao: 'Descartar quadrados opostos (ex.: A e D) e recombinar os restantes reduz o volume mantendo a representatividade da amostra.',
      },
    ],
    referencia: {
      apostila: 'Aula 02 - Amostragem (Análises de Alimentos)',
      local: 'Slide 30 (Preparação da Amostra de Laboratório — Quarteamento manual)',
      trecho:
        '"Colocar a amostra sobre uma folha de papel; misturar bem e espalhar formando um quadrado; dividir o quadrado em 4 quadrados menores (ABCD); rejeitar 2 quadrados opostos e misturar os 2 restantes... sucessivamente até chegar ao tamanho ideal."',
    },
  },
  {
    id: 'f2_judge_umidade_aw',
    phaseId: 'fase_2',
    topicId: 'fisico_quimica',
    type: 'judge',
    titulo: 'Caso-problema: Umidade × Atividade de Água (Aw)',
    imagem: {
      src: '/images/bromatologia/isoterma_sorcao.png',
      alt: 'Gráfico de exemplo de isoterma de sorção relacionando atividade de água (Aw) e umidade de equilíbrio de forma não linear',
      legenda: 'Aula 03 — Água nos Alimentos, Slide 11 (Exemplo de isoterma de sorção)',
    },
    afirmacao:
      '“O Produto A apresenta 25% de umidade e Aw = 0,82; o Produto B apresenta 18% de umidade e Aw = 0,90. Por ter maior teor de umidade, o Produto A necessariamente oferece maior disponibilidade de água para crescimento microbiano.”',
    gabaritoJulgamento: 'falsa',
    justificativas: [
      {
        id: 'aw_correta',
        texto:
          'Teor de umidade e Aw não são sinônimos nem seguem fórmula linear universal: o Produto B tem Aw maior (0,90 > 0,82), indicando maior água disponível, pois a ligação da água depende da matriz e dos solutos.',
        correta: true,
        explicacao:
          'Correto! Como mostra a isoterma de sorção, dois alimentos podem ter teores de umidade diferentes e comportamentos distintos de Aw; para prever disponibilidade de água a microrganismos, o parâmetro-chave é a Aw (0,90 > 0,82).',
      },
      {
        id: 'aw_err1',
        texto:
          'A umidade total (%) sempre determina sozinha o crescimento microbiano, porque toda a água presente no alimento — inclusive água ligada e de cristalização — está igualmente disponível.',
        correta: false,
        explicacao:
          'Incorreto. A água ligada a solutos/macromoléculas e a água de cristalização (ex.: lactose monoidratada) têm mobilidade reduzida e não estão prontamente disponíveis como a água livre.',
      },
      {
        id: 'aw_err2',
        texto:
          'Basta multiplicar o teor de umidade por 0,04 para converter qualquer umidade em Aw, pois a isoterma de sorção é uma reta idêntica para todos os alimentos.',
        correta: false,
        explicacao:
          'Incorreto. A apostila ressalta que a relação entre umidade e Aw não é linear e varia conforme a composição, estrutura e temperatura de cada alimento.',
      },
    ],
    referencia: {
      apostila: 'Aula 03 - Água nos Alimentos',
      local: 'Slides 2, 4, 5, 10, 11 e 27 (Caso-problema: dois produtos, duas decisões)',
      trecho:
        '"A quantidade total de água e a água disponível não são a mesma informação. A relação entre umidade e Aw não é linear; cada alimento apresenta comportamento próprio. Produto A: 25% umidade, Aw 0,82 | Produto B: 18% umidade, Aw 0,90."',
    },
  },

  // ==========================================================================
  // FASE 3 — ESCUDO DA CONSERVAÇÃO (3 DESAFIOS)
  // ==========================================================================
  {
    id: 'f3_match_metodos_conservacao',
    phaseId: 'fase_3',
    topicId: 'conservacao',
    type: 'match',
    titulo: 'Arsenal de conservação: princípio, vantagem e limite',
    enunciado:
      'Associe cada método de conservação às suas características, vantagens e limitações descritas na apostila.',
    pairs: [
      {
        id: 'pasteurizacao',
        left: 'Pasteurização',
        right: 'Reduz patógenos relevantes e deteriorantes sensíveis ao calor; não equivale a esterilização e costuma exigir refrigeração',
        explicacao:
          'Pasteurização usa combinação validada de tempo e temperatura, mas não esteriliza o produto — por isso geralmente é combinada com refrigeração ou outras barreiras.',
      },
      {
        id: 'branqueamento',
        left: 'Branqueamento',
        right: 'Tratamento térmico breve (comum em vegetais antes de congelar/secar) para inativar enzimas; não é esterilização isolada',
        explicacao:
          'O objetivo principal do branqueamento é inativar enzimas que alteram cor, sabor e textura durante o armazenamento, não esterilizar.',
      },
      {
        id: 'liofilizacao',
        left: 'Liofilização',
        right: 'Congela e remove gelo por sublimação sob pressão reduzida; preserva melhor estrutura e aroma, mas exige equipamento caro',
        explicacao:
          'A liofilização preserva componentes sensíveis melhor que algumas secagens convencionais, porém tem alto custo de equipamento e continua exigindo embalagem contra umidade e oxidação.',
      },
      {
        id: 'congelamento',
        left: 'Congelamento',
        right: 'Imobiliza água como gelo e desacelera reações, mas não destrói necessariamente a maioria dos microrganismos',
        explicacao:
          'Após o descongelamento, microrganismos sobreviventes podem voltar a se multiplicar se houver condições favoráveis; por isso não se deve recongelar automaticamente.',
      },
    ],
    referencia: {
      apostila: 'Apostila Aula 7 - Princípios de Conservação de Alimentos',
      local: 'Páginas 3 e 4 (seções 3.2, 3.4 e 4.3)',
      trecho:
        '"Pasteurização não equivale a esterilização. Branqueamento tem como objetivo principal inativar enzimas. No congelamento, a maioria dos microrganismos não é necessariamente destruída. A liofilização congela o alimento e remove gelo por sublimação sob pressão reduzida."',
    },
  },
  {
    id: 'f3_match_barreiras_limitacoes',
    phaseId: 'fase_3',
    topicId: 'conservacao',
    type: 'match',
    titulo: 'Tecnologia de Barreiras: efeito principal × limitação',
    enunciado:
      'Na Tecnologia de Barreiras, nenhum fator isolado é infalível. Relacione cada barreira à sua limitação importante segundo a apostila.',
    pairs: [
      {
        id: 'barreira_ph',
        left: 'pH baixo (acidificação)',
        right: 'Dificulta o crescimento de muitos microrganismos, mas não destrói necessariamente toxinas ou esporos',
        explicacao:
          'Acidificar o alimento restringe vários microrganismos, porém toxinas pré-formadas e esporos podem resistir à acidez.',
      },
      {
        id: 'barreira_atmosfera',
        left: 'Atmosfera modificada (CO₂, N₂, O₂)',
        right: 'Altera proporções gasosas para conter deterioração, mas pode favorecer anaeróbios se houver falha de temperatura ou formulação',
        explicacao:
          'Embalagens com pouco O₂ não tornam o alimento automaticamente seguro; é essencial controlar temperatura, formulação e perigos anaeróbios.',
      },
      {
        id: 'barreira_sal_acucar',
        left: 'Sal ou açúcar',
        right: 'Reduz água disponível por efeitos osmóticos, mas a tolerância varia e concentração inadequada não garante segurança',
        explicacao:
          'O sal e o açúcar isoladamente não garantem segurança absoluta; sua eficácia depende da concentração final no interior e da combinação com outras barreiras.',
      },
      {
        id: 'barreira_refrigeracao',
        left: 'Temperatura baixa (refrigeração)',
        right: 'Retarda crescimento microbiano e reações, mas não esteriliza e permite crescimento lento de psicrótrofos',
        explicacao:
          'Alguns microrganismos (psicrótrofos e certos patógenos) conseguem persistir ou crescer lentamente mesmo sob refrigeração.',
      },
    ],
    referencia: {
      apostila: 'Apostila Aula 7 - Princípios de Conservação de Alimentos',
      local: 'Páginas 2, 3 e 6 (seções 2.3 — Tabela de barreiras, 3.1 e 8.1)',
      trecho:
        '"Temperatura baixa: alguns microrganismos conseguem crescer lentamente sob refrigeração. pH baixo: não destrói necessariamente toxinas ou esporos. Sal/açúcar: concentração inadequada não garante segurança. Atmosfera modificada: pode favorecer anaeróbios se houver falha."',
    },
  },
  {
    id: 'f3_judge_irradiacao_termico',
    phaseId: 'fase_3',
    topicId: 'conservacao',
    type: 'judge',
    titulo: 'Mitos e verdades: irradiação e tratamento térmico',
    afirmacao:
      '“A irradiação de alimentos torna o produto radioativo, ao passo que todo tratamento térmico garante a destruição completa de todas as toxinas e de todos os esporos bacterianos.”',
    gabaritoJulgamento: 'falsa',
    justificativas: [
      {
        id: 'irr_correta',
        texto:
          'Quando aplicada corretamente em doses autorizadas, a irradiação não torna o alimento radioativo (e não substitui higiene); já no calor, algumas toxinas são termorresistentes e esporos podem sobreviver a tratamentos insuficientes.',
        correta: true,
        explicacao:
          'Correto! Ambas as metades da afirmação são falsas: a irradiação é um processo "a frio" que não gera radioatividade no alimento, e o tratamento térmico precisa ser validado para cada perigo porque nem toda toxina ou esporo é destruída por qualquer aquecimento.',
      },
      {
        id: 'irr_err1',
        texto:
          'A irradiação dispensa totalmente boas práticas de higiene e controle pós-processamento, pois mantém efeito esterilizante residual permanente.',
        correta: false,
        explicacao:
          'Incorreto. A apostila deixa claro que a irradiação não substitui higiene, controle de temperatura nem prevenção de recontaminação após o tratamento.',
      },
      {
        id: 'irr_err2',
        texto:
          'Apenas a esterilização comercial acima de 100 °C é necessária para qualquer alimento, dispensando validação de pH, embalagem e centro térmico.',
        correta: false,
        explicacao:
          'Incorreto. A apostila alerta expressamente que esterilização comercial não deve ser reduzida à regra "acima de 100 °C" e exige validação de produto, embalagem, equipamento e temperatura no centro.',
      },
    ],
    referencia: {
      apostila: 'Apostila Aula 7 - Princípios de Conservação de Alimentos',
      local: 'Página 3 (seções 3.3 e 3.4) e Página 6 (seção 7 — Irradiação de alimentos)',
      trecho:
        '"Não é correto afirmar que todo tratamento térmico destrói todas as toxinas ou todos os esporos. A irradiação não torna o alimento radioativo quando aplicada corretamente, mas não substitui higiene, controle de temperatura ou prevenção de recontaminação."',
    },
  },

  // ==========================================================================
  // FASE 4 — MESTRE DAS PROTEÍNAS (3 DESAFIOS)
  // ==========================================================================
  {
    id: 'f4_match_estruturas_proteicas',
    phaseId: 'fase_4',
    topicId: 'proteinas',
    type: 'match',
    titulo: 'Arquitetura das proteínas: 4 níveis estruturais',
    enunciado:
      'Associe cada nível de organização estrutural das proteínas à sua descrição correta na apostila.',
    pairs: [
      {
        id: 'est_primaria',
        left: 'Estrutura Primária',
        right: 'Sequência básica de aminoácidos unidos por ligações peptídicas',
        explicacao:
          'A estrutura primária corresponde à sequência linear de aminoácidos conectados por ligações peptídicas (reação de condensação entre α-carboxila e α-amino).',
      },
      {
        id: 'est_secundaria',
        left: 'Estrutura Secundária',
        right: 'Arranjo espacial local formando estruturas helicoidais (α-hélice) ou folha β',
        explicacao:
          'A estrutura secundária descreve o arranjo espacial regular da cadeia polipeptídica em α-hélice ou folha β.',
      },
      {
        id: 'est_terciaria',
        left: 'Estrutura Terciária',
        right: 'Dobramento tridimensional (enovelamento) da cadeia polipeptídica',
        explicacao:
          'A estrutura terciária é o enovelamento tridimensional completo de uma cadeia polipeptídica — conformação alterada na desnaturação proteica.',
      },
      {
        id: 'est_quaternaria',
        left: 'Estrutura Quaternária',
        right: 'Agregação e montagem de múltiplas cadeias polipeptídicas',
        explicacao:
          'Quando uma proteína possui mais de uma cadeia polipeptídica, a montagem/agregação dessas subunidades forma a estrutura quaternária.',
      },
    ],
    referencia: {
      apostila: 'Aula 05 - Proteínas',
      local: 'Slides 4, 7 e 8 (Ligação peptídica, Proteínas: Estrutura e Desnaturação)',
      trecho:
        '"1. Estrutura Primária: sequência básica de aminoácidos unidos por ligações peptídicas. 2. Secundária: arranjo espacial (α-hélice ou folha β). 3. Terciária: dobramento tridimensional. 4. Quaternária: agregação de múltiplas cadeias polipeptídicas."',
    },
  },
  {
    id: 'f4_match_propriedades_alimentos',
    phaseId: 'fase_4',
    topicId: 'proteinas',
    type: 'match',
    titulo: 'Propriedades funcionais na prática dos alimentos',
    enunciado:
      'Relacione cada alimento/aplicação à propriedade funcional das proteínas destacada na apostila.',
    pairs: [
      {
        id: 'prop_emulsificacao',
        left: 'Maionese e creme de leite',
        right: 'Emulsificação — regiões hidrofílicas e hidrofóbicas dispersando dois líquidos pouco solúveis entre si',
        explicacao:
          'Nos slides 13 e 14, maionese e creme de leite exemplificam emulsificação, possível porque proteínas possuem regiões hidrofílicas e hidrofóbicas.',
      },
      {
        id: 'prop_espuma',
        left: 'Coberturas, bolos e sorvetes (ex.: clara batida)',
        right: 'Propriedade espumante — gases dispersos em fase líquida formando bolhas de ar (sistemas instáveis)',
        explicacao:
          'Nos slides 13 e 18, coberturas, bolos e sorvetes (e o esquema de clara de ovo) exemplificam espumas à base de proteínas.',
      },
      {
        id: 'prop_viscosidade',
        left: 'Sopas, molhos e sobremesas',
        right: 'Viscosidade — resistência a fluir ou romper-se, afetada por temperatura, pH e concentração proteica',
        explicacao:
          'Nos slides 13 e 16, sopas, molhos e sobremesas são os exemplos de viscosidade, medida de resistência ao escoamento.',
      },
      {
        id: 'prop_geleificacao',
        left: 'Queijo (rede proteica ordenada)',
        right: 'Geleificação — fase intermediária sólido-líquido formada por rede proteica ordenada',
        explicacao:
          'Nos slides 13 e 17, a geleificação proteica é definida como fase intermediária sólido/líquido com rede proteica ordenada (ex.: queijo).',
      },
      {
        id: 'prop_gluten',
        left: 'Pães (estrutura da massa)',
        right: 'Propriedades viscoelásticas e formadoras da massa (glúten)',
        explicacao:
          'No slide 11, as características sensoriais dos pães são atribuídas às propriedades viscoelásticas e formadoras da massa do glúten.',
      },
    ],
    referencia: {
      apostila: 'Aula 05 - Proteínas',
      local: 'Slides 11, 13, 14, 16, 17 e 18 (Propriedades funcionais das proteínas)',
      trecho:
        '"Pães = viscoelásticas e formadoras da massa glúten; Emulsificação: creme de leite, maionese; Viscosidade: sopas, molhos, sobremesa; Geleificação: queijo; Espuma: coberturas, bolos, sorvetes."',
    },
  },
  {
    id: 'f4_classify_aminoacidos',
    phaseId: 'fase_4',
    topicId: 'proteinas',
    type: 'classify',
    titulo: 'Tabela de aminoácidos: essenciais × não essenciais',
    enunciado:
      'Classifique os 6 aminoácidos conforme a Tabela 2.1 da apostila de Proteínas.',
    buckets: [
      { id: 'essenciais', label: 'Aminoácidos Essenciais', descricao: 'Devem ser obtidos através da dieta' },
      { id: 'nao_essenciais', label: 'Aminoácidos Não Essenciais', descricao: 'Podem ser sintetizados pelo corpo' },
    ],
    items: [
      {
        id: 'leucina',
        label: 'Leucina',
        bucketId: 'essenciais',
        explicacao: 'Na Tabela 2.1 (slide 6), Leucina consta na coluna de aminoácidos essenciais.',
      },
      {
        id: 'lisina',
        label: 'Lisina',
        bucketId: 'essenciais',
        explicacao: 'Lisina é um aminoácido essencial (deve ser obtido pela dieta).',
      },
      {
        id: 'triptofano',
        label: 'Triptofano',
        bucketId: 'essenciais',
        explicacao: 'Triptofano consta na coluna de aminoácidos essenciais da Tabela 2.1.',
      },
      {
        id: 'alanina',
        label: 'Alanina',
        bucketId: 'nao_essenciais',
        explicacao: 'Alanina consta na coluna de aminoácidos não essenciais (pode ser sintetizada pelo corpo).',
      },
      {
        id: 'glicina',
        label: 'Glicina',
        bucketId: 'nao_essenciais',
        explicacao: 'Glicina é classificada como aminoácido não essencial na Tabela 2.1.',
      },
      {
        id: 'serina',
        label: 'Serina',
        bucketId: 'nao_essenciais',
        explicacao: 'Serina consta na coluna de aminoácidos não essenciais na Tabela 2.1.',
      },
    ],
    referencia: {
      apostila: 'Aula 05 - Proteínas',
      local: 'Slide 6 (Tabela 2.1 — Classificação dos aminoácidos)',
      trecho:
        '"Aminoácidos essenciais (dieta): Arginina, Histidina, Isoleucina, Leucina, Lisina, Metionina, Fenilalanina, Treonina, Triptofano, Valina. Não essenciais (sintetizados pelo corpo): Alanina, Asparagina, Aspartato, Cisteína, Glutamato, Glutamina, Glicina, Prolina, Serina, Tirosina."',
    },
  },

  // ==========================================================================
  // FASE 5 — DESAFIO FINAL: REVISÃO INTEGRADA (3 DESAFIOS)
  // ==========================================================================
  {
    id: 'f5_order_rancidez_oxidativa',
    phaseId: 'fase_5',
    topicId: 'deterioracao',
    type: 'order',
    titulo: 'Reação em cadeia: etapas da rancidez oxidativa',
    enunciado:
      'Ordene a sequência correta das etapas da rancidez oxidativa (autoxidação) de ácidos graxos insaturados.',
    steps: [
      {
        id: 'ox_1',
        texto: 'Iniciação (ou indução): retirada de H formando radical livre (R•) e radical peróxido (ROO•), com baixa concentração de peróxidos e ausência de alterações sensoriais.',
        explicacao: 'Na 1ª etapa (iniciação/indução), formam-se radicais livres com baixo consumo inicial de O₂ e ainda sem alterações sensoriais perceptíveis.',
      },
      {
        id: 'ox_2',
        texto: 'Propagação: reação em cadeia com alto consumo de O₂ e rápido aumento do índice de peróxido.',
        explicacao: 'Na 2ª etapa (propagação), radicais peróxidos retiram H de outros lipídeos insaturados, disparando a reação em cadeia e o índice de peróxido.',
      },
      {
        id: 'ox_3',
        texto: 'Terminação: encerramento da cadeia com formação de compostos como aldeídos, cetonas e álcoois, gerando odor e sabor desagradáveis.',
        explicacao: 'A 3ª etapa (terminação) encerra a reação em cadeia quando os radicais se combinam ou o O₂/substrato se esgota, consolidando a depreciação sensorial e nutricional.',
      },
    ],
    referencia: {
      apostila: 'Aula 06 - Lipídeos & Aula 07 - Deterioração dos Alimentos',
      local: 'Lipídeos: slides 31 a 34 · Deterioração: slide 11',
      trecho:
        '"Rancidez oxidativa: Iniciação → Propagação → Terminação. Iniciação: ausência de alterações sensoriais, alta concentração de radicais livres. Propagação: reação em cadeia, alto consumo de O₂ e rápido aumento do Índice de Peróxido."',
    },
  },
  {
    id: 'f5_match_conservacao_combinada',
    phaseId: 'fase_5',
    topicId: 'conservacao',
    type: 'match',
    titulo: 'Estratégia integrada: combinando barreiras reais',
    enunciado:
      'Associe cada produto do quadro de conservação combinada ao conjunto de barreiras e cuidados essenciais correspondentes.',
    pairs: [
      {
        id: 'comb_vegetais',
        left: 'Vegetais congelados',
        right: 'Branqueamento + congelamento rápido + embalagem com barreira à umidade (evitar oscilações térmicas)',
        explicacao:
          'Vegetais congelados combinam inativação enzimática prévia (branqueamento), congelamento rápido e barreira à umidade.',
      },
      {
        id: 'comb_leite',
        left: 'Leite pasteurizado',
        right: 'Tratamento térmico + embalagem higiênica + refrigeração (manter cadeia fria e validade após abertura)',
        explicacao:
          'Como a pasteurização não esteriliza, o leite pasteurizado exige embalagem higiênica e manutenção rigorosa da cadeia fria.',
      },
      {
        id: 'comb_carne_curada',
        left: 'Carne curada / defumada',
        right: 'Sal/cura + secagem e/ou calor + embalagem + refrigeração quando prevista (controle de nitrito/nitrato)',
        explicacao:
          'Produtos cárneos curados/defumados combinam salga, cura controlada (nitrito/nitrato conforme legislação), secagem/calor e embalagem.',
      },
      {
        id: 'comb_acidificado',
        left: 'Alimento acidificado',
        right: 'pH controlado + tratamento e envase adequados (medir pH de equilíbrio e seguir processo validado)',
        explicacao:
          'Em alimentos acidificados, o controle do pH de equilíbrio junto ao tratamento e envase validados garante a estabilidade.',
      },
    ],
    referencia: {
      apostila: 'Apostila Aula 7 - Princípios de Conservação de Alimentos',
      local: 'Página 7 (seção 10 — Conservação combinada: exemplos integradores)',
      trecho:
        '"O conceito de tecnologia de barreiras é central: a segurança decorre da combinação e do controle de fatores, e não do nome do método. Uma etapa não validada, falha de vedação ou quebra da cadeia fria pode comprometer o sistema."',
    },
  },
  {
    id: 'f5_judge_carne_moida_desnaturacao',
    phaseId: 'fase_5',
    topicId: 'proteinas',
    type: 'judge',
    titulo: 'Síntese de prova: integridade física e desnaturação proteica',
    afirmacao:
      '“A carne moída tende a ser mais perecível do que peças inteiras, e a desnaturação proteica altera a conformação tridimensional da proteína, geralmente reduzindo sua solubilidade e podendo aumentar a viscosidade e a digestibilidade.”',
    gabaritoJulgamento: 'verdadeira',
    justificativas: [
      {
        id: 'sint_correta',
        texto:
          'A moagem aumenta a área superficial, distribui microrganismos da superfície pelo interior e amplia o contato com O₂ e equipamentos; já a desnaturação (por calor, pH, sais etc.) altera a conformação 3D, deixando a proteína menos solúvel e elevando viscosidade e digestibilidade em muitos casos.',
        correta: true,
        explicacao:
          'Correto! Ambas as afirmações reproduzem fielmente o que consta na apostila de Conservação (seção 9) e na apostila de Proteínas (slides 8 a 10).',
      },
      {
        id: 'sint_err1',
        texto:
          'A carne moída é menos perecível porque a trituração destrói mecanicamente as bactérias superficiais, e a desnaturação sempre aumenta a solubilidade da proteína em água.',
        correta: false,
        explicacao:
          'Incorreto. A moagem aumenta a perecibilidade (espalha microrganismos e amplia área exposta), e a proteína desnaturada torna-se menos solúvel (insolúvel).',
      },
      {
        id: 'sint_err2',
        texto:
          'A desnaturação rompe obrigatoriamente todas as ligações peptídicas da estrutura primária, e o congelamento lento produz cristais menores que o congelamento rápido.',
        correta: false,
        explicacao:
          'Incorreto. A desnaturação altera a conformação tridimensional, e o congelamento rápido (não o lento) é o que tende a formar cristais menores e reduzir danos estruturais.',
      },
    ],
    referencia: {
      apostila: 'Princípios de Conservação de Alimentos & Aula 05 - Proteínas',
      local: 'Conservação: p. 7 (seção 9) · Proteínas: slides 8, 9 e 10 (Desnaturação proteica)',
      trecho:
        '"A moagem aumenta a área superficial, distribui microrganismos que estavam na superfície pelo interior e amplia o contato com oxigênio e equipamentos. A proteína desnaturada: alteração da conformação tridimensional; menos solúvel (insolúvel), aumenta viscosidade, aumenta digestibilidade (em muitos casos)."',
    },
  },
]

export function getChallengesByPhase(phaseId) {
  return GAME_CHALLENGES.filter((c) => c.phaseId === phaseId)
}

export function getPhaseById(phaseId) {
  return GAME_PHASES.find((p) => p.id === phaseId) || null
}

export function getChallengeById(challengeId) {
  return GAME_CHALLENGES.find((c) => c.id === challengeId) || null
}

export function getExamTopicById(topicId) {
  return GAME_EXAM_TOPICS.find((t) => t.id === topicId) || null
}

export function getChallengeUnitCount(challenge) {
  if (!challenge) return 1
  if (challenge.type === 'match') return challenge.pairs.length
  if (challenge.type === 'classify') return challenge.items.length
  if (challenge.type === 'order') return challenge.steps.length
  if (challenge.type === 'judge') return 2 // 1 julgamento (V/F) + 1 justificativa
  return 1
}

export function shuffleArray(list) {
  const arr = [...list]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Gera permutações embaralhadas para os itens de um desafio, garantindo que
 * atividades de ordenação nunca comecem já 100% na ordem correta.
 */
export function buildChallengeLayout(challenge) {
  if (challenge.type === 'match') {
    return {
      leftOrder: shuffleArray(challenge.pairs.map((p) => p.id)),
      rightOrder: shuffleArray(challenge.pairs.map((p) => p.id)),
    }
  }
  if (challenge.type === 'classify') {
    return {
      itemOrder: shuffleArray(challenge.items.map((it) => it.id)),
    }
  }
  if (challenge.type === 'order') {
    const correctIds = challenge.steps.map((s) => s.id)
    let shuffled = shuffleArray(correctIds)
    let guard = 0
    while (shuffled.every((id, idx) => id === correctIds[idx]) && guard < 10) {
      shuffled = shuffleArray(correctIds)
      guard += 1
    }
    if (shuffled.every((id, idx) => id === correctIds[idx]) && shuffled.length > 1) {
      ;[shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]]
    }
    return {
      initialOrder: shuffled,
    }
  }
  if (challenge.type === 'judge') {
    return {
      justOrder: shuffleArray(challenge.justificativas.map((j) => j.id)),
    }
  }
  return {}
}

export function buildFullMatchLayouts() {
  const layouts = {}
  for (const ch of GAME_CHALLENGES) {
    layouts[ch.id] = buildChallengeLayout(ch)
  }
  return layouts
}
