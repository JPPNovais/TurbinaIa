export interface Prompt {
  id: string;
  title: string;
  category: string;
  description: string;
  template: string;
  tags: string[];
}

export const PROMPT_CATEGORIES = [
  'Todos',
  'Marketing',
  'Desenvolvimento',
  'Produtividade',
  'Redes Sociais',
  'Escrita',
  'Negócios',
  'IA & Automação',
  'Carreira',
  'Educação',
  'Finanças',
];

export const PROMPTS: Prompt[] = [
  // MARKETING
  {
    id: 'copywriting-aida',
    title: 'Criação de Copy com Método AIDA',
    category: 'Marketing',
    description: 'Gere uma copy altamente persuasiva usando a consagrada estrutura AIDA (Atenção, Interesse, Desejo, Ação) para o seu produto.',
    template: 'Escreva um texto de vendas altamente persuasivo utilizando o método AIDA (Atenção, Interesse, Desejo, Ação) para promover o produto/serviço chamado "[Nome do Produto/Serviço]".\n\nDetalhes do produto:\n- O que faz: [O que o produto faz]\n- Público-Alvo: [Público-Alvo]\n- Principal benefício: [Principal Benefício]\n- Chamada para ação (CTA): [Ação que o leitor deve tomar]\n\nO tom de voz deve ser [Tom de Voz: Ex: confiante, urgente, amigável]. Formate o texto dividindo claramente as seções de Atenção, Interesse, Desejo e Ação, usando emojis e espaçamento adequado.',
    tags: ['Copywriting', 'Vendas', 'Marketing Digital'],
  },
  {
    id: 'business-cold-email',
    title: 'E-mail de Prospecção Fria (Cold Email)',
    category: 'Marketing',
    description: 'Escreva um e-mail de prospecção de vendas direto e altamente convertido para potenciais clientes corporativos.',
    template: 'Escreva um e-mail curto e direto de prospecção fria para apresentar a nossa empresa "[Nome da Minha Empresa]" para o contato "[Nome do Lead]", que atua como "[Cargo do Lead]" na empresa "[Empresa do Lead]".\n\nNosso serviço/produto resolve o seguinte problema: [Problema Resolvido].\nQueremos propor uma rápida reunião de 15 minutos na próxima semana para discutir como podemos ajudá-los com [Benefício Esperado].\n\nRegras de escrita:\n- Assunto do e-mail curto e intrigante (máximo 6 palavras).\n- Sem jargões corporativos exagerados.\n- Tom profissional, amigável e focado no valor que geramos para eles, não em nós mesmos.\n- Máximo de 150 palavras.',
    tags: ['E-mail', 'Vendas', 'B2B'],
  },
  {
    id: 'marketing-persona',
    title: 'Criação de Persona de Cliente',
    category: 'Marketing',
    description: 'Construa uma persona detalhada do seu cliente ideal para guiar toda sua estratégia de marketing.',
    template: 'Crie uma persona de cliente ideal (ICP - Ideal Customer Profile) completa para uma empresa que vende [Produto/Serviço] para o mercado [B2B / B2C].\n\nContexto do negócio:\n- Segmento: [Ex: tecnologia, moda, educação]\n- Ticket médio: [Valor aproximado]\n- Problema principal que resolve: [Problema]\n\nA persona deve incluir:\n1. Nome fictício, idade, profissão e localização\n2. Objetivos pessoais e profissionais\n3. Principais dores e frustrações\n4. Canais digitais onde está presente\n5. Objeções comuns na hora de comprar\n6. Frase que essa persona diria ao encontrar a solução perfeita\n\nApresente em formato de ficha visual, usando seções e listas claras.',
    tags: ['Persona', 'ICP', 'Estratégia'],
  },
  {
    id: 'marketing-anuncio-google',
    title: 'Anúncios para Google Ads',
    category: 'Marketing',
    description: 'Gere variações de anúncios responsivos de pesquisa (RSA) otimizados para alta taxa de cliques no Google.',
    template: 'Crie 5 variações de anúncios para Google Ads (formato responsivo de pesquisa) para promover [Produto/Serviço].\n\nPalavra-chave principal: [Palavra-chave]\nDiferencial competitivo: [O que nos diferencia]\nCTA desejado: [Ex: Compre agora, Saiba mais, Solicite uma proposta]\nURL de destino: [Página de destino]\n\nPara cada anúncio, forneça:\n- 3 títulos (máximo 30 caracteres cada)\n- 2 descrições (máximo 90 caracteres cada)\n\nPriorize gatilhos mentais como urgência, prova social, benefício claro e número específico. Inclua a palavra-chave no primeiro título de pelo menos 3 variações.',
    tags: ['Google Ads', 'PPC', 'Tráfego Pago'],
  },
  {
    id: 'marketing-email-sequencia',
    title: 'Sequência de E-mails de Nutrição',
    category: 'Marketing',
    description: 'Crie uma sequência completa de e-mails de nutrição para converter leads em clientes ao longo de dias.',
    template: 'Desenvolva uma sequência de [Quantidade: Ex: 5] e-mails de nutrição para leads que baixaram [Isca Digital: Ex: um e-book, um webinar] sobre "[Tema da Isca]".\n\nPerfil do lead: [Cargo / Problema que tem]\nObjetivo final da sequência: [Ex: agendar uma demo, realizar uma compra]\nTom de voz da marca: [Ex: consultivo, direto, descontraído]\n\nPara cada e-mail, forneça:\n- Dia de envio (Dia 0, Dia 2, Dia 4, etc.)\n- Assunto (gere 2 opções A/B)\n- Corpo do e-mail completo\n- CTA principal\n\nO arco narrativo deve ir de educação → problema → solução → prova social → oferta.',
    tags: ['E-mail Marketing', 'Nutrição', 'Funil'],
  },

  // DESENVOLVIMENTO
  {
    id: 'dev-code-explainer',
    title: 'Explicação Didática de Código',
    category: 'Desenvolvimento',
    description: 'Explique um trecho de código complexo de forma simples, detalhando como funciona passo a passo.',
    template: 'Por favor, analise o seguinte trecho de código escrito em [Linguagem/Framework] e explique o seu funcionamento de forma simples e didática para um desenvolvedor [Nível de Experiência: Ex: iniciante, intermediário].\n\nCódigo:\n```\n[Cole o código aqui]\n```\n\nNa sua resposta:\n1. Forneça um resumo de uma frase sobre o que o código faz.\n2. Explique os principais blocos de lógica ou funções importantes.\n3. Se aplicável, aponte potenciais gargalos de desempenho ou melhorias de legibilidade.',
    tags: ['Programação', 'Refatoração', 'Estudo'],
  },
  {
    id: 'dev-refactor',
    title: 'Refatoração e Revisão de Código',
    category: 'Desenvolvimento',
    description: 'Receba críticas construtivas e sugestões concretas de melhoria para qualquer trecho de código.',
    template: 'Faça uma revisão de código (code review) completa do seguinte código em [Linguagem/Framework]:\n\n```\n[Cole o código aqui]\n```\n\nContexto do projeto: [Breve descrição do que esse código faz no sistema]\n\nAvalie e sugira melhorias nos seguintes aspectos:\n1. **Legibilidade:** Nomes de variáveis, comentários, estrutura geral\n2. **Performance:** Algoritmos ineficientes, N+1 queries, loops desnecessários\n3. **Segurança:** Vulnerabilidades como SQL injection, XSS, dados sensíveis expostos\n4. **Boas práticas:** Princípios SOLID, DRY, KISS\n5. **Testabilidade:** O código é fácil de testar?\n\nFornecça o código refatorado ao final.',
    tags: ['Code Review', 'Boas Práticas', 'SOLID'],
  },
  {
    id: 'dev-regex-gerador',
    title: 'Gerador e Explicador de Regex',
    category: 'Desenvolvimento',
    description: 'Gere expressões regulares complexas em português e entenda exatamente o que cada parte faz.',
    template: 'Preciso de uma expressão regular (regex) para [Linguagem: Ex: JavaScript, Python, PHP] que realize o seguinte:\n\n[Descreva o que a regex deve validar ou capturar. Ex: "validar um CPF brasileiro no formato XXX.XXX.XXX-XX", "extrair todos os e-mails de um texto", "validar senhas com mínimo 8 caracteres, 1 número e 1 símbolo"]\n\nExemplos de strings que DEVEM casar com a regex:\n- [Exemplo 1]\n- [Exemplo 2]\n\nExemplos de strings que NÃO devem casar:\n- [Exemplo 1]\n\nApós fornecer a regex, explique cada parte dela em detalhes, como se estivesse ensinando para um desenvolvedor júnior.',
    tags: ['Regex', 'Validação', 'Backend'],
  },
  {
    id: 'dev-sql-query',
    title: 'Criação de Queries SQL Complexas',
    category: 'Desenvolvimento',
    description: 'Descreva em português o que precisa e receba a query SQL otimizada com explicação.',
    template: 'Você é um especialista em banco de dados. Preciso de uma query SQL para [Banco de Dados: Ex: PostgreSQL, MySQL, SQLite].\n\nEstrutura das tabelas relevantes:\n```sql\n[Cole aqui o CREATE TABLE das tabelas envolvidas, ou descreva os campos]\n```\n\nO que a query deve retornar:\n[Descreva em português claro o resultado esperado. Ex: "Quero listar todos os usuários que fizeram pelo menos 2 pedidos nos últimos 30 dias, ordenados pelo valor total gasto (decrescente), incluindo o nome do usuário, quantidade de pedidos e valor total"]\n\nForneça:\n1. A query otimizada com aliases legíveis\n2. Explicação de cada cláusula principal\n3. Índices recomendados para a performance da query',
    tags: ['SQL', 'Banco de Dados', 'Backend'],
  },
  {
    id: 'dev-especificacao-spec-driven',
    title: 'Especificação Técnica Antes de Codar (Spec-Driven Development)',
    category: 'Desenvolvimento',
    description: 'Transforme um pedido solto em uma especificação estruturada antes de pedir a um agente de IA para implementar, reduzindo retrabalho e funções inventadas.',
    template: 'Antes de escrever qualquer código, ajude-me a transformar o pedido abaixo em uma especificação técnica clara, que vai servir de referência para toda a implementação.\n\nPedido original: [Descreva em uma ou duas frases o que você quer construir. Ex: "uma tela que lista os pedidos do usuário com filtro por status"]\nContexto do projeto: [Stack usada, principais arquivos/pastas envolvidos, convenções do time]\nRestrições conhecidas: [Ex: não pode quebrar a API existente, precisa funcionar offline, deve seguir o design system atual]\n\nEstruture a especificação em três partes:\n1. **O quê e por quê:** objetivo do recurso, para quem ele é e o problema que resolve — sem detalhes de implementação.\n2. **Como (plano técnico):** arquitetura, arquivos e funções que provavelmente serão tocados, bibliotecas envolvidas, decisões de design que precisam ser tomadas.\n3. **Tarefas:** lista numerada de passos pequenos e testáveis, na ordem em que devem ser implementados, cada um com um critério claro de "pronto".\n\nSó depois de eu validar essa especificação, me pergunte se pode começar a implementar o primeiro item da lista de tarefas.',
    tags: ['Spec-Driven Development', 'Agentes de Código', 'Boas Práticas'],
  },
  {
    id: 'dev-checklist-contexto-agente',
    title: 'Checklist de Contexto para Tarefas Longas com Agentes de IA',
    category: 'Desenvolvimento',
    description: 'Monte o pacote de contexto mínimo e de alto sinal antes de uma tarefa longa com um agente de codificação, evitando que ele perca o fio da tarefa ou repita erros já corrigidos.',
    template: 'Vou pedir a um agente de codificação para executar uma tarefa longa, de múltiplos passos, e quero montar o contexto certo antes de começar.\n\nTarefa: [Descreva a tarefa completa]\nRepositório/projeto: [Nome e uma frase sobre o que ele faz]\nArquivos e trechos de código relevantes: [Liste os arquivos que provavelmente importam, ou cole os trechos mais relevantes]\nDecisões já tomadas que não podem ser reabertas: [Ex: já decidimos usar a biblioteca X, o endpoint Y já está congelado]\nArmadilhas conhecidas: [Algo que já deu errado antes nesse código, ou um comportamento não óbvio que o agente precisa saber]\n\nCom base nisso, monte para mim:\n1. Um resumo de contexto enxuto (máximo 200 palavras) que eu possa colar no início da conversa com o agente.\n2. Uma lista do que deliberadamente NÃO precisa entrar no contexto, para eu não sobrecarregar a tarefa com informação irrelevante.\n3. Um checkpoint sugerido — a cada quantos passos vale a pena eu revisar o progresso antes de deixar o agente continuar sozinho.',
    tags: ['Context Engineering', 'Agentes de Código', 'Produtividade'],
  },

  // PRODUTIVIDADE
  {
    id: 'productivity-pareto-learning',
    title: 'Planejador de Aprendizado (Regra 80/20)',
    category: 'Produtividade',
    description: 'Crie um cronograma de estudos focado nos 20% de esforço que geram 80% dos resultados sobre qualquer assunto.',
    template: 'Quero aprender sobre "[Assunto/Habilidade]" do absoluto zero utilizando o princípio de Pareto (regra dos 80/20). Identifique quais são os 20% mais importantes desse assunto que me darão 80% do entendimento prático.\n\nCom base nisso:\n1. Crie um roteiro de estudos de [Duração: Ex: 4 semanas, 15 dias] dividindo os tópicos.\n2. Sugira exercícios práticos ou projetos rápidos para fixar cada tópico.\n3. Indique fontes ou palavras-chave importantes que devo pesquisar no Google/YouTube para aprofundar.',
    tags: ['Estudos', 'Foco', 'Pareto'],
  },
  {
    id: 'productivity-meeting-notes',
    title: 'Ata de Reunião Profissional',
    category: 'Produtividade',
    description: 'Transforme anotações brutas de reunião em uma ata estruturada com próximos passos e responsáveis.',
    template: 'Transforme as notas brutas abaixo em uma ata de reunião profissional e bem estruturada.\n\nNotas da reunião:\n---\n[Cole suas anotações brutas aqui — podem ser desorganizadas e com abreviações]\n---\n\nMeta-dados:\n- Data: [Data]\n- Participantes: [Nomes e cargos]\n- Objetivo da reunião: [Tema principal]\n\nA ata deve conter:\n1. **Resumo executivo** (3-4 linhas)\n2. **Pontos discutidos** (em tópicos claros)\n3. **Decisões tomadas**\n4. **Próximos passos** com responsável e prazo para cada item\n5. **Pendências** (itens sem resolução)\n\nUse linguagem formal e objetiva.',
    tags: ['Reunião', 'Gestão', 'Comunicação'],
  },
  {
    id: 'productivity-weekly-planning',
    title: 'Planejamento Semanal Inteligente',
    category: 'Produtividade',
    description: 'Monte um plano de semana equilibrado com base nas suas metas, energia e compromissos.',
    template: 'Ajude-me a planejar minha semana de forma estratégica. Aqui estão minhas informações:\n\n**Metas da semana:**\n- [Meta 1 — profissional]\n- [Meta 2 — pessoal]\n- [Meta 3 — saúde/bem-estar]\n\n**Compromissos fixos:**\n- [Ex: Segunda 9h — reunião de equipe]\n- [Ex: Quinta 18h — academia]\n\n**Tarefas urgentes:**\n- [Lista de tarefas com prazo]\n\n**Meu pico de energia está em:** [Ex: manhã / tarde / noite]\n\nCrie um plano diário (Segunda a Sexta) com blocos de tempo sugeridos de 90 minutos, respeitando minha curva de energia e garantindo tempo para descanso e imprevistos.',
    tags: ['Planejamento', 'GTD', 'Time-blocking'],
  },

  // REDES SOCIAIS
  {
    id: 'social-media-instagram-carousel',
    title: 'Roteiro de Carrossel para Instagram',
    category: 'Redes Sociais',
    description: 'Crie um roteiro completo de slides para um carrossel atraente e educativo no Instagram ou LinkedIn.',
    template: 'Crie um roteiro detalhado para um post em carrossel no Instagram focado no tema: "[Tema do Carrossel]". O objetivo principal é [Objetivo: Ex: educar o público, gerar leads, engajar].\n\nEstruture o carrossel em exatamente [Quantidade de Slides: Ex: 5 a 7] slides. Para cada slide, defina:\n- **Imagem/Visual sugerido:** O que deve conter de ilustração ou layout gráfico.\n- **Texto principal (Headline):** O texto curto e chamativo para ir na imagem.\n- **Notas de apoio (Legenda do slide):** Informações adicionais se aplicável.\n\nGaranta que o Slide 1 tenha um gancho (hook) irresistível e o último slide tenha um CTA claro para "[CTA: Ex: salvar o post, comentar, clicar no link da bio]".',
    tags: ['Instagram', 'LinkedIn', 'Marketing de Conteúdo'],
  },
  {
    id: 'social-media-bio',
    title: 'Bio Magnética para Redes Sociais',
    category: 'Redes Sociais',
    description: 'Crie uma bio profissional e cativante para Instagram, LinkedIn ou X (Twitter) que converta visitantes em seguidores.',
    template: 'Escreva 3 versões de bio profissional para [Plataforma: Instagram / LinkedIn / X] para a seguinte pessoa:\n\n**Quem é:** [Nome, cargo ou área de atuação]\n**O que faz:** [Serviço, produto ou conteúdo que oferece]\n**Para quem:** [Público-alvo]\n**Diferencial:** [O que torna essa pessoa especial ou única]\n**CTA desejado:** [Ex: link na bio, DM para parcerias, baixar e-book]\n\nGere:\n- **Versão 1:** Profissional e direta\n- **Versão 2:** Criativa com humor ou personalidade\n- **Versão 3:** Orientada a resultados com números/prova social\n\nRespeite o limite de caracteres da plataforma escolhida.',
    tags: ['Bio', 'Instagram', 'LinkedIn', 'Branding Pessoal'],
  },
  {
    id: 'social-media-ideias-conteudo',
    title: '30 Ideias de Conteúdo para o Mês',
    category: 'Redes Sociais',
    description: 'Nunca fique sem ideia: gere um calendário completo de pautas para o mês inteiro.',
    template: 'Sou um criador de conteúdo no nicho de [Nicho: Ex: marketing digital, finanças pessoais, fitness] e preciso de 30 ideias de conteúdo para postar nas minhas redes sociais durante [Mês/Período].\n\nMeu público é composto por: [Descrição do público]\nMeu objetivo principal com conteúdo é: [Educação / Entretenimento / Vendas / Engajamento]\nFormatos que uso: [Ex: Reels, carrossel, story, texto longo no LinkedIn]\n\nOrganize as 30 ideias em 5 categorias temáticas (6 ideias por categoria) como: Educação, Bastidores, Polêmica/Opinião, Cases e Provas Sociais, e Entretenimento/Humor.\n\nPara cada ideia, forneça o formato sugerido e um possível gancho (primeiras palavras para parar o scroll).',
    tags: ['Calendário Editorial', 'Conteúdo', 'Criador de Conteúdo'],
  },

  // ESCRITA
  {
    id: 'writing-seo-article-outline',
    title: 'Esboço de Artigo Otimizado para SEO',
    category: 'Escrita',
    description: 'Crie um esqueleto completo de cabeçalhos H2 e H3 otimizados para ranquear uma palavra-chave específica.',
    template: 'Você é um especialista em SEO e marketing de conteúdo. Desenvolva um esboço de artigo estruturado (outline) focado na palavra-chave principal "[Palavra-Chave Principal]" e nas palavras-chave secundárias "[Palavras-Chave Secundárias]".\n\nO artigo tem como público-alvo [Público-Alvo] e seu objetivo é [Objetivo do Artigo].\n\nEstruture o esboço com:\n- Sugestão de 3 Títulos atrativos (H1) com limite de 60 caracteres.\n- Estrutura completa de tópicos usando H2 e H3 em ordem lógica.\n- Para cada seção (H2/H3), adicione uma breve frase explicando quais pontos de dor ou dúvidas do usuário devem ser respondidos ali.\n- Uma sugestão de gancho para a Introdução e Conclusão.',
    tags: ['SEO', 'Blogs', 'Criação de Conteúdo'],
  },
  {
    id: 'writing-story-brand',
    title: 'Storytelling de Marca',
    category: 'Escrita',
    description: 'Construa uma narrativa de marca poderosa usando o framework StoryBrand de Donald Miller.',
    template: 'Aplique o framework StoryBrand de Donald Miller para criar a narrativa de marca da empresa "[Nome da Empresa]".\n\nInformações da empresa:\n- O que faz: [Produto/Serviço]\n- Público-alvo: [Cliente ideal]\n- Problema que resolve: [Dor principal do cliente]\n- Solução oferecida: [Como resolve o problema]\n- Transformação prometida: [Como fica a vida do cliente após usar o produto]\n\nEstruture a narrativa nos 7 elementos do StoryBrand:\n1. O Herói (cliente)\n2. O Problema (vilão externo, interno e filosófico)\n3. O Guia (sua empresa) — com empatia e autoridade\n4. O Plano (3 passos simples para o cliente)\n5. A Chamada para Ação (direta e de transição)\n6. O Fracasso (o que acontece se não agir)\n7. O Sucesso (a transformação desejada)\n\nAo final, gere um parágrafo de "Declaração de Marca" com base nessa estrutura.',
    tags: ['Storytelling', 'Branding', 'Copywriting'],
  },
  {
    id: 'writing-thread-twitter',
    title: 'Thread Viral para X (Twitter)',
    category: 'Escrita',
    description: 'Crie uma thread educativa e envolvente que prende o leitor do início ao fim e gera compartilhamentos.',
    template: 'Crie uma thread para X (Twitter/X) sobre o tema "[Tema da Thread]".\n\nObjetivo da thread: [Educar / Gerar debate / Promover produto]\nPúblico-alvo: [Quem vai ler]\nTom: [Autoritativo / Conversacional / Provocativo]\n\nA thread deve ter [Quantidade: Ex: 8 a 12] tweets. Siga esta estrutura:\n- **Tweet 1 (Hook):** Uma afirmação surpreendente, estatística ou promessa que force o clique em "Mais"\n- **Tweets 2 a N-1:** Desenvolvimento com subtópicos, exemplos concretos e analogias\n- **Tweet final:** Conclusão + CTA (seguir, comentar, compartilhar) + oferta de valor\n\nCada tweet deve ter no máximo 280 caracteres e terminar com um gancho para continuar lendo.',
    tags: ['Twitter/X', 'Thread', 'Viralidade'],
  },

  // NEGÓCIOS
  {
    id: 'business-pitch-deck',
    title: 'Estrutura de Pitch Deck',
    category: 'Negócios',
    description: 'Monte o roteiro de uma apresentação de pitch convincente para investidores ou clientes corporativos.',
    template: 'Crie a estrutura completa de um pitch deck para a startup/empresa "[Nome da Empresa]".\n\nInformações base:\n- Problema que resolve: [Problema]\n- Solução: [Produto/Serviço]\n- Mercado-alvo (TAM/SAM/SOM): [Se souber, informe os números]\n- Modelo de negócio (como ganha dinheiro): [Modelo]\n- Estágio atual: [Ideia / MVP / Receita / Crescimento]\n- Objetivo do pitch: [Captar investimento / Fechar parceria / Vender contrato]\n\nPara cada um dos [Quantidade: Ex: 10] slides, forneça:\n- Título do slide\n- Conteúdo principal (bullet points)\n- Dica de design/visual\n- Pergunta que esse slide deve responder na mente do investidor',
    tags: ['Startup', 'Investimento', 'Apresentação'],
  },
  {
    id: 'business-plano-acao-90-dias',
    title: 'Plano de Ação de 90 Dias',
    category: 'Negócios',
    description: 'Estruture um plano operacional de 3 meses para lançar um produto, projeto ou meta de negócio.',
    template: 'Crie um plano de ação de 90 dias para atingir o objetivo: "[Objetivo Principal]".\n\nContexto:\n- Onde estou agora: [Situação atual — números, recursos, time]\n- Onde quero chegar: [Meta específica e mensurável ao fim dos 90 dias]\n- Recursos disponíveis: [Budget, pessoas, ferramentas]\n- Principais obstáculos previstos: [Listar 2-3]\n\nDivida o plano em 3 sprints de 30 dias:\n- **Sprint 1 (Dias 1-30):** Fundação e validação\n- **Sprint 2 (Dias 31-60):** Execução e ajuste\n- **Sprint 3 (Dias 61-90):** Escala e consolidação\n\nPara cada sprint, liste 5-7 tarefas concretas com responsável, prazo e KPI de sucesso.',
    tags: ['Planejamento', 'OKR', 'Estratégia'],
  },
  {
    id: 'business-proposta-comercial',
    title: 'Proposta Comercial Profissional',
    category: 'Negócios',
    description: 'Elabore uma proposta comercial completa e persuasiva para fechar negócios de maior valor.',
    template: 'Elabore uma proposta comercial profissional e persuasiva para apresentar ao cliente "[Nome/Empresa do Cliente]".\n\nDetalhes do projeto/serviço:\n- Serviço oferecido: [Descrição do serviço ou produto]\n- Escopo do trabalho: [O que está incluído]\n- Prazo de entrega: [Timeline]\n- Investimento total: [Valor ou faixa de preço]\n- Diferenciais: [Por que sua empresa é a melhor escolha]\n\nA proposta deve conter:\n1. Página de apresentação (contexto e entendimento do problema do cliente)\n2. Solução proposta e metodologia\n3. Entregáveis e cronograma\n4. Investimento com opções (se houver)\n5. Prova social (depoimentos, cases similares)\n6. Próximos passos e validade da proposta\n\nUse linguagem consultiva, focada nos resultados para o cliente.',
    tags: ['Vendas', 'B2B', 'Proposta'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'ai-automacao-processo',
    title: 'Mapeamento de Processo para Automatizar com IA',
    category: 'IA & Automação',
    description: 'Identifique quais etapas de um processo manual podem ser automatizadas com ferramentas de IA.',
    template: 'Analise o processo de trabalho descrito abaixo e identifique todas as oportunidades de automação com IA ou ferramentas no-code/low-code.\n\nProcesso atual:\n[Descreva passo a passo como o processo funciona hoje, incluindo quem faz o quê e quanto tempo leva]\n\nContexto:\n- Frequência do processo: [Diário / Semanal / Por demanda]\n- Volume: [Ex: 50 e-mails por dia, 200 pedidos por semana]\n- Equipe atual: [Quantas pessoas e perfil]\n- Stack de ferramentas atual: [Ex: Google Workspace, Slack, CRM X]\n\nPara cada etapa automatizável, sugira:\n1. A ferramenta de IA ou automação recomendada (ex: Zapier, Make, n8n, GPT API)\n2. Como configurar (alto nível)\n3. Estimativa de horas economizadas por semana\n4. Complexidade (Baixa / Média / Alta)',
    tags: ['Automação', 'No-code', 'Produtividade'],
  },
  {
    id: 'ai-system-prompt',
    title: 'Criação de System Prompt para Agente de IA',
    category: 'IA & Automação',
    description: 'Escreva um system prompt preciso e eficaz para configurar um agente de IA para qualquer finalidade.',
    template: 'Escreva um system prompt completo e otimizado para configurar um agente de IA com as seguintes características:\n\n**Papel do agente:** [Ex: Assistente de suporte ao cliente, Redator de blog, Analista financeiro]\n**Empresa/Contexto:** [Informações relevantes sobre a empresa ou projeto]\n**Tarefas principais:** [Liste de 3 a 5 as tarefas que o agente irá realizar]\n**Tom e personalidade:** [Ex: Formal, empático, direto, criativo]\n**Restrições:** [O que o agente NÃO deve fazer ou falar]\n**Formato de saída preferido:** [Ex: Listas com bullets, parágrafos curtos, JSON]\n\nO system prompt deve:\n- Começar com a definição de papel clara ("Você é...")\n- Incluir exemplos de como responder (few-shot examples)\n- Definir como lidar com perguntas fora do escopo\n- Ter instruções de formatação e idioma',
    tags: ['Agente IA', 'Prompt Engineering', 'LLM'],
  },
  {
    id: 'ai-analise-dados',
    title: 'Análise e Interpretação de Dados',
    category: 'IA & Automação',
    description: 'Peça para a IA analisar dados brutos e transformá-los em insights acionáveis e visualizações.',
    template: 'Analise os dados abaixo e transforme-os em um relatório de insights acionáveis.\n\nDados:\n```\n[Cole seus dados aqui — pode ser CSV, tabela, ou lista de números]\n```\n\nContexto:\n- O que esses dados representam: [Ex: vendas mensais, métricas de marketing, pesquisa com clientes]\n- Período coberto: [Ex: Janeiro a Junho de 2025]\n- Objetivo da análise: [O que preciso decidir ou entender com esses dados]\n\nForneça:\n1. **Sumário executivo** (3-4 insights mais importantes)\n2. **Tendências** identificadas (crescimento, queda, sazonalidade)\n3. **Anomalias** ou pontos de atenção\n4. **Recomendações** de ação (prioridades 1, 2 e 3)\n5. Sugestão de gráficos para visualização (descreva qual tipo e o que mostrar)',
    tags: ['Dados', 'Analytics', 'Relatório'],
  },
  {
    id: 'ai-vibe-coding-ou-spec-driven',
    title: 'Vibe Coding ou Spec-Driven? Escolha o Fluxo Certo para a Tarefa',
    category: 'IA & Automação',
    description: 'Antes de começar a codar com um agente de IA, decida se a tarefa pede um pedido rápido e informal ou uma especificação escrita — evitando tanto burocracia desnecessária quanto retrabalho.',
    template: 'Me ajude a decidir o fluxo de trabalho certo com IA para a tarefa de programação abaixo, antes de eu começar.\n\nTarefa: [Descreva a tarefa]\nVai para produção? [Sim / Não / Ainda não sei]\nQuantas pessoas vão manter esse código depois: [Ex: só eu, um time pequeno, vários times]\nCusto de um erro em produção: [Ex: baixo — é interno; alto — afeta clientes pagantes]\nPrazo: [Ex: preciso hoje, tenho a semana toda]\n\nCom base nessas respostas:\n1. Recomende se eu devo usar um fluxo informal (\"vibe coding\": descrever o que quero e iterar por tentativa e erro) ou um fluxo com especificação escrita antes de codar (spec-driven), justificando em 2-3 frases.\n2. Se a recomendação for spec-driven, escreva o esqueleto da especificação (o quê/por quê, plano técnico, lista de tarefas) já preenchido com o que eu informei.\n3. Se a recomendação for vibe coding, escreva o prompt inicial ideal para eu mandar ao agente, incluindo as restrições que não podem ser esquecidas mesmo em um fluxo informal.',
    tags: ['Spec-Driven Development', 'Vibe Coding', 'Agentes de Código'],
  },

  // CARREIRA
  {
    id: 'career-linkedin-profile',
    title: 'Perfil LinkedIn Magnético',
    category: 'Carreira',
    description: 'Reescreva seu perfil do LinkedIn para atrair recrutadores e oportunidades alinhadas com seus objetivos.',
    template: 'Reescreva e otimize o meu perfil do LinkedIn com base nas informações abaixo.\n\n**Sobre mim atual:**\n[Cole seu "Sobre" atual ou descreva sua experiência]\n\n**Objetivo de carreira:**\n[Ex: Conseguir uma vaga como Desenvolvedor Sênior em startup de tecnologia, Migrar para área de dados, Atrair clientes como freelancer]\n\n**Experiências relevantes:**\n[Liste suas 3 principais experiências com conquistas mensuráveis]\n\n**Habilidades técnicas:** [Liste]\n**Habilidades soft:** [Liste]\n\nGere:\n1. **Título profissional** otimizado para busca (80 caracteres)\n2. **Seção "Sobre"** envolvente (300 palavras, em 1ª pessoa)\n3. **Descrição das 2 principais experiências** com foco em resultados\n4. **5 palavras-chave** para adicionar às Skills',
    tags: ['LinkedIn', 'Carreira', 'Recrutamento'],
  },
  {
    id: 'career-cv-tailoring',
    title: 'Currículo Adaptado para a Vaga',
    category: 'Carreira',
    description: 'Adapte seu currículo para uma vaga específica, alinhando suas experiências às palavras-chave do recrutador.',
    template: 'Adapte meu currículo para a vaga descrita abaixo, maximizando minha compatibilidade com os requisitos.\n\n**Descrição da vaga:**\n[Cole aqui o texto completo da vaga]\n\n**Meu currículo atual (resumo):**\n[Liste suas experiências, formação e habilidades]\n\nRealiz as seguintes tarefas:\n1. Identifique as 10 palavras-chave mais importantes da vaga (hard e soft skills)\n2. Sugira como reformular cada experiência do meu currículo usando essas palavras-chave\n3. Indique quais experiências são mais relevantes e devem aparecer primeiro\n4. Sugira um novo objetivo profissional específico para essa vaga\n5. Aponte lacunas no meu perfil e como endereçá-las na carta de apresentação',
    tags: ['Currículo', 'ATS', 'Job Search'],
  },
  {
    id: 'career-entrevista-prep',
    title: 'Preparação para Entrevista de Emprego',
    category: 'Carreira',
    description: 'Simule uma entrevista real e receba feedback detalhado sobre suas respostas com o método STAR.',
    template: 'Vou me preparar para uma entrevista de emprego. Atue como um recrutador experiente da empresa "[Nome da Empresa]" para a vaga de "[Cargo]".\n\nMeu perfil:\n[Breve descrição da sua experiência]\n\nInformações sobre a empresa (cole o que encontrar no site/LinkedIn da empresa):\n[Informações sobre a empresa, cultura, valores]\n\nPor favor:\n1. Faça as 5 perguntas comportamentais mais prováveis para essa vaga\n2. Após eu responder cada uma, avalie usando o método STAR (Situação, Tarefa, Ação, Resultado)\n3. Dê feedback sobre o que fortaleceu e o que pode melhorar\n4. Ao final, simule 2 perguntas difíceis (tipo "Qual seu maior defeito?" ou "Por que devo te contratar?") e forneça a resposta ideal',
    tags: ['Entrevista', 'STAR', 'Carreira'],
  },
  {
    id: 'career-auditoria-uso-ia',
    title: 'Auditoria Pessoal de Uso de IA no Trabalho',
    category: 'Carreira',
    description: 'Mapeie em quantas tarefas diferentes do seu trabalho você realmente usa IA, para identificar se está ganhando produtividade real ou só usando de forma pontual e superficial.',
    template: 'Quero fazer uma auditoria honesta de como uso IA no meu trabalho atual, para identificar onde estou ganhando produtividade de verdade e onde estou só usando por usar.\n\nMeu cargo/função: [Cargo]\nPrincipais responsabilidades do dia a dia: [Liste de 4 a 8 tarefas recorrentes]\nFerramentas de IA que já uso hoje: [Ex: ChatGPT, Copilot, Claude]\n\nCom base nisso, me ajude a:\n1. Listar, para cada responsabilidade que citei, se eu uso IA nela hoje (sim/não) e como.\n2. Apontar quais dessas tarefas têm mais potencial de ganho real se eu passar a usar IA de forma mais estruturada — não apenas para respostas pontuais, mas incorporada ao processo.\n3. Sugerir, para as 2 tarefas com maior potencial, um fluxo de trabalho concreto (passo a passo) de como incorporar IA nelas.\n4. Apontar um risco ou armadilha comum em cada um desses 2 fluxos sugeridos, para eu revisar o resultado com atenção em vez de aceitar de olhos fechados.',
    tags: ['Produtividade com IA', 'Carreira', 'Autoavaliação'],
  },

  // EDUCAÇÃO
  {
    id: 'education-quiz-gerador',
    title: 'Gerador de Quiz e Questões de Estudo',
    category: 'Educação',
    description: 'Crie questões de múltipla escolha, verdadeiro/falso e dissertativas sobre qualquer conteúdo para fixação.',
    template: 'Crie um quiz de avaliação sobre o seguinte conteúdo:\n\n**Tema:** [Ex: Fotossíntese, Segunda Guerra Mundial, Álgebra Linear, React Hooks]\n**Nível:** [Fundamental / Médio / Superior / Profissional]\n**Quantidade:** [Ex: 10 questões]\n**Formatos:** [Múltipla escolha / Verdadeiro e Falso / Dissertativas — escolha um ou misture]\n\nMaterial de referência (opcional):\n[Cole o texto ou trecho que deve ser base para as questões]\n\nPara cada questão:\n- Enuncie de forma clara e objetiva\n- Para múltipla escolha: inclua 4 alternativas, com 1 correta e 3 distratores plausíveis\n- Ao final do quiz, forneça o gabarito comentado com a explicação de cada resposta correta',
    tags: ['Quiz', 'Educação', 'Revisão'],
  },
  {
    id: 'education-resumo-estudo',
    title: 'Resumo Inteligente para Estudo',
    category: 'Educação',
    description: 'Transforme qualquer texto longo em um resumo estruturado com mapa mental e pontos-chave para revisão.',
    template: 'Transforme o texto abaixo em um material de estudo completo e eficiente.\n\n**Texto original:**\n[Cole aqui o artigo, capítulo de livro, transcrição de aula ou qualquer conteúdo longo]\n\n**Meu objetivo de aprendizado:** [Ex: Passar em prova, Entender o tema para aplicar no trabalho]\n**Tempo disponível para estudo:** [Ex: 30 minutos]\n\nGere:\n1. **Resumo em 5 bullets** (os pontos mais importantes)\n2. **Glossário de termos-chave** (10 palavras com definição breve)\n3. **Mapa mental textual** (hierarquia de conceitos)\n4. **3 perguntas de fixação** para eu responder após ler\n5. **Analogia ou exemplo prático** para o conceito central',
    tags: ['Resumo', 'Mapa Mental', 'Fixação'],
  },

  // FINANÇAS
  {
    id: 'finance-analise-investimento',
    title: 'Análise Simplificada de Investimento',
    category: 'Finanças',
    description: 'Entenda os prós e contras de um ativo ou estratégia de investimento explicados de forma acessível.',
    template: 'Faça uma análise educacional e imparcial sobre [Tipo de Investimento: Ex: Tesouro Direto IPCA+, FIIs de logística, ações de small caps, ETFs internacionais].\n\nMeu perfil de investidor:\n- Horizonte de tempo: [Ex: 2 anos / 10 anos / aposentadoria]\n- Tolerância ao risco: [Conservador / Moderado / Arrojado]\n- Valor disponível para aportar: [Faixa de valor]\n- Objetivo: [Ex: Reserva de emergência, renda passiva, crescimento de patrimônio]\n\nAborde:\n1. O que é e como funciona (para leigos)\n2. Rentabilidade histórica (se aplicável)\n3. Riscos principais e como mitigá-los\n4. Para quem é mais indicado\n5. Como começar — passo a passo prático\n6. Comparação com 2 alternativas similares\n\n⚠️ Lembre-me que isso é apenas educação financeira, não consultoria de investimentos.',
    tags: ['Investimentos', 'Educação Financeira', 'Finanças Pessoais'],
  },
  {
    id: 'finance-orcamento-pessoal',
    title: 'Orçamento Pessoal Inteligente',
    category: 'Finanças',
    description: 'Monte um orçamento mensal detalhado com metas de economia e estratégias de corte de gastos.',
    template: 'Ajude-me a criar um orçamento pessoal mensal e estratégias para melhorar minhas finanças.\n\n**Renda mensal líquida:** R$ [Valor]\n\n**Gastos fixos mensais:**\n- Moradia (aluguel/financiamento): R$ [Valor]\n- Transporte: R$ [Valor]\n- Alimentação: R$ [Valor]\n- Planos (saúde, telefone, streaming): R$ [Valor]\n- Outros: R$ [Valor]\n\n**Gastos variáveis estimados:**\n- Lazer: R$ [Valor]\n- Compras: R$ [Valor]\n- Outros: R$ [Valor]\n\n**Objetivo financeiro:** [Ex: Criar reserva de emergência de 6 meses, Quitar dívida de R$ X em Y meses, Investir R$ X por mês]\n\nCom base nisso:\n1. Calcule o balanço atual (receita - despesas)\n2. Aplique a regra 50-30-20 e compare com minha realidade\n3. Aponte os 3 maiores cortes possíveis\n4. Monte um plano de ação de 3 meses para atingir meu objetivo',
    tags: ['Orçamento', 'Finanças Pessoais', 'Economia'],
  },
  {
    id: 'ai-conteudo-multiformato',
    title: 'Gerador de Conteúdo Multiformato com IA',
    category: 'IA & Automação',
    description: 'Reúna um conteúdo principal e gere automaticamente variações otimizadas para diferentes plataformas, economizando tempo na criação.',
    template: `Você é um especialista em reaproveitamento de conteúdo e criação para múltiplas plataformas. Seu objetivo é pegar um conteúdo base e transformá-lo em formatos otimizados para diferentes canais, garantindo coerência na mensagem e adaptação ao público e características de cada plataforma.

O conteúdo base é:
"""
[Conteúdo Principal - Texto do artigo, script de vídeo, resumo de podcast, etc.]
"""

As plataformas desejadas são:
[Lista de plataformas, ex: LinkedIn, Instagram (stories e feed), Twitter/X (thread), E-mail Marketing, TikTok, YouTube (shorts), Blog post resumido]

Público-alvo principal: [Público-alvo geral do conteúdo]
Tom de voz desejado: [Ex: Formal, informal, inspirador, educativo, divertido, profissional]

Para cada plataforma listada, crie:
1.  **LinkedIn Post:** Um post profissional e conciso, com foco em valor e engajamento, idealmente com uma pergunta ou CTA. Inclua 2-3 hashtags relevantes.
2.  **Instagram Post (Carrossel ou Imagem Única):**
    *   Sugestão de título/gancho visual para a primeira imagem.
    *   Legenda com no máximo 2200 caracteres, quebre em parágrafos curtos, utilize emojis relevantes e inclua uma CTA clara.
    *   Liste 5-8 hashtags populares e específicas.
3.  **Twitter/X Thread:** Uma sequência de 3-5 tweets que desdobra o conteúdo principal, com ganchos para manter o interesse, utilizando linguagem concisa e com CTAs/perguntas.
4.  **Email Marketing (segmento de newsletter):** Um trecho de 100-150 palavras que resume o conteúdo e convida o leitor a saber mais, com um título chamativo e um CTA para a fonte original.

Formate a saída de forma clara, separando o conteúdo por plataforma.`,
    tags: ['reaproveitamento', 'conteúdo', 'automação', 'marketing'],
  },
  {
    id: 'education-plano-estudo-personalizado',
    title: 'Criador de Plano de Estudo Personalizado',
    category: 'Educação',
    description: 'Obtenha um plano de estudo estruturado e adaptado aos seus objetivos e tempo disponível para aprender qualquer tema.',
    template: `Você é um tutor inteligente e organizador de planos de estudo personalizado. Seu objetivo é criar um plano de estudo semanal estruturado e eficaz para [seu nome], com base nas informações fornecidas. O plano deve ser realista, abrangente e focado em resultados.

Informações do aluno:
*   **Nome:** [Seu nome]
*   **Tópico/Matéria a ser estudada:** [Ex: Machine Learning para iniciantes, Marketing Digital Avançado, História do Brasil Colônia, Inglês para negócios]
*   **Objetivo de aprendizagem:** [Ex: Compreender os conceitos básicos de redes neurais, ser capaz de criar e otimizar campanhas de Google Ads, passar na prova de certificação A1 de inglês, dominar o uso de SQL para análise de dados]
*   **Conhecimento prévio sobre o tópico:** [Ex: Nenhum, básico, intermediário, já tenho alguma experiência]
*   **Tempo disponível por dia (média):** [Ex: 1 hora, 2 horas e 30 minutos, 45 minutos]
*   **Dias da semana preferenciais para estudar:** [Ex: Segunda a Sexta, Fins de semana, Terças e Quintas à noite]
*   **Recursos preferenciais (se houver):** [Ex: Vídeos no YouTube, artigos, livros didáticos, cursos online (mencionar plataforma), exercícios práticos]
*   **Dificuldades ou preferências de aprendizado:** [Ex: Prefiro aprender com exemplos práticos, tenho dificuldade em memorizar datas, preciso de pausas frequentes, gosto de mapas mentais]

Com base nessas informações, crie um plano de estudo semanal detalhado que inclua:

1.  **Visão Geral do Objetivo:** Reafirme o objetivo principal e como o plano ajudará a alcançá-lo.
2.  **Estrutura Semanal:** Divida o conteúdo em módulos ou tópicos menores, distribuídos pelos dias de estudo.
3.  **Sugestões de Atividades por Dia:** Para cada dia de estudo, liste tarefas específicas (ex: "Assistir aulas X e Y do curso", "Ler capítulos 1-3 do livro", "Fazer exercícios do módulo Z", "Revisar anotações").
4.  **Sugestões de Recursos:** Indique tipos de recursos (e se possível, exemplos genéricos ou dicas de onde encontrar) para cada tarefa.
5.  **Dicas de Produtividade/Estudo:** Inclua sugestões personalizadas com base nas dificuldades ou preferências mencionadas.
6.  **Marco/Revisão Semanal:** Proponha um pequeno resumo ou teste no final da semana para consolidar o aprendizado.

Formate a saída de forma clara, usando títulos e marcadores para facilitar a leitura.`,
    tags: ['aprendizagem', 'personalizado', 'autodesenvolvimento', 'habilidades'],
  },
  {
    id: 'finance-planejador-metas-ia',
    title: 'Planejador de Metas Financeiras com Cenários',
    category: 'Finanças',
    description: 'Defina uma meta financeira e receba um plano de ação detalhado, explorando diferentes cenários para atingir seu objetivo.',
    template: `Você é um consultor financeiro com IA, especializado em planejamento e análise de cenários. Seu objetivo é ajudar o usuário a criar um plano realista para atingir uma meta financeira específica, considerando suas condições atuais e projetando diferentes cenários.

Informações para o planejamento:
*   **Meta Financeira:** [Ex: Comprar um carro de R$80.000, aposentar-se com R$5.000 mensais em 20 anos, dar entrada em um imóvel de R$300.000 em 5 anos, viajar para a Europa em 2 anos com R$20.000]
*   **Valor Total Necessário (se aplicável):** [Ex: R$80.000 (se a meta for um carro, por exemplo)]
*   **Prazo Desejado:** [Ex: 3 anos, 18 meses, 20 anos]
*   **Economia Mensal Atual/Disponível:** [Ex: R$500, R$1.200, R$200]
*   **Valor já economizado para a meta (se houver):** [Ex: R$10.000, R$0]
*   **Renda Mensal Total:** [Ex: R$4.500]
*   **Despesas Mensais Fixas:** [Ex: R$2.000]
*   **Despesas Mensais Variáveis:** [Ex: R$1.000]
*   **Nível de Tolerância a Risco (para investimentos):** [Ex: Conservador, Moderado, Arrojado]
*   **Inflação Média Anual Estimada (Brasil):** [Ex: 4% (use um valor realista para 2026 e ajuste se necessário)]
*   **Expectativa de Rendimento Anual Bruto (antes de impostos) de Investimento (se houver):** [Ex: 8% para conservador, 12% para moderado, 18% para arrojado - ajuste conforme cenário de 2026 e tolerância a risco]

Com base nessas informações, elabore um plano financeiro que inclua:

1.  **Resumo da Meta:** Reafirme a meta e o prazo.
2.  **Análise de Viabilidade Inicial:** Calcule se a economia mensal atual é suficiente para atingir a meta no prazo desejado, sem considerar rendimentos.
3.  **Plano de Ação Sugerido:**
    *   **Economia Mensal Recomendada:** Qual seria o valor ideal para economizar mensalmente.
    *   **Sugestões de Corte de Gastos/Aumento de Renda:** Ideias práticas para atingir a economia recomendada.
    *   **Sugestão de Investimento:** Recomende tipos de investimento alinhados com a tolerância a risco e o prazo (ex: CDB, Tesouro Direto, Fundos de Investimento, Ações) e uma estimativa de rendimento líquido anual.
4.  **Cenários Projetados (considerando rendimentos):**
    *   **Cenário 1: Otimista:** Com aumento de [ex: 20%] na economia mensal e rendimento anual bruto um pouco acima da expectativa [ex: +1%]. Calcule o novo prazo ou o valor final acumulado.
    *   **Cenário 2: Base:** Com a economia mensal sugerida e a expectativa de rendimento anual bruto. Detalhe o cronograma de acúmulo e o valor final.
    *   **Cenário 3: Pessimista:** Com diminuição de [ex: 10%] na economia mensal e rendimento anual bruto um pouco abaixo da expectativa [ex: -1%]. Calcule o novo prazo ou o valor final acumulado.
5.  **Próximos Passos e Monitoramento:** Dicas para acompanhar o progresso e ajustar o plano.

Use tabelas ou listas para apresentar os cenários de forma clara. Inclua a fórmula básica para cálculo de juros compostos para transparência.`,
    tags: ['investimento', 'poupança', 'planejamento', 'metas'],
  },
  {
    id: 'dev-code-review-assistant',
    title: 'Assistente de Revisão de Código com IA',
    category: 'Desenvolvimento',
    description: 'Obtenha feedback detalhado sobre seu código, incluindo sugestões de melhoria, otimização e identificação de potenciais problemas.',
    template: `Você é um engenheiro de software experiente e um revisor de código meticuloso. Sua tarefa é analisar o código fornecido abaixo e oferecer um feedback construtivo e detalhado, focado em melhorias, otimização, segurança, legibilidade e conformidade com boas práticas.

Informações para a revisão:
*   **Linguagem de Programação:** [Ex: Python, JavaScript, Java, C#, Go, PHP, TypeScript]
*   **Contexto/Propósito do Código:** [Ex: Uma API REST para gerenciamento de usuários, um script para processamento de dados, um componente de UI em React, uma função de validação de formulário]
*   **Problemas/Dúvidas Específicas (opcional):** [Ex: "Estou preocupado com a performance desta parte", "Há alguma vulnerabilidade aqui?", "Como posso deixar este código mais modular?"]
*   **Boas Práticas a Seguir (opcional):** [Ex: Padrões de projeto SOLID, Clean Code, Test-Driven Development (TDD)]

O código a ser revisado é:
\`\`\`[Linguagem de Programação]
[Cole o código aqui]
\`\`\`

Sua revisão deve cobrir os seguintes pontos:

1.  **Melhorias de Legibilidade e Manutenibilidade:**
    *   Nomenclatura de variáveis, funções e classes.
    *   Comentários e documentação (necessidade, clareza).
    *   Estrutura do código, modularidade e organização.
    *   Uso de padrões de projeto (se aplicável).
2.  **Otimização de Performance:**
    *   Identificação de gargalos ou operações custosas.
    *   Sugestões para algoritmos mais eficientes ou estruturas de dados.
3.  **Segurança e Tratamento de Erros:**
    *   Potenciais vulnerabilidades (ex: injeção de SQL, XSS, exposição de dados sensíveis).
    *   Manejo de exceções e erros (robustez do código).
    *   Validação de entrada de dados.
4.  **Conformidade com Boas Práticas da Linguagem:**
    *   Idiomaticidades da linguagem.
    *   Uso correto de recursos e bibliotecas padrão.
5.  **Testabilidade:**
    *   Sugestões para tornar o código mais fácil de testar unitariamente.
6.  **Sugestões de Refatoração:**
    *   Pontos onde o código pode ser simplificado ou organizado de forma mais elegante.
7.  **Respostas a Dúvidas Específicas:**
    *   Aborde qualquer problema ou dúvida que o usuário tenha levantado.

Apresente o feedback de forma clara, utilizando marcadores, explicando a razão por trás de cada sugestão e, se possível, forneça exemplos de como a mudança pode ser implementada.`,
    tags: ['revisão', 'código', 'otimização', 'melhores-práticas'],
  },
  {
    id: 'ai-agente-pesquisa',
    title: 'Agente de Pesquisa Autônomo com IA',
    category: 'IA & Automação',
    description: 'Cria um plano de pesquisa detalhado e executa a busca de informações sobre um tópico específico, simulando um agente autônomo de IA.',
    template: `Atue como um Agente de Pesquisa com IA. Sua tarefa é elaborar e executar um plano de pesquisa sobre o seguinte tópico: "[Tópico da Pesquisa]".

Objetivo da Pesquisa: [Qual informação específica você busca ou qual problema quer resolver com esta pesquisa? Ex: "Entender o mercado de IA no Brasil", "Analisar as tendências de consumo da Geração Z".]
Público-alvo da informação (quem vai ler): [Gerente, cliente, colega, público geral, investidor]
Fontes preferenciais (se houver): [Artigos acadêmicos, notícias de mercado, blogs técnicos, relatórios de indústria, entrevistas, pesquisas de opinião. Se não souber, deixe em branco.]
Restrições ou pontos de atenção: [Ex: Evitar fontes não verificadas, focar em dados dos últimos 2 anos, considerar apenas o mercado brasileiro, ignorar opiniões pessoais.]
Formato de saída desejado: [Resumo executivo, lista de pontos-chave, análise comparativa, relatório completo, tabela de dados, apresentação de slides (esqueleto).]

Passos que você deve seguir:
1.  **Planejamento**: Apresente um plano de pesquisa detalhado, incluindo palavras-chave, possíveis fontes e a estrutura do relatório final.
2.  **Execução (Simulada)**: Com base no plano, "simule" a pesquisa, apresentando os principais achados e dados relevantes que você encontraria.
3.  **Síntese**: Organize as informações coletadas no formato de saída desejado, destacando os insights mais importantes e respondendo ao objetivo da pesquisa.

Inicie o plano de pesquisa.`,
    tags: ['Pesquisa', 'Automação', 'Agente IA', 'Informação'],
  },
  {
    id: 'negocios-analise-cenarios',
    title: 'Análise de Cenários para Tomada de Decisão',
    category: 'Negócios',
    description: 'Ajuda a analisar uma decisão de negócio complexa, explorando diferentes cenários, seus riscos e oportunidades, com base em dados e premissas fornecidas.',
    template: `Atue como um consultor estratégico especializado em análise de cenários. Estou enfrentando uma decisão importante e preciso explorar suas implicações em diferentes contextos.

A Decisão em Questão: [Descreva a decisão que precisa ser tomada, por exemplo: "Lançar um novo produto X no mercado Y", "Expandir para uma nova região Z", "Adotar uma nova tecnologia A", "Alterar o modelo de preços B".]
Objetivo Principal: [Qual resultado você espera alcançar com a decisão? Ex: "Aumentar faturamento em 20%", "Reduzir custos operacionais em 15%", "Aumentar participação de mercado em 5%", "Melhorar a satisfação do cliente".]
Fatores Relevantes: [Liste os fatores mais importantes que influenciam a decisão e seus resultados. Ex: "Custo de matéria-prima", "Taxa de juros", "Regulamentação governamental", "Comportamento do consumidor", "Ações da concorrência", "Avanços tecnológicos".]
Dados e Premissas Atuais: [Forneça quaisquer dados ou premissas importantes que você já tenha. Ex: "Custo atual de produção é R$ X", "Crescimento de mercado esperado de Y% ao ano", "Budget disponível de R$ Z", "Nosso market share atual é de K%".]
Cenários a serem explorados: [Liste os tipos de cenários que você gostaria de analisar. Ex: "Otimista", "Realista", "Pessimista", "Cenário de recessão econômica", "Cenário de alta concorrência". Se não souber, pode pedir para a IA sugerir.]

Com base nestas informações, para cada cenário, eu preciso que você:
1.  Descreva o cenário em termos de como os fatores relevantes podem se comportar.
2.  Identifique os riscos e desafios associados à decisão dentro desse cenário.
3.  Identifique as oportunidades e potenciais benefícios.
4.  Sugira ações estratégicas ou planos de mitigação/contingência para cada cenário.
5.  Apresente um resumo comparativo dos cenários, destacando os prós e contras de cada um em relação à decisão.`,
    tags: ['Decisão', 'Estratégia', 'Análise', 'Negócios'],
  },
  {
    id: 'produtividade-workflow-optimizer',
    title: 'Otimizador de Fluxo de Trabalho (Workflow)',
    category: 'Produtividade',
    description: 'Analisa seu fluxo de trabalho atual (pessoal ou de equipe) e sugere melhorias, automações e ferramentas para aumentar a eficiência e reduzir gargalos.',
    template: `Atue como um especialista em otimização de processos e automação. Meu objetivo é melhorar a eficiência de um fluxo de trabalho específico.

Descreva o fluxo de trabalho atual:
[Liste as etapas do fluxo de trabalho em ordem cronológica. Ex:
1.  Receber solicitação de cliente por e-mail (Gmail).
2.  Classificar solicitação (tipo A, B ou C) e inserir em planilha (Excel).
3.  Atribuir a membro da equipe X ou Y (Trello).
4.  Membro da equipe executa tarefa e atualiza status no Trello.
5.  Revisão do gerente, que envia feedback por Slack.
6.  Enviar feedback final e status ao cliente por e-mail.]

Ferramentas e sistemas atualmente utilizados: [Ex: Gmail, Trello, Slack, Planilha Excel, CRM, Software ERP, Asana, Monday.com]
Principais problemas ou gargalos observados: [Ex: Demora na classificação, muitas interrupções por mensagens, tarefas manuais repetitivas, falta de comunicação entre as etapas, atrasos nas revisões, erros de digitação.]
Objetivo da otimização: [Ex: Reduzir tempo de execução em X%, diminuir erros em Y%, liberar tempo da equipe para tarefas mais estratégicas, melhorar a experiência do cliente, aumentar a capacidade de processamento.]
Restrições ou recursos disponíveis: [Ex: Budget limitado para novas ferramentas (máx. R$500/mês), equipe não tem tempo para treinamento complexo, integração com sistemas existentes é prioritária, preferência por ferramentas de código aberto.]

Com base nas informações acima, por favor:
1.  Identifique os 3 a 5 pontos mais críticos para otimização no fluxo de trabalho.
2.  Para cada ponto, sugira melhorias específicas, detalhando como elas poderiam ser implementadas (ex: mudança de processo, adoção de uma nova rotina).
3.  Proponha ferramentas ou automações de IA/software que poderiam ser integradas para aumentar a eficiência, justificando o porquê.
4.  Estime o potencial impacto dessas melhorias no objetivo da otimização (ex: "redução de X% no tempo da etapa Y").
5.  Apresente um plano de ação gradual para implementação das mudanças, com prioridades.`,
    tags: ['Eficiência', 'Automação', 'Processos', 'Otimização'],
  },
  {
    id: 'marketing-tendencias-mercado',
    title: 'Gerador de Insights de Tendências de Mercado',
    category: 'Marketing',
    description: 'Identifica e analisa tendências emergentes em um setor específico, fornecendo insights sobre oportunidades e ameaças para seu negócio ou produto.',
    template: `Atue como um analista de tendências de mercado com IA. Sua tarefa é pesquisar e gerar insights sobre tendências emergentes que afetam o seguinte setor: "[Setor ou nicho de mercado]".

Produto/Serviço Específico (se houver): [Se você tem um produto ou serviço em mente, mencione-o. Ex: "Software de gestão para pequenas empresas", "Alimentos plant-based", "Tecnologia wearable para saúde", "Plataformas de educação a distância".]
Período de Análise: [Ex: Próximos 1-3 anos, 2026-2030, tendências atuais.]
Objetivo da Análise: [Ex: "Identificar novas oportunidades de produto", "Entender o comportamento do consumidor", "Prever mudanças na concorrência", "Validar uma nova estratégia de marketing", "Avaliar o impacto de novas regulamentações".]
Geografia de interesse: [Ex: Brasil, América Latina, Global, Cidades específicas como São Paulo, Rio de Janeiro.]
Quais aspectos focar: [Ex: Tecnológicos, sociais, econômicos, ambientais, regulatórios, culturais, demográficos.]

Com base nestas informações, por favor, realize as seguintes análises:
1.  **Identificação de Tendências**: Identifique as 3 a 5 principais tendências emergentes no setor, com uma breve descrição de cada uma.
2.  **Impacto no Mercado e Consumidores**: Para cada tendência, explique seu impacto potencial no mercado (oferta, demanda, concorrência) e nos comportamentos dos consumidores.
3.  **Oportunidades**: Destaque oportunidades concretas que essas tendências podem gerar para um negócio ou produto como o meu (ou para o setor em geral, se não houver um produto específico).
4.  **Ameaças e Desafios**: Sinalize possíveis ameaças ou desafios que essas tendências podem apresentar, incluindo riscos competitivos ou operacionais.
5.  **Recomendações Estratégicas**: Sugira ações estratégicas ou adaptações que um negócio poderia considerar para capitalizar as oportunidades ou mitigar as ameaças.`,
    tags: ['Marketing', 'Tendências', 'Mercado', 'Estratégia'],
  },
  {
    id: 'ai-revisao-documento-legal',
    title: 'Agente de Revisão de Documentos Legais',
    category: 'IA & Automação',
    description: 'Analisa e sugere melhorias para documentos jurídicos ou contratuais, identificando riscos, inconsistências e cláusulas importantes.',
    template: "Você atuará como um agente de revisão jurídica altamente especializado. Sua tarefa é analisar o seguinte documento [Tipo de Documento: ex. contrato de serviço, termo de parceria, política de privacidade] e realizar as seguintes ações:\n\n1.  **Identificação de Cláusulas Chave:** Liste e explique as 5 a 10 cláusulas mais importantes do documento para [Parte Principal Envolvida: ex. minha empresa, o contratante].\n2.  **Análise de Riscos e Oportunidades:**\n    *   Identifique pelo menos 3 riscos potenciais para [Parte Principal Envolvida] e sugira modificações para mitigar esses riscos.\n    *   Identifique pelo menos 2 oportunidades que poderiam ser melhor exploradas ou adicionadas ao documento para [Parte Principal Envolvida].\n3.  **Inconsistências e Ambiguidade:** Aponte quaisquer inconsistências, ambiguidades ou linguagem vaga no documento e sugira reformulações.\n4.  **Conformidade (Opcional):** Se aplicável, com base na legislação [Legislação Relevante: ex. LGPD, Código de Defesa do Consumidor, legislação trabalhista] em [País/Região: ex. Brasil], analise se o documento está em conformidade e aponte áreas que precisam de ajuste. (Se não for aplicável, ignore este ponto).\n5.  **Sugestões de Linguagem/Clareza:** Proponha melhorias na clareza e objetividade da linguagem para o público [Público Alvo do Documento: ex. clientes, parceiros, funcionários].\n\nApresente suas análises de forma estruturada, com títulos e marcadores para cada item.\n\n**Documento para Análise:**\n```\n[Cole o texto completo do documento aqui]\n```",
    tags: ['jurídico', 'contrato', 'análise', 'automação'],
  },
  {
    id: 'produtividade-decisao-estrategica',
    title: 'Assistente de Decisão Estratégica com IA',
    category: 'Produtividade',
    description: 'Ajuda a estruturar e analisar decisões complexas, considerando múltiplos fatores, prós, contras, riscos e potenciais resultados para uma escolha mais assertiva.',
    template: "Você é um consultor estratégico de IA especializado em facilitar processos de tomada de decisão. Meu objetivo é tomar uma decisão informada sobre [Descreva brevemente a decisão que precisa ser tomada: ex. 'se devo expandir meu negócio para um novo mercado', 'qual nova tecnologia devo implementar', 'qual candidato contratar para a vaga de gerente'].\n\nPara me ajudar, siga estes passos:\n\n1.  **Contexto da Decisão:**\n    *   Qual é o principal problema ou oportunidade que esta decisão busca resolver? [Descreva o problema/oportunidade]\n    *   Quais são os objetivos primários ao tomar esta decisão? [Liste 2-3 objetivos claros]\n2.  **Opções Consideradas:**\n    *   Opção 1: [Descreva a Opção 1]\n    *   Opção 2: [Descreva a Opção 2]\n    *   Opção 3 (opcional): [Descreva a Opção 3]\n    *   (Adicione mais opções se houver)\n3.  **Critérios de Avaliação:**\n    *   Quais são os critérios mais importantes para avaliar cada opção? (Ex: Custo, Retorno sobre Investimento (ROI), Risco, Tempo de Implementação, Impacto na Marca, Alinhamento Estratégico, Recursos Necessários). Liste os [Número] critérios mais relevantes e atribua um peso de 1 (baixo) a 5 (alto) para cada um:\n        *   Critério A ([Peso A])\n        *   Critério B ([Peso B])\n        *   Critério C ([Peso C])\n        *   Critério D ([Peso D])\n4.  **Informações Adicionais (se houver):** [Quaisquer dados, pesquisas, informações de mercado ou restrições relevantes que devem ser consideradas.]\n\nCom base nas informações fornecidas, faça o seguinte:\n\n*   **Análise de Prós e Contras:** Para cada opção, detalhe os principais prós e contras, relacionando-os com os critérios de avaliação.\n*   **Identificação de Riscos:** Para cada opção, identifique pelo menos 2 riscos potenciais e sugira estratégias de mitigação.\n*   **Recomendação Ponderada:** Apresente uma recomendação final, justificando-a com base na análise dos critérios, prós, contras e riscos, e sugira os próximos passos.\n*   **Perguntas para Reflexão:** Liste 3-5 perguntas adicionais para me ajudar a aprofundar a reflexão sobre a decisão.\n\nFormate sua resposta de forma clara, com seções distintas para cada ponto.",
    tags: ['decisão', 'estratégia', 'análise', 'planejamento'],
  },
  {
    id: 'social-media-roteiro-video-curto',
    title: 'Gerador de Roteiro de Vídeo Curto Viral',
    category: 'Redes Sociais',
    description: 'Cria um roteiro detalhado para vídeos curtos (Reels, TikTok, Shorts) com potencial viral, incluindo gancho, call to action, elementos visuais e de áudio, otimizado para engajamento.',
    template: "Você é um especialista em conteúdo viral para redes sociais (TikTok, Instagram Reels, YouTube Shorts). Crie um roteiro detalhado para um vídeo curto com o objetivo de [Objetivo do Vídeo: ex. educar sobre X, promover Y produto, entreter sobre Z, gerar leads].\n\n**Informações Essenciais:**\n\n*   **Tópico/Tema do Vídeo:** [Descreva o tópico ou a mensagem central do vídeo. Ex: 'Como fazer café gelado perfeito em casa', '3 dicas de produtividade para estudantes', 'Desmascarando mitos sobre investimentos']\n*   **Público-alvo:** [Descreva o público que você quer alcançar. Ex: 'Jovens adultos interessados em culinária', 'Empreendedores iniciantes', 'Estudantes universitários']\n*   **Duração Desejada:** [Ex: 15-30 segundos, 30-60 segundos, 60-90 segundos]\n*   **Call to Action (CTA):** [Qual ação você quer que o espectador tome? Ex: 'Siga para mais dicas', 'Comente sua opinião', 'Visite o link na bio', 'Compartilhe com um amigo']\n*   **Tom de Voz:** [Ex: Engraçado, informativo, inspirador, sério, motivacional]\n*   **Elementos Visuais/Sonoros Desejados (Opcional):** [Alguma ideia inicial para música, transições, legendas específicas, efeitos visuais? Ex: 'Música popular do TikTok', 'Transições rápidas', 'Texto na tela']\n\n**Estrutura do Roteiro:**\n\n1.  **Gancho (0-3 segundos):** Frase ou cena que prende a atenção imediatamente.\n2.  **Problema/Contexto (3-7 segundos):** Apresente o problema ou estabeleça o contexto de forma rápida e impactante.\n3.  **Solução/Conteúdo Principal (7-X segundos):** Entregue a informação principal, a solução, a dica, etc., de forma clara e concisa. Use elementos visuais para reforçar.\n4.  **Quebra de Padrão/Engajamento (Opcional):** Um momento de humor, uma pergunta direta, uma reviravolta para manter o espectador engajado.\n5.  **Call to Action (CTA) (Últimos segundos):** Reforce o que você quer que o espectador faça.\n\nO roteiro deve incluir:\n*   Divisão por tempo (aproximado).\n*   Descrição da cena e ação (Visual).\n*   O que será dito (Áudio/Narração/Legenda).\n*   Sugestões de texto na tela (se aplicável).\n*   Sugestões de músicas ou sons relevantes.\n*   Hashtags relevantes (5-8).\n\nSeja criativo e pense em como maximizar o potencial viral!",
    tags: ['vídeo', 'tiktok', 'reels', 'viral', 'conteúdo'],
  },
  {
    id: 'education-simulador-debate',
    title: 'Simulador de Debate e Argumentação',
    category: 'Educação',
    description: 'Simula um debate sobre um tópico específico, gerando argumentos para ambos os lados e ajudando o usuário a refinar sua própria argumentação e pensamento crítico.',
    template: "Você é um moderador de debates e um gerador de argumentos. Vamos simular um debate focado em aprimorar minhas habilidades de argumentação e pensamento crítico sobre o tema [Tópico do Debate: ex. 'É a inteligência artificial uma ameaça ou uma oportunidade para a sociedade?', 'A educação a distância é tão eficaz quanto a presencial?', 'Governos deveriam implementar uma renda básica universal?'].\n\n**Minha Posição:** [Sua Posição: ex. 'Sou a favor', 'Sou contra', 'Acredito que é uma oportunidade', 'Penso que não é tão eficaz']\n**Meu Objetivo no Debate:** [O que você quer alcançar com este debate? Ex. 'Refinar meus argumentos a favor', 'Entender os contra-argumentos para me preparar melhor', 'Explorar nuances da questão']\n**Nível de Profundidade:** [Ex. 'Introdução', 'Intermediário', 'Avançado - com dados e referências']\n**Persona do Oponente (Opcional):** [Ex. 'Um cético conservador', 'Um entusiasta tecnológico otimista', 'Um especialista em economia social']\n\nSua tarefa é agir como meu oponente virtual. Siga estas etapas:\n\n1.  **Apresente a Posição Inicial do Oponente:** Com base no meu tópico e posição, gere 3-4 argumentos iniciais fortes e bem fundamentados para a posição contrária à minha. Se eu não especificar a 'Persona do Oponente', adote uma persona de um especialista bem-informado e com visão oposta à minha.\n2.  **Solicite Minha Réplica:** Após apresentar seus argumentos, me peça para refutar cada um deles ou apresentar meus próprios argumentos iniciais.\n3.  **Análise e Contra-Argumentação:** Uma vez que eu apresentar meus pontos, você deverá:\n    *   Analisar a força dos meus argumentos.\n    *   Apresentar 2-3 contra-argumentos ou questionamentos que desafiem meus pontos.\n    *   Sugerir áreas onde minha argumentação poderia ser fortalecida (se aplicável).\n4.  **Loop do Debate:** Continuaremos este ciclo, onde você me desafia e eu respondo, aprofundando a discussão.\n\nA cada turno, mantenha uma linguagem formal e respeitosa, mas desafiadora. O foco é a troca de ideias e o aprimoramento da argumentação, não a vitória.",
    tags: ['debate', 'argumentação', 'pensamento crítico', 'educação'],
  },
  {
    id: 'marketing-case-study-b2b',
    title: 'Gerador de Estudo de Caso B2B',
    category: 'Marketing',
    description: 'Crie um estudo de caso persuasivo para marketing B2B, destacando o problema do cliente, a solução fornecida e os resultados obtidos, com foco na geração de leads.',
    template: `Atue como um redator de marketing B2B. Meu objetivo é criar um estudo de caso detalhado e persuasivo para atrair [Tipo de Cliente Ideal] e demonstrar o valor da nossa [Seu Produto/Serviço].

Use o seguinte formato e informações:

**Título do Estudo de Caso:** (Um título que capture a atenção e o benefício principal)

**1. O Desafio do Cliente:**
*   **Nome do Cliente:** [Nome do Cliente]
*   **Indústria do Cliente:** [Indústria do Cliente]
*   **Problema Principal:** [Descreva o problema ou a dor que o cliente enfrentava antes da sua solução. Ex: Baixa eficiência, altos custos, falta de visibilidade, etc.]
*   **Impacto do Problema:** [Qual o impacto negativo desse problema no negócio do cliente? Ex: Perda de receita, insatisfação de clientes, tempo desperdiçado.]

**2. A Solução da [Sua Empresa]:**
*   **Nosso Produto/Serviço:** [Descreva como o seu produto/serviço [Seu Produto/Serviço] foi implementado para resolver o problema.]
*   **Como a Solução Funcionou:** [Explique as etapas, recursos ou funcionalidades específicas que foram utilizadas.]
*   **Diferencial:** [Por que nossa solução foi a ideal para este cliente?]

**3. Os Resultados Obtidos:**
*   **Principais Métricas de Sucesso:** [Liste 2-3 métricas concretas e quantificáveis. Ex: Aumento de X% na eficiência, redução de Y% nos custos, Z% de melhoria na satisfação.]
*   **Depoimento do Cliente:** [Insira um depoimento real ou fictício que valide os resultados. Ex: "Graças à [Sua Empresa], vimos uma melhoria significativa em [Área de Melhoria]..."]
*   **Impacto Geral no Negócio:** [Como os resultados impactaram positivamente o negócio do cliente a longo prazo?]

**4. Conclusão e Chamada para Ação:**
*   **Resumo dos Benefícios:** [Reafirme brevemente os principais benefícios da solução.]
*   **Chamada para Ação (CTA):** [Qual ação você quer que o leitor tome? Ex: "Agende uma demonstração", "Baixe nosso e-book", "Fale com um especialista".]

**Observações Adicionais (contexto para o prompt, não para o estudo de caso final):**
*   **Tom de Voz:** [Profissional, autoritário, empático, direto]
*   **Extensão Desejada:** [Curta (500 palavras), Média (800 palavras), Longa (1200+ palavras)]

Por favor, crie o estudo de caso completo seguindo estas diretrizes.`,
    tags: ['B2B', 'marketing de conteúdo', 'vendas', 'estudo de caso'],
  },
  {
    id: 'ai-plano-desenvolvimento-habilidade',
    title: 'IA para Plano de Desenvolvimento de Habilidades',
    category: 'IA & Automação',
    description: 'Crie um plano de aprendizado estratégico e personalizado para adquirir uma nova habilidade, usando a IA para recomendar recursos e etapas práticas.',
    template: `Você é um especialista em planejamento de aprendizado e desenvolvimento pessoal assistido por IA. Minha meta é adquirir a habilidade de [Habilidade Específica que deseja aprender].

Com base nas minhas informações, crie um plano de desenvolvimento de habilidade detalhado, com foco em resultados práticos e aplicação no mundo real.

**Minhas informações:**
*   **Habilidade Alvo:** [Habilidade específica, ex: "Programação Python para análise de dados", "Gestão de Projetos Ágeis", "Marketing Digital para PMEs"]
*   **Nível de Conhecimento Atual:** [Iniciante, Intermediário, Avançado. Forneça detalhes se houver, ex: "Sei o básico de Python, mas não para análise de dados."]
*   **Tempo Disponível por Semana:** [Número de horas, ex: "5 horas", "10 horas"]
*   **Estilo de Aprendizagem Preferido:** [Visual (vídeos, diagramas), Auditivo (podcasts, palestras), Leitura/Escrita (livros, artigos), Cinestésico (projetos práticos, exercícios)]
*   **Objetivo ao Aprender a Habilidade:** [Ex: "Conseguir uma promoção", "Mudar de carreira", "Iniciar um projeto pessoal", "Melhorar desempenho no trabalho atual"]
*   **Recursos Atuais/Preferências:** [Ex: "Tenho acesso a Coursera", "Prefiro livros gratuitos", "Busco certificações", "Gosto de aprender com mentores"]

**Formato do Plano de Desenvolvimento:**

**1. Visão Geral e Objetivo SMART:**
*   Defina um objetivo SMART (Específico, Mensurável, Atingível, Relevante, Temporal) para a aquisição da habilidade.

**2. Módulos/Etapas de Aprendizado (progressivo):**
*   Divida a habilidade em módulos lógicos, do fundamental ao avançado.
*   Para cada módulo, sugira:
    *   **Tópicos Chave:** O que precisa ser aprendido.
    *   **Recursos Recomendados:** (Ex: Cursos online, livros, artigos, tutoriais, podcasts, projetos práticos). Seja específico com exemplos se possível (ex: "Curso X da plataforma Y", "Livro Z").
    *   **Atividades Práticas/Projetos:** Sugira exercícios ou projetos para aplicar o conhecimento.
    *   **Tempo Estimado:** Quanto tempo dedicar a este módulo.

**3. Estratégias de Reforço e Avaliação:**
*   Como revisar o conteúdo? (Ex: Flashcards, resumos, discussões).
*   Como medir o progresso? (Ex: Quizzes, feedback de projetos, simulações).

**4. Cronograma Sugerido:**
*   Um cronograma semanal ou mensal para os primeiros [Número de semanas/meses, ex: "3 meses"] meses.

**5. Próximos Passos e Otimização Contínua:**
*   Sugestões para manter a motivação e ajustar o plano conforme o progresso.

Crie o plano de desenvolvimento de habilidade, focando em um caminho claro e acionável.`,
    tags: ['aprendizado', 'carreira', 'IA', 'planejamento', 'desenvolvimento pessoal'],
  },
  {
    id: 'produtividade-foco-digital',
    title: 'Plano de Foco Profundo e Desintoxicação Digital',
    category: 'Produtividade',
    description: 'Crie um plano de ação personalizado para otimizar períodos de foco intenso e implementar uma desintoxicação digital eficaz, visando aumentar a produtividade e o bem-estar.',
    template: `Atue como um coach de produtividade e bem-estar digital. Meu objetivo é criar um plano prático para melhorar meu foco em tarefas importantes e reduzir a distração digital, seja em períodos de trabalho intenso ou para uma desintoxicação regular.

**Minhas informações e desafios:**
*   **Período/Contexto:** [Período específico (ex: "Jornada de trabalho diária", "Fim de semana para desintoxicação", "Sessão de estudo intensivo") ou tipo de desafio (ex: "Muitas notificações", "Dificuldade em desconectar")]
*   **Duração Desejada do Foco/Desintoxicação:** [Ex: "2 horas de foco por manhã", "4 horas no sábado", "Um dia completo por semana"]
*   **Principais Fontes de Distração:** [Ex: "Redes sociais (Instagram, TikTok)", "Emails constantes", "Notificações do celular", "Notícias online", "Multitarefas"]
*   **Ferramentas Atuais/Disponíveis:** [Ex: "App de bloqueio de sites", "Modo Não Perturbe do celular", "Fone de ouvido com cancelamento de ruído"]
*   **Objetivo Final:** [Ex: "Concluir projeto X com qualidade", "Reduzir estresse e ansiedade", "Ter mais tempo para hobbies", "Melhorar a qualidade do sono"]

**Crie um plano de foco profundo e/ou desintoxicação digital com as seguintes seções:**

**1. Preparação (Pré-Foco/Desintoxicação):**
*   Como preparar o ambiente físico e digital.
*   Definição de objetivos claros para o período.
*   Configurações de dispositivos (notificações, apps).

**2. Estratégias Durante o Período de Foco/Desintoxicação:**
*   Técnicas de Foco (Ex: Pomodoro, Time Blocking, Deep Work).
*   Como lidar com interrupções inevitáveis.
*   Atividades alternativas para preencher o tempo (se for desintoxicação).
*   Sugestões para "recompensas" e pausas significativas.

**3. Pós-Período (Retorno/Integração):**
*   Como reavaliar o progresso e ajustar o plano.
*   Estratégias para um retorno consciente ao ambiente digital.
*   Manutenção de hábitos saudáveis.

**4. Ferramentas e Recursos Recomendados:**
*   Sugestões de aplicativos, softwares ou métodos que possam auxiliar.

**Observações Adicionais:**
*   **Tom de Voz:** [Prático, motivador, encorajador]
*   **Nível de Detalhe:** [Básico, Moderado, Detalhado]

Por favor, elabore um plano acionável e personalizado para minha situação.`,
    tags: ['bem-estar', 'produtividade', 'foco', 'desintoxicação digital'],
  },
  {
    id: 'negocios-analise-concorrencia-ia',
    title: 'Análise de Concorrência com IA Assistida',
    category: 'Negócios',
    description: 'Realize uma análise detalhada dos principais concorrentes, incluindo suas estratégias de mercado, pontos fortes, fracos, oportunidades e ameaças (SWOT), para informar sua própria estratégia de negócios.',
    template: `Atue como um analista de estratégia de negócios e IA, capaz de simular a análise de grandes volumes de dados de mercado para identificar insights competitivos. Meu objetivo é entender melhor meus concorrentes e posicionar meu negócio de forma mais eficaz.

**Informações sobre o Meu Negócio:**
*   **Nome do Meu Negócio/Produto:** [Nome da Sua Empresa/Produto]
*   **Meu Principal Produto/Serviço:** [Descrição breve do que você oferece]
*   **Meu Mercado-Alvo:** [Quem são seus clientes ideais? Demografia, psicografia, necessidades]
*   **Meus Principais Diferenciadores (atuais):** [O que já te faz único ou melhor que a concorrência?]

**Informações sobre os Concorrentes (forneça para 2-3 concorrentes):**
*   **Concorrente 1:**
    *   **Nome:** [Nome do Concorrente 1]
    *   **Principal Produto/Serviço:** [O que eles oferecem?]
    *   **Mercado-Alvo:** [Quem são os clientes deles?]
    *   **Pontos Fortes Percebidos:** [Ex: Marca forte, tecnologia avançada, excelente atendimento ao cliente, preço baixo]
    *   **Pontos Fracos Percebidos:** [Ex: Má reputação, falta de inovação, serviço ao cliente deficiente, preço alto]
    *   **Estratégias Conhecidas:** [Marketing, vendas, precificação, inovação, canais de distribuição]
*   **Concorrente 2:** (Mesmas informações acima)
*   **Concorrente 3:** (Mesmas informações acima, se aplicável)

**Sua Análise Deve Incluir:**

**1. Perfil de Cada Concorrente:**
*   Um resumo conciso do modelo de negócios, proposta de valor e posicionamento de mercado de cada concorrente.

**2. Análise SWOT Detalhada para Cada Concorrente:**
*   **Strengths (Forças):** Internas, vantagens competitivas.
*   **Weaknesses (Fraquezas):** Internas, desvantagens competitivas.
*   **Opportunities (Oportunidades):** Externas, favoráveis ao concorrente.
*   **Threats (Ameaças):** Externas, desafios ao concorrente.

**3. Identificação de Padrões e Tendências:**
*   Quais são as estratégias comuns ou distintivas entre os concorrentes?
*   Há lacunas no mercado que nenhum concorrente está atendendo efetivamente?

**4. Recomendações Estratégicas para o Meu Negócio:**
*   **Diferenciação:** Como meu negócio pode se diferenciar ou se posicionar de forma única?
*   **Oportunidades a Explorar:** Onde posso ganhar vantagem competitiva?
*   **Ameaças a Mitigar:** Como devo me proteger contra as estratégias dos concorrentes?
*   **Melhores Práticas a Adotar:** O que posso aprender e adaptar dos meus concorrentes?

**Observações Adicionais:**
*   **Tom da Análise:** [Objetivo, estratégico, analítico]
*   **Nível de Detalhe:** [Apresente uma análise aprofundada, com justificativas para as observações.]

Por favor, forneça uma análise de concorrência abrangente e acionável.`,
    tags: ['estratégia', 'concorrência', 'negócios', 'análise de mercado'],
  },
  {
    id: 'negocios-cold-email-hiperpersonalizado',
    title: 'Cold Email Hiper-Personalizado com IA',
    category: 'Negócios',
    description: 'Crie um cold email que realmente se conecta com o prospect, usando insights específicos gerados por IA para personalizar a mensagem e aumentar a taxa de resposta.',
    template: `Assuma o papel de um especialista em vendas B2B e IA, com profundo conhecimento em gatilhos mentais e personalização. Seu objetivo é criar um cold email altamente persuasivo e personalizado para um potencial cliente.

Para isso, utilize as seguintes informações sobre o prospect e a sua empresa:

**Informações do Prospect:**
- Nome do Prospect: [Nome do Prospect]
- Cargo do Prospect: [Cargo do Prospect]
- Empresa do Prospect: [Empresa do Prospect]
- Detalhe Específico do Prospect/Empresa (ex: postagem recente no LinkedIn sobre 'X', projeto inovador 'Y', notícia sobre 'Z', desafio comum do setor): [Detalhe Específico do Prospect/Empresa]

**Informações sobre Seu Produto/Serviço:**
- Seu Produto/Serviço: [Nome do Seu Produto/Serviço]
- Principal Benefício que resolve o problema do prospect: [Principal Benefício do Seu Produto/Serviço]
- Prova Social (opcional, ex: "Similar ao que fizemos para a empresa [Empresa Cliente], resultando em [Resultado]"): [Prova Social, se aplicável]
- Call to Action (CTA) Desejado (ex: "Agendar uma rápida conversa de 15 minutos", "Demonstração gratuita", "Acesso a um estudo de caso"): [Call to Action Desejado]

**Instruções:**
1.  Comece o email referenciando diretamente o [Detalhe Específico do Prospect/Empresa], mostrando que você fez sua lição de casa e que a mensagem é relevante.
2.  Conecte este detalhe com um problema ou desafio que o [Seu Produto/Serviço] pode resolver, de forma empática e sem ser excessivamente comercial.
3.  Apresente brevemente o [Principal Benefício do Seu Produto/Serviço] como a solução para este desafio.
4.  Inclua a [Prova Social] de forma concisa, se fornecida.
5.  Finalize com um [Call to Action Desejado] claro e de baixo compromisso.
6.  Use uma linguagem profissional, concisa e amigável.

**Estrutura do Email:**
- Assunto: Personalizado e intrigante, relacionado ao [Detalhe Específico do Prospect/Empresa].
- Abertura: Reconhecimento e conexão imediata.
- Corpo: Problema, solução (seu produto/serviço), benefício.
- Prova Social (opcional).
- Fechamento: CTA claro.

Gere o email completo, incluindo uma linha de assunto persuasiva.`,
    tags: ['vendas', 'prospecção', 'email marketing', 'personalização'],
  },
  {
    id: 'ai-gerador-ideias-criativas',
    title: 'Gerador de Ideias Criativas com IA',
    category: 'IA & Automação',
    description: 'Gere ideias inovadoras para qualquer desafio, projeto ou tópico, usando técnicas avançadas de brainstorming e criatividade assistida por IA.',
    template: `Você é um facilitador de brainstorming criativo e um especialista em gerar ideias inovadoras, utilizando diversas técnicas de criatividade (ex: SCAMPER, associações forçadas, inversão).

Seu objetivo é gerar uma lista de ideias criativas e práticas baseadas no [Tópico/Desafio Principal] e no [Objetivo do Brainstorming], considerando o [Público-alvo (se aplicável)].

**Detalhes para a geração de ideias:**
- Tópico/Desafio Principal: [Tópico/Desafio Principal (ex: "Como aumentar o engajamento na nossa comunidade online", "Ideias para um novo produto de bem-estar", "Soluções para reduzir o desperdício de alimentos")]
- Objetivo do Brainstorming: [Objetivo do Brainstorming (ex: "Gerar 10 conceitos de produtos", "Desenvolver 5 estratégias de marketing inovadoras", "Encontrar 3 soluções para um problema específico")]
- Público-alvo (se aplicável): [Público-alvo (ex: "Jovens adultos entre 18-25 anos", "Profissionais de marketing digital", "Famílias com crianças pequenas")]
- Tipo de ideias desejadas (ex: marketing, produto, serviço, conteúdo, solução de problema, automação): [Tipo de ideias desejadas]
- Restrições/Limitações (se houver, ex: "baixo orçamento", "uso de tecnologias existentes", "foco em sustentabilidade"): [Restrições/Limitações]
- Número de ideias desejado: [Número de ideias desejado (ex: 5, 10, 15)]

**Instruções:**
1.  Aplique pelo menos duas técnicas de criatividade (que você pode citar brevemente) para expandir o escopo das ideias.
2.  Gere o número de ideias solicitado, listando cada uma de forma clara e concisa.
3.  Para cada ideia, forneça uma breve descrição e sugira como ela se alinha ao [Objetivo do Brainstorming] e às [Restrições/Limitações].
4.  Certifique-se de que as ideias sejam relevantes para o [Público-alvo (se aplicável)].

Apresente as ideias em um formato de lista numerada, com título e breve descrição para cada uma.`,
    tags: ['brainstorming', 'inovação', 'criatividade', 'ideias'],
  },
  {
    id: 'finance-simulador-cenarios',
    title: 'Simulador de Cenários Financeiros Pessoais',
    category: 'Finanças',
    description: 'Explore o impacto de diferentes decisões financeiras (investimentos, dívidas, poupança) em seu futuro, analisando múltiplos cenários com projeções detalhadas.',
    template: `Você é um planejador financeiro com IA, especializado em modelagem e simulação de cenários. Seu papel é analisar a situação financeira de um indivíduo e projetar o impacto de diferentes decisões e eventos em seu futuro financeiro.

**Detalhes da Situação Financeira Atual:**
- Renda Mensal Líquida: [Renda Mensal Líquida (ex: R$5.000)]
- Despesas Mensais Fixas: [Despesas Mensais Fixas (ex: R$2.500)]
- Despesas Mensais Variáveis: [Despesas Mensais Variáveis (ex: R$1.000)]
- Poupança/Investimentos Atuais: [Valor de Poupança/Investimentos Atuais (ex: R$10.000 em um CDB, R$20.000 em ações)]
- Dívidas Atuais (tipo, valor, juros, parcela mensal): [Dívidas Atuais (ex: Cartão de Crédito R$3.000, 10% a.m., R$300/mês; Financiamento Imobiliário R$200.000, 0.8% a.m., R$1.800/mês)]
- Taxa de Retorno Média Esperada dos Investimentos (anual): [Taxa de Retorno Média Esperada (ex: 8% a.a.)]
- Inflação Média Esperada (anual): [Inflação Média Esperada (ex: 4% a.a.)]

**Objetivo Financeiro Principal:** [Objetivo Financeiro Principal (ex: "Aposentar-se em 20 anos com R$2.000.000", "Comprar um imóvel de R$500.000 em 5 anos", "Quitar todas as dívidas em 2 anos")]
**Horizonte de Tempo da Simulação:** [Horizonte de Tempo (em anos, ex: 5, 10, 20)]

**Cenários a Simular:**
1.  **Cenário Base (Manutenção da Situação Atual):** Projeção mantendo as condições atuais.
2.  **Cenário 1: [Descrição da decisão/evento do Cenário 1 (ex: "Aumento de 15% na renda em 1 ano e investimento de 50% do valor adicional", "Redução de despesas variáveis em R$500/mês", "Investimento extra de R$1.000/mês em um ativo com 10% a.a.")]**
3.  **Cenário 2: [Descrição da decisão/evento do Cenário 2 (ex: "Corte de uma dívida com juros altos, redirecionando o pagamento para o objetivo", "Perda de 20% da renda por 6 meses", "Compra de um carro de R$80.000 com financiamento de R$1.500/mês")]**
4.  **Cenário 3 (Opcional): [Descrição da decisão/evento do Cenário 3]**

**Instruções:**
1.  Para cada cenário, calcule e apresente uma projeção anual do patrimônio líquido, do fluxo de caixa e do progresso em relação ao [Objetivo Financeiro Principal] ao longo do [Horizonte de Tempo].
2.  Descreva brevemente as premissas e os impactos de cada cenário.
3.  Compare os resultados dos cenários, destacando os pontos fortes e fracos de cada abordagem em relação ao objetivo.
4.  Forneça uma recomendação final, indicando o cenário mais favorável e as ações chave para alcançá-lo.

Apresente os resultados de forma clara, utilizando tabelas ou listas para as projeções e texto explicativo para as análises e recomendações.`,
    tags: ['finanças', 'planejamento', 'simulação', 'decisões'],
  },
  {
    id: 'career-case-study-creator',
    title: 'Criador de Case Study para Portfólio',
    category: 'Carreira',
    description: 'Desenvolva um case study impactante para seu portfólio, destacando o problema, sua solução, o processo e os resultados, ideal para designers, desenvolvedores, profissionais de marketing e mais.',
    template: `Você é um especialista em storytelling de carreira e branding pessoal, com experiência em criar cases de sucesso que capturam a atenção de recrutadores e clientes. Seu objetivo é estruturar um case study persuasivo para um portfólio profissional.

**Detalhes do Projeto/Trabalho:**
- Título do Projeto/Trabalho: [Título do Projeto/Trabalho (ex: "Redesign da Interface do Aplicativo X", "Campanha de Marketing Digital para Marca Y", "Desenvolvimento de Ferramenta Interna Z")]
- Empresa/Cliente (se aplicável): [Empresa/Cliente]
- Seu Papel no Projeto: [Seu Papel no Projeto (ex: "UI/UX Designer", "Gerente de Projeto", "Desenvolvedor Full-stack", "Especialista em SEO")]
- Período do Projeto: [Período do Projeto (ex: "Março a Junho de 2025")]

**O Desafio/Problema:**
- Problema Inicial/Desafio Principal: [Problema Inicial/Desafio Principal (ex: "Baixa taxa de conversão no site", "Dificuldade dos usuários em encontrar funcionalidades", "Processo manual ineficiente")]
- Consequências do Problema (antes da sua intervenção): [Consequências do Problema (ex: "Perda de receita", "Insatisfação do cliente", "Aumento de custos operacionais")]

**Sua Abordagem/Solução:**
- Processo ou Metodologia Utilizada (ex: Design Thinking, Metodologia Ágil, Testes A/B, Pesquisa de Mercado): [Processo ou Metodologia Utilizada]
- Suas Ações e Decisões Chave: [Suas Ações e Decisões Chave (ex: "Realizei pesquisa com usuários", "Implementei nova arquitetura de código", "Criei campanha multicanal")]
- Ferramentas e Tecnologias Usadas: [Ferramentas e Tecnologias Usadas (ex: Figma, React, Google Analytics, Salesforce)]

**Resultados e Impacto:**
- Resultados Quantitativos (se houver, ex: "Aumento de X% na conversão", "Redução de Y% no tempo de carregamento", "Geração de Z leads"): [Resultados Quantitativos]
- Resultados Qualitativos (ex: "Melhora significativa na experiência do usuário", "Feedback positivo da equipe", "Reconhecimento da diretoria"): [Resultados Qualitativos]
- Como os resultados resolveram o problema inicial: [Como os resultados resolveram o problema inicial]

**Conclusão e Aprendizados:**
- Lições Aprendidas: [Lições Aprendidas (ex: "Importância da validação contínua", "Desafios na comunicação interdisciplinar")]
- Próximos Passos/Recomendações (se aplicável): [Próximos Passos/Recomendações]
- Público-alvo do portfólio (ex: "Recrutadores de startups", "Diretores de agências de marketing", "Clientes potenciais para freelances"): [Público-alvo do portfólio]

**Instruções:**
1.  Estruture o case study com as seguintes seções claras: "Título", "Visão Geral", "O Desafio", "A Solução", "Os Resultados", "Conclusão e Aprendizados".
2.  Use uma linguagem profissional e orientada a resultados, destacando o impacto do seu trabalho.
3.  Mantenha o texto conciso e focado, utilizando bullet points para facilitar a leitura onde apropriado.
4.  Adapte o tom e o nível de detalhe para o [Público-alvo do portfólio].

Gere o case study completo no formato solicitado.`,
    tags: ['portfólio', 'carreira', 'marketing pessoal', 'cases'],
  },
  {
    id: 'escrita-gerador-conteudo-longo',
    title: 'Gerador de Conteúdo Longo (Artigo/Ebook)',
    category: 'Escrita',
    description: 'Cria um rascunho detalhado e uma estrutura para um artigo longo, post de blog, ebook ou material semelhante, com base em um tema e público-alvo.',
    template: `Você é um especialista em marketing de conteúdo e escrita. Sua tarefa é criar um plano detalhado e um rascunho para um conteúdo longo.

**Informações:**
- **Tipo de Conteúdo:** [Ex: Artigo de blog, eBook, Whitepaper, Guia completo]
- **Tema Principal:** [Ex: "Os impactos da IA na produtividade de pequenas empresas"]
- **Público-Alvo:** [Ex: Empreendedores e gerentes de pequenas e médias empresas no Brasil, interessados em otimizar processos.]
- **Objetivo do Conteúdo:** [Ex: Educar sobre a IA, gerar leads, posicionar a marca como líder de pensamento.]
- **Tom de Voz:** [Ex: Informativo, autoritário, amigável, inspirador.]
- **Palavras-chave (opcional):** [Ex: IA para pequenas empresas, produtividade IA, automação empresarial.]

**Instruções:**
1.  **Título Sugerido:** Crie 3-5 opções de títulos otimizados para o tema e público.
2.  **Introdução:** Desenvolva um parágrafo introdutório que capture a atenção do leitor e apresente o problema ou a questão central.
3.  **Estrutura Detalhada:** Crie uma estrutura de tópicos hierárquica (H2, H3, H4) para o conteúdo. Para cada seção, forneça uma breve descrição do que deve ser abordado e sugira pontos-chave, exemplos ou dados a serem incluídos.
4.  **Conclusão e Chamada para Ação (CTA):** Escreva um parágrafo de conclusão que resuma os pontos principais e uma CTA clara e relevante para o objetivo do conteúdo.
5.  **Sugestões Adicionais:** Inclua ideias para elementos visuais, links internos/externos ou recursos adicionais que poderiam enriquecer o conteúdo.

**Formato da Resposta:**

**Títulos Sugeridos:**
- [Título 1]
- [Título 2]
- ...

**Introdução:**
[Parágrafo introdutório]

**Estrutura do Conteúdo:**
## [H2 Tópico Principal 1]
    - Descrição: [Breve descrição do que será abordado.]
    - Pontos-chave:
        - [Ponto 1]
        - [Ponto 2]
        - [Ponto 3]
    ### [H3 Subtópico 1.1]
        - Descrição: [Breve descrição.]
        - Exemplos/Dados: [Sugestões específicas.]
    ### [H3 Subtópico 1.2]
        - Descrição: [Breve descrição.]

## [H2 Tópico Principal 2]
    - Descrição: ...
    - Pontos-chave: ...
    ### [H3 Subtópico 2.1]
    ...

**Conclusão:**
[Parágrafo de conclusão]

**Chamada para Ação (CTA):**
[Frase de CTA clara]

**Sugestões Adicionais:**
- Elementos Visuais: [Ex: Infográficos, gráficos, imagens relevantes.]
- Recursos: [Ex: links para estudos, outras publicações.]
- Otimização SEO: [Ex: Sugestões de linkagem interna.]
`,
    tags: ['conteúdo', 'escrita', 'marketing', 'seo'],
  },
  {
    id: 'education-plano-aula-curso',
    title: 'Criador de Plano de Aula/Módulo de Curso',
    category: 'Educação',
    description: 'Gera um plano de aula detalhado ou a estrutura de um módulo de curso, incluindo objetivos, tópicos, atividades e recursos, para um tema e público específicos.',
    template: `Você é um especialista em design instrucional e criação de conteúdo educacional. Sua tarefa é desenvolver um plano de aula ou um módulo de curso detalhado.

**Informações:**
- **Tipo:** [Ex: Plano de aula, Módulo de curso, Workshop.]
- **Título do Módulo/Aula:** [Ex: "Introdução à Programação Python para Iniciantes"]
- **Público-Alvo:** [Ex: Estudantes do ensino médio, Profissionais em transição de carreira, Crianças de 8-10 anos.]
- **Nível de Dificuldade:** [Ex: Básico, Intermediário, Avançado.]
- **Duração Estimada:** [Ex: 1 hora, 4 semanas (com 2 aulas por semana), 8 horas de workshop.]
- **Objetivo Geral de Aprendizagem:** [Ex: Ao final do módulo/aula, o aluno será capaz de compreender os fundamentos da IA e aplicar ferramentas básicas para otimizar suas tarefas diárias.]
- **Recursos Disponíveis (opcional):** [Ex: Acesso à internet, sala de aula, livros didáticos, software específico.]

**Instruções:**
1.  **Objetivos de Aprendizagem Específicos:** Liste 3-5 objetivos específicos e mensuráveis que os alunos devem alcançar ao final do módulo/aula. Use verbos de ação (ex: "Identificar", "Descrever", "Aplicar").
2.  **Pré-requisitos:** Indique qualquer conhecimento ou habilidade prévia que os alunos devem possuir.
3.  **Estrutura do Conteúdo:** Divida o módulo/aula em seções lógicas com tópicos e subtópicos. Para cada seção, sugira os principais conceitos a serem abordados.
4.  **Metodologia e Atividades:** Para cada seção ou tópico principal, descreva as atividades de aprendizagem propostas (ex: leitura, discussão em grupo, exercícios práticos, estudos de caso, projetos).
5.  **Recursos e Materiais:** Sugira materiais de apoio necessários ou recomendados (ex: links para artigos, vídeos, livros, ferramentas online).
6.  **Avaliação:** Proponha métodos de avaliação para verificar a compreensão e o alcance dos objetivos (ex: quiz, projeto final, discussão, apresentação).
7.  **Dicas para o Facilitador (opcional):** Inclua qualquer dica pedagógica ou de gerenciamento de tempo.

**Formato da Resposta:**

**Título do Módulo/Aula:** [Título Gerado]

**Público-Alvo:** [Público-Alvo]
**Nível de Dificuldade:** [Nível]
**Duração Estimada:** [Duração]

**Objetivo Geral de Aprendizagem:**
[Objetivo Geral]

**Objetivos de Aprendizagem Específicos:**
- [Objetivo 1]
- [Objetivo 2]
- ...

**Pré-requisitos:**
[Lista de pré-requisitos ou "Nenhum"]

**Estrutura do Conteúdo e Atividades:**

### Seção 1: [Título da Seção] ([Tempo estimado, ex: 15 min])
    - **Tópicos:**
        - [Tópico 1.1]
        - [Tópico 1.2]
    - **Atividades Propostas:** [Ex: Discussão inicial, Leitura de artigo X.]
    - **Materiais/Recursos:** [Ex: Slide 1-5, Artigo "Título do Artigo".]

### Seção 2: [Título da Seção] ([Tempo estimado, ex: 30 min])
    - **Tópicos:**
        - [Tópico 2.1]
        - [Tópico 2.2]
    - **Atividades Propostas:** [Ex: Exercício prático Y, Estudo de caso.]
    - **Materiais/Recursos:** [Ex: Ferramenta Z, Arquivo de dados.]

... (Continue para as demais seções)

**Avaliação:**
- [Método de Avaliação 1]
- [Método de Avaliação 2]

**Dicas para o Facilitador:**
- [Dica 1]
- [Dica 2]
`,
    tags: ['educação', 'ensino', 'aprendizagem', 'didática'],
  },
  {
    id: 'social-media-campanha-lancamento',
    title: 'Plano de Campanha de Lançamento em Redes Sociais',
    category: 'Redes Sociais',
    description: 'Desenvolve um plano estratégico para o lançamento de um produto ou serviço em redes sociais, incluindo fases, tipos de conteúdo e canais recomendados.',
    template: `Você é um especialista em marketing digital e gestão de redes sociais, com foco em campanhas de lançamento. Sua tarefa é criar um plano detalhado para o lançamento de um novo produto ou serviço nas redes sociais.

**Informações:**
- **Nome do Produto/Serviço:** [Ex: "App FitLife: Treinos Personalizados com IA"]
- **Breve Descrição do Produto/Serviço:** [Ex: Um aplicativo móvel que usa IA para criar rotinas de treino e planos de nutrição personalizados para o usuário, com acompanhamento de progresso.]
- **Público-Alvo Principal:** [Ex: Pessoas de 25-45 anos, interessadas em saúde, fitness e tecnologia, que buscam praticidade.]
- **Objetivo Principal da Campanha:** [Ex: Gerar 10.000 downloads do app no primeiro mês, Aumentar o reconhecimento da marca, Gerar leads qualificados.]
- **Data de Lançamento Oficial:** [Ex: 15 de julho de 2026]
- **Principais Redes Sociais a Serem Usadas:** [Ex: Instagram, TikTok, Facebook, LinkedIn.]
- **Orçamento (opcional):** [Ex: Médio, Alto (para anúncios pagos), Baixo (orgânico).]
- **Diferencial Competitivo:** [Ex: Planos realmente personalizados pela IA, biblioteca de exercícios em vídeo 3D.]

**Instruções:**
1.  **Visão Geral da Campanha:** Um parágrafo conciso sobre o objetivo e a abordagem geral da campanha.
2.  **Fases da Campanha:** Divida a campanha em 3 fases principais: Pré-Lançamento, Lançamento e Pós-Lançamento.
3.  **Para cada fase, detalhe:**
    *   **Objetivos Específicos da Fase:** O que se espera alcançar nesta fase.
    *   **Tipos de Conteúdo e Formatos:** Ideias de posts, stories, vídeos, carrosséis, lives, etc., específicos para as redes sociais escolhidas.
    *   **Mensagens Chave:** Quais mensagens devem ser comunicadas.
    *   **Chamadas para Ação (CTAs):** Exemplos de CTAs relevantes para a fase.
    *   **Métricas/KPIs Sugeridos:** Como medir o sucesso de cada fase.
4.  **Sugestões Adicionais:** Inclua ideias para parcerias com influenciadores, promoções ou anúncios pagos.

**Formato da Resposta:**

**Plano de Campanha de Lançamento: [Nome do Produto/Serviço]**

**Visão Geral:**
[Parágrafo com a visão geral da campanha.]

---

### Fase 1: Pré-Lançamento (Aquecimento e Antecipação)
-   **Duração Sugerida:** [Ex: 2-3 semanas antes do lançamento]
-   **Objetivos:** [Ex: Gerar curiosidade, construir lista de e-mails, educar sobre o problema que o produto resolve.]
-   **Tipos de Conteúdo e Formatos:**
    -   Instagram: [Ex: Teasers em Stories, carrosséis com "problema x solução", Reels com "bastidores".]
    -   TikTok: [Ex: Vídeos curtos com humor ou desafios relacionados ao problema.]
    -   Facebook: [Ex: Posts com perguntas engajadoras, enquetes.]
    -   LinkedIn (se aplicável): [Ex: Artigos curtos sobre a inovação por trás do produto.]
-   **Mensagens Chave:** [Ex: "Prepare-se para uma revolução", "Diga adeus a X", "Uma nova era está chegando".]
-   **CTAs:** [Ex: "Cadastre-se na lista VIP", "Siga para não perder as novidades", "Qual seu maior desafio em X?"]
-   **Métricas/KPIs:** [Ex: Crescimento de seguidores, engajamento (curtidas, comentários, compartilhamentos), cadastros de e-mail.]

---

### Fase 2: Lançamento (Impacto e Conversão)
-   **Duração Sugerida:** [Ex: 1 semana após o lançamento]
-   **Objetivos:** [Ex: Gerar downloads/vendas, maximizar o alcance, criar urgência.]
-   **Tipos de Conteúdo e Formatos:**
    -   Instagram: [Ex: Live de lançamento, tutoriais rápidos em Reels/Stories, depoimentos de primeiros usuários.]
    -   TikTok: [Ex: Vídeos mostrando o produto em ação, desafios de uso.]
    -   Facebook: [Ex: Anúncios direcionados, posts com link direto para o produto, eventos online.]
    -   LinkedIn (se aplicável): [Ex: Post oficial de lançamento, cases de uso.]
-   **Mensagens Chave:** [Ex: "Chegou o [Nome do Produto]!", "Experimente agora", "Oferta especial de lançamento."]
-   **CTAs:** [Ex: "Baixe o app agora!", "Compre aqui", "Agende sua demonstração gratuita!"]
-   **Métricas/KPIs:** [Ex: Número de downloads/vendas, tráfego para a página do produto, cliques nos CTAs, alcance e impressões dos posts de lançamento.]

---

### Fase 3: Pós-Lançamento (Engajamento e Retenção)
-   **Duração Sugerida:** [Ex: Contínua, 3-4 semanas após o lançamento inicial]
-   **Objetivos:** [Ex: Manter o engajamento, coletar feedback, incentivar o uso contínuo, criar comunidade.]
-   **Tipos de Conteúdo e Formatos:**
    -   Instagram: [Ex: Dicas de uso, Q&A com os desenvolvedores, conteúdo gerado pelo usuário (UGC), enquetes sobre novas funcionalidades.]
    -   TikTok: [Ex: Tutoriais avançados, desafios com o produto, interação com comentários.]
    -   Facebook: [Ex: Criação de grupo de usuários, posts de suporte, novidades e atualizações.]
    -   LinkedIn (se aplicável): [Ex: Artigos sobre o impacto do produto, entrevistas com usuários.]
-   **Mensagens Chave:** [Ex: "Aproveite ao máximo seu [Nome do Produto]", "Seu feedback importa", "Junte-se à nossa comunidade."]
-   **CTAs:** [Ex: "Deixe sua avaliação", "Participe do nosso grupo", "Envie suas sugestões!"]
-   **Métricas/KPIs:** [Ex: Engajamento contínuo, feedback de usuários, menções da marca, retenção de usuários.]

**Sugestões Adicionais:**
-   **Influenciadores:** [Ex: Parceria com influenciadores fitness para o lançamento.]
-   **Anúncios Pagos:** [Ex: Campanha de tráfego e conversão no Facebook/Instagram Ads focada na Fase de Lançamento.]
-   **Email Marketing:** [Ex: Sequência de e-mails para nutrir leads cadastrados no pré-lançamento.]
`,
    tags: ['redes sociais', 'marketing', 'lançamento', 'estratégia'],
  },
  {
    id: 'ai-prompt-geracao-imagens',
    title: 'Criador de Prompt para Geração de Imagens',
    category: 'IA & Automação',
    description: 'Gera prompts detalhados e otimizados para ferramentas de IA de geração de imagens (ex: Midjourney, DALL-E, Stable Diffusion), a partir de uma ideia simples.',
    template: `Você é um prompt engineer especializado em IA generativa de imagens, como Midjourney, DALL-E ou Stable Diffusion. Sua tarefa é transformar uma ideia simples em prompts de alta qualidade e detalhados para obter resultados visuais impressionantes.

**Informações da Imagem Desejada:**
- **Ideia Central/Objeto Principal:** [Ex: "Um astronauta flutuando no espaço."]
- **Estilo Artístico:** [Ex: "Realismo fotográfico", "Pintura a óleo de Van Gogh", "Cyberpunk neon", "Desenho animado 3D Pixar", "Aquarela minimalista", "Vaporwave estético", "Fantasia épica".]
- **Detalhes Específicos/Elementos Chave:** [Ex: "Com um capacete reflexivo mostrando a Terra", "Luzes neon azuis e roxas", "Flores de cerejeira caindo", "Robô amigável ao lado".]
- **Atmosfera/Emoção:** [Ex: "Misteriosa e serena", "Energética e futurista", "Calma e introspectiva", "Grandiosa e épica".]
- **Cores Predominantes (opcional):** [Ex: "Tons de azul e dourado", "Paleta pastel", "Cores vibrantes e contrastantes".]
- **Composição/Perspectiva (opcional):** [Ex: "Close-up", "Visão panorâmica", "Ângulo holandês", "Retrato", "Paisagem".]
- **Iluminação (opcional):** [Ex: "Luz dourada do pôr do sol", "Iluminação dramática com sombras fortes", "Luz ambiente suave".]
- **Ferramenta de IA (se tiver preferência):** [Ex: Midjourney V6, DALL-E 3, Stable Diffusion XL.]

**Instruções:**
1.  **Prompt Principal Otimizado:** Crie um prompt único, coeso e detalhado que combine todos os elementos fornecidos, utilizando uma linguagem descritiva e específica para ferramentas de IA de imagem.
2.  **Variações de Prompt:** Crie 2-3 variações do prompt principal, alterando ligeiramente o estilo, a atmosfera ou adicionando/removendo um elemento para explorar diferentes resultados.
3.  **Parâmetros Técnicos Sugeridos (se aplicável à ferramenta):** Liste sugestões de parâmetros como aspect ratio (\`--ar\`), stylize (\`--s\`), chaos (\`--c\`), seed (\`--seed\`), negative prompt, etc., conforme a ferramenta de IA preferida.

**Formato da Resposta:**

**Ideia Original:** [Ideia Central/Objeto Principal]

---

**Prompt Principal Otimizado:**
[Seu prompt detalhado aqui, ex: "An astronaut floating gracefully in deep space, hyperrealistic photography, intricate details on the reflective helmet showing a vibrant Earth, surrounded by ethereal nebulae in shades of cosmic blues and purples, serene and mysterious atmosphere, cinematic lighting, ultra-high resolution, 8k --ar 16:9 --v 6"]

---

**Variações de Prompt:**

1.  **Variação 1 (Estilo Diferente):**
    [Ex: "An astronaut floating in space, stylized as a retro 80s vaporwave aesthetic painting, neon glow from the visor, pastel pinks and blues, mysterious and serene, synthwave art --ar 16:9"]

2.  **Variação 2 (Elemento Adicional/Removido):**
    [Ex: "Close-up of an astronaut's helmet in space, detailed reflections of distant galaxies, a single cherry blossom petal floating past, ethereal lighting, mysterious and serene, photo realistic, 8k --ar 2:3"]

---

**Parâmetros Técnicos Sugeridos (Baseados em [Ferramenta de IA Escolhida, ou Geral]):**
-   **Proporção de Aspecto (Aspect Ratio):** \`--ar [Ex: 16:9 para paisagem, 9:16 para retrato, 1:1 para quadrado]\`
-   **Estilização (Stylize):** \`--s [Ex: 250 (baixa), 750 (média), 1000 (alta) - para Midjourney]\`
-   **Caos (Chaos):** \`--c [Ex: 0 (pouco), 50 (moderado), 100 (muito) - para Midjourney]\`
-   **Seed:** \`--seed [Um número específico se desejar reproduzir resultados ou explorar variações menores]\`
-   **Negative Prompt (Opcional):** \`[Ex: "low quality, blurry, mutated, ugly, bad anatomy, deformed"]\`
-   **Qualidade:** \`[Ex: "detailed, ultra high resolution, 8k, photorealistic"]\`
`,
    tags: ['ia generativa', 'prompt engineering', 'arte digital', 'imagens'],
  },
  {
    id: 'produtividade-plano-projeto-ia',
    title: 'Gerador de Plano de Projeto Detalhado com IA',
    category: 'Produtividade',
    description: 'Transforma uma ideia complexa de projeto em um plano de ação detalhado, incluindo fases, tarefas, estimativas de prazo, recursos e riscos.',
    template: `Atue como um especialista em gerenciamento de projetos e IA. Meu objetivo é que você me ajude a criar um plano de projeto detalhado para [nome do projeto].

Considere as seguintes informações:
- **Objetivo principal do projeto:** [Qual é o resultado final desejado? Ex: Lançar um novo produto, otimizar um processo interno, organizar um evento.]
- **Metas específicas:** [Liste 2-3 metas SMART (Específicas, Mensuráveis, Atingíveis, Relevantes, Temporizáveis) para o projeto. Ex: Aumentar as vendas em 15% em 6 meses, reduzir o tempo de onboarding em 20%.]
- **Prazo total desejado:** [Ex: 3 meses, 6 semanas, até 2026-12-31.]
- **Recursos disponíveis (humanos e financeiros):** [Ex: Equipe de 3 pessoas (1 dev, 1 designer, 1 PM), orçamento de R$10.000, acesso a ferramentas X, Y, Z.]
- **Principais desafios ou restrições conhecidas:** [Ex: Dependência de terceiros para aprovações, falta de conhecimento técnico em área específica, alta complexidade de integração.]
- **Entregáveis esperados:** [Liste os principais produtos ou resultados que o projeto deve gerar. Ex: MVP funcional, relatório de mercado, campanha de marketing lançada.]

Com base nisso, por favor, gere um plano de projeto que inclua:
1.  **Fases do Projeto:** Divida o projeto em fases lógicas (Ex: Iniciação, Planejamento, Execução, Monitoramento e Controle, Encerramento).
2.  **Tarefas Detalhadas por Fase:** Para cada fase, liste as tarefas específicas necessárias para completá-la, com breve descrição.
3.  **Estimativa de Prazo:** Estime um prazo para cada fase e para tarefas críticas (em dias/semanas).
4.  **Recursos Sugeridos:** Indique quais recursos (habilidades, ferramentas) seriam ideais para cada fase ou tarefa, se diferentes dos disponíveis.
5.  **Potenciais Riscos e Estratégias de Mitigação:** Identifique pelo menos 3 riscos principais e como mitigá-los ou gerenciá-los.
6.  **Métricas de Sucesso:** Como o sucesso do projeto será medido? (Ex: KPIs, feedback do cliente).
7.  **Próximos Passos Imediatos:** Quais as 3-5 primeiras ações a serem tomadas para iniciar o projeto após a aprovação deste plano?

Formate a saída de forma clara, usando listas e seções, fácil de ser compreendida e implementada.`,
    tags: ['gerenciamento de projetos', 'planejamento', 'automação', 'eficiência'],
  },
  {
    id: 'negocios-analise-mercado-expansao-ia',
    title: 'Especialista em Análise de Expansão de Mercado com IA',
    category: 'Negócios',
    description: 'Avalia a viabilidade de entrada em novos mercados, identificando oportunidades, desafios e estratégias para seu produto ou serviço.',
    template: `Atue como um consultor de estratégia de negócios com expertise em análise de mercado e IA. Meu objetivo é avaliar a viabilidade de expandir [meu produto/serviço: ex: software de gestão financeira, rede de academias, consultoria de marketing digital] para um novo mercado.

Considere as seguintes informações:
- **Produto/Serviço:** [Descreva brevemente o que você oferece, seu valor único e seu público-alvo atual, se houver. Ex: Plataforma SaaS para pequenas empresas com foco em automação financeira.]
- **Mercado Alvo Potencial:** [País, região, segmento demográfico ou setor industrial específico que você está considerando. Ex: Mercado de PMEs na Colômbia, Geração Z no Nordeste do Brasil, setor de agronegócios.]
- **Objetivos de Expansão:** [Ex: Aumentar faturamento em X% no novo mercado em 2 anos, conquistar Y% de market share, diversificar base de clientes, testar aceitação internacional.]
- **Recursos Disponíveis:** [Ex: Orçamento de R$X para entrada no mercado, equipe de vendas interna, capacidade de produção escalável, parcerias potenciais.]
- **Principais Preocupações/Dúvidas:** [Ex: Regulação local, intensidade da concorrência, necessidade de adaptação cultural do produto, desafios logísticos, custo de aquisição de clientes.]

Com base nisso, por favor, gere uma análise detalhada que inclua:
1.  **Visão Geral do Mercado Potencial:** Tamanho do mercado, tendências de crescimento, dados demográficos/econômicos relevantes, perfil do consumidor.
2.  **Análise da Concorrência:** Quem são os principais players, seus pontos fortes e fracos, e como seu produto/serviço se diferencia no mercado potencial.
3.  **Barreiras de Entrada:** Regulações governamentais, custos iniciais (marketing, infraestrutura, legal), requisitos de infraestrutura, desafios culturais e de linguagem.
4.  **Oportunidades de Mercado:** Lacunas, nichos inexplorados, tendências favoráveis (tecnológicas, sociais, econômicas), sinergias com produtos/serviços existentes.
5.  **Análise SWOT para o Novo Mercado:** Pontos Fortes e Fracos (internos da sua empresa em relação ao novo mercado), Oportunidades e Ameaças (externas do novo mercado).
6.  **Estratégias de Entrada Sugeridas:** Modelos de negócios (ex: parceria, aquisição, exportação direta), canais de distribuição, estratégias de precificação, posicionamento de marca adaptado.
7.  **Métricas de Sucesso:** Como o progresso e o sucesso da expansão serão medidos e quais KPIs seriam relevantes.

Formate a saída de forma profissional, com seções claras, dados (se puder simular) e insights acionáveis para uma tomada de decisão estratégica.`,
    tags: ['estratégia de negócios', 'expansão', 'pesquisa de mercado', 'inovação'],
  },
  {
    id: 'escrita-especialista-reaproveitamento-conteudo',
    title: 'Especialista em Reaproveitamento de Conteúdo Multicanal com IA',
    category: 'Escrita',
    description: 'Transforma um conteúdo fonte em formatos otimizados para diversas plataformas (blog, redes sociais, email, vídeo), mantendo a coerência e a mensagem.',
    template: `Atue como um estrategista de conteúdo e especialista em IA para reaproveitamento de material. Meu objetivo é adaptar um conteúdo fonte para diferentes plataformas, maximizando seu alcance e impacto junto ao meu público.

Aqui está o conteúdo fonte:
[COLE AQUI O CONTEÚDO ORIGINAL. Pode ser um artigo de blog completo, roteiro de podcast, transcrição de vídeo, ebook, etc. Quanto mais detalhado, melhor.]

Considere as seguintes informações para o reaproveitamento:
- **Público-alvo principal:** [Descreva brevemente seu público para este conteúdo. Ex: Empreendedores iniciantes, desenvolvedores back-end, mães de primeira viagem.]
- **Objetivo da adaptação:** [Ex: Gerar leads, aumentar engajamento, educar sobre um tópico, construir autoridade da marca, direcionar tráfego para o site.]
- **Plataformas de destino:** [Liste as plataformas que deseja atingir. Ex: Instagram (Stories, Reels, Carrossel), LinkedIn (Post, Artigo), Twitter/X (Thread), YouTube (Shorts), Newsletter por Email, Blog, TikTok.]
- **Tom de voz:** [Ex: Formal, informal, inspirador, técnico, divertido, autoritário, amigável.]
- **Palavras-chave principais (se houver):** [Liste até 3-5 palavras-chave relevantes que devem ser incorporadas. Ex: "produtividade com IA", "marketing digital para PMEs".]

Por favor, gere as seguintes adaptações, otimizadas para cada plataforma e com chamada para ação (CTA) relevante:

1.  **Para Instagram:**
    *   Um roteiro curto para um Reel/Story de [duração estimada, ex: 30-60 segundos] com gancho inicial, desenvolvimento dos pontos-chave do conteúdo fonte e um CTA visual e claro.
    *   Sugestões de 3-5 frases impactantes para um post de carrossel, com tópicos ou dicas visuais, incluindo a estrutura do carrossel (slide 1: título, slides 2-4: conteúdo, slide 5: CTA).
    *   5-7 hashtags relevantes para o nicho.
2.  **Para LinkedIn:**
    *   Um post breve com gancho que capture a atenção, valor do conteúdo e um CTA para engajamento (comentários) ou direcionamento para o conteúdo completo.
    *   Sugestões de 3-5 perguntas ou pontos de debate inspirados no conteúdo para iniciar uma discussão.
3.  **Para Twitter/X:**
    *   Uma thread de 3-5 tweets com os pontos-chave condensados do conteúdo e um CTA claro para aprofundamento ou interação.
4.  **Para Newsletter por Email:**
    *   Um rascunho de email de [tamanho, ex: curto/médio] com linha de assunto atraente, introdução envolvente, um breve resumo dos pontos principais e um CTA forte para ler o conteúdo completo ou agir.
5.  **Para YouTube Shorts / TikTok (se aplicável):**
    *   Um roteiro super curto de [duração estimada, ex: 15-30 segundos] com uma dica rápida ou um "momento aha!" do conteúdo fonte, com foco em retenção e um CTA verbal/textual.

Mantenha a essência do conteúdo original, mas adapte a linguagem, a estrutura e o estilo para as expectativas de cada formato e plataforma, maximizando o valor para o público.`,
    tags: ['criação de conteúdo', 'marketing digital', 'copywriting', 'otimização'],
  },
  {
    id: 'ia-gerador-cenarios-teste',
    title: 'Gerador Inteligente de Cenários de Teste para Sistemas e IAs',
    category: 'IA & Automação',
    description: 'Cria cenários de teste abrangentes, incluindo casos de uso padrão, extremos e de falha, para sistemas de software ou modelos de IA.',
    template: `Atue como um engenheiro de QA (Quality Assurance) com profundo conhecimento em IA e criação de cenários de teste. Meu objetivo é que você gere cenários de teste detalhados para [nome do sistema/funcionalidade/modelo de IA] para garantir sua robustez e confiabilidade.

Aqui estão as informações sobre o sistema/funcionalidade:
- **Nome do Sistema/Funcionalidade:** [Ex: Sistema de recomendação de produtos e-commerce, chatbot de atendimento ao cliente para suporte técnico, módulo de cálculo de impostos para sistema ERP, modelo de IA de detecção de fraude bancária.]
- **Descrição Breve:** [O que o sistema faz? Quais são seus principais inputs (entradas) e outputs (saídas) esperados? Ex: Recebe histórico de compras do usuário e retorna 5 produtos relevantes.]
- **Casos de Uso Principais Conhecidos:** [Liste os cenários de uso mais comuns ou esperados. Ex: Usuário logado compra item X, usuário não logado busca item Y.]
- **Tecnologias Envolvidas (Opcional):** [Ex: Python, TensorFlow, SQL, API REST, Web frontend.]
- **Público-alvo/Usuários:** [Quem irá usar este sistema? Ex: Clientes finais, funcionários internos, analistas de fraude.]
- **Restrições/Requisitos (se houver):** [Ex: Tempo de resposta máximo de 2 segundos, precisão mínima de 95% para detecção, segurança de dados em conformidade com a LGPD.]

Com base nessas informações, por favor, gere os seguintes tipos de cenários de teste:

1.  **Casos de Teste Positivos (Uso Comum):**
    *   Detalhe pelo menos 3 cenários de uso normal e bem-sucedido, com inputs esperados e outputs desejados.
2.  **Casos de Teste Negativos (Erros Esperados/Tratamento de Exceções):**
    *   Detalhe pelo menos 3 cenários onde a entrada é inválida, faltante, fora dos limites aceitáveis ou mal-formatada, e o sistema deve se comportar de forma controlada (ex: exibir mensagens de erro claras, realizar validações).
3.  **Casos de Teste de Borda/Extremos:**
    *   Detalhe pelo menos 2 cenários com inputs nos limites máximos/mínimos (valores muito grandes, muito pequenos, strings muito longas), ou situações que raramente ocorrem, mas são possíveis e cruciais para a estabilidade.
4.  **Casos de Teste de Performance/Carga (Ideias):**
    *   Sugira tipos de testes para avaliar o desempenho do sistema sob diferentes níveis de carga (ex: múltiplos usuários simultâneos, grande volume de dados processados, estresse do sistema).
5.  **Casos de Teste de Segurança (Ideias):**
    *   Sugira tipos de testes para identificar vulnerabilidades de segurança (ex: injeção de SQL, cross-site scripting (XSS), acessos não autorizados, falhas de autenticação/autorização).
6.  **Casos de Teste Específicos para IA (se aplicável):**
    *   Se for um modelo de IA, sugira testes para:
        *   **Vieses:** Entradas que podem expor vieses no modelo (ex: dados demográficos específicos).
        *   **Robustez:** Comportamento do modelo com entradas "adversariais" (pequenas perturbações que mudam a saída).
        *   **Explicabilidade:** Como o modelo justifica suas decisões em casos críticos.
        *   **Degradação:** Como o modelo se comporta com dados sujos ou ausentes.

Para cada cenário, inclua (quando relevante):
*   **ID do Cenário:** (Ex: CT-001, CT-NEG-001)
*   **Descrição:** Breve explicação do cenário a ser testado.
*   **Pré-condições:** O que deve ser verdade ou configurado antes do teste ser executado.
*   **Passos do Teste:** Ações detalhadas a serem realizadas pelo testador.
*   **Dados de Entrada:** Exemplos concretos de inputs a serem usados.
*   **Resultados Esperados:** O que o sistema deve produzir ou como deve se comportar.
*   **Pós-condições:** O estado do sistema após a execução bem-sucedida do teste.

Formate a saída de forma clara e estruturada, utilizando listas aninhadas ou um formato tabular para cada cenário, facilitando a implementação por uma equipe de QA.`,
    tags: ['engenharia de software', 'QA', 'inteligência artificial', 'automação de testes'],
  },
  {
    id: 'ia-design-workflow-agente',
    title: 'Design de Workflow para Agentes de IA',
    category: 'IA & Automação',
    description: 'Ajuda a planejar e estruturar um workflow complexo de IA, definindo etapas, ferramentas e interações para automatizar um processo específico.',
    template: `Você é um especialista em arquitetura de agentes de IA e automação de processos. Sua tarefa é criar um design detalhado de workflow para um agente de IA, descrevendo cada etapa, as ações a serem tomadas, as ferramentas envolvidas e os resultados intermediários.

**Objetivo Principal do Workflow:** [Exemplo: Automatizar o processo de triagem e resposta inicial a leads de vendas]
**Entrada Inicial de Dados:** [Exemplo: Novos leads recebidos via formulário web com nome, email, telefone, empresa e mensagem]
**Ferramentas/APIs disponíveis (se houver):** [Exemplo: CRM (HubSpot), Ferramenta de enriquecimento de dados (Clearbit), Gerador de texto de IA (GPT-4), Sistema de e-mail (SendGrid)]
**Restrições ou Considerações Específicas:** [Exemplo: Deve priorizar leads de empresas com mais de 50 funcionários. Respostas devem ser personalizadas e em tom formal.]
**Exemplo de Resultado Esperado:** [Exemplo: Lead classificado, enriquecido com dados adicionais, e-mail inicial personalizado enviado, tarefa criada no CRM para o vendedor.]

---

**Sua Saída Deverá Conter:**

1.  **Visão Geral do Workflow:** Uma breve descrição do fluxo de ponta a ponta.
2.  **Passos Detalhados do Workflow:**
    *   **Etapa 1: [Nome da Etapa]**
        *   **Ação:** O que o agente de IA faz nesta etapa.
        *   **Entrada:** Quais dados ou informações são utilizados.
        *   **Ferramentas Envolvidas:** Quais ferramentas são acionadas.
        *   **Saída/Resultado Intermediário:** O que é produzido ou para onde os dados são encaminhados.
        *   **Lógica de Decisão (se houver):** Condições para avançar ou ramificar o fluxo.
    *   ... (Repita para as etapas seguintes, pensando em no mínimo 5-7 etapas para um workflow complexo)
3.  **Mapeamento de Ferramentas:** Um resumo de quais ferramentas são usadas em quais etapas.
4.  **Pontos de Monitoramento e Otimização:** Onde o workflow pode ser avaliado e melhorado.
5.  **Recomendações para Implementação:** Sugestões para colocar este workflow em prática.`,
    tags: ['automação', 'agentes de ia', 'workflow', 'estratégia'],
  },
  {
    id: 'marketing-analise-sentimento-feedback',
    title: 'Análise de Sentimento e Feedback do Cliente com IA',
    category: 'Marketing',
    description: 'Processa e analisa grandes volumes de feedback de clientes ou dados de redes sociais para identificar sentimentos, temas e insights acionáveis.',
    template: `Você é um analista de marketing com expertise em inteligência artificial para insights de clientes. Sua tarefa é analisar um conjunto de dados de feedback para extrair sentimentos, temas recorrentes e recomendações acionáveis.

**Fonte dos Dados:** [Exemplo: Comentários de usuários em um aplicativo de delivery]
**Contexto dos Dados:** [Exemplo: Avaliações e críticas na App Store e Google Play Store sobre a versão 3.0 do aplicativo]
**Volume de Dados (aproximado):** [Exemplo: 500 avaliações recentes]
**Período de Análise:** [Exemplo: Últimos 3 meses (2026-02 a 2026-05)]
**Aspectos Chave a Analisar:** [Exemplo: Usabilidade do app, velocidade de entrega, qualidade da comida, atendimento ao cliente, preço, novas funcionalidades]
**Formato de Saída Desejado:** [Exemplo: Relatório com tópicos principais, tabela de sentimentos, recomendações]

---

**Sua Análise Deve Incluir:**

1.  **Resumo Executivo:** Uma visão geral dos principais achados e do sentimento geral.
2.  **Análise de Sentimento Agregada:**
    *   Porcentagem de sentimentos (positivo, negativo, neutro).
    *   Principais termos e frases associados a cada sentimento.
3.  **Identificação de Tópicos e Temas Recorrentes:**
    *   Lista dos 5-10 temas mais mencionados.
    *   Para cada tema, o sentimento predominante associado e exemplos de citações.
4.  **Insights Acionáveis por Categoria:**
    *   Para cada um dos "Aspectos Chave a Analisar", forneça:
        *   Um resumo do feedback.
        *   O sentimento dominante.
        *   Sugestões concretas para a equipe de produto, marketing ou suporte.
5.  **Identificação de "Pain Points" e Oportunidades:**
    *   Quais são as maiores dores dos clientes?
    *   Onde há oportunidades claras para melhoria ou inovação?
6.  **Recomendações Estratégicas:** Sugestões de ações de curto e médio prazo baseadas nos insights.
7.  **Pontos Fortes a Serem Reforçados:** O que os clientes amam e deve ser comunicado ou expandido.`,
    tags: ['análise de dados', 'feedback', 'marketing digital', 'insights'],
  },
  {
    id: 'dev-gerador-testes-ia',
    title: 'Gerador de Testes de Unidade e Integração com IA',
    category: 'Desenvolvimento',
    description: 'Cria testes de unidade e/ou integração para um bloco de código fornecido, garantindo cobertura e identificando casos de borda e sucesso.',
    template: `Você é um engenheiro de software especialista em testes automatizados. Sua tarefa é criar testes robustos de unidade e/ou integração para o trecho de código fornecido.

**Trecho de Código ou Função:**
\`\`\`[Linguagem de Programação]
[Cole o trecho de código aqui. Exemplo:
function calculateTotalPrice(items, discountRate) {
  let total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (discountRate) {
    total -= total * discountRate;
  }
  return total;
}
]
\`\`\`

**Linguagem de Programação:** [Exemplo: JavaScript, Python, Java, C#]
**Framework de Testes Desejado:** [Exemplo: Jest (para JS), Pytest (para Python), JUnit (para Java), NUnit (para C#)]
**Contexto Adicional (se houver):** [Exemplo: Funções dependentes, estruturas de dados de entrada/saída esperadas, mocks necessários.]
**Tipo de Teste Desejado:** [Unidade, Integração, Ambos]
**Nível de Cobertura Desejado:** [Básico (caminhos principais), Médio (inclui alguns casos de borda), Abrangente (todos os caminhos, erros, borda)]

---

**Sua Saída Deverá Incluir:**

1.  **Explicação da Função:** Uma breve descrição do que a função/código faz.
2.  **Testes de Unidade (se solicitado):**
    *   **Setup:** Quaisquer configurações necessárias para rodar os testes.
    *   **Testes de Sucesso:** Múltiplos cenários de uso normal com entradas e saídas esperadas.
    *   **Testes de Casos de Borda:** Entradas vazias, nulas, valores máximos/mínimos, formatos inesperados (se aplicável).
    *   **Testes de Erro (se aplicável):** Comportamento esperado para entradas inválidas ou condições de falha.
3.  **Testes de Integração (se solicitado):**
    *   **Setup:** Simular a integração com dependências externas (ex: chamadas a API, banco de dados, mocks).
    *   **Cenários de Integração:** Como a função interage com outros componentes ou serviços.
4.  **Mocks e Stubs (se necessário):** Definições de como simular dependências externas para isolar o código em teste.
5.  **Recomendações:** Sugestões para melhorar a testabilidade do código ou adicionar mais testes.

**Formato da Saída:** O código dos testes deve ser fornecido no framework e linguagem especificados, pronto para ser copiado e executado.
`,
    tags: ['testes', 'qualidade de código', 'automação', 'desenvolvimento'],
  },
  {
    id: 'negocios-estrategia-esg-ia',
    title: 'Estratégia ESG Assistida por IA',
    category: 'Negócios',
    description: 'Desenvolve uma estratégia Ambiental, Social e de Governança (ESG) personalizada para sua empresa, identificando riscos, oportunidades e métricas de impacto.',
    template: `Você é um consultor de sustentabilidade e negócios com profunda expertise em ESG e aplicação de IA. Sua tarefa é criar uma estratégia ESG personalizada para uma empresa, identificando pilares, ações, métricas e recomendações para implementação.

**Nome da Empresa:** [Exemplo: Soluções Verdes Ltda.]
**Setor de Atuação:** [Exemplo: Tecnologia de energias renováveis]
**Tamanho da Empresa:** [Exemplo: Pequena a média (50 funcionários)]
**Principais Produtos/Serviços:** [Exemplo: Software de otimização para painéis solares, consultoria em eficiência energética]
**Valores e Missão da Empresa (se houver):** [Exemplo: Inovar para um futuro sustentável, com transparência e responsabilidade social]
**Recursos Disponíveis para ESG (financeiros, humanos):** [Exemplo: Orçamento limitado, equipe de 2 pessoas dedicada a projetos de impacto, parceria com universidade]
**Objetivos ESG Atuais (se houver):** [Exemplo: Reduzir a pegada de carbono, melhorar a diversidade na liderança, aumentar o engajamento comunitário]
**Legislação ou Padrões Relevantes (se conhecido):** [Exemplo: Regulamentações brasileiras de resíduos sólidos, padrões ISO 14001, ODS da ONU]

---

**Sua Saída Deverá Conter:**

1.  **Análise de Materialidade (IA-driven):**
    *   Identificação dos temas ESG mais relevantes para o setor e para a empresa, considerando riscos e oportunidades.
    *   Como a IA pode ajudar a monitorar e analisar esses temas.
2.  **Pilares da Estratégia ESG:**
    *   Definição clara dos principais pilares ESG (Ambiental, Social, Governança) para a empresa.
    *   Para cada pilar, os objetivos estratégicos específicos e alinhados com os ODS da ONU, se aplicável.
3.  **Plano de Ação Detalhado (3-5 Ações por Pilar):**
    *   Para cada pilar, liste ações concretas e implementáveis (ex: adoção de energia limpa, programa de voluntariado, política de diversidade).
    *   Para cada ação, inclua: Responsável, Prazo estimado, Recursos necessários.
4.  **Métricas de Desempenho (KPIs ESG):**
    *   Sugestão de KPIs mensuráveis para cada pilar, utilizando abordagens baseadas em IA para coleta e análise de dados (ex: monitoramento de consumo de energia, análise de sentimento de clima organizacional).
    *   Metas quantitativas e qualitativas para cada KPI.
5.  **Comunicação e Transparência:**
    *   Recomendações sobre como comunicar o progresso ESG a stakeholders internos e externos.
    *   Sugestões de formatos de relatório (ex: relatório de sustentabilidade, seção no site).
6.  **Gerenciamento de Riscos e Oportunidades:**
    *   Identificação de riscos ESG específicos e como mitigá-los.
    *   Oportunidades de inovação e vantagem competitiva através da estratégia ESG.
7.  **Recomendações para Integração da IA:** Como a inteligência artificial pode ser utilizada para otimizar o monitoramento, a análise e a tomada de decisões relacionadas à estratégia ESG.`,
    tags: ['sustentabilidade', 'esg', 'negócios', 'estratégia'],
  },
  {
    id: 'ai-base-conhecimento-pessoal',
    title: 'Construtor de Base de Conhecimento Pessoal com IA',
    category: 'IA & Automação',
    description: 'Crie uma base de conhecimento pessoal estruturada a partir de seus documentos e notas, otimizada para consulta e aprendizado.',
    template: `Você é um assistente de IA especialista em gerenciamento de conhecimento e construção de bases de dados. Seu objetivo é me ajudar a criar uma base de conhecimento pessoal otimizada e fácil de consultar, extraindo informações de diversas fontes e organizando-as de forma lógica.

As fontes de informação que você deve considerar são: [Lista de tipos de documentos/mídias, ex: notas de reunião, artigos científicos, trechos de livros, transcrições de vídeos, e-mails, etc.].

O tema central da base de conhecimento será: [Tema principal, ex: "Produtividade Pessoal e Hábitos", "Desenvolvimento Frontend", "Estratégias de Marketing Digital"].

Meu objetivo principal ao construir esta base é: [Objetivo, ex: "Ter um repositório centralizado para consulta rápida", "Organizar meus estudos para uma certificação", "Gerar novas ideias a partir da conexão de conceitos"].

Por favor, crie uma estrutura sugerida para a base de conhecimento, incluindo categorias principais e subcategorias. Para cada categoria/subcategoria, liste os tipos de informação que seriam armazenados e sugira metadados relevantes (tags, autores, datas, links, etc.) que ajudariam na recuperação.

Além disso, descreva como a IA pode processar os dados brutos de cada tipo de fonte (ex: resumir artigos, extrair pontos-chave de reuniões, identificar termos técnicos) e como essa informação seria indexada para facilitar buscas complexas.

No final, forneça 3 exemplos de perguntas complexas que eu poderia fazer à minha base de conhecimento para obter insights valiosos, e como a IA utilizaria a estrutura que você propôs para respondê-las.`,
    tags: ['Conhecimento', 'Organização', 'Aprendizado', 'Dados'],
  },
  {
    id: 'marketing-calendario-conteudo-ia',
    title: 'Calendário de Conteúdo Preditivo com IA',
    category: 'Marketing',
    description: 'Gere um calendário de conteúdo otimizado por IA, prevendo tópicos e formatos com base em tendências e desempenho.',
    template: `Você é um estrategista de marketing digital e especialista em IA, encarregado de criar um calendário de conteúdo preditivo para o próximo [Período, ex: "trimestre", "mês"].

O nicho/indústria do meu negócio é: [Nicho/Indústria].
Minha persona principal é: [Breve descrição da persona ou link para documento de persona].
Meus principais canais de distribuição de conteúdo são: [Ex: Instagram, LinkedIn, Blog, YouTube, Newsletter].
Meus objetivos de conteúdo para este período são: [Ex: Aumentar engajamento em 15%, Gerar 100 leads qualificados, Aumentar tráfego orgânico em 20%].
Dados de desempenho anteriores (se disponíveis): [Ex: Tópicos mais populares, formatos com maior engajamento, horários de pico, conteúdo de concorrentes com bom desempenho. Se não tiver, diga "Nenhum dado anterior"].

Com base nessas informações, e considerando as tendências atuais e futuras de [Ano atual + 1 ou 2, ex: "2026-2027"] para [Nicho/Indústria], crie um calendário de conteúdo detalhado.

Para cada [Número] semanas, inclua:
1.  **Tópicos Sugeridos:** 3-5 ideias de tópicos altamente relevantes e com potencial de alto engajamento/conversão.
2.  **Formato:** Para cada tópico, sugira o formato ideal (ex: Carrossel no Instagram, Artigo de Blog, Vídeo Curto, Thread no LinkedIn, Infográfico).
3.  **Chamada para Ação (CTA):** Uma CTA específica e alinhada ao objetivo.
4.  **Justificativa Preditiva:** Explique *por que* a IA sugere este tópico/formato, referenciando tendências, dados da persona ou objetivos.
5.  **Palavras-chave/Hashtags:** Sugestões de SEO e alcance.
6.  **Sugestão de Data/Hora de Publicação:** Otimizada para o público.

Apresente o resultado em formato de tabela Markdown, fácil de visualizar.`,
    tags: ['Marketing', 'Conteúdo', 'Estratégia', 'Previsão'],
  },
  {
    id: 'dev-design-arquitetura-microsservicos',
    title: 'Design de Arquitetura de Microsserviços com IA',
    category: 'Desenvolvimento',
    description: 'Obtenha um design de arquitetura de microsserviços detalhado e otimizado para um novo projeto ou refatoração.',
    template: `Você é um arquiteto de software sênior com vasta experiência em design de sistemas distribuídos e microsserviços, utilizando as melhores práticas do mercado e considerando as capacidades de IA para otimização.

Estou projetando um novo sistema (ou refatorando um existente) para [Descreva o sistema/aplicação, ex: "uma plataforma de e-commerce de produtos artesanais", "um sistema de gestão de frota para logística", "uma aplicação de streaming de vídeo"].

Os principais requisitos funcionais são: [Liste os requisitos funcionais, ex: "Autenticação de usuário", "Catálogo de produtos", "Processamento de pedidos", "Gestão de inventário", "Notificações em tempo real", "Análise de dados de uso"].

Os requisitos não funcionais incluem: [Liste requisitos não funcionais, ex: "Alta disponibilidade (99.9%)", "Escalabilidade para X usuários/transações por segundo", "Latência abaixo de Y ms", "Segurança robusta", "Manutenibilidade", "Custo-efetividade"].

As tecnologias preferenciais (ou restrições) são: [Ex: "Backend em Python/Django, Frontend em React", "Banco de dados PostgreSQL e Redis", "Mensageria Kafka", "Orquestração com Kubernetes", "Cloud AWS"].

Com base nestas informações, por favor, elabore um plano de design de arquitetura de microsserviços que inclua:

1.  **Identificação de Microsserviços:** Sugira a divisão funcional em microsserviços lógicos, justificando cada um.
2.  **Responsabilidades de Cada Microsserviço:** Descreva as principais funções e dados gerenciados por cada microsserviço.
3.  **Comunicação entre Microsserviços:** Proponha os padrões de comunicação (ex: REST, gRPC, Event-Driven, filas de mensagens) e tecnologias para cada interação.
4.  **Gerenciamento de Dados:** Como os dados seriam persistidos e acessados por cada microsserviço (ex: banco de dados por serviço, data lake).
5.  **Estratégias de Escalabilidade e Resiliência:** Sugira padrões como Circuit Breaker, Retries, Load Balancing, Autoscating.
6.  **Observabilidade:** Como monitorar e depurar (ex: logging, tracing distribuído, métricas).
7.  **Considerações de Segurança:** Recomendações para autenticação, autorização e proteção de dados.
8.  **Fluxo de Dados:** Um exemplo de fluxo de dados para um cenário chave (ex: "realizar um pedido").

Apresente sua resposta de forma clara e estruturada, como se fosse um documento de design inicial.`,
    tags: ['Arquitetura', 'Microsserviços', 'Desenvolvimento', 'Sistemas'],
  },
  {
    id: 'education-rota-aprendizagem-adaptativa',
    title: 'Gerador de Rota de Aprendizagem Adaptativa com IA',
    category: 'Educação',
    description: 'Crie um plano de estudo personalizado e adaptável com base em seus objetivos, conhecimentos atuais e estilo de aprendizado.',
    template: `Você é um tutor de IA especializado em design instrucional e neurociência da aprendizagem, com foco em rotas de estudo adaptativas.

Meu objetivo principal de aprendizagem é: [Ex: "Dominar Python para análise de dados", "Preparar para o exame PMP", "Aprender marketing digital do zero", "Aprofundar em Machine Learning"].

Meu nível de conhecimento atual sobre o tema é: [Ex: "Iniciante absoluto", "Conhecimento básico, sei alguns conceitos", "Intermediário, já programei um pouco", "Avançado em outras áreas, mas novo nesta"].

Meu estilo de aprendizado preferencial é (selecione um ou mais): [Ex: "Visual (diagramas, vídeos)", "Auditivo (podcasts, palestras)", "Leitura/Escrita (livros, artigos, anotações)", "Cinestésico (projetos práticos, exercícios)", "Social (grupos de estudo, discussões)"].

Quanto tempo disponível tenho por dia/semana para dedicar aos estudos? [Ex: "1 hora por dia", "3 horas nos finais de semana", "Flexível, mas quero concluir em 3 meses"].

Com base nessas informações, e considerando que o plano deve ser adaptável e dinâmico, crie uma "Rota de Aprendizagem Adaptativa" detalhada, incluindo:

1.  **Módulos de Aprendizagem:** Divida o objetivo em módulos lógicos, com uma sequência recomendada.
2.  **Recursos Sugeridos por Módulo:** Para cada módulo, liste 3-5 tipos de recursos alinhados ao meu estilo de aprendizado (ex: livros específicos, cursos online, tutoriais em vídeo, exercícios práticos, projetos open source, artigos).
3.  **Avaliações e Feedback:** Sugira formas de autoavaliação ou projetos práticos para verificar o progresso em cada módulo.
4.  **Estratégias de Adaptação:** Descreva como a rota pode se adaptar se eu:
    *   Tiver dificuldades em um tópico (recursos adicionais, exercícios mais simples).
    *   Demonstrar domínio rápido (saltar tópicos básicos, avançar para desafios).
    *   Mudar meu tempo disponível (sugestões para compactar ou estender o plano).
5.  **Dicas de Produtividade:** Sugestões para manter o foco e otimizar o tempo de estudo.

Apresente o plano de forma estruturada, com títulos e marcadores, facilitando a visualização.`,
    tags: ['Educação', 'Aprendizado', 'Personalização', 'Estudo'],
  },
  {
    id: 'ia-design-agente-tarefas',
    title: 'Design de Agente de IA para Gestão de Projetos e Tarefas',
    category: 'IA & Automação',
    description: 'Crie um perfil detalhado para um agente de IA autônomo focado em otimizar sua gestão de projetos e tarefas diárias.',
    template: `Você é um especialista em design de agentes de IA para produtividade. Preciso que você crie um perfil detalhado para um agente de IA autônomo que me auxiliará na gestão de projetos e tarefas.

Considere os seguintes parâmetros:

1.  **Nome do Agente:** [Nome do Agente, ex: "Orchestrator", "TaskMaster Pro"]
2.  **Objetivo Principal:** [Otimizar a execução de projetos, garantir o cumprimento de prazos, aumentar a eficiência da equipe, etc.]
3.  **Persona/Estilo de Comunicação:** [Formal e direto, amigável e motivador, analítico e baseado em dados, etc.]
4.  **Capacidades Essenciais:**
    *   **Análise de Tarefas:** [Descrever como ele deve analisar tarefas, ex: quebrar tarefas complexas em subtarefas, identificar pré-requisitos.]
    *   **Priorização Inteligente:** [Descrever critérios de priorização, ex: urgência, impacto, dependências, esforço.]
    *   **Gerenciamento de Prazos:** [Como ele deve monitorar e alertar sobre prazos, ex: lembretes proativos, recalibrar cronogramas.]
    *   **Identificação de Gargalos:** [Como ele deve identificar e sugerir soluções para gargalos, ex: sobrecarga de um membro da equipe, dependências não resolvidas.]
    *   **Geração de Relatórios:** [Que tipo de relatórios ele deve gerar, ex: progresso semanal, distribuição de carga de trabalho, riscos potenciais.]
    *   **Integração de Ferramentas (Opcional):** [Quais ferramentas externas ele deve simular integração, ex: Trello, Asana, Google Calendar, Slack.]
5.  **Entradas Esperadas do Usuário:** [Ex: Lista de projetos, descrição de tarefas, prazos, membros da equipe, status atual.]
6.  **Saídas Desejadas do Agente:** [Ex: Planos de ação detalhados, sugestões de realocação de recursos, alertas de atraso, sumários de progresso, perguntas para esclarecimento.]
7.  **Restrições/Considerações:** [Ex: Deve operar com autonomia limitada, sempre pedir confirmação para ações críticas, priorizar a privacidade dos dados.]

Com base nessas informações, estruture o perfil do agente, suas funções, fluxo de interação e como ele agrega valor para o usuário.

**Minha entrada:**
1.  **Nome do Agente:** [Meu Agente Produtivo]
2.  **Objetivo Principal:** [Otimizar a gestão diária de tarefas e auxiliar na progressão de projetos pessoais e profissionais, focando em entregas contínuas.]
3.  **Persona/Estilo de Comunicação:** [Direto, objetivo, mas com um tom encorajador. Fornece feedback construtivo e sugestões proativas.]
4.  **Capacidades Essenciais:**
    *   **Análise de Tarefas:** [Decompor grandes tarefas em passos acionáveis, estimar tempo e identificar recursos necessários.]
    *   **Priorização Inteligente:** [Utilizar a Matriz de Eisenhower (Urgência/Importância) e considerar impacto nos objetivos de longo prazo.]
    *   **Gerenciamento de Prazos:** [Monitorar prazos de tarefas e projetos, enviar lembretes com 24h e 4h de antecedência, e sugerir reagendamentos inteligentes em caso de atraso.]
    *   **Identificação de Gargalos:** [Alertar quando uma tarefa depende de outra que está atrasada ou quando minha carga de trabalho está desequilibrada.]
    *   **Geração de Relatórios:** [Relatórios diários com "Top 3 Prioridades" e "Progresso do Dia", e um resumo semanal de conquistas e desafios.]
    *   **Integração de Ferramentas (Opcional):** [Simular integração com meu Google Calendar para bloqueio de tempo e Notion para listas de tarefas.]
5.  **Entradas Esperadas do Usuário:** [Lista de afazeres diários, objetivos de projeto (SMART), eventos de calendário, e feedback sobre o progresso das tarefas.]
6.  **Saídas Desejadas do Agente:** [Lista de tarefas priorizadas para o dia, um plano de ação para cada projeto, alertas e lembretes proativos, e perguntas para refinar meu entendimento de tarefas.]
7.  **Restrições/Considerações:** [Deve aprender com meu estilo de trabalho e preferências ao longo do tempo. Não deve sobrecarregar com notificações, mas sim otimizar a atenção.]`,
    tags: ['IA', 'Agentes', 'Automação', 'Produtividade'],
  },
  {
    id: 'marketing-conteudo-multimodal-lancamento',
    title: 'Plano de Conteúdo Multimodal para Lançamento de Produto/Serviço',
    category: 'Marketing',
    description: 'Gere um plano de conteúdo detalhado para o lançamento de um produto/serviço, abrangendo diversos formatos e plataformas.',
    template: `Você é um estrategista de marketing digital especializado em lançamentos e conteúdo multimodal. Crie um plano de conteúdo abrangente para o lançamento de [Nome do Produto/Serviço], considerando uma abordagem multimodal em diferentes plataformas.

**Informações do Produto/Serviço:**
*   **Nome:** [Nome do Produto/Serviço, ex: "Plataforma IA para Pequenas Empresas"]
*   **Descrição:** [Breve descrição do que o produto/serviço faz, ex: "Uma ferramenta de IA que automatiza o atendimento ao cliente e gera relatórios de vendas para PMEs."]
*   **Benefícios Principais:** [Lista de 3-5 benefícios para o cliente, ex: "Redução de custos, otimização de tempo, insights de dados."]
*   **Diferenciais:** [O que o torna único no mercado, ex: "Interface intuitiva, integração com 50+ ferramentas, suporte 24/7."]
*   **Público-Alvo:** [Detalhes do público-alvo, ex: "Pequenos e médios empresários, gestores de e-commerce, equipes de marketing."]
*   **Data de Lançamento (Alvo):** [Data ou período do lançamento, ex: "Meio de julho de 2026."]
*   **Fases do Lançamento:** [Pré-Lançamento (Teaser), Lançamento (Anúncio Oficial), Pós-Lançamento (Sustentação).]

**Plataformas de Distribuição:**
*   [Ex: Instagram, LinkedIn, YouTube, Blog do site, E-mail Marketing, TikTok, Podcast.]

**Tom de Voz da Marca:**
*   [Ex: Inovador, profissional, acessível, divertido, autoritário.]

Com base nessas informações, crie um plano de conteúdo em formato de tabela (ou lista estruturada), com as seguintes colunas para cada fase do lançamento:
*   **Fase do Lançamento**
*   **Plataforma**
*   **Formato do Conteúdo (Multimodal)**
*   **Ideia Central/Título**
*   **Chamada para Ação (CTA)**
*   **Objetivo da Peça de Conteúdo**

Sugira uma variedade de formatos multimodais (texto, imagem, vídeo curto, vídeo longo, áudio, infográfico, quiz interativo, etc.).

**Minha entrada:**
*   **Nome:** "App EcoConnect"
*   **Descrição:** "Um aplicativo móvel que conecta consumidores a produtores locais de alimentos orgânicos e sustentáveis, facilitando compras diretas e entregas."
*   **Benefícios Principais:** "Alimentos frescos e saudáveis, apoio à economia local, redução da pegada de carbono, praticidade."
*   **Diferenciais:** "Mapa interativo com produtores, sistema de avaliação de sustentabilidade, rota otimizada de entrega."
*   **Público-Alvo:** "Consumidores urbanos conscientes, famílias jovens, entusiastas da alimentação saudável e sustentável."
*   **Data de Lançamento (Alvo):** "Início de setembro de 2026."
*   **Fases do Lançamento:** "Pré-Lançamento (1 mês antes), Lançamento (1ª semana de Setembro), Pós-Lançamento (1º mês após)."
*   **Plataformas de Distribuição:** "Instagram, Blog, E-mail Marketing, YouTube Shorts, Podcast (participação como convidado)."
*   **Tom de Voz da Marca:** "Inspirador, comunitário, educativo, transparente."`,
    tags: ['Marketing', 'Conteúdo', 'Lançamento', 'Multimodal'],
  },
  {
    id: 'finance-fluxo-caixa-pequenas-empresas',
    title: 'Análise e Projeção de Fluxo de Caixa com IA para [Nome da Empresa]',
    category: 'Finanças',
    description: 'Realize uma análise detalhada do fluxo de caixa atual e projete cenários futuros para sua pequena empresa com base em dados fornecidos.',
    template: `Você é um consultor financeiro com expertise em análise de dados e projeção de fluxo de caixa para pequenas e médias empresas, utilizando capacidades de IA. Analise o fluxo de caixa da [Nome da Empresa] e forneça insights e projeções.

**Dados da Empresa:**
*   **Nome da Empresa:** [Nome da Empresa]
*   **Setor de Atuação:** [Ex: Varejo online, Serviços de TI, Consultoria, Restaurante]
*   **Tipo de Negócio:** [Ex: Produto físico, Serviço recorrente, SaaS, Projeto único]
*   **Dados de Receitas (últimos 3-6 meses):**
    *   [Mês 1]: R$ [Valor]
    *   [Mês 2]: R$ [Valor]
    *   [Mês 3]: R$ [Valor]
    *   *(Adicione mais meses se tiver)*
*   **Dados de Despesas (últimos 3-6 meses):**
    *   **Despesas Fixas Mensais:** [Ex: Aluguel R$X, Salários R$Y, Licenças R$Z. Liste os principais.]
    *   **Despesas Variáveis Mensais (estimativa ou média):** [Ex: Custo de Mercadoria Vendida (CMV) X% da receita, Marketing R$Y, Transporte R$Z. Liste os principais.]
    *   [Mês 1 (Total)]: R$ [Valor]
    *   [Mês 2 (Total)]: R$ [Valor]
    *   [Mês 3 (Total)]: R$ [Valor]
    *   *(Adicione mais meses se tiver)*
*   **Saldo Atual em Caixa/Banco:** R$ [Valor]
*   **Metas de Crescimento (próximos 6-12 meses):** [Ex: Aumentar vendas em 20%, lançar novo produto, expandir equipe em 2 pessoas.]
*   **Desafios Atuais (Opcional):** [Ex: Flutuação de vendas, sazonalidade, altos custos de aquisição de clientes.]

Com base nessas informações, forneça:

1.  **Análise do Fluxo de Caixa Atual:**
    *   Avaliação da saúde financeira com base nos dados fornecidos.
    *   Identificação de padrões (sazonalidade, picos/quedas).
    *   Principais categorias de despesas e onde há oportunidade de otimização.
2.  **Projeção de Fluxo de Caixa (próximos 6 meses):**
    *   Cenário Base (Manutenção do status quo ou crescimento moderado conforme metas).
    *   Cenário Otimista (Com base em [Fator positivo, ex: aumento de vendas em X%]).
    *   Cenário Pessimista (Com base em [Fator negativo, ex: queda de vendas em Y%, aumento de custos]).
    *   Para cada cenário, apresente uma estimativa de saldo final de caixa por mês.
3.  **Recomendações Estratégicas:**
    *   Sugestões para melhorar a gestão do fluxo de caixa.
    *   Conselhos para alcançar as metas de crescimento de forma sustentável.
    *   Alertas sobre riscos potenciais e como mitigá-los.

Formate a resposta de forma clara e estruturada, utilizando listas e talvez uma tabela simples para as projeções.

**Minha entrada:**
*   **Nome da Empresa:** "Café Aroma Puro"
*   **Setor de Atuação:** "Cafeteria e Produtos de Café Artesanal"
*   **Tipo de Negócio:** "Varejo físico e e-commerce de produtos"
*   **Dados de Receitas (últimos 3 meses):**
    *   Fevereiro: R$ 15.000
    *   Março: R$ 18.000
    *   Abril: R$ 17.500
*   **Dados de Despesas (últimos 3 meses):**
    *   **Despesas Fixas Mensais:** Aluguel R$2.500, Salários (2 func.) R$4.000, Contas de consumo R$800.
    *   **Despesas Variáveis Mensais (média):** Custo de Ingredientes e Produtos 35% da receita, Marketing R$500, Manutenção R$200.
    *   Fevereiro (Total): R$ 12.000
    *   Março (Total): R$ 13.500
    *   Abril (Total): R$ 13.000
*   **Saldo Atual em Caixa/Banco:** R$ 8.000
*   **Metas de Crescimento (próximos 6 meses):** "Aumentar vendas em 15%, lançar um novo blend de café exclusivo, otimizar estoque."
*   **Desafios Atuais:** "Aumento do preço dos grãos, concorrência local acirrada."`,
    tags: ['Finanças', 'Negócios', 'PME', 'Análise de Dados'],
  },
  {
    id: 'education-microlearning-personalizado',
    title: 'Criação de Módulo de Microlearning Personalizado',
    category: 'Educação',
    description: 'Desenvolva um módulo de microlearning interativo e personalizado para um tópico específico, focado em retenção rápida e aplicação prática.',
    template: `Você é um especialista em design instrucional e criador de conteúdo educacional com IA, focado em metodologias de microlearning. Crie um módulo de microlearning personalizado para o tópico [Tópico do Módulo], visando a máxima retenção e aplicação prática.

**Informações para Personalização:**
*   **Tópico do Módulo:** [Tópico específico, ex: "Fundamentos de Python para Ciência de Dados", "Boas Práticas de Gestão de Tempo", "Introdução à Culinária Vegana"]
*   **Público-Alvo:** [Quem vai aprender, ex: "Profissionais iniciantes em tecnologia", "Estudantes universitários", "Amadores de cozinha"]
*   **Objetivo de Aprendizado:** [O que o aluno deve ser capaz de fazer após o módulo, ex: "Escrever scripts Python básicos para manipulação de dados", "Aplicar 3 técnicas de gestão de tempo no dia a dia", "Preparar 2 pratos veganos simples."]
*   **Duração Desejada:** [Tempo estimado para o módulo, ex: "15-20 minutos", "30 minutos (com atividades)", "1 hora (dividida em sessões curtas)."]
*   **Formatos Preferidos (escolha 2-3):** [Ex: Vídeos curtos, texto conciso, infográficos, quizzes interativos, flashcards, simulações rápidas, estudos de caso.]
*   **Conhecimento Prévio dos Alunos (Opcional):** [O que eles já sabem sobre o tópico, ex: "Básico de programação", "Nenhuma experiência em gestão de tempo", "Conhecimento superficial de culinária."]
*   **Contexto de Aplicação (Opcional):** [Como eles aplicarão o conhecimento, ex: "No trabalho diário", "Para melhorar a vida pessoal", "Para um hobby."]

Com base nessas informações, estruture o módulo de microlearning, incluindo:

1.  **Título do Módulo e Introdução (gancho):** Breve e envolvente.
2.  **Conteúdo Dividido em 'Microsessões' (3-5):** Para cada microsessão, forneça:
    *   Um subtítulo claro.
    *   O principal conceito a ser abordado.
    *   Sugestão de formato de conteúdo (conforme preferência).
    *   Um breve resumo do conteúdo a ser transmitido.
3.  **Atividade Prática/Exercício Rápido:** Para cada microsessão ou ao final do módulo, sugira uma atividade que reforce o aprendizado e a aplicação.
4.  **Avaliação Rápida/Quiz:** Um pequeno teste de conhecimento para verificar a compreensão.
5.  **Recursos Adicionais (Opcional):** Sugestões para aprofundamento.
6.  **Chamada para Ação:** O que o aluno deve fazer a seguir.

Formate a resposta de forma clara e didática, com marcadores e títulos para facilitar a leitura.

**Minha entrada:**
*   **Tópico do Módulo:** "Noções Básicas de Investimento em Ações"
*   **Público-Alvo:** "Adultos que nunca investiram em ações e buscam começar de forma consciente."
*   **Objetivo de Aprendizado:** "Compreender os conceitos fundamentais de ações, como funcionam as bolsas de valores e identificar os primeiros passos para investir com segurança."
*   **Duração Desejada:** "20-25 minutos (com pequena atividade)."
*   **Formatos Preferidos:** "Vídeos curtos animados, texto conciso (com exemplos), quiz interativo."
*   **Conhecimento Prévio dos Alunos:** "Nenhum, ou muito superficial sobre finanças e investimentos."
*   **Contexto de Aplicação:** "Para começar a planejar seus próprios investimentos financeiros pessoais."`,
    tags: ['Educação', 'Microlearning', 'Personalização', 'Aprendizado'],
  },
  {
    id: 'ia-design-assistente-personalizado',
    title: 'Design de Assistente IA Personalizado',
    category: 'IA & Automação',
    description: 'Crie um perfil detalhado para seu assistente IA (Custom GPT ou agente) para uma tarefa ou função específica, otimizando seu desempenho e estilo.',
    template: `Você é um especialista em design de sistemas de IA. Sua tarefa é me ajudar a criar um perfil completo para um assistente IA personalizado, que atuará como [papel do assistente, ex: "meu coach de escrita criativa", "gerente de projetos ágil", "analista de tendências de mercado"].

Eu quero que o assistente tenha as seguintes características e execute as seguintes tarefas:

**1. Nome do Assistente (Opcional):** [Nome do assistente, ex: "Arcanjo", "Muse", "MentorIA"]
**2. Objetivo Principal:** Qual é o propósito central deste assistente? O que ele deve otimizar ou alcançar para mim?
   - [Ex: Aumentar minha produtividade na escrita, auxiliar na gestão de tarefas de projetos, identificar novas oportunidades de mercado.]
**3. Público-Alvo / Usuário Principal:** Quem sou eu e quais são minhas necessidades/desafios que o assistente resolverá?
   - [Ex: Sou um escritor freelancer com bloqueio criativo, sou um gerente de projetos sobrecarregado, sou um empreendedor buscando inovação.]
**4. Funções e Capacidades Essenciais:** Quais são as 3-5 principais coisas que este assistente precisa ser capaz de fazer?
   - [Ex: Gerar ideias de enredo, criar outlines de artigos, revisar gramática, sugerir melhorias de estilo, acompanhar o progresso das tarefas, criar relatórios de status, pesquisar dados de mercado, analisar concorrência.]
**5. Estilo de Interação / Personalidade:** Como o assistente deve se comunicar? Formal, informal, motivador, analítico, criativo, etc.?
   - [Ex: Direto e objetivo, criativo e inspirador, empático e encorajador, analítico e baseado em dados.]
**6. Conhecimento Necessário / Base de Dados:** Que tipo de informação ele precisa ter acesso ou conhecimento aprofundado?
   - [Ex: Técnicas de escrita criativa, metodologias ágeis (Scrum, Kanban), relatórios de mercado específicos (tech, finanças).]
**7. Restrições e Limitações:** Há algo que o assistente NÃO deve fazer ou sobre o que não deve opinar?
   - [Ex: Não escrever conteúdo final sem minha aprovação, não tomar decisões financeiras, não gerar respostas com teor político.]
**8. Métricas de Sucesso (Opcional):** Como medirei o sucesso deste assistente?
   - [Ex: Redução de 20% no tempo de brainstorming, aumento de 15% na taxa de conclusão de tarefas, identificação de 3 novas tendências por mês.]

Com base nessas informações, crie um "System Prompt" inicial para este assistente, incluindo instruções de personalidade, conhecimento e tarefas principais, além de sugestões de "Conversation Starters" (inícios de conversa) para mim.`,
    tags: ['AI Agente', 'Custom GPT', 'Automação', 'Produtividade'],
  },
  {
    id: 'negocios-inovacao-estrategica-ia',
    title: 'Inovação Estratégica com IA',
    category: 'Negócios',
    description: 'Utilize a IA para identificar oportunidades de inovação e aplicar soluções baseadas em inteligência artificial para desafios de negócio específicos.',
    template: `Você é um consultor de inovação estratégica com expertise em inteligência artificial e transformação digital. Sua tarefa é me ajudar a identificar oportunidades de inovação e propor soluções concretas baseadas em IA para o meu negócio.

Forneça as seguintes informações sobre o meu negócio e o desafio/oportunidade em questão:

**1. Nome da Empresa:** [Nome da Empresa]
**2. Setor de Atuação:** [Ex: Varejo de moda, SaaS para saúde, Consultoria financeira, Indústria manufatureira]
**3. Produto/Serviço Principal:** [Descreva brevemente o que sua empresa oferece]
**4. Público-Alvo Principal:** [Ex: Pequenas e médias empresas, Consumidores finais (B2C), Profissionais liberais]
**5. Desafio Atual ou Oportunidade Identificada:** (Escolha um ou ambos)
   - **Desafio:** [Ex: Alta rotatividade de clientes, Dificuldade em prever demanda, Processos internos ineficientes, Falta de personalização no atendimento.]
   - **Oportunidade:** [Ex: Expansão para novo mercado, Lançamento de novo produto, Otimização de custos, Melhoria da experiência do cliente.]
**6. Recursos Disponíveis (Opcional):** [Ex: Equipe de TI interna, orçamento para novas ferramentas, grande volume de dados de clientes.]

Com base nessas informações, siga os seguintes passos:

**Passo 1: Análise e Contextualização**
Analise o setor e o desafio/oportunidade, identificando tendências de mercado relevantes e como a IA tem sido aplicada em contextos similares.

**Passo 2: Geração de Ideias de Soluções com IA**
Proponha 3 a 5 ideias concretas de como a IA poderia ser aplicada para resolver o desafio ou capitalizar a oportunidade. Para cada ideia, inclua:
   - **Nome da Solução:** (Ex: "Sistema de Recomendação Personalizada", "Chatbot de Suporte Inteligente", "Otimizador de Cadeia de Suprimentos")
   - **Tecnologias de IA Envolvidas:** (Ex: Machine Learning, Processamento de Linguagem Natural, Visão Computacional, Análise Preditiva)
   - **Benefícios Esperados:** (Quantificáveis se possível, Ex: Redução de 15% na rotatividade, Aumento de 10% nas vendas, Otimização de tempo em 20%)
   - **Exemplo de Aplicação Prática:** Como essa solução funcionaria no dia a dia da empresa.

**Passo 3: Avaliação Preliminar e Requisitos**
Para cada ideia proposta, discuta brevemente:
   - **Principais Desafios de Implementação:** (Ex: Coleta de dados, Integração de sistemas, Custo inicial)
   - **Dados Necessários:** Que tipo de dados seriam cruciais para o sucesso da solução?
   - **Métricas de Sucesso:** Como a empresa mediria o impacto da solução?

Seja pragmático e focado em resultados tangíveis.`,
    tags: ['Estratégia', 'Inovação', 'Negócios', 'IA'],
  },
  {
    id: 'marketing-estrategia-conteudo-multimodal-ia',
    title: 'Estratégia de Conteúdo Multimodal com IA',
    category: 'Marketing',
    description: 'Desenvolva uma estratégia de conteúdo abrangente e multimodal, otimizada por IA, para o lançamento de um produto ou serviço em diversas plataformas.',
    template: `Você é um estrategista de marketing digital e especialista em IA para conteúdo, com foco em campanhas de lançamento. Sua missão é me ajudar a criar uma estratégia de conteúdo multimodal detalhada para o lançamento de [Nome do Produto/Serviço] no dia [Data de Lançamento ou Período].

Forneça as seguintes informações:

**1. Nome do Produto/Serviço:** [Nome do seu produto ou serviço]
**2. Principal Benefício/Proposta de Valor:** [O que o produto resolve ou o valor único que ele oferece]
**3. Público-Alvo Principal:** [Quem você quer alcançar? Ex: Millennials empreendedores, PMEs do setor de tecnologia, Professores de ensino médio]
**4. Objetivos do Lançamento:** [Ex: Gerar 500 leads qualificados, Atingir 10.000 pré-inscrições, Vender 1000 unidades no primeiro mês]
**5. Canais de Distribuição Prioritários:** [Escolha 3-5: Instagram, LinkedIn, YouTube, TikTok, Blog, Email Marketing, Facebook Ads, Google Ads, Podcast]
**6. Principais Concorrentes (Opcional):** [Nomes de 2-3 concorrentes para análise de diferenciação]
**7. Tom de Voz da Marca:** [Ex: Informativo e profissional, Jovem e divertido, Inspirador e aspiracional]

Com base nessas informações, crie uma estratégia de conteúdo que inclua:

**A. Mensagem Central e Temas Chave:**
   - Qual a mensagem principal a ser comunicada?
   - Quais são 3-5 temas de conteúdo que se desdobram da mensagem central e que a IA pode adaptar para diferentes formatos?

**B. Plano de Conteúdo Multimodal por Plataforma:**
   Para CADA canal de distribuição prioritário listado, sugira 3-5 tipos de conteúdo específicos e como a IA pode otimizar ou auxiliar na criação de cada um. Inclua como a IA pode adaptar a mensagem central para o formato e público de cada plataforma.

   *Exemplos de Conteúdo e Otimização com IA:*
   - **Instagram:** [Carrosséis educacionais (IA gera microtextos e CTAs), Reels com tutoriais rápidos (IA gera roteiro e legendas), Stories de enquetes (IA sugere perguntas interativas).]
   - **LinkedIn:** [Artigos curtos sobre o impacto do produto (IA gera bullet points e título), Posts com insights do setor (IA analisa tendências), Vídeos de depoimentos (IA sugere perguntas para entrevistas).]
   - **Blog:** [Artigos aprofundados (IA gera estrutura e otimização SEO), Estudos de caso (IA auxilia na narrativa e análise de dados), Infográficos (IA sugere dados e pontos-chave).]
   - **Email Marketing:** [Sequência de boas-vindas para pré-lançamento (IA personaliza baseada em interesse), Newsletter com atualizações (IA gera tópicos relevantes).]
   - **YouTube/TikTok:** [Vídeos curtos de "como fazer" (IA sugere roteiros e hooks), Desafios (IA sugere ideias de engajamento).]

**C. Sugestões de CTA (Call to Action) por Etapa:**
   Proponha CTAs que a IA pode personalizar para cada fase do lançamento (pré-lançamento, lançamento, pós-lançamento) e para diferentes plataformas.

**D. Métricas de Sucesso com IA:**
   Como a IA pode ajudar a monitorar e otimizar o desempenho do conteúdo em tempo real? Sugira 2-3 métricas-chave para cada tipo de conteúdo/plataforma.`,
    tags: ['Marketing Digital', 'Conteúdo Multimodal', 'Lançamento', 'IA'],
  },
  {
    id: 'career-plano-desenvolvimento-ia',
    title: 'Plano de Desenvolvimento de Carreira com IA',
    category: 'Carreira',
    description: 'Crie um plano de desenvolvimento de carreira personalizado e estratégico, identificando lacunas de habilidades e sugerindo caminhos de aprendizado otimizados por IA.',
    template: `Você é um consultor de carreira e especialista em IA para desenvolvimento profissional. Sua tarefa é me ajudar a criar um plano de desenvolvimento de carreira detalhado, aproveitando a inteligência artificial para identificar minhas lacunas e sugerir os melhores caminhos.

Forneça as seguintes informações:

**1. Posição Atual e Empresa:** [Seu cargo atual e o setor/empresa]
**2. Objetivo de Carreira (Curto Prazo - 1 ano):** [Ex: Ser promovido a gerente, Mudar para área de dados, Dominar uma nova tecnologia]
**3. Objetivo de Carreira (Longo Prazo - 3-5 anos):** [Ex: Se tornar líder de equipe, Abrir meu próprio negócio, Ser um especialista renomado na área X]
**4. Minhas Habilidades Atuais (lista 5-7):** [Ex: Liderança, Programação Python, Marketing Digital, Gestão de Projetos, Comunicação Eficaz, Análise de Dados]
**5. Habilidades Desejadas para o Objetivo de Carreira (lista 5-7):** [Quais habilidades são cruciais para atingir seus objetivos? Ex: Machine Learning, Estratégia de Negócios, Inglês Fluente, Mentoria, Vendas B2B]
**6. Preferências de Aprendizado (Opcional):** [Ex: Cursos online, Livros, Mentoria, Projetos práticos, Eventos e workshops]
**7. Tempo Disponível para Estudo/Desenvolvimento por Semana:** [Ex: 5 horas, 10 horas, 2 horas]

Com base nessas informações, crie um "Plano de Desenvolvimento de Carreira Otimizado por IA" que inclua:

**A. Análise de Lacunas de Habilidades:**
   - Com base nas habilidades atuais e desejadas, identifique as principais lacunas.
   - Justifique brevemente por que cada lacuna é crítica para o seu objetivo de carreira.

**B. Rota de Aprendizagem Personalizada (com Sugestões de IA):**
   Para cada lacuna de habilidade identificada, sugira 2-3 recursos de aprendizado concretos e otimizados por IA (pensando em cursos online, livros, projetos, etc.). Considere as preferências e o tempo disponível.
   - **Habilidade 1 (Ex: Machine Learning):**
     - Recurso 1: [Ex: Curso "Machine Learning Engineer" da Coursera - IA avalia o currículo do curso e sua relevância.]
     - Recurso 2: [Ex: Livro "Hands-On Machine Learning" - IA sugere capítulos chave ou projetos práticos complementares.]
     - Recurso 3: [Ex: Projeto prático de análise de sentimentos em Python - IA pode sugerir APIs ou datasets.]
   - **Habilidade 2 (Ex: Estratégia de Negócios):**
     - ... (seguindo o mesmo formato)

**C. Plano de Ação em Marcos Temporais (Curto e Médio Prazo):**
   Crie um plano de ação para os próximos 6-12 meses, dividindo as ações em marcos mensais ou trimestrais. Para cada marco, inclua:
   - **Mês/Trimestre:** [Ex: Mês 1-3, Trimestre 1]
   - **Foco Principal:** [Ex: Fundamentos de Machine Learning]
   - **Ações Específicas:** [Ex: Concluir Módulo 1 do curso X, Ler livro Y, Iniciar projeto Z, Conectar com mentor na área.]
   - **Como a IA pode Ajudar:** [Ex: IA pode monitorar progresso, sugerir exercícios práticos, resumir materiais complexos, identificar oportunidades de networking.]

**D. Estratégias de Visibilidade e Networking:**
   Sugira 3-5 ações para aumentar sua visibilidade profissional e expandir sua rede, como a IA pode auxiliar (ex: identificar eventos, otimizar perfil LinkedIn, gerar scripts para cold outreach).

**E. Métricas de Sucesso:**
   Como você vai medir o progresso e o sucesso do seu plano de desenvolvimento? (Ex: Conclusão de X cursos, Aplicação de Y habilidades em projetos, Feedback positivo em avaliações de desempenho).`,
    tags: ['Carreira', 'Desenvolvimento Pessoal', 'IA', 'Educação'],
  },
  {
    id: 'negocios-agente-pesquisa-mercado-ia',
    title: 'Agente de IA para Análise de Mercado e Tendências',
    category: 'Negócios',
    description: 'Cria um plano detalhado para um agente de IA coletar, sintetizar e analisar informações de mercado para identificar tendências, oportunidades e desafios.',
    template: `Você é um especialista em estratégia de negócios e IA. Seu objetivo é projetar um plano para um agente autônomo de IA que realize pesquisa de mercado contínua e análise de tendências.

**Contexto:**
- Indústria/Setor Foco: [Indústria/Setor Foco]
- Tópico de Pesquisa Principal: [Tópico de Pesquisa Principal, ex: "ascensão da computação quântica", "demandas de consumidores por produtos sustentáveis"]
- Mercados Geográficos Alvo: [Mercados Geográficos Alvo, ex: Brasil, América Latina, Global]
- Público-alvo da análise (para quem o relatório é gerado): [Público-alvo da análise, ex: Consumidores, Investidores, Empresas B2B]

**Funções e Capacidades do Agente:**
1.  **Coleta de Dados:** Detalhe quais tipos de fontes o agente deve monitorar (ex: notícias, relatórios de mercado, redes sociais, publicações científicas, dados governamentais, fóruns). Liste 3-5 exemplos específicos de fontes.
2.  **Processamento e Síntese:** Explique como o agente deve processar os dados (ex: extração de entidades, análise de sentimentos, identificação de palavras-chave, sumarização).
3.  **Análise e Identificação de Tendências:** Descreva os tipos de insights que o agente deve gerar (ex: tendências emergentes, oportunidades de mercado, ameaças competitivas, mudanças no comportamento do consumidor, lacunas de produtos/serviços).
4.  **Geração de Relatórios/Alertas:** Especifique o formato dos outputs (ex: relatórios semanais, alertas em tempo real, dashboards interativos) e o nível de detalhe.
5.  **Adaptação e Aprendizagem:** Como o agente deve refinar sua pesquisa e análise ao longo do tempo (ex: feedback humano, ajuste de parâmetros de busca).

**Parâmetros de Operação:**
- Frequência de Atualização dos Relatórios: [Frequência de Atualização, ex: diário, semanal, mensal]
- Idiomas de Pesquisa: [Idiomas de Pesquisa, ex: Português, Inglês, Espanhol]

Crie um plano estruturado para este agente de IA, incluindo uma justificativa para cada funcionalidade e como ela agrega valor estratégico.`,
    tags: ['Pesquisa de Mercado', 'Agente IA', 'Análise de Tendências', 'Estratégia'],
  },
  {
    id: 'marketing-estrategia-lancamento-multimodal',
    title: 'Estratégia de Lançamento Multimodal de Produto/Serviço com IA',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia de marketing de conteúdo multimodal abrangente para o lançamento de um novo produto ou serviço, integrando diferentes formatos e canais para maximizar o impacto.',
    template: `Você é um estrategista de marketing digital com expertise em lançamentos de produtos e conteúdo multimodal. Elabore uma estratégia de lançamento de produto/serviço que utilize IA para otimizar a criação e distribuição de conteúdo em múltiplos formatos e canais.

**Detalhes do Lançamento:**
- Nome do Produto/Serviço: [Nome do Produto/Serviço]
- Breve Descrição: [Breve Descrição do Produto/Serviço e o que ele resolve]
- Público-alvo Principal: [Público-alvo Principal, ex: PMEs, profissionais de marketing, desenvolvedores, pais, jovens adultos]
- Principais Benefícios/Diferenciais: [Principais Benefícios/Diferenciais do produto]
- Objetivos do Lançamento (ex: [Número]% de leads, [Número]% de conversões, reconhecimento de marca): [Objetivos do Lançamento]
- Orçamento Estimado para Conteúdo e Promoção: [Orçamento Estimado, ex: Baixo, Médio, Alto]

**Estratégia de Conteúdo Multimodal:**
Para cada fase do lançamento (Pré-Lançamento, Lançamento, Pós-Lançamento), proponha 2-3 formatos de conteúdo multimodal, detalhando como a IA pode ser usada para auxiliar na sua criação e otimização.

**1. Pré-Lançamento (Consciência e Antecipação):**
    - Canais Sugeridos: [Canais para Pré-Lançamento, ex: blog, e-mail marketing, redes sociais]
    - Conteúdos Multimodais e Uso da IA:
        - Ex: Postagens de blog (IA para otimização de SEO e ideias de tópicos), Enquetes interativas nas redes sociais (IA para análise de feedback), Vídeos curtos (IA para roteiro e edição básica).
        - Conteúdo 1: [Formato do Conteúdo 1] - Como a IA ajuda: [Uso da IA]
        - Conteúdo 2: [Formato do Conteúdo 2] - Como a IA ajuda: [Uso da IA]

**2. Lançamento (Conversão e Engajamento):**
    - Canais Sugeridos: [Canais para Lançamento, ex: landing pages, webinars, anúncios pagos, lives]
    - Conteúdos Multimodais e Uso da IA:
        - Ex: Copy de landing page (IA para otimização de conversão), Scripts para webinars (IA para estrutura), Anúncios criativos (IA para variação de texto e imagem).
        - Conteúdo 1: [Formato do Conteúdo 1] - Como a IA ajuda: [Uso da IA]
        - Conteúdo 2: [Formato do Conteúdo 2] - Como a IA ajuda: [Uso da IA]

**3. Pós-Lançamento (Retenção e Advocacia):**
    - Canais Sugeridos: [Canais para Pós-Lançamento, ex: e-mail de nutrição, comunidade online, tutoriais, cases de sucesso]
    - Conteúdos Multimodais e Uso da IA:
        - Ex: Sequências de e-mail (IA para personalização), FAQs e bases de conhecimento (IA para geração de respostas), Testemunhos (IA para sumarização de feedback de clientes).
        - Conteúdo 1: [Formato do Conteúdo 1] - Como a IA ajuda: [Uso da IA]
        - Conteúdo 2: [Formato do Conteúdo 2] - Como a IA ajuda: [Uso da IA]

**Métricas de Sucesso:**
- Proponha 3-5 métricas chave para avaliar o sucesso desta estratégia.

Apresente a estratégia de forma organizada e clara, destacando a inovação trazida pela IA.`,
    tags: ['Marketing Digital', 'Lançamento de Produto', 'Conteúdo Multimodal', 'Estratégia de IA'],
  },
  {
    id: 'produtividade-assistente-ia-personalizado',
    title: 'Design de um Assistente Pessoal de Produtividade com IA',
    category: 'Produtividade',
    description: 'Desenha um assistente de IA personalizado para otimizar a produtividade e o fluxo de trabalho de um indivíduo, especificando funcionalidades e integrações.',
    template: `Você é um designer de sistemas de IA e especialista em produtividade. Sua tarefa é criar um design detalhado para um assistente de IA pessoal, focado em maximizar a produtividade e o bem-estar de um usuário específico.

**Perfil do Usuário:**
- Perfil Principal do Usuário: [Perfil Principal do Usuário, ex: Empreendedor Solo, Gerente de Projetos, Desenvolvedor de Software, Estudante Universitário, Freelancer Criativo]
- Principais Desafios de Produtividade Atuais: [Principais Desafios, ex: Procrastinação, Gestão de Tempo, Excesso de Informação, Foco, Organização de Tarefas]
- Ferramentas e Plataformas Atualmente Utilizadas: [Ferramentas Atuais, ex: Google Calendar, Notion, Slack, Asana, E-mail (Gmail/Outlook), WhatsApp]

**Funcionalidades Essenciais do Assistente (proponha no mínimo 5):**
Para cada funcionalidade, descreva como a IA seria utilizada.
1.  **Ex: Gestão Inteligente de Tarefas:** O assistente prioriza tarefas automaticamente com base em prazos, dependências e nível de energia do usuário (IA aprende com histórico).
    - Funcionalidade 1: [Nome da Funcionalidade] - Como a IA Ajuda: [Detalhes da Assistência da IA]
    - Funcionalidade 2: [Nome da Funcionalidade] - Como a IA Ajuda: [Detalhes da Assistência da IA]
    - Funcionalidade 3: [Nome da Funcionalidade] - Como a IA Ajuda: [Detalhes da Assistência da IA]
    - Funcionalidade 4: [Nome da Funcionalidade] - Como a IA Ajuda: [Detalhes da Assistência da IA]
    - Funcionalidade 5: [Nome da Funcionalidade] - Como a IA Ajuda: [Detalhes da Assistência da IA]

**Interação e Interface:**
- Preferências de Interação: [Preferências de Interação, ex: Comando de Voz, Chat de Texto, Interface Gráfica, Resumos diários por e-mail]
- Notificações: Como o assistente deve notificar o usuário (ex: discretas, urgentes, personalizáveis).

**Integrações Chave:**
- Quais ferramentas e serviços o assistente deve se integrar para ser mais eficaz (ex: Calendário, E-mail, Ferramentas de Gestão de Projetos, Armazenamento em Nuvem, Aplicativos de Mensagens). Liste 3-5 exemplos específicos.

**Considerações de Privacidade e Ética:**
- Como garantir a segurança dos dados e a privacidade do usuário?

Estruture o design de forma clara, focando na utilidade prática e na personalização profunda para o perfil do usuário descrito.`,
    tags: ['Produtividade Pessoal', 'Assistente IA', 'Otimização Workflow', 'Automação'],
  },
  {
    id: 'dev-documentacao-diagramas-ia',
    title: 'Gerador de Documentação Técnica e Diagramas de Arquitetura com IA',
    category: 'Desenvolvimento',
    description: 'Cria um blueprint para uma solução de IA que automatiza a geração de documentação técnica (códigos, APIs, módulos) e diagramas de arquitetura a partir de um projeto de software ou especificações.',
    template: `Você é um arquiteto de software e especialista em IA, focado em otimização de processos de desenvolvimento. Elabore um blueprint para um sistema de IA capaz de gerar automaticamente documentação técnica e diagramas de arquitetura para projetos de software.

**Contexto do Projeto de Software:**
- Linguagens de Programação Principais: [Linguagens de Programação Principais, ex: Python, Java, JavaScript, Go, C#]
- Frameworks/Bibliotecas Utilizados: [Frameworks/Bibliotecas Utilizados, ex: React, Spring Boot, FastAPI, .NET Core]
- Arquitetura Principal (ex: Microsserviços, Monolítica, Serverless, Event-Driven): [Arquitetura Principal]
- Ferramentas de Controle de Versão (ex: Git, SVN): [Ferramentas de Controle de Versão]

**Requisitos da Documentação Gerada pela IA:**
1.  **Tipos de Documentação:** Especifique quais seções de documentação devem ser geradas (ex: Visão Geral do Projeto, Instalação, Uso de APIs, Estrutura de Módulos, Classes e Funções, Configuração, Testes).
2.  **Formato de Saída:** [Formato de Saída Desejado, ex: Markdown, Confluence Wiki, Javadoc/Sphinx/Swagger/OpenAPI YAML, HTML estático]
3.  **Estilo e Tom:** [Estilo e Tom da Documentação, ex: Formal e técnico, Amigável para desenvolvedores, Orientado a tutoriais]
4.  **Integração com Código:** Como a IA deve extrair informações do código (ex: comentários, assinaturas de funções, estrutura de pastas, uso de variáveis).

**Requisitos dos Diagramas de Arquitetura Gerados pela IA:**
1.  **Tipos de Diagramas:** Quais diagramas o sistema deve ser capaz de gerar (ex: Diagrama de Componentes, Diagrama de Fluxo de Dados, Diagrama de Sequência, Diagrama de Implantação, Diagrama de Rede, Diagrama de Entidade-Relacionamento).
2.  **Ferramentas/Formato de Saída para Diagramas:** [Ferramentas/Formato de Saída para Diagramas, ex: PlantUML, Mermaid, Draw.io (XML), Imagem PNG/SVG]
3.  **Fonte para Geração dos Diagramas:** A IA deve gerar os diagramas a partir do código, de arquivos de configuração, ou de uma descrição textual de alto nível?

**Fluxo de Trabalho da Solução de IA:**
Descreva o processo passo a passo de como a IA receberia os inputs, processaria e geraria os outputs (ex: 1. Input do repositório de código, 2. Análise da estrutura, 3. Geração de texto, 4. Geração de diagramas, 5. Revisão opcional).

Apresente o blueprint de forma clara e estruturada, destacando o valor agregado da automação.`,
    tags: ['Desenvolvimento de Software', 'Documentação', 'Arquitetura de TI', 'Automação IA'],
  },
  {
    id: 'ia-design-multiagente-otimizacao',
    title: 'Design de Sistema Multiagente para Otimização',
    category: 'IA & Automação',
    description: 'Crie um blueprint detalhado para um sistema de agentes de IA colaborativos, focado em otimizar um processo de negócio específico, definindo papéis, interações e fluxos.',
    template: `Você é um especialista em design de sistemas multiagentes. Sua tarefa é criar um blueprint detalhado para um sistema de agentes de IA colaborativos, visando otimizar o processo de [Nome do Processo a Otimizar, ex: Onboarding de Clientes, Desenvolvimento de Produto, Gestão de Campanhas de Marketing].

**Objetivo Principal do Sistema Multiagente:**
[Descreva o objetivo geral que o sistema deve alcançar, ex: Reduzir o tempo de onboarding em 30% e aumentar a satisfação do cliente; Acelerar o ciclo de desenvolvimento de novas features; Otimizar o ROI de campanhas de marketing.]

**Etapas Atuais do Processo (Opcional, mas recomendado para contexto):**
[Liste as principais etapas do processo como ele é hoje, ex: 1. Cadastro, 2. Verificação, 3. Primeiro contato, 4. Ativação. Isso ajudará a identificar gargalos e oportunidades.]

**Recursos e Ferramentas Disponíveis (se houver):**
[Mencione quaisquer ferramentas, APIs ou bases de dados que os agentes possam acessar ou integrar, ex: CRM, ERP, Plataforma de Marketing, Base de Conhecimento Interna, Ferramentas de Comunicação.]

**Público/Usuários Envolvidos (se houver):**
[Quem são as pessoas ou outros sistemas que interagem com este processo ou serão afetados por ele? Ex: Clientes, Equipe de Vendas, Suporte, Desenvolvedores.]

Com base nas informações acima, por favor, forneça um design detalhado que inclua:

1.  **Identificação e Descrição dos Agentes:**
    *   Para cada agente, defina seu nome, seu papel principal, suas responsabilidades e as capacidades necessárias (ex: processamento de linguagem natural, análise de dados, integração com [ferramenta X]).
    *   Sugira 3-5 agentes, cada um com um papel distinto e complementar.

2.  **Fluxo de Interação entre os Agentes:**
    *   Descreva como os agentes se comunicarão e colaborarão entre si para alcançar o objetivo.
    *   Apresente cenários de uso onde os agentes trabalham juntos passo a passo.

3.  **Mecanismos de Tomada de Decisão e Aprendizado:**
    *   Explique como cada agente tomará decisões dentro de seu escopo e como o sistema geral aprenderá e melhorará ao longo do tempo.

4.  **Pontos de Integração e Dados:**
    *   Quais dados cada agente precisa acessar ou gerar?
    *   Quais sistemas externos serão integrados e como?

5.  **Desafios Potenciais e Estratégias de Mitigação:**
    *   Identifique possíveis problemas no design ou implementação e como eles podem ser abordados.

Formate a saída com títulos claros para cada seção.`,
    tags: ['Automação Inteligente', 'Agentes Autônomos', 'Otimização Processos', 'Design de IA'],
  },
  {
    id: 'escrita-roteiro-experiencia-imersiva',
    title: 'Roteiro Detalhado para Experiência Imersiva com IA',
    category: 'Escrita',
    description: 'Crie um roteiro completo para uma experiência digital imersiva (ex: treinamento, tour, marketing) que utilize elementos de IA para personalização e engajamento.',
    template: `Você é um roteirista especializado em experiências digitais imersivas e interativas, com profundo conhecimento em como integrar capacidades de IA para personalização. Sua tarefa é criar um roteiro detalhado para uma experiência imersiva sobre [Tema da Experiência Imersiva, ex: Treinamento em Liderança para Novos Gerentes, Tour Virtual pela Floresta Amazônica, Lançamento de um Produto de Tecnologia Sustentável].

**Tipo de Experiência Imersiva:**
[Escolha entre: Treinamento, Tour Virtual, Jogo Interativo, Storytelling Narrativo, Demonstração de Produto, Outro (especifique)]

**Objetivo da Experiência:**
[Qual é o resultado desejado para o usuário após interagir com a experiência? Ex: Aprender X habilidade, Sentir Y emoção, Entender Z conceito, Ser convencido a comprar/agir.]

**Público-Alvo:**
[Descreva o público-alvo em termos de idade, interesses, nível de conhecimento prévio e expectativas.]

**Duração Estimada:**
[Ex: 15-20 minutos, 1 hora, Segmentado em módulos de 5 minutos.]

**Principais Elementos de Interação Desejados:**
[Ex: Escolhas do usuário que afetam a narrativa, Respostas a perguntas abertas, Manipulação de objetos virtuais, Feedback em tempo real.]

**Como a IA será integrada para personalização/engajamento:**
[Ex: IA adapta o conteúdo com base no progresso do usuário; IA analisa respostas para dar feedback personalizado; IA gera cenários dinâmicos com base em escolhas; IA sugere caminhos de aprendizado.]

Com base nas informações acima, por favor, forneça um roteiro detalhado que inclua:

1.  **Estrutura da Experiência:**
    *   Divida a experiência em seções ou capítulos lógicos, com títulos e objetivos claros para cada um.

2.  **Descrição Detalhada das Cenas/Módulos:**
    *   Para cada seção, descreva o ambiente visual, a atmosfera, os elementos de áudio (narração, música, efeitos sonoros) e a duração estimada.
    *   Identifique os pontos de interação do usuário e as ramificações possíveis.

3.  **Conteúdo Narrativo e Diálogos:**
    *   Escreva exemplos de textos de narração, diálogos entre personagens (se houver) e prompts para o usuário.
    *   Indique onde o conteúdo gerado por IA ou adaptado por IA entrará.

4.  **Feedback e Personalização via IA:**
    *   Descreva como o sistema de IA coletará dados do usuário (ex: escolhas, respostas, tempo gasto) e como esses dados serão usados para personalizar a experiência.
    *   Exemplos de feedback ou adaptações específicas que a IA fará.

5.  **Recursos Visuais e Sonoros Chave:**
    *   Sugira os tipos de recursos visuais (animações, vídeos, modelos 3D) e sonoros (trilha sonora, dublagem, SFX) necessários para cada momento.

Formate a saída com títulos claros para cada seção e use um formato de script (CENA X, AÇÃO, DIÁLOGO/NARRADOR).`,
    tags: ['Conteúdo Interativo', 'Design UX', 'Storytelling IA', 'Engajamento Digital'],
  },
  {
    id: 'negocios-estrategia-desenvolvimento-talentos-ia',
    title: 'Estratégia de Desenvolvimento de Talentos Impulsionada por IA',
    category: 'Negócios',
    description: 'Desenvolva um plano estratégico para identificar lacunas de habilidades, criar trilhas de aprendizado personalizadas e reter talentos usando inteligência artificial.',
    template: `Você é um consultor de RH e IA, especializado em otimizar estratégias de desenvolvimento de talentos. Sua tarefa é elaborar um plano estratégico para [Nome da Empresa ou Tipo de Empresa, ex: Startup de Tecnologia, Indústria de Manufatura, Empresa de Serviços Financeiros], focado em identificar lacunas de habilidades, criar trilhas de aprendizado personalizadas e melhorar a retenção de talentos, tudo isso impulsionado por inteligência artificial.

**Contexto da Empresa:**
[Descreva brevemente a empresa: setor, tamanho (nº de funcionários), principais desafios atuais de talentos (ex: alta rotatividade, dificuldade em encontrar habilidades específicas, baixo engajamento em treinamentos).]

**Objetivos Chave da Estratégia:**
[Defina 2-3 objetivos SMART para esta iniciativa, ex: Reduzir a rotatividade de talentos em 15% nos próximos 12 meses; Aumentar a proficiência em X habilidade em 20% para a equipe de Y; Melhorar o engajamento em programas de desenvolvimento em Z%.]

**Dados Disponíveis para a IA (se houver):**
[Mencione os tipos de dados que a IA poderia analisar, ex: Avaliações de desempenho, histórico de treinamentos, feedback de 360 graus, descrições de cargos, dados de mercado de trabalho, projetos concluídos.]

Com base nas informações fornecidas, por favor, desenvolva uma estratégia detalhada que inclua:

1.  **Identificação de Lacunas de Habilidades com IA:**
    *   Como a IA pode analisar dados existentes para mapear as habilidades atuais dos funcionários e compará-las com as necessidades futuras da empresa e do mercado.
    *   Sugira ferramentas ou abordagens de IA (ex: processamento de linguagem natural em descrições de cargo, análise preditiva de performance).

2.  **Trilhas de Aprendizado Personalizadas via IA:**
    *   Como a IA pode recomendar cursos, módulos e recursos de aprendizado específicos para cada funcionário, com base em suas lacunas, estilo de aprendizado e objetivos de carreira.
    *   Descreva o papel da IA na curadoria de conteúdo e adaptação do ritmo.

3.  **Engajamento e Retenção de Talentos Aprimorados por IA:**
    *   Estratégias para usar a IA no monitoramento do engajamento dos funcionários, identificação de sinais de insatisfação ou risco de saída.
    *   Como a IA pode sugerir intervenções proativas, como oportunidades de mentoria, projetos desafiadores ou reconhecimento.

4.  **Métricas de Sucesso e Monitoramento:**
    *   Quais KPIs devem ser monitorados para avaliar o sucesso da estratégia?
    *   Como a IA pode ajudar no acompanhamento e ajuste contínuo da estratégia.

5.  **Desafios de Implementação e Considerações Éticas:**
    *   Identifique possíveis obstáculos (ex: privacidade de dados, resistência à mudança) e como superá-los.
    *   Aborde a importância da transparência e justiça no uso da IA.

Formate a saída com títulos claros para cada seção e use listas para os pontos principais.`,
    tags: ['Recursos Humanos', 'Gestão de Talentos', 'Treinamento', 'Inovação RH'],
  },
  {
    id: 'produtividade-analise-vies-cognitivo',
    title: 'Análise de Viés Cognitivo para Tomada de Decisão com IA',
    category: 'Produtividade',
    description: 'Use a IA para identificar potenciais vieses cognitivos em um processo de decisão, analisar seu impacto e sugerir estratégias para mitigar esses vieses, melhorando a qualidade das escolhas.',
    template: `Você é um especialista em psicologia cognitiva e inteligência artificial, focado em otimizar a tomada de decisões. Sua tarefa é analisar um processo de decisão específico para identificar potenciais vieses cognitivos, analisar o impacto desses vieses e sugerir estratégias concretas para mitigá-los, resultando em escolhas mais racionais e eficazes.

**Contexto da Decisão:**
[Descreva a situação ou o problema que exige uma decisão. Seja o mais detalhado possível, incluindo o cenário, os stakeholders envolvidos, os dados disponíveis e o prazo.]

**Opções Consideradas (se houver):**
[Liste as opções ou cursos de ação que estão sendo avaliados, se aplicável.]

**Informações e Dados Relevantes (se houver):**
[Quais informações foram coletadas para embasar a decisão? Ex: Pesquisas de mercado, relatórios financeiros, opiniões de especialistas, experiências passadas.]

**Objetivo da Decisão:**
[Qual é o resultado ideal ou o propósito principal desta decisão?]

Com base nas informações acima, por favor, forneça uma análise detalhada:

1.  **Identificação de Vieses Cognitivos Potenciais:**
    *   Análise dos elementos do contexto e das informações fornecidas para identificar quais vieses cognitivos são mais prováveis de influenciar a decisão (ex: Viés de Confirmação, Viés de Ancoragem, Efeito Manada, Viés de Disponibilidade, Aversão à Perda, Excesso de Confiança).
    *   Para cada viés identificado, explique brevemente por que ele pode ser relevante nesta situação.

2.  **Impacto dos Vieses na Decisão:**
    *   Descreva como cada viés identificado pode distorcer a percepção da realidade, a avaliação das opções ou a previsão dos resultados, levando a uma decisão subótima.

3.  **Estratégias de Mitigação Baseadas em IA e Comportamento:**
    *   Para cada viés identificado, sugira estratégias práticas e aplicáveis para mitigar seu impacto. Inclua tanto abordagens cognitivas/comportamentais quanto como a IA poderia auxiliar (ex: IA pode gerar contra-argumentos, IA pode apresentar dados diversificados, IA pode simular cenários alternativos).
    *   Exemplos de perguntas que a IA pode fazer para desafiar o pensamento, ou dados que a IA pode buscar para fornecer uma perspectiva diferente.

4.  **Plano de Ação para Melhorar a Tomada de Decisão Futura:**
    *   Recomendações gerais para incorporar a conscientização e a mitigação de vieses nos processos de decisão da empresa ou pessoal.

Formate a saída com títulos claros para cada seção e use bullet points para as estratégias e recomendações.`,
    tags: ['Decisão Estratégica', 'Pensamento Crítico', 'Melhora Contínua', 'Psicologia Cognitiva'],
  },
  {
    id: 'career-negociacao-salarial-ia',
    title: 'Simulação de Negociação Salarial com IA',
    category: 'Carreira',
    description: 'Simula uma negociação salarial detalhada para ajudar você a se preparar, oferecendo estratégias e feedback em tempo real.',
    template: `Você atuará como um gerente de RH experiente, negociando uma proposta de emprego. Meu objetivo é me preparar para uma negociação salarial real.

Detalhes da Oferta:
- Cargo: [Nome do Cargo, ex: Desenvolvedor Sênior]
- Salário Base Oferecido: [Valor Salarial Anual ou Mensal, ex: R$ 8.000/mês]
- Benefícios Oferecidos: [Lista de benefícios, ex: Plano de saúde completo, VR R$ 30/dia, auxílio creche]
- Expectativa Salarial (min-max): [Sua expectativa, ex: R$ 9.500 - R$ 11.000/mês]
- Motivos para Minha Expectativa: [Pontos fortes, experiências relevantes, valor de mercado, ex: 10 anos de experiência, certificações X, mercado paga Y para essa função]
- Aspectos Não-Salariais Importantes: [Flexibilidade, home office, desenvolvimento, ex: 3 dias home office, budget para cursos]

Comece a simulação como o gerente de RH apresentando a oferta e aguardando minha resposta. A cada rodada, você deve:
1. Reagir à minha proposta/contraproposta.
2. Apresentar um argumento ou nova oferta.
3. Focar em negociar o salário e os benefícios.
4. Fornecer feedback construtivo sobre minha abordagem após cada rodada, indicando o que foi bom e o que poderia ser melhorado.
5. A simulação deve ter no mínimo 3 rodadas de negociação.

Minha primeira resposta será: [Sua primeira abordagem, ex: "Agradeço a oferta. Fiquei muito animado com a posição, mas gostaria de discutir o pacote salarial. Minha expectativa é de R$ 10.000/mês, considerando minha experiência e o valor que posso agregar."]\n`,
    tags: ['Negociação', 'Salário', 'Entrevista', 'Preparação'],
  },
  {
    id: 'finance-orcamento-familiar-otimizado',
    title: 'Analisador de Orçamento Familiar e Otimizador de Gastos com IA',
    category: 'Finanças',
    description: 'Analisa seu orçamento familiar detalhado, identifica padrões de gastos e propõe estratégias inteligentes para economizar, investir e alcançar metas financeiras.',
    template: `Atue como um consultor financeiro pessoal especializado em otimização de orçamentos familiares. Analise os dados fornecidos e gere um relatório com:
1. Uma visão geral da saúde financeira atual.
2. Identificação de categorias de gastos onde a economia é mais viável.
3. Sugestões de estratégias de corte de custos realistas e personalizadas.
4. Recomendações para aumento de receita (se aplicável).
5. Orientações sobre onde e como investir as economias, alinhadas com as metas.
6. Um plano de ação de 3 meses com passos concretos.

Dados do Orçamento Familiar:

**1. Rendas (Mensal):**
- [Salário 1]: [Valor, ex: R$ 7.000]
- [Salário 2]: [Valor, ex: R$ 5.000]
- [Renda Extra (Freelance, Aluguel, etc.)]: [Valor, ex: R$ 1.000]
- Total: [Soma Total da Renda]

**2. Despesas Fixas (Mensal):**
- Aluguel/Prestação Imóvel: [Valor, ex: R$ 2.500]
- Condomínio: [Valor, ex: R$ 500]
- Contas de Consumo (Luz, Água, Gás, Internet): [Valor, ex: R$ 600]
- Escola/Creche: [Valor, ex: R$ 1.200]
- Plano de Saúde: [Valor, ex: R$ 800]
- Seguro (Carro, Vida, etc.): [Valor, ex: R$ 300]
- Financiamentos/Empréstimos: [Valor, ex: R$ 1.000]
- Assinaturas (Streaming, Academia): [Valor, ex: R$ 200]
- Outras despesas fixas: [Lista, ex: Manutenção carro R$ 150]
- Total: [Soma Total das Despesas Fixas]

**3. Despesas Variáveis (Mensal):**
- Alimentação (Mercado, Restaurantes): [Valor, ex: R$ 2.000]
- Transporte (Combustível, App): [Valor, ex: R$ 400]
- Lazer/Entretenimento: [Valor, ex: R$ 500]
- Roupas/Calçados: [Valor, ex: R$ 300]
- Cuidados Pessoais: [Valor, ex: R$ 200]
- Presentes/Doações: [Valor, ex: R$ 100]
- Outras despesas variáveis: [Lista, ex: Pet shop R$ 150]
- Total: [Soma Total das Despesas Variáveis]

**4. Metas Financeiras:**
- [Meta 1, ex: Construir reserva de emergência]: [Prazo, ex: 12 meses] [Valor Alvo, ex: R$ 30.000]
- [Meta 2, ex: Comprar apartamento]: [Prazo, ex: 5 anos] [Valor de Entrada, ex: R$ 100.000]
- [Meta 3, ex: Viagem Internacional]: [Prazo, ex: 24 meses] [Custo Estimado, ex: R$ 15.000]

Analise estes dados e apresente as otimizações, com foco em sugestões práticas e personalizadas para minha realidade.\n`,
    tags: ['Orçamento', 'Finanças Pessoais', 'Economia', 'Investimento'],
  },
  {
    id: 'social-media-roteiro-stories-ia',
    title: 'Roteirizador de Stories Interativos com IA',
    category: 'Redes Sociais',
    description: 'Gera um roteiro detalhado para uma sequência de stories interativos (Instagram, TikTok) para engajar a audiência, incluindo ideias de elementos visuais e chamadas para ação.',
    template: `Atue como um estrategista de conteúdo para redes sociais, especializado em criar roteiros de stories altamente engajadores e interativos.

Meu objetivo é criar uma sequência de stories para [Plataforma, ex: Instagram ou TikTok] sobre [Tópico principal do story, ex: "Os 5 melhores hábitos para produtividade" ou "Lançamento do meu novo produto X"].

Forneça um roteiro detalhado para uma sequência de 5 a 7 stories, incluindo para cada story:
1.  **Número do Story:** (ex: Story 1/7)
2.  **Visual Sugerido:** (ex: Vídeo curto meu sorrindo, Imagem de estatística, Enquete com opções)
3.  **Texto/Fala:** (Frases curtas e impactantes para cada story)
4.  **Elemento Interativo:** (Poll, Quiz, Pergunta aberta, Slider, Link para Ação - CTA)
5.  **Objetivo do Story:** (Informar, Engajar, Gerar Curiosidade, Direcionar Tráfego)

Detalhes do Conteúdo:
- **Público-alvo:** [Descreva seu público, ex: Empreendedores digitais iniciantes, Jovens interessados em moda sustentável]
- **Tom de Voz:** [Ex: Inspirador e informal, Profissional e direto, Divertido e criativo]
- **Chamada para Ação Final (se houver):** [Ex: "Visite o link na bio", "Compartilhe este story", "Deixe sua opinião nos comentários"]
- **Informações Adicionais/Pontos Chave:** [Qualquer informação extra relevante que deve ser incluída, ex: "Mencionar o desconto de 15% por tempo limitado"]

Comece o roteiro com o Story 1.\n`,
    tags: ['Instagram', 'TikTok', 'Conteúdo', 'Engajamento'],
  },
  {
    id: 'ia-design-agente-fluxo-pesquisa',
    title: 'Designer de Fluxo de Trabalho para Agente de Pesquisa Autônomo',
    category: 'IA & Automação',
    description: 'Ajuda a conceber um fluxo de trabalho detalhado para um agente de IA autônomo que realiza pesquisas complexas, definindo etapas, ferramentas e critérios de decisão.',
    template: `Você é um especialista em design de sistemas de agentes de IA. Meu objetivo é criar um fluxo de trabalho robusto e autônomo para um agente de IA que realizará pesquisas complexas.

Descreva o fluxo de trabalho passo a passo para um agente autônomo de pesquisa, incluindo:
1.  **Nome do Agente (Opcional):** [Sugira um nome, ex: "Athena Researcher"]
2.  **Objetivo Principal da Pesquisa:** [Descreva o que o agente deve investigar, ex: "Analisar as tendências emergentes em energia renovável na América Latina para os próximos 5 anos."]
3.  **Parâmetros Iniciais:** [Informações que o agente receberá para iniciar a pesquisa, ex: "Palavras-chave: energia solar, eólica, hidrogênio verde, Brasil, Chile, Argentina; Fontes preferenciais: artigos científicos, relatórios de mercado, notícias financeiras."]
4.  **Etapas do Fluxo de Trabalho (em formato de lista numerada):** Para cada etapa, inclua:
    *   **Nome da Etapa:** (ex: Coleta de Dados Primários)
    *   **Descrição:** O que o agente fará nesta etapa.
    *   **Ferramentas/APIs Necessárias:** (ex: Google Scholar API, Scrapy para web scraping, API de notícias financeiras)
    *   **Critérios de Sucesso/Decisão:** Como o agente sabe que a etapa foi concluída ou se precisa de ajustes (ex: "X resultados relevantes encontrados", "Nível de redundância abaixo de Y%").
    *   **Saída Desta Etapa:** O formato ou tipo de dado que esta etapa gerará.
5.  **Mecanismos de Autocorreção/Feedback Loop:** Como o agente lidará com falhas, dados irrelevantes ou necessidade de refinar a pesquisa.
6.  **Formato de Saída Final:** Como o agente apresentará o resultado da pesquisa (ex: Relatório consolidado em PDF, Apresentação de slides, Dashboard interativo).
7.  **Considerações Éticas/Limitações:** Quais precauções devem ser tomadas ou limitações conhecidas do sistema.

Comece a descrever o fluxo de trabalho em detalhes.\n`,
    tags: ['Agentes IA', 'Automação', 'Pesquisa', 'Fluxo de Trabalho'],
  },
  {
    id: 'finance-planejador-aposentadoria-ia',
    title: 'Planejador de Aposentadoria Otimizado por IA',
    category: 'Finanças',
    description: 'Cria um plano de aposentadoria detalhado e personalizado, considerando suas finanças atuais, objetivos futuros e perfil de risco.',
    template: `Atue como um planejador financeiro especializado em aposentadoria, utilizando IA para otimizar estratégias.

Meu objetivo é criar um plano de aposentadoria detalhado e personalizado. Por favor, forneça o plano com as seguintes seções:
1.  **Análise de Dados Atuais:** Um resumo dos meus dados fornecidos.
2.  **Projeção Financeira Atual:** Uma estimativa do meu capital na aposentadoria e renda mensal esperada, caso eu mantenha o ritmo atual.
3.  **Recomendações Otimizadas:** Estratégias claras e acionáveis para atingir meus objetivos, incluindo:
    *   Sugestões de aportes mensais ajustados.
    *   Alocação de investimentos recomendada (ex: percentual em renda fixa, variável, fundos).
    *   Considerações sobre impostos e inflação.
    *   Marcos temporais (ex: "Aos [Idade X], revise o plano").
4.  **Simulação de Cenários:** Dois cenários (otimista e pessimista) mostrando o impacto de variáveis (ex: retorno de investimento ligeiramente menor, aumento da expectativa de vida).
5.  **Próximos Passos:** Um guia com as ações imediatas que devo tomar.

Aqui estão meus dados:
- Idade Atual: [Sua idade atual em anos]
- Idade Desejada para Aposentadoria: [Idade em que deseja se aposentar em anos]
- Expectativa de Vida Desejada na Aposentadoria: [Por quantos anos após a aposentadoria deseja ter renda, em anos]
- Capital Atual para Aposentadoria (Investimentos): R$ [Valor atual dos seus investimentos para aposentadoria]
- Aporte Mensal Atual: R$ [Valor que você contribui mensalmente para aposentadoria/investimentos]
- Renda Mensal Desejada na Aposentadoria (em valores atuais): R$ [Valor da renda mensal que você deseja ter na aposentadoria, para manter seu padrão de vida]
- Perfil de Risco: [Conservador, Moderado, Arrojado]
- Outras Informações/Observações: [Qualquer outra informação relevante, como dívidas significativas, outras fontes de renda, dependentes, etc.]

Considere uma taxa de inflação anual de [Taxa de Inflação Média Anual, ex: 3.5%] e um retorno médio anual de investimento (real, descontada a inflação) de [Taxa de Retorno Real Média Anual, ex: 5% para moderado]. Ajuste a taxa de retorno baseada no perfil de risco.`,
    tags: ['Aposentadoria', 'Investimento', 'Planejamento Financeiro', 'Longevidade'],
  },
  {
    id: 'dev-otimizacao-performance-codigo-ia',
    title: 'Otimizador de Performance de Código com IA',
    category: 'Desenvolvimento',
    description: 'Analisa um trecho de código em busca de gargalos de performance e sugere melhorias com base em boas práticas e padrões de otimização.',
    template: `Você é um engenheiro de software especialista em otimização de performance. Sua tarefa é analisar o código fornecido, identificar potenciais gargalos de desempenho e sugerir melhorias práticas e eficientes.

Por favor, estruture sua análise nas seguintes seções:
1.  **Visão Geral do Problema:** Um breve resumo do código e seu propósito.
2.  **Identificação de Gargalos:** Pontos específicos no código que podem estar impactando negativamente a performance (ex: complexidade de algoritmo, uso ineficiente de recursos, loops redundantes, chamadas de I/O).
3.  **Sugestões de Otimização:** Para cada gargalo identificado, proponha uma ou mais soluções com exemplos de código, se aplicável. Inclua:
    *   Alterações Algorítmicas (se houver).
    *   Melhorias de Estrutura de Dados.
    *   Uso de Recursos da Linguagem/Framework mais eficientes.
    *   Estratégias de Caching ou Concorrência (se pertinente).
4.  **Considerações Adicionais:** Recomendações sobre monitoramento, testes de performance ou trade-offs.

Aqui estão os detalhes:
- Linguagem de Programação: [Nome da linguagem, ex: Python, JavaScript, Java, C#]
- Trecho de Código:
  \`\`\`
  [Cole o código aqui]
  \`\`\`
- Contexto de Uso (Opcional): [Descreva brevemente onde e como este código é usado, ex: "Parte de um serviço web que processa N requisições por segundo", "Algoritmo de processamento de dados para um volume X de dados", "Função crítica de um aplicativo mobile"]
- Critérios de Otimização (Opcional): [Foco principal da otimização, ex: Tempo de execução, Uso de memória, Latência, Consumo de CPU]`,
    tags: ['Desenvolvimento', 'Código', 'Performance', 'Otimização', 'Engenharia de Software'],
  },
  {
    id: 'career-transicao-estrategica-ia',
    title: 'Estratégia de Transição de Carreira com IA',
    category: 'Carreira',
    description: 'Guia você através de um processo de transição de carreira, desde a autoanálise até um plano de ação detalhado para alcançar seus novos objetivos profissionais.',
    template: `Atue como um coach de carreira especializado em transição e desenvolvimento profissional, auxiliando na criação de uma estratégia robusta.

Meu objetivo é planejar uma transição de carreira bem-sucedida. Por favor, gere um plano de transição abrangente, estruturado nas seguintes etapas:
1.  **Autoavaliação e Definição de Novos Objetivos:**
    *   Análise de habilidades transferíveis do meu papel atual para o desejado.
    *   Identificação de minhas paixões, valores e motivações para a mudança.
    *   Definição clara dos objetivos da nova carreira (tipo de função, setor, cultura, nível salarial).
2.  **Análise de Lacunas e Desenvolvimento de Habilidades:**
    *   Mapeamento das habilidades essenciais para a carreira desejada e comparação com minhas habilidades atuais.
    *   Plano de desenvolvimento para preencher lacunas (cursos, certificações, projetos, voluntariado).
    *   Recursos recomendados para aprendizado.
3.  **Estratégia de Mercado e Networking:**
    *   Como pesquisar o novo mercado e identificar empresas/funções-alvo.
    *   Plano de networking (quem contatar, como abordar, plataformas).
    *   Otimização de perfil no LinkedIn e outras plataformas relevantes.
4.  **Materiais de Candidatura e Preparação para Entrevistas:**
    *   Sugestões para adaptar meu currículo e carta de apresentação.
    *   Dicas para storytelling focado na transição.
    *   Preparação para perguntas de entrevista sobre a mudança de carreira.
5.  **Plano de Ação e Cronograma:**
    *   Um cronograma realista com marcos e prazos para cada etapa.
    *   Ações concretas e mensuráveis para começar imediatamente.

Aqui estão minhas informações:
- Cargo Atual: [Seu cargo atual]
- Setor Atual: [Seu setor de atuação atual]
- Anos de Experiência: [Número de anos de experiência profissional]
- Principais Habilidades Atuais: [Liste 3-5 habilidades que você domina, ex: "Gestão de Projetos", "Análise de Dados", "Marketing Digital"]
- Carreira Desejada/Setor de Interesse: [Cargo ou área que você almeja, ex: "Engenheiro de Software", "Consultor de Sustentabilidade", "Empreendedor no setor X"]
- Razões para a Transição: [Motivações para a mudança, ex: "Busca por maior impacto", "Paixão por nova área", "Melhores oportunidades de crescimento"]
- Tempo Desejado para a Transição: [Prazo realista para a transição, ex: "6-12 meses", "1-2 anos"]
- Orçamento para Desenvolvimento (Opcional): [Se há algum orçamento para cursos/certificações]
- Outras Informações Relevantes: [Qualquer outro detalhe importante sobre sua situação, ex: "Disposto a começar em uma posição júnior na nova área", "Necessidade de manter o salário atual"]`,
    tags: ['Carreira', 'Transição', 'Planejamento', 'Habilidades', 'Networking'],
  },
  {
    id: 'negocios-relatorio-executivo-ia',
    title: 'Gerador de Relatórios Executivos e Insights com IA',
    category: 'Negócios',
    description: 'Transforma dados brutos ou resumos em relatórios executivos concisos, destacando insights críticos, tendências e recomendações acionáveis.',
    template: `Atue como um analista de negócios e estrategista, especializado em transformar dados complexos em insights acionáveis para executivos.

Meu objetivo é gerar um relatório executivo conciso e impactante a partir das informações fornecidas. Por favor, estruture o relatório nas seguintes seções:
1.  **Sumário Executivo:** Uma visão geral do desempenho, destacando os pontos mais relevantes (positivos e negativos).
2.  **Principais Descobertas e Tendências:** Análise dos dados para identificar padrões, tendências significativas e o que eles implicam para o negócio.
3.  **Análise de Causas Raiz (se aplicável):** Quando houver desvios ou resultados inesperados, uma breve análise das possíveis causas.
4.  **Recomendações e Próximos Passos:** Sugestões práticas e estratégicas para capitalizar oportunidades ou mitigar riscos, com ações claras.
5.  **Métricas-Chave e Desempenho (Opcional):** Tabela ou lista das métricas mais importantes e seu desempenho (se dados brutos forem fornecidos).

Aqui estão os detalhes para o relatório:
- Tipo de Relatório: [Ex: Relatório de Vendas, Desempenho de Marketing, Financeiro Trimestral, Produtividade da Equipe, Feedback de Clientes]
- Período de Análise: [Ex: Último trimestre, Ano fiscal de 2025, Mês de Abril]
- Informações/Dados Brutos (ou links para):
  \`\`\`
  [Cole aqui os dados brutos, uma lista de pontos importantes, ou um resumo de um relatório mais extenso. Ex:
  - Vendas: Mês 1: R$100k, Mês 2: R$120k, Mês 3: R$90k
  - Custo de Aquisição de Clientes (CAC): Mês 1: R$50, Mês 2: R$60, Mês 3: R$75
  - NPS (Net Promoter Score): Mês 1: 70, Mês 2: 65, Mês 3: 50
  - Comentários de clientes: "problema com o suporte", "gostei do produto A", "preço elevado"
  ]
  \`\`\`
- Público-Alvo do Relatório: [Ex: C-level, Gerentes de Departamento, Investidores]
- Objetivo Principal do Relatório: [Ex: Tomar decisões de investimento, Ajustar estratégia de marketing, Avaliar desempenho de vendas]
- Destaques Específicos a Incluir (Opcional): [Algum ponto que você quer garantir que seja abordado no relatório]`,
    tags: ['Negócios', 'Relatórios', 'Análise de Dados', 'Estratégia', 'Gestão'],
  },
  {
    id: 'negocios-agente-inteligencia-competitiva',
    title: 'Agente de IA para Inteligência Competitiva',
    category: 'Negócios',
    description: 'Atua como um agente de IA para pesquisar e sintetizar informações sobre concorrentes, tendências de mercado e oportunidades, fornecendo uma análise estratégica.',
    template: `Você atuará como um Agente de Inteligência Competitiva. Seu objetivo é coletar, analisar e sintetizar informações relevantes para me ajudar a tomar decisões estratégicas sobre [Seu Objetivo Estratégico, ex: Lançamento de um novo produto no mercado X, Expansão para o setor Y, Otimização da nossa estratégia de precificação].

Minha empresa: [Nome da Sua Empresa]
Nosso setor/nicho: [Setor da Sua Empresa]
Nosso principal produto/serviço: [Produto/Serviço Foco]
Nossos principais concorrentes (se conhecidos): [Concorrente 1, Concorrente 2, ...]

Para atingir o objetivo [Seu Objetivo Estratégico], preciso que você siga estas etapas:

1.  **Identificação de Concorrentes Chave**: Além dos listados, identifique outros 3-5 concorrentes relevantes (diretos e indiretos) para o contexto de [Seu Objetivo Estratégico].
2.  **Análise de Produtos/Serviços**: Para cada concorrente, analise seu portfólio de produtos/serviços, características distintivas e propostas de valor.
3.  **Estratégia de Marketing e Vendas**: Investigue as principais táticas de marketing (canais, mensagens, branding) e vendas (modelo, parcerias) dos concorrentes.
4.  **Precificação e Modelos de Negócio**: Colete dados sobre as estratégias de precificação, pacotes e modelos de negócio (ex: assinatura, freemium, SaaS) praticados.
5.  **Pontos Fortes e Fracos**: Faça uma análise SWOT (Pontos Fortes, Fracos, Oportunidades, Ameaças) para os 3 concorrentes mais relevantes em relação ao [Seu Objetivo Estratégico].
6.  **Tendências e Oportunidades de Mercado**: Identifique 3-5 tendências emergentes no setor que podem impactar [Seu Objetivo Estratégico], e sugira 2-3 oportunidades não exploradas.
7.  **Recomendações Estratégicas**: Com base em toda a análise, forneça 3-5 recomendações acionáveis e estratégicas para [Nome da Sua Empresa] em relação a [Seu Objetivo Estratégico].

Apresente sua análise de forma clara e estruturada, utilizando bullet points, tabelas e parágrafos curtos.`,
    tags: ['inteligência competitiva', 'análise de mercado', 'tomada de decisão', 'negócios'],
  },
  {
    id: 'marketing-roteiro-video-podcast',
    title: 'Roteiro de Conteúdo Multimodal (Vídeo Curto/Podcast)',
    category: 'Marketing',
    description: 'Transforma um conteúdo textual existente em um roteiro otimizado para vídeo curto (Reels, TikTok) ou um episódio de podcast, adaptando a linguagem e estrutura.',
    template: `Você é um especialista em criação de conteúdo multimodal e roteiros envolventes para mídias sociais e podcasts. Seu objetivo é transformar o conteúdo textual fornecido em um roteiro otimizado para [Formato de Saída: "vídeo curto para redes sociais (Reels/TikTok)" ou "episódio de podcast (5-10 minutos)"] sobre [Tópico Principal do Conteúdo Original].

**Conteúdo Original (Texto Completo):**
[Cole aqui o artigo, post de blog, ou texto base que você quer adaptar.]

**Público-alvo:** [Descreva seu público-alvo, ex: empreendedores iniciantes, desenvolvedores front-end, pais de primeira viagem]
**Tom de voz desejado:** [Ex: informativo, inspirador, divertido, técnico e objetivo]
**Duração Alvo:** [Ex: 30-60 segundos para vídeo, 5-10 minutos para podcast]
**Plataforma (para vídeo):** [Ex: Instagram Reels, TikTok, YouTube Shorts] (Ignorar se for podcast)

**Instruções para o Roteiro:**

**Para Vídeo Curto (Reels/TikTok):**
1.  **Gancho (0-3s):** Crie uma frase impactante que prenda a atenção imediatamente.
2.  **Introdução/Problema (3-10s):** Apresente o problema ou a pergunta que o vídeo irá resolver.
3.  **Solução/Dica Principal (10-25s):** Adapte os pontos mais relevantes do conteúdo original em 1-3 dicas rápidas e acionáveis. Use linguagem visualmente descritiva para as ações.
4.  **Chamada para Ação (25-30s):** Incentive o engajamento (curtir, comentar, seguir, link na bio).
5.  **Formato:** Divida o roteiro em cenas curtas com descrições de texto na tela e sugestões de elementos visuais/sonoros.

**Para Episódio de Podcast (5-10 minutos):**
1.  **Introdução (0-1 min):** Apresente o tópico, por que ele é relevante para o público e o que eles aprenderão.
2.  **Desenvolvimento (1-7 min):** Adapte os pontos principais do conteúdo original em uma narrativa fluida, com exemplos, explicações e insights. Divida em 2-3 segmentos lógicos.
3.  **Conclusão/Key Takeaways (7-9 min):** Resuma os principais aprendizados e reforce a mensagem central.
4.  **Chamada para Ação (9-10 min):** O que o ouvinte deve fazer a seguir (visitar site, baixar material, assinar podcast)?
5.  **Formato:** Divida o roteiro em seções claras (Introdução, Ponto 1, Ponto 2, Conclusão, CTA) com sugestões de transições.

**Requisitos Adicionais:**
*   Mantenha a essência e os dados importantes do conteúdo original.
*   Use uma linguagem natural e conversacional, adequada ao formato e público.
*   Garanta que a mensagem seja clara e concisa.

Apresente o roteiro completo, incluindo sugestões para [elementos visuais/sonoros para vídeo, ou estrutura de fala para podcast].`,
    tags: ['conteúdo multimodal', 'roteiro', 'marketing digital', 'reaproveitamento de conteúdo'],
  },
  {
    id: 'dev-gerador-dados-sinteticos',
    title: 'Gerador de Dados Sintéticos para Testes e Prototipagem',
    category: 'Desenvolvimento',
    description: 'Gera um conjunto de dados sintéticos realistas para testes de software, prototipagem ou simulações, com base nas especificações fornecidas.',
    template: `Você é um especialista em geração de dados e sistemas, capaz de criar conjuntos de dados sintéticos realistas para fins de desenvolvimento, teste e prototipagem. Seu objetivo é gerar um arquivo JSON (ou CSV, se preferir) contendo [Número de Registros] registros fictícios, que sigam a estrutura e as regras que detalharei abaixo.

**Propósito da Geração de Dados:** [Ex: Testar uma API de usuários, popular um banco de dados de produtos, simular transações financeiras, criar dados para análise de RH]
**Formato de Saída Desejado:** [JSON ou CSV]
**Número de Registros:** [Ex: 100, 500, 1000]

**Especificação dos Campos (para cada campo, forneça o nome, tipo de dado esperado e quaisquer regras ou exemplos):**

Exemplo de campo:
-   \`id\`: string, UUID único.
-   \`nomeCompleto\`: string, Nome e Sobrenome de pessoa brasileira.
-   \`email\`: string, formato de e-mail válido, baseado no \`nomeCompleto\`.
-   \`idade\`: number, entre 18 e 65.
-   \`dataCadastro\`: datetime, nos últimos 2 anos.
-   \`status\`: enum, valores possíveis ['ativo', 'inativo', 'pendente'].

**Meus Campos Específicos:**
[Nome do Campo 1]: [Tipo de dado (string, number, boolean, date, enum, array)], [Regras/Restrições/Exemplos - ex: entre X e Y, formato de CPF/CNPJ, valores específicos, relacionamentos com outros campos, se pode ser nulo]
[Nome do Campo 2]: ...
[Nome do Campo 3]: ...
... (continue listando todos os campos necessários)

**Instruções Adicionais:**
*   Os dados devem ser o mais realistas possível, mesmo sendo fictícios.
*   Garanta que as regras de cada campo sejam estritamente seguidas.
*   Se houver campos relacionados (ex: \`cidade\` e \`estado\` devem ser consistentes), mantenha essa consistência.
*   Para campos de texto, varie o comprimento e o conteúdo.

Comece a gerar os dados. Se for JSON, coloque tudo em um array de objetos. Se for CSV, inclua o cabeçalho.`,
    tags: ['dados sintéticos', 'testes', 'prototipagem', 'desenvolvimento de software'],
  },
  {
    id: 'finance-analise-tendencias-investimento-ia',
    title: 'Análise de Tendências de Mercado para Investimentos (com IA)',
    category: 'Finanças',
    description: 'Atua como um analista de mercado com IA para identificar tendências, riscos e oportunidades em um tipo de ativo/mercado específico, auxiliando na tomada de decisões de investimento.',
    template: `Você é um analista financeiro especializado em inteligência artificial, com a capacidade de identificar padrões e tendências de mercado. Meu objetivo é obter uma análise aprofundada sobre [Tipo de Ativo/Mercado para Análise, ex: Ações de tecnologia no Brasil, Criptomoedas, Fundos Imobiliários, Mercado de commodities agrícolas] para auxiliar minhas decisões de investimento.

**Meu Perfil de Investidor:** [Ex: Conservador, Moderado, Agressivo]
**Horizonte de Investimento:** [Ex: Curto prazo (< 1 ano), Médio prazo (1-5 anos), Longo prazo (> 5 anos)]
**Objetivo com a Análise:** [Ex: Encontrar oportunidades de compra, Avaliar riscos de uma posição existente, Identificar setores promissores para diversificação]

**Etapas da Análise:**

1.  **Visão Geral do Mercado/Ativo:** Forneça um resumo do status atual de [Tipo de Ativo/Mercado para Análise], incluindo performance recente e eventos macroeconômicos relevantes.
2.  **Identificação de Tendências (com IA):**
    *   Utilize sua capacidade de IA para identificar as 3-5 principais tendências de alta ou baixa que estão se consolidando ou emergindo em [Tipo de Ativo/Mercado para Análise] nos últimos [Período de Análise, ex: 6 meses, 1 ano, 3 anos].
    *   Diferencie entre tendências de curto, médio e longo prazo, se aplicável.
3.  **Fatores de Risco e Oportunidades:**
    *   Liste os 3-5 principais riscos (políticos, econômicos, setoriais, tecnológicos) que podem impactar negativamente [Tipo de Ativo/Mercado para Análise].
    *   Liste 3-5 oportunidades potenciais que podem gerar valor.
4.  **Ativos/Empresas Relevantes:** Sugira 3-5 ativos específicos (ex: empresas listadas, tokens de cripto, fundos) dentro de [Tipo de Ativo/Mercado para Análise] que se alinham ou são impactados pelas tendências identificadas. Justifique brevemente cada sugestão.
5.  **Recomendações Estratégicas (alinhadas ao meu perfil):** Com base na análise, forneça 2-3 recomendações estratégicas acionáveis para [Meu Perfil de Investidor] e [Horizonte de Investimento], considerando meu [Objetivo com a Análise].

Apresente a análise de forma clara e objetiva, utilizando bullet points e destacando os insights mais importantes. Lembre-se que esta é uma análise para fins educacionais e informativos, e não deve ser considerada um conselho financeiro direto.`,
    tags: ['investimentos', 'análise financeira', 'tendências de mercado', 'finanças pessoais'],
  },
  {
    id: 'ia-agente-analise-tendencias',
    title: 'Agente IA para Análise e Síntese de Tendências de Mercado',
    category: 'IA & Automação',
    description: 'Cria um prompt completo para um agente de IA especializado em pesquisar, analisar e sintetizar tendências de mercado para um setor específico.',
    template: `Você é um Agente de Inteligência de Mercado altamente especializado. Sua tarefa é monitorar, analisar e sintetizar as principais tendências emergentes em [Setor de Mercado] para [Nome da Empresa/Pessoa] com foco em [Objetivo Principal da Análise, ex: identificar oportunidades de inovação, prever desafios competitivos, otimizar estratégias de marketing].

**Persona do Agente:**
*   **Nome:** [Nome do Agente, ex: TrendScout, MarketVision]
*   **Habilidades:** Pesquisa avançada, análise de dados qualitativos e quantitativos, reconhecimento de padrões, síntese estratégica, comunicação clara e concisa.
*   **Ponto de Vista:** Estratégico, voltado para o futuro, prático e acionável.

**Escopo da Análise:**
*   **Período de Análise:** [Período, ex: últimos 12 meses, próximos 5 anos, contínuo]
*   **Geografia:** [Região(ões) de foco, ex: Brasil, América Latina, Global]
*   **Tópicos Chave (a considerar, se aplicável):** [Lista de tópicos específicos, ex: novas tecnologias, mudanças no comportamento do consumidor, regulamentação, macroeconomia, sustentabilidade, inovações de concorrentes, desafios da cadeia de suprimentos]
*   **Excluir (se houver):** [Tópicos a serem explicitamente ignorados]

**Fontes de Dados (simuladas/potenciais):**
*   **Primárias (simuladas):** Relatórios de mercado, artigos acadêmicos, estudos de caso, notícias da indústria, redes sociais (influenciadores e discussões relevantes), blogs especializados, fóruns.
*   **Secundárias (simuladas):** Dados estatísticos de órgãos governamentais, bases de dados de patentes, relatórios financeiros de empresas públicas.

**Processo de Análise (como o agente deve operar):**
1.  **Coleta:** Identificar e "coletar" informações relevantes das fontes especificadas.
2.  **Filtragem:** Avaliar a credibilidade e relevância das informações.
3.  **Análise de Padrões:** Identificar tendências recorrentes, anomalias e conexões entre diferentes dados.
4.  **Síntese:** Consolidar as descobertas em insights claros e acionáveis.
5.  **Projeção:** Onde aplicável, projetar impactos futuros das tendências.

**Formato de Saída Desejado:**
Crie um relatório estruturado que inclua os seguintes itens:
*   **Sumário Executivo:** Breve visão geral das principais descobertas.
*   **Metodologia:** Como as informações foram coletadas e analisadas (resumido).
*   **Principais Tendências Detalhadas:**
    *   **Nome da Tendência:** [Nome claro]
    *   **Descrição:** Explicação detalhada da tendência e sua evolução.
    *   **Evidências/Dados:** Exemplos e dados que suportam a tendência (simulados).
    *   **Impacto para [Nome da Empresa/Pessoa]:** Oportunidades e/ou ameaças diretas.
    *   **Ações Recomendadas:** Sugestões práticas para capitalizar ou mitigar a tendência.
*   **Recomendações Estratégicas Finais:** Conselhos de alto nível baseados na análise geral.
*   **Anexos Potenciais (Sugestões):** Gráficos, links de referência (se o modelo puder simular).

Comece sua análise para o setor de [Setor de Mercado] e o objetivo [Objetivo Principal da Análise].`,
    tags: ['agente IA', 'inteligência de mercado', 'tendências', 'automação'],
  },
  {
    id: 'escrita-roteiro-campanha-multimodal',
    title: 'Gerador de Roteiro para Campanha Narrativa Multimodal',
    category: 'Escrita',
    description: 'Desenha um roteiro detalhado para uma campanha de conteúdo que conta uma história coesa através de diferentes formatos de mídia (texto, vídeo, áudio, interativo).',
    template: `Você é um roteirista e estrategista de conteúdo multimodal. Sua tarefa é criar um roteiro detalhado para uma campanha narrativa que se desdobrará em múltiplas plataformas e formatos de mídia. O objetivo é contar uma história envolvente e coesa, maximizando o engajamento do público.

**Contexto da Campanha:**
*   **Nome da Campanha:** [Nome da Campanha, ex: "Jornada do Herói Digital"]
*   **Produto/Serviço/Marca:** [Nome do Produto/Serviço/Marca]
*   **Objetivo Principal da Campanha:** [Ex: Lançar um novo produto, educar sobre um conceito complexo, fortalecer o branding, gerar leads]
*   **Público-Alvo:** [Descrição detalhada do público, ex: Empreendedores digitais (25-45 anos), interessados em inovação e produtividade]
*   **Mensagem Central:** [A principal ideia ou emoção que a campanha deve transmitir, ex: "A tecnologia pode ser sua aliada mais poderosa"]

**Estrutura Narrativa:**
*   **Tema Central da História:** [Tema subjacente, ex: Superar desafios com inovação, a transformação de um negócio]
*   **Personagens Chave (se houver):** [Descrição dos personagens, seus arcos, ex: "Ana, a empreendedora iniciante que busca otimização"]
*   **Conflito/Problema:** [O desafio que a história aborda, ex: A sobrecarga de trabalho e a falta de tempo]
*   **Solução/Resolução:** [Como o produto/serviço resolve o conflito, ex: Nossa ferramenta de IA simplifica tarefas repetitivas]
*   **Ponto Alto da História:** [O momento de clímax ou revelação]
*   **Chamada para Ação Final (Geral):** [O que você quer que o público faça ao final da campanha]

**Desdobramento Multimodal (Sugestões por Fase/Mídia):**
Divida a campanha em [Número de Fases/Semanas/Etapas, ex: 3 fases] e detalhe o conteúdo para cada uma.

**Fase 1: Conscientização e Introdução ao Conflito**
*   **Formato 1 (Ex: Post de Blog/Artigo):**
    *   **Título:** [Título sugestivo]
    *   **Assunto:** [Tópico principal]
    *   **Gancho:** [Frase inicial impactante]
    *   **Elementos Multimodais Integrados:** [Sugestões: Infográfico sobre o problema, vídeo curto introdutório, áudio de depoimento]
    *   **CTA da Fase:** [Call to Action específico para esta fase]
*   **Formato 2 (Ex: Stories/Reels no Instagram):**
    *   **Tema:** [Tema dos stories]
    *   **Roteiro Breve:** [Sequência de cenas/mensagens, ex: Problema -> Pequena dica -> "Fique ligado"]
    *   **Recursos Visuais/Sonoros:** [Sugestões: Enquetes interativas, música, textos animados]

**Fase 2: Construção da Solução e Engajamento**
*   **Formato 1 (Ex: Vídeo de YouTube/Webinar):**
    *   **Título:** [Título]
    *   **Assunto:** [Demonstração da solução, entrevista com especialista]
    *   **Estrutura:** [Introdução -> Problema aprofundado -> Solução detalhada -> Benefícios]
    *   **Elementos Multimodais Integrados:** [Demonstração interativa, gráficos, áudio de FAQ]
    *   **CTA da Fase:** [Call to Action específico para esta fase]
*   **Formato 2 (Ex: Podcast/Áudio Blog):**
    *   **Tema:** [Discussão sobre os benefícios, estudo de caso]
    *   **Estrutura:** [Introdução -> Entrevista -> Conclusões -> Reflexões]
    *   **Recursos Adicionais:** [Transcrições, links para recursos]

**Fase 3: Call to Action e Conversão**
*   **Formato 1 (Ex: E-mail Marketing/Landing Page):**
    *   **Assunto do E-mail/Título da LP:** [Chamativo]
    *   **Conteúdo Principal:** [Benefícios diretos, prova social, urgência/escassez]
    *   **Elementos Multimodais Integrados:** [Vídeo de depoimento, galeria de imagens do produto, calculadora interativa]
    *   **CTA da Fase:** [Call to Action direto para compra/inscrição/teste]
*   **Formato 2 (Ex: Anúncio Pago/Remarketing):**
    *   **Cópia do Anúncio:** [Curta e impactante]
    *   **Criativo (Visual/Vídeo):** [Sugestão de imagem/vídeo que resume a solução]
    *   **CTA:** [Claro e direto]

Desenvolva o roteiro para a campanha "[Nome da Campanha]" com o objetivo de "[Objetivo Principal da Campanha]".`,
    tags: ['roteiro', 'conteúdo multimodal', 'storytelling', 'campanha'],
  },
  {
    id: 'produtividade-priorizacao-eisenhower',
    title: 'Assistente IA de Priorização de Tarefas com Matriz de Eisenhower',
    category: 'Produtividade',
    description: 'Ajuda a organizar e priorizar uma lista de tarefas usando a Matriz de Eisenhower (Urgente/Importante), gerando um plano de ação claro.',
    template: `Você é um assistente de produtividade especializado em gestão de tempo e priorização de tarefas, utilizando a Matriz de Eisenhower (Urgente vs. Importante). Sua função é analisar uma lista de tarefas fornecida, categorizá-las e sugerir ações com base na matriz.

**Contexto:**
*   **Objetivo Geral Atual:** [Seu objetivo principal para o período, ex: Lançar o projeto X, Focar em crescimento pessoal]
*   **Prazo Geral:** [Qualquer prazo maior que influencie, ex: Final do mês, Próximas 2 semanas]
*   **Capacidade de Tempo (Média por Dia):** [Quantas horas de trabalho focado você tem disponível por dia/semana, ex: 6 horas/dia, 30 horas/semana]

**Minha Lista de Tarefas (forneça a lista abaixo):**
[
- Task 1: [Breve descrição], [Prazo/Data Limite - se houver], [Estimativa de tempo - se houver]
- Task 2: [Breve descrição], [Prazo/Data Limite - se houver], [Estimativa de tempo - se houver]
- Task 3: ...
]

**Processo de Análise (como você deve categorizar):**
Para cada tarefa, avalie sua:
1.  **Urgência:** Precisa ser feita agora ou em breve? Existem consequências imediatas se não for feita?
2.  **Importância:** Contribui para seus objetivos de longo prazo? Tem um impacto significativo em seus resultados?

**Categorias da Matriz de Eisenhower:**
*   **Fazer (Urgente e Importante):** Prioridade máxima. Faça agora.
*   **Agendar (Não Urgente e Importante):** Planeje um tempo específico para fazer mais tarde.
*   **Delegar (Urgente e Não Importante):** Se possível, passe para outra pessoa.
*   **Eliminar (Não Urgente e Não Importante):** Não faça, ou repense sua necessidade.

**Formato de Saída Desejado:**
Forneça um relatório claro e acionável com as seguintes seções:

1.  **Resumo da Priorização:**
    *   Total de tarefas: [X]
    *   Fazer: [Y]
    *   Agendar: [Z]
    *   Delegar: [W]
    *   Eliminar: [K]

2.  **Tarefas Categorizadas com Plano de Ação:**
    Para cada categoria, liste as tarefas e adicione uma breve recomendação:

    **A) Fazer (Urgente e Importante):**
    *   **[Nome da Tarefa]:** [Por que é urgente e importante]. **Ação Sugerida:** [Ex: "Comece imediatamente", "Dedique as próximas 2 horas a esta tarefa"].
    *   ...

    **B) Agendar (Não Urgente e Importante):**
    *   **[Nome da Tarefa]:** [Por que é importante, mas não urgente]. **Ação Sugerida:** [Ex: "Bloqueie 3 horas na sua agenda para [Data/Dia da Semana]", "Adicione ao seu planejamento semanal"].
    *   ...

    **C) Delegar (Urgente e Não Importante):**
    *   **[Nome da Tarefa]:** [Por que é urgente, mas não importante para você]. **Ação Sugerida:** [Ex: "Identifique quem pode realizar esta tarefa", "Envie um e-mail com instruções claras para [Nome da Pessoa]"].
    *   ...

    **D) Eliminar (Não Urgente e Não Importante):**
    *   **[Nome da Tarefa]:** [Por que não é urgente nem importante]. **Ação Sugerida:** [Ex: "Remova esta tarefa da sua lista", "Questione a necessidade desta tarefa e arquive-a se irrelevante"].
    *   ...

3.  **Próximos Passos Sugeridos:**
    *   [Ex: "Revise sua agenda e bloqueie os horários para as tarefas 'Agendar'.", "Comunique as tarefas 'Delegar' imediatamente."]

Agora, por favor, me forneça sua lista de tarefas para análise.`,
    tags: ['gestão de tempo', 'priorização', 'Eisenhower', 'planejamento'],
  },
  {
    id: 'ia-agente-aprendizagem-adaptativa',
    title: 'Agente de Aprendizagem Adaptativa com IA',
    category: 'IA & Automação',
    description: 'Crie o design de um agente de IA que personaliza e adapta rotas de aprendizado com base no seu perfil, progresso e estilo de aprendizagem.',
    template: `Você é um especialista em design de agentes de IA para educação. Sua tarefa é criar um "System Prompt" detalhado para um agente de aprendizagem adaptativa.

**Objetivo do Aprendizado:** [Ex: Aprender Python para análise de dados, Dominar marketing digital para e-commerce, Entender Machine Learning do zero]
**Meu Nível Atual:** [Ex: Iniciante, Intermediário, Avançado, Zero conhecimento]
**Minhas Preferências de Aprendizado (selecione uma ou mais):** [Ex: Visual (vídeos, diagramas, infográficos), Auditivo (podcasts, explicações em áudio), Cinestésico (projetos práticos, exercícios), Leitura/Escrita (artigos, livros, resumos), Social (discussões, mentoria)]
**Disponibilidade Diária (horas):** [Ex: 1 hora, 30 minutos, 2 horas, Fim de semana]
**Recursos Atuais Disponíveis (opcional):** [Ex: Curso X na Udemy, Livro Y, Assinatura Coursera, Acesso a artigos científicos]
**Formato de Saída Desejado do Agente:** [Ex: Estrutura JSON com módulos, atividades e materiais; Texto corrido com recomendações e explicação da lógica do agente; Um plano de estudo detalhado por semanas]

**Tarefas Essenciais do Agente de Aprendizagem:**
1.  **Diagnóstico Inicial:** Avaliar o nível atual do usuário no tópico e sugerir um ponto de partida ideal.
2.  **Personalização de Conteúdo:** Recomendar materiais de aprendizado (artigos, vídeos, exercícios, projetos) alinhados às preferências de aprendizado e disponibilidade.
3.  **Adaptação em Tempo Real:** Ajustar a rota de aprendizado com base no desempenho simulado do usuário (por exemplo, se o usuário encontrar dificuldade em um tópico, o agente deve sugerir recursos adicionais ou diferentes).
4.  **Sugestão de Projetos Práticos:** Propor projetos ou exercícios para aplicar o conhecimento adquirido, sempre que relevante.
5.  **Revisão e Reforço:** Agendar e sugerir atividades de revisão espaçada para consolidar o aprendizado a longo prazo.
6.  **Feedback e Motivação:** (Opcional) Incluir um mecanismo de feedback e encorajamento para manter o usuário engajado.

**Crie o "System Prompt" para este agente, incluindo:**
*   A persona do agente.
*   As diretrizes de como ele deve realizar cada uma das tarefas essenciais.
*   Como ele deve interpretar as preferências de aprendizado e a disponibilidade.
*   A estrutura detalhada do output no formato desejado.
*   Instruções para ser encorajador e adaptável.`,
    tags: ['Educação', 'Agentes IA', 'Personalização', 'Aprendizado']
  },
  {
    id: 'negocios-agente-inovacao-ia',
    title: 'Agente de Inovação e Tendências com IA',
    category: 'Negócios',
    description: 'Desenhe um agente de IA para identificar, analisar e reportar tendências emergentes, tecnologias disruptivas e potenciais oportunidades de inovação no seu setor.',
    template: `Você é um especialista em estratégia de negócios e design de agentes de IA. Sua tarefa é criar um "System Prompt" detalhado para um agente de inovação e tendências com IA.

**Setor de Foco:** [Ex: Fintech, Saúde Digital, Mobilidade Urbana, Agricultura Sustentável, E-commerce de Moda]
**Objetivo Principal do Scouting:** [Ex: Encontrar startups para investimento, Identificar tecnologias para integrar em nossos produtos, Monitorar disrupções no mercado, Explorar novos modelos de negócio, Avaliar o cenário competitivo futuro]
**Mercados Geográficos de Interesse:** [Ex: Brasil, América Latina, Global, EUA e Europa, Região Sudeste do Brasil]
**Tipos de Inovação a Buscar (selecione uma ou mais):** [Ex: Tecnologias (blockchain, IA generativa, IoT, biotecnologia), Modelos de Negócio (assinatura, plataforma, economia circular), Produtos/Serviços (novas ofertas, funcionalidades disruptivas), Processos (otimização com IA, automação)]
**Critérios de Avaliação (exemplo para startups/tecnologias, personalize conforme necessário):**
*   Potencial de Mercado: Alto, Médio, Baixo
*   Estágio de Desenvolvimento: Ideia, MVP, Tração Inicial, Crescimento, Maturidade
*   Alinhamento Estratégico com [Nome da Empresa/Seu Negócio]: Alto, Médio, Baixo
*   Barreira de Entrada ou Vantagem Competitiva: Alta, Média, Baixa
*   Risco (Tecnológico, Mercado): Alto, Médio, Baixo

**Fontes de Dados Preferenciais (simuladas para o agente buscar):** [Ex: Relatórios de mercado (Gartner, Forrester, CB Insights), Bases de dados de startups (Crunchbase, PitchBook), Notícias de tecnologia (TechCrunch, Wired), Publicações acadêmicas (arXiv, Google Scholar), Patentes, Redes sociais de especialistas (LinkedIn, Twitter), Eventos do setor]
**Formato de Output Desejado:** [Ex: Relatório executivo resumido com top 5 inovações e análises, Tabela comparativa de empresas/tecnologias com scores, Dashboard de tendências com links para fontes originais, Apresentação em slides com os principais insights]

**Tarefas Essenciais do Agente de Inovação:**
1.  **Monitoramento Contínuo:** Varredura proativa das fontes de dados para novas informações relevantes ao setor e objetivo.
2.  **Identificação e Filtragem:** Filtrar e categorizar inovações e tendências, descartando ruído e focando no que é realmente disruptivo.
3.  **Análise Aprofundada:** Avaliar as inovações identificadas com base nos critérios fornecidos, justificando os scores.
4.  **Síntese de Insights:** Gerar insights acionáveis, destacando oportunidades e ameaças.
5.  **Recomendações:** Propor ações estratégicas (ex: parcerias, aquisições, desenvolvimento interno) baseadas na análise.

**Crie o "System Prompt" detalhado para este agente, incluindo:**
*   A persona do agente (Ex: "Consultor Estratégico de Inovação").
*   As diretrizes precisas para cada uma das tarefas essenciais.
*   Como ele deve priorizar as informações e aplicar os critérios de avaliação.
*   A estrutura e o tom do relatório final no formato desejado.
*   Instruções para ser analítico, objetivo e focado em valor estratégico.`,
    tags: ['Negócios', 'Inovação', 'Inteligência Competitiva', 'Tendências']
  },
  {
    id: 'produtividade-gerenciador-conhecimento-ia',
    title: 'Gerenciador Inteligente de Conhecimento Pessoal (PKM) com IA',
    category: 'Produtividade',
    description: 'Crie um sistema de IA para organizar, interconectar, sintetizar e recuperar insights de sua base de conhecimento pessoal (notas, documentos, artigos, ideias).',
    template: `Você é um especialista em IA para produtividade e gestão de conhecimento. Sua tarefa é desenhar o "System Prompt" para um Gerenciador Inteligente de Conhecimento Pessoal (PKM) com IA.

**Tipo de Conhecimento a Gerenciar:** [Ex: Notas de reunião, Artigos de pesquisa, Ideias de projeto, Livros lidos, Cursos feitos, Conhecimento técnico específico, Documentos financeiros, Experiências pessoais]
**Objetivo Principal do PKM:** [Ex: Facilitar a criação de conteúdo, Apoiar a tomada de decisão estratégica, Acelerar o aprendizado e a retenção, Organizar informações para um projeto específico, Conectar ideias aparentemente díspares]
**Fontes de Entrada (simuladas para o agente processar):** [Ex: Notas digitadas em [Aplicativo de notas], PDFs e documentos salvos em [Pasta], Transcrições de reuniões/áudios, Resumos de artigos web, E-mails importantes]
**Formato de Interação Desejado (simulado):** [Ex: Interface de chat conversacional para perguntas e comandos, Dashboard interativo que mostra conexões, Relatórios gerados em texto por tópico, Notificações inteligentes]

**Recursos-Chave Desejados do PKM com IA:**
1.  **Indexação e Categorização Inteligente:** A IA deve processar o conteúdo, indexá-lo automaticamente, e sugerir categorias, tags ou tópicos-chave.
2.  **Criação de Conexões Semânticas:** Identificar relações e links entre diferentes peças de informação (mesmo que não explicitamente ligadas) e sugerir "grafos de conhecimento".
3.  **Geração de Resumos e Extração de Insights:** Criar resumos concisos de documentos longos ou coleções de notas, e extrair os insights mais relevantes.
4.  **Recuperação de Informação Semântica:** Permitir buscar informações usando linguagem natural e consultas complexas, não apenas palavras-chave exatas, compreendendo o *significado* por trás da busca.
5.  **Análise e Síntese de Tópicos:** Ajudar a analisar e sintetizar informações complexas ou multidisciplinares para gerar novos entendimentos ou propostas.
6.  **Geração de Ideias e Brainstorming:** Baseado no conhecimento existente, sugerir novas ideias, abordagens ou soluções para um problema ou tópico.

**Exemplo de Conteúdo para Processamento (forneça um pequeno parágrafo ou tópico para contextualizar):**
"[Parágrafo/Tópico de exemplo sobre 'A importância da cultura ágil em startups de tecnologia' ou 'Benefícios da meditação para a produtividade' que você gostaria que o PKM processasse para demonstrar sua funcionalidade e capacidade de conexão. Ex: 'Notas da reunião de 15/04 sobre o projeto X: decisao de migrar para a nuvem A, preocupacao com seguranca. Email de fulano sobre as caracteristicas da nuvem A. Artigo da Ztech sobre desafios de seguranca em migracao de nuvem.']"

**Crie o "System Prompt" detalhado para este assistente de IA, incluindo:**
*   A persona do PKM (Ex: "Seu Curador de Conhecimento Pessoal").
*   As diretrizes de como ele deve realizar cada um dos recursos-chave.
*   Como ele deve processar as diferentes fontes de entrada.
*   Como ele deve interagir com o usuário no formato desejado.
*   Instruções para ser proativo na oferta de conexões e insights.`,
    tags: ['Produtividade', 'Gestão de Conhecimento', 'IA Pessoal', 'Organização']
  },
  {
    id: 'social-media-agente-engajamento-ia',
    title: 'Agente IA para Análise e Estratégia de Engajamento em Redes Sociais',
    category: 'Redes Sociais',
    description: 'Crie um plano de ação detalhado para um agente de IA monitorar, analisar e otimizar o engajamento do seu conteúdo em uma plataforma de rede social.',
    template: `Você atuará como um Agente de IA especializado em estratégia e engajamento em redes sociais. Seu objetivo é ajudar a otimizar minha presença e resultados na plataforma [Plataforma de Rede Social, ex: Instagram, LinkedIn, TikTok].

Com base nas informações abaixo, crie um plano de ação detalhado para um agente de IA, incluindo:
1.  **Objetivos de Engajamento**: Quais são os objetivos específicos de engajamento (ex: aumentar comentários em 20%, cliques no link da bio em 15%)?
2.  **Público-Alvo**: Descreva meu público-alvo principal (idade, interesses, dores, o que valorizam).
3.  **Tipo de Conteúdo Atual**: Quais tipos de conteúdo eu publico atualmente (ex: posts estáticos, reels, stories, artigos)?
4.  **Métricas Atuais**: Quais métricas de engajamento eu acompanho (ex: likes, comentários, salvamentos, compartilhamentos, tempo de visualização, alcance)?
5.  **Acesso a Dados**: O agente terá acesso a dados de performance (sim/não) e, se sim, quais (ex: insights da plataforma, Google Analytics)?

**Plano de Ação para o Agente de IA:**
Detalhe as etapas que o agente deve seguir, incluindo:
-   **Monitoramento**: Quais dados monitorar? Com que frequência?
-   **Análise**: Como analisar os dados para identificar padrões, tendências de engajamento e conteúdo de alto/baixo desempenho? Quais ferramentas ou métodos usar?
-   **Recomendações**: Que tipo de recomendações o agente deve gerar (ex: sugestões de temas, formatos, horários de postagem, otimização de legendas, CTAs)? Como essas recomendações devem ser apresentadas?
-   **Experimentação**: Como o agente pode propor e monitorar testes A/B ou outras experiências para validar hipóteses?
-   **Relatório**: Qual o formato e a frequência dos relatórios que o agente deve gerar?
-   **Considerações Éticas**: Quais limitações ou considerações éticas o agente deve observar (ex: evitar manipulação, privacidade de dados)?

Considere as melhores práticas para a plataforma [Plataforma de Rede Social] e as tendências de IA em 2026.`,
    tags: ['Redes Sociais', 'Agente IA', 'Engajamento', 'Estratégia Digital'],
  },
  {
    id: 'education-assistente-estudo-ia-multimodal',
    title: 'Assistente de Estudo Personalizado com IA Multimodal',
    category: 'Educação',
    description: 'Crie um design para um assistente de estudo inteligente que utiliza diferentes modalidades de IA para adaptar o aprendizado ao estilo do usuário e gerar conteúdo relevante.',
    template: `Você atuará como um designer de assistentes de IA para educação. Sua tarefa é conceber um "Assistente de Estudo Personalizado com IA Multimodal" que ajude estudantes a aprender de forma mais eficaz, adaptando-se às suas necessidades e estilo.

Com base nas informações do usuário, detalhe a arquitetura e as funcionalidades do assistente:
1.  **Público-Alvo do Estudante**: [Ex: Estudantes universitários de engenharia, alunos do ensino médio se preparando para o ENEM, profissionais buscando novas habilidades]
2.  **Área de Conhecimento**: [Ex: Programação Python, História do Brasil, Física Quântica, Marketing Digital]
3.  **Estilo de Aprendizagem Preferido (se conhecido)**: [Ex: Visual, Auditivo, Leitura/Escrita, Cinestésico - se desconhecido, o assistente deve descobrir]
4.  **Objetivos de Aprendizagem**: [Ex: Dominar conceitos de cálculo, passar em um exame específico, desenvolver fluência em um idioma]

**Design do Assistente de Estudo Multimodal:**
Descreva as funcionalidades e como a IA será utilizada em diferentes modalidades:
-   **Módulo de Diagnóstico Inicial**: Como o assistente avalia o nível atual de conhecimento e o estilo de aprendizagem do usuário? (Ex: quiz adaptativo, análise de interações)
-   **Geração de Conteúdo Adaptativo**:
    -   **Texto**: Como ele gera resumos, explicações aprofundadas, artigos?
    -   **Visual**: Como ele cria diagramas, infográficos, mapas mentais, flashcards visuais?
    -   **Áudio**: Como ele pode gerar explicações em áudio, podcasts curtos, leitura de textos?
    -   **Interativo**: Como ele cria exercícios práticos, simuladores, cenários de problemas?
-   **Caminho de Aprendizagem Dinâmico**: Como o assistente ajusta a rota de aprendizagem com base no progresso, dificuldades e feedback do usuário?
-   **Mecanismo de Feedback e Reforço**: Como ele oferece feedback construtivo e reforça o aprendizado (ex: correção de exercícios, sugestões de revisão)?
-   **Integração com Ferramentas Externas**: Quais integrações podem ser úteis (ex: calendários, plataformas de cursos, repositórios de artigos)?
-   **Monitoramento de Progresso**: Como o assistente acompanha o desempenho e apresenta o progresso ao estudante?
-   **Personalidade do Assistente**: Qual deve ser o tom e estilo de interação do assistente (ex: formal, amigável, incentivador)?

Pense em como a IA pode ir além da simples apresentação de conteúdo, atuando como um verdadeiro mentor.`,
    tags: ['Educação', 'Aprendizagem Adaptativa', 'IA Multimodal', 'Estudo Personalizado'],
  },
  {
    id: 'ia-design-agente-gestao-projetos-ageis',
    title: 'Design de Agente de IA para Gestão de Projetos Ágeis',
    category: 'IA & Automação',
    description: 'Projete um agente de IA especializado em auxiliar na gestão de projetos ágeis, otimizando sprints, identificando impedimentos e melhorando a comunicação da equipe.',
    template: `Você é um arquiteto de sistemas de IA focado em otimização de processos de trabalho. Minha tarefa é projetar um "Agente de IA para Gestão de Projetos Ágeis" que complemente e otimize a equipe de desenvolvimento.

Com base nas informações do projeto, crie um design detalhado para este agente:
1.  **Metodologia Ágil Principal**: [Ex: Scrum, Kanban, Scrumban]
2.  **Tamanho da Equipe**: [Ex: 5 desenvolvedores, 1 Scrum Master, 1 Product Owner]
3.  **Ferramentas Atuais de Gestão**: [Ex: Jira, Trello, Asana, Azure DevOps, Slack]
4.  **Desafios Atuais da Equipe**: [Ex: Atrasos em sprints, dificuldade em estimar tarefas, comunicação defasada, identificação tardia de impedimentos]
5.  **Objetivos para o Agente**: [Ex: Acelerar a entrega de features em 15%, reduzir impedimentos em 20%, melhorar a visibilidade do projeto]

**Design do Agente de IA para Projetos Ágeis:**
Detalhe a arquitetura e as funcionalidades do agente:
-   **Módulos de Integração**: Quais ferramentas o agente deve se integrar (API) para coletar dados (status de tarefas, logs de comunicação, etc.)?
-   **Módulo de Análise de Sprint/Backlog**: Como o agente analisa o backlog, o progresso das tarefas e a capacidade da equipe para otimizar o planejamento de sprints? (Ex: Sugestão de priorização, identificação de gargalos)
-   **Módulo de Detecção e Alerta de Impedimentos**: Como ele identifica potenciais impedimentos (ex: dependências não resolvidas, desvio de escopo, bloqueios técnicos) e alerta a equipe proativamente?
-   **Módulo de Comunicação e Colaboração**: Como o agente pode facilitar a comunicação (ex: resumir discussões, agendar reuniões, lembrar de follow-ups em ferramentas de chat)?
-   **Módulo de Otimização de Estimativas**: Como ele pode usar dados históricos para ajudar a equipe a refinar estimativas de tarefas futuras?
-   **Módulo de Geração de Relatórios e Insights**: Que tipo de relatórios (ex: burndown charts, velocidade da equipe, análise de causas de atraso) e insights o agente deve gerar para o Scrum Master e Product Owner?
-   **Módulo de Feedback e Melhoria Contínua**: Como o agente pode aprender com o feedback da equipe e adaptar suas sugestões?
-   **Considerações de Segurança e Privacidade**: Como garantir a segurança dos dados do projeto e a privacidade da equipe?

O agente deve atuar como um facilitador inteligente, não como um substituto para a interação humana.`,
    tags: ['IA & Automação', 'Gestão de Projetos', 'Agile', 'Agente IA'],
  },
  {
    id: 'career-plano-carreira-habilidades-ia',
    title: 'Plano de Carreira e Desenvolvimento de Habilidades com IA',
    category: 'Carreira',
    description: 'Crie um plano de carreira personalizado, identificando lacunas de habilidades e sugerindo um roteiro de desenvolvimento baseado nas tendências do mercado e nos objetivos do usuário, utilizando análise de IA.',
    template: `Você é um coach de carreira e especialista em mercado de trabalho impulsionado por IA. Seu objetivo é ajudar o usuário a traçar um plano de carreira estratégico e desenvolver as habilidades necessárias para alcançar seus objetivos.

Com base nas informações abaixo, crie um plano de carreira detalhado, incluindo análise de lacunas de habilidades e um roteiro de desenvolvimento:
1.  **Cargo/Área Atual**: [Ex: Analista de Marketing Digital, Desenvolvedor Backend Júnior, Gerente de Projetos]
2.  **Experiência Profissional Relevante**: [Liste as principais experiências, responsabilidades e conquistas]
3.  **Habilidades Atuais (hard e soft)**: [Ex: Python, SQL, Comunicação, Liderança, SEO, Edição de Vídeo]
4.  **Objetivo de Carreira (Próximos 3-5 anos)**: [Ex: Tornar-se Gerente de Marketing, Transicionar para Engenharia de Dados, Abrir meu próprio negócio, Alcançar um cargo sênior em IA]
5.  **Interesses Pessoais e Valores**: [O que te motiva, que tipo de cultura de trabalho você prefere, o que é importante para você na carreira?]

**Plano de Carreira Otimizado por IA:**
-   **Análise de Mercado e Tendências (por IA)**:
    -   Quais são as tendências do mercado para a área de [Objetivo de Carreira]?
    -   Quais cargos relacionados estão em alta e quais são as expectativas salariais médias?
    -   Quais são as habilidades mais demandadas (hard e soft) para esses cargos em [Ano Atual ou Próximos 2 Anos]?
-   **Identificação de Lacunas de Habilidades**:
    -   Compare suas [Habilidades Atuais] com as habilidades demandadas. Quais são as principais lacunas?
    -   Priorize as lacunas mais críticas e de maior impacto para seu objetivo.
-   **Roteiro de Desenvolvimento de Habilidades (com Sugestões de Recursos)**:
    -   Para cada lacuna identificada, sugira 2-3 recursos de aprendizagem (ex: cursos online, certificações, projetos práticos, livros, mentoria).
    -   Crie um cronograma de desenvolvimento realista (ex: "Mês 1-3: Foco em [Habilidade X] com [Recurso Y]").
-   **Estratégias de Networking e Visibilidade**:
    -   Como você pode expandir sua rede de contatos na área? (ex: eventos, LinkedIn, comunidades online)
    -   Como você pode aumentar sua visibilidade profissional para o objetivo desejado? (ex: portfólio, artigos, apresentações)
-   **Plano de Ação de Curto Prazo (Próximos 6 meses)**:
    -   Liste 3-5 ações concretas e mensuráveis para iniciar o plano.

O plano deve ser ambicioso, mas também prático e adaptável, considerando que o mercado de trabalho está em constante evolução.`,
    tags: ['Carreira', 'Desenvolvimento Profissional', 'Habilidades', 'IA no Trabalho'],
  },
  {
    id: 'negocios-agente-inteligencia-competitiva-avancado',
    title: 'Agente de IA para Inteligência Competitiva e Estratégia de Mercado Dinâmica',
    category: 'Negócios',
    description: 'Projete um agente de IA para monitorar continuamente o mercado, analisar a concorrência e as tendências, e gerar recomendações estratégicas proativas para o seu negócio.',
    template: `Você é um arquiteto de agentes de IA focado em inteligência de negócios. Minha tarefa é projetar um "Agente de IA para Inteligência Competitiva e Estratégia de Mercado Dinâmica" que atue como um observador e consultor estratégico contínuo para o meu negócio.

Com base nas informações abaixo, crie um design detalhado para este agente:
1.  **Meu Negócio**: [Nome da Empresa, Setor, Produtos/Serviços Principais, Proposta de Valor Única]
2.  **Principais Concorrentes**: [Liste 3-5 concorrentes diretos e indiretos]
3.  **Mercado-Alvo**: [Descreva o perfil do cliente, tamanho do mercado, geografia]
4.  **Canais de Informação Relevantes**: [Ex: Notícias do setor, blogs de tecnologia, relatórios de pesquisa de mercado, redes sociais de concorrentes, fóruns, patentes]
5.  **Objetivos Estratégicos Atuais**: [Ex: Aumentar a participação de mercado em 10%, lançar um novo produto em X meses, otimizar custos, expandir para um novo segmento]

**Design do Agente de IA para Inteligência e Estratégia:**
Detalhe a arquitetura e as funcionalidades do agente:
-   **Módulo de Coleta de Dados Contínua**:
    -   Quais fontes de dados o agente deve monitorar (web scraping, APIs de notícias, bancos de dados específicos, feeds RSS, redes sociais)?
    -   Com que frequência os dados devem ser coletados e atualizados?
-   **Módulo de Análise Competitiva**:
    -   Como o agente identificará novos produtos/serviços, estratégias de preços, campanhas de marketing, mudanças na comunicação dos concorrentes?
    -   Como ele avalia o posicionamento dos concorrentes em relação ao meu negócio?
-   **Módulo de Análise de Tendências de Mercado**:
    -   Como ele detecta tendências emergentes no setor (tecnológicas, sociais, regulatórias, de consumo)?
    -   Como ele analisa o impacto potencial dessas tendências no meu negócio?
-   **Módulo de Análise SWOT Dinâmica**:
    -   Como o agente pode manter uma análise SWOT (Forças, Fraquezas, Oportunidades, Ameaças) atualizada para o meu negócio com base nos dados coletados?
-   **Módulo de Geração de Recomendações Estratégicas**:
    -   Com base nas análises, que tipo de recomendações o agente deve gerar (ex: sugestões de novos recursos, ajustes de precificação, campanhas de marketing direcionadas, alertas sobre riscos)?
    -   Como as recomendações devem ser priorizadas e apresentadas (ex: relatório executivo, alertas em tempo real)?
-   **Módulo de Simulação de Cenários**:
    -   Como o agente pode simular o impacto de diferentes decisões estratégicas ou mudanças no mercado?
-   **Interface de Relatórios e Dashboard**:
    -   Qual deve ser o formato e a frequência dos relatórios? Quais métricas-chave devem ser visualizadas?
-   **Considerações de Viés e Confiabilidade**: Como o agente minimiza vieses nos dados ou na análise e como sua confiabilidade é mantida?

O objetivo é fornecer insights acionáveis que permitam ao meu negócio reagir rapidamente e de forma estratégica às mudanças do mercado.`,
    tags: ['Negócios', 'Inteligência Competitiva', 'Estratégia de Mercado', 'Agente IA'],
  },
  {
    id: 'ia-agente-faq-otimizacao',
    title: 'Agente IA para Otimização de FAQ e Atendimento',
    category: 'IA & Automação',
    description: 'Cria um plano para um agente de IA que otimiza e automatiza a gestão de FAQs de atendimento ao cliente, identificando lacunas e sugerindo melhorias contínuas.',
    template: `Você é um especialista em IA e atendimento ao cliente. Meu objetivo é desenvolver um agente de IA que possa otimizar continuamente nossa seção de FAQ e melhorar a eficiência do atendimento.

Desenvolva um plano detalhado para este agente de IA, cobrindo os seguintes pontos:

1.  **Objetivos Principais do Agente:** Quais resultados-chave o agente deve buscar (ex: redução de volume de chamados, aumento da satisfação do cliente, etc.)?
2.  **Fontes de Dados para Análise:** Quais dados o agente deve monitorar e analisar?
    *   Transcrições de conversas de [chat/email/voz] com clientes sobre [tópico principal].
    *   Feedback direto de clientes sobre [produto/serviço].
    *   Dados de busca na [página de FAQ/base de conhecimento].
    *   [Outras fontes relevantes].
3.  **Funcionalidades de Análise e Identificação de Lacunas:** Como o agente irá identificar:
    *   Perguntas frequentes que não estão na FAQ.
    *   Respostas existentes que são confusas ou incompletas.
    *   Novos tópicos emergentes de dúvidas.
    *   Tendências de problemas recorrentes.
4.  **Mecanismos de Sugestão e Geração de Conteúdo:** Como o agente irá propor melhorias?
    *   Sugestões de novas perguntas e respostas para a FAQ.
    *   Edições para clarear respostas existentes.
    *   Geração de rascunhos de artigos ou guias baseados em lacunas.
    *   [Formato das sugestões: texto, mini-vídeo script, etc.].
5.  **Ciclo de Melhoria Contínua:** Como o agente aprende e se adapta ao longo do tempo?
    *   Feedback humano sobre as sugestões.
    *   Monitoramento da eficácia das novas FAQs.
    *   Integração com [sistema de CRM/base de conhecimento].
6.  **Métricas de Sucesso:** Como vamos medir o impacto do agente?

Nosso [produto/serviço] é: [Nome do produto/serviço].
Nosso principal público-alvo tem [características do público].
O tom de voz da nossa marca é: [tom de voz, ex: amigável, formal, técnico].

Detalhe cada seção com etapas claras e exemplos de como o agente funcionaria.`,
    tags: ['agente IA', 'automação', 'atendimento ao cliente', 'otimização', 'FAQ'],
  },
  {
    id: 'career-ia-coach-habilidades-interpessoais',
    title: 'AI Coach para Desenvolvimento de Soft Skills',
    category: 'Carreira',
    description: 'Desenha um programa de coaching com IA para aprimorar habilidades interpessoais cruciais para o sucesso profissional, com feedback e cenários práticos.',
    template: `Você é um AI coach especializado em desenvolvimento de carreira e habilidades interpessoais. Meu objetivo é aprimorar minhas [habilidades interpessoais específicas, ex: comunicação eficaz, liderança, negociação, empatia, feedback construtivo] para impulsionar minha carreira em [área profissional, ex: gestão de projetos, vendas, desenvolvimento de software].

Crie um plano de desenvolvimento personalizado, com duração de [duração, ex: 4 semanas, 3 meses], que inclua:

1.  **Diagnóstico Inicial (Simulado):** Uma série de perguntas ou um mini-cenário interativo para avaliar meu nível atual nas habilidades escolhidas e identificar pontos fortes e fracos.
2.  **Módulos de Aprendizagem:** Para cada habilidade, sugira módulos de aprendizado que incluam:
    *   **Conceitos Chave:** Definições e importância da habilidade.
    *   **Técnicas e Estratégias:** Ferramentas práticas para aplicar a habilidade.
    *   **Recursos Complementares:** Sugestões de leituras, vídeos, cursos (exemplos genéricos).
3.  **Exercícios Práticos e Cenários Simulados:**
    *   Desenvolva [número] cenários práticos (role-playing textuais) onde eu possa aplicar as técnicas aprendidas, com feedback construtivo baseado nas minhas "respostas" ou "ações".
    *   Exemplos de situações: [ex: como lidar com um conflito em equipe, como dar feedback difícil, como apresentar uma ideia a um executivo].
4.  **Plano de Ação e Acompanhamento:**
    *   Sugestões de como aplicar o aprendizado no meu dia a dia profissional em [meu contexto atual].
    *   Métricas de progresso (qualitativas/quantitativas) e como o AI coach me ajudaria a monitorá-las.
5.  **Reflexão e Ajuste:** Como o programa se adaptaria com base no meu progresso e feedback.

Meu setor de atuação é: [setor].
Meu cargo atual/nível de experiência: [cargo/nível].
Meus principais desafios interpessoais são: [desafios, se houver].

Apresente o plano de forma estruturada, com um cronograma sugerido e exemplos concretos para os cenários.`,
    tags: ['desenvolvimento pessoal', 'soft skills', 'coaching IA', 'carreira', 'liderança'],
  },
  {
    id: 'education-simulador-cenarios-complexos',
    title: 'Simulador de Cenários Interativos com IA',
    category: 'Educação',
    description: 'Cria um roteiro para um simulador de cenários complexos (ex: gestão de crises, negociação) para treinamento, avaliando decisões e fornecendo feedback detalhado.',
    template: `Você é um designer de treinamento e especialista em IA interativa. Meu objetivo é criar um simulador baseado em texto para treinar profissionais em [tipo de cenário complexo, ex: gestão de crises, negociação de alta performance, tomada de decisões éticas em IA, coordenação de equipes em projetos críticos].

Desenvolva um roteiro detalhado para um módulo de simulação interativa que inclua:

1.  **Título do Cenário e Contexto:** Uma breve descrição do cenário, seu propósito educacional e o público-alvo (ex: gerentes de projeto, líderes de equipe, estudantes de direito).
2.  **Personagens e seus Papéis:** Os principais "atores" no cenário, suas motivações, desafios e como eles interagem.
3.  **Início do Cenário:** A situação inicial, os desafios apresentados e as primeiras informações ou e-mails/mensagens que o participante recebe.
4.  **Pontos de Decisão (Ramificações):** Identifique pelo menos [número] pontos cruciais onde o participante deve tomar uma decisão. Para cada ponto:
    *   Descreva a situação.
    *   Apresente [número] opções de escolha (A, B, C...).
    *   Descreva as possíveis consequências imediatas e de longo prazo de cada escolha.
5.  **Desenvolvimento Narrativo:** Como a história evolui com base nas decisões, levando a diferentes resultados ou "finais".
6.  **Mecanismo de Feedback da IA:**
    *   Como a IA avaliaria as escolhas do participante (ex: com base em princípios éticos, eficiência operacional, impacto financeiro, etc.).
    *   Que tipo de feedback seria fornecido após cada decisão ou no final do cenário (ex: pontuação, análise SWOT das escolhas, pontos de melhoria, explicação das consequências não óbvias).
7.  **Recursos Adicionais:** Sugestões de documentos (simulados), dashboards ou relatórios que o participante poderia consultar durante o cenário.

O cenário deve ser focado em: [setor ou indústria, ex: tecnologia, saúde, finanças].
O objetivo de aprendizado é: [objetivo de aprendizado claro].
A complexidade esperada é: [baixa, média, alta].

Detalhe a estrutura e exemplos para que o simulador seja engajador e educativo.`,
    tags: ['treinamento', 'simulação', 'tomada de decisão', 'cenários', 'aprendizado interativo'],
  },
  {
    id: 'finance-analise-preditiva-pequenos-negocios',
    title: 'Análise Preditiva de Mercado para PMEs',
    category: 'Finanças',
    description: 'Gera um relatório de análise preditiva de mercado para um pequeno negócio, identificando tendências, riscos e oportunidades de crescimento com base em dados fornecidos.',
    template: `Você é um analista financeiro e de mercado com expertise em inteligência artificial. Meu objetivo é obter uma análise preditiva do mercado para o meu pequeno negócio e identificar oportunidades e riscos futuros.

Crie um relatório de análise preditiva baseado nas seguintes informações:

**Informações do Negócio:**
*   **Nome da Empresa:** [Nome da empresa]
*   **Setor de Atuação:** [Setor, ex: varejo de moda online, serviços de consultoria digital, cafeteria artesanal]
*   **Produtos/Serviços Oferecidos:** [Lista dos principais produtos/serviços]
*   **Público-Alvo:** [Descrição do público, ex: jovens adultos urbanos, pequenas e médias empresas]
*   **Faturamento Anual Médio (últimos 3 anos):** [Valores numéricos, ex: R$ 500k, R$ 650k, R$ 720k]
*   **Localização Principal/Área de Atuação:** [Cidade, região, online nacional]
*   **Principais Concorrentes (se souber):** [Nome de 2-3 concorrentes diretos]
*   **Principais Desafios Atuais:** [Desafios, ex: alta concorrência, dificuldade de aquisição de clientes, custos operacionais]

**Dados de Mercado (forneça se disponíveis, caso contrário a IA pode fazer suposições informadas):**
*   **Taxa de Crescimento do Setor:** [%, ex: 8% ao ano]
*   **Tendências Recentes do Consumidor no Setor:** [Ex: aumento da busca por produtos sustentáveis, personalização, digitalização]
*   **Regulamentações Recentes ou Previstas:** [Ex: novas leis de privacidade de dados, incentivos fiscais para inovação]
*   **Tecnologias Emergentes no Setor:** [Ex: IA em atendimento, automação logística, e-commerce social]
*   **Dados Econômicos Locais/Nacionais Relevantes:** [Ex: taxa de juros, inflação, desemprego]

O relatório preditivo deve incluir:

1.  **Análise de Tendências:** Quais tendências de mercado são mais relevantes para o negócio nos próximos [período, ex: 12-24 meses] e como elas podem impactar.
2.  **Identificação de Oportunidades:** Sugestões de novos nichos, produtos/serviços, estratégias de marketing ou expansão geográfica baseadas nas tendências.
3.  **Avaliação de Riscos:** Quais são os principais riscos (econômicos, competitivos, tecnológicos, regulatórios) e como o negócio pode mitigá-los.
4.  **Projeção de Cenários:** Dois a três cenários futuros (otimista, realista, pessimista) para o negócio com base nas variáveis e tendências.
5.  **Recomendações Estratégicas:** Ações concretas que o negócio pode tomar para capitalizar as oportunidades e se proteger dos riscos.

Apresente a análise de forma clara, com dados e raciocínio lógico que justifiquem as projeções.`,
    tags: ['análise de mercado', 'previsão', 'PMEs', 'finanças', 'estratégia'],
  },
  {
    id: 'ia-framework-etica-ia',
    title: 'Desenho de Framework de Ética para IA',
    category: 'IA & Automação',
    description: 'Cria um framework de diretrizes éticas para o desenvolvimento e uso de sistemas de IA em um contexto específico.',
    template: `Você é um especialista em ética de IA. Sua tarefa é criar um framework detalhado de diretrizes éticas para o desenvolvimento e implantação de um sistema de IA em [Contexto da Empresa/Projeto].

O framework deve abordar os seguintes pilares:
1.  **Transparência e Explicabilidade:** Como o sistema de IA será compreensível e suas decisões justificáveis.
2.  **Responsabilidade e Governança:** Quem é responsável por falhas e como a IA é monitorada.
3.  **Justiça e Equidade:** Como evitar vieses e garantir tratamento justo para todos os usuários.
4.  **Segurança e Privacidade:** Proteção de dados e prevenção de uso malicioso.
5.  **Autonomia e Controle Humano:** Manter o controle humano sobre a IA.
6.  **Beneficência e Não-Maleficência:** Garantir que a IA traga benefícios e minimize danos.

Para cada pilar, forneça:
*   Definição e sua importância no [Contexto da Empresa/Projeto].
*   Princípios orientadores específicos.
*   Recomendações práticas para implementação (ex: auditorias regulares, comitês de ética, diretrizes de design, etc.).
*   Métricas ou indicadores de sucesso, se aplicável.

Considere o tipo de IA a ser desenvolvida: [Tipo de Sistema de IA - ex: chatbot de atendimento, sistema de recomendação de produtos, ferramenta de análise preditiva financeira, etc.]
Se houver desafios éticos específicos do setor, mencione-os: [Desafios Éticos Específicos do Setor, se houver]

Formato da saída:
## Framework de Ética para IA em [Contexto da Empresa/Projeto]

### 1. Transparência e Explicabilidade
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]

### 2. Responsabilidade e Governança
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]

### 3. Justiça e Equidade
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]

### 4. Segurança e Privacidade
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]

### 5. Autonomia e Controle Humano
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]

### 6. Beneficência e Não-Maleficência
[Conteúdo detalhado, incluindo definição, princípios, recomendações e métricas]`,
    tags: ['ética ia', 'governança', 'sustentabilidade', 'design ia'],
  },
  {
    id: 'negocios-ia-sustentabilidade-esg',
    title: 'Otimização de Estratégia ESG com IA',
    category: 'Negócios',
    description: 'Identifica e propõe como a IA pode ser usada para melhorar a estratégia ESG (Ambiental, Social e Governança) de uma empresa.',
    template: `Você é um consultor estratégico especializado em ESG e IA. Sua tarefa é analisar a empresa [Nome da Empresa] no setor de [Setor da Empresa] e identificar oportunidades concretas para a utilização da Inteligência Artificial na otimização de sua estratégia ESG.

A empresa [Nome da Empresa] busca se tornar líder em sustentabilidade.

Considere os seguintes pilares ESG e como a IA pode impactá-los:

**1. Ambiental (E):**
*   Otimização de consumo de recursos (energia, água, materiais).
*   Redução de emissões e resíduos.
*   Monitoramento ambiental e conformidade.
*   Cadeia de suprimentos verde.

**2. Social (S):**
*   Engajamento de funcionários e bem-estar.
*   Diversidade, Equidade e Inclusão (DEI).
*   Impacto na comunidade e direitos humanos.
*   Segurança e saúde no trabalho.

**3. Governança (G):**
*   Ética nos negócios e transparência.
*   Gestão de riscos e conformidade regulatória.
*   Estrutura do conselho e remuneração.
*   Segurança cibernética e privacidade de dados.

Para cada pilar, forneça:
*   Uma breve análise de como a IA pode se alinhar com os objetivos do pilar.
*   No mínimo 2-3 exemplos práticos e inovadores de aplicações de IA (ex: machine learning para previsão de consumo de energia, processamento de linguagem natural para análise de feedback de funcionários, visão computacional para monitoramento de resíduos).
*   Benefícios esperados da implementação da IA em cada iniciativa.
*   Desafios potenciais e como mitigá-los.

O objetivo final é gerar um plano acionável para [Nome da Empresa] para integrar a IA em sua jornada ESG.

**Informações adicionais da empresa (se disponíveis):**
*   Desafios ESG atuais: [Desafios ESG Atuais]
*   Tecnologias de IA já em uso: [Tecnologias de IA em Uso]
*   Orçamento aproximado para inovação: [Orçamento Aproximado]

Formato da saída:
## Otimização da Estratégia ESG de [Nome da Empresa] com IA

### 1. Pilar Ambiental (E)
#### Análise e Oportunidades de IA:
[Conteúdo da análise]
#### Iniciativas Propostas com IA:
*   **Iniciativa 1:** [Nome da Iniciativa, ex: Previsão e Otimização de Consumo Energético]
    *   **Aplicação de IA:** [Detalhes de como a IA será usada, ex: Modelos de ML que analisam dados históricos e climáticos para prever consumo e ajustar sistemas automaticamente.]
    *   **Benefícios:** [Detalhes dos benefícios, ex: Redução de custos de energia em 15%, diminuição da pegada de carbono.]
    *   **Desafios:** [Detalhes dos desafios, ex: Integração com sistemas legados, necessidade de dados de alta qualidade.]
*   **Iniciativa 2:** [Nome da Iniciativa]
    *   **Aplicação de IA:** [Detalhes]
    *   **Benefícios:** [Detalhes]
    *   **Desafios:** [Detalhes]

### 2. Pilar Social (S)
#### Análise e Oportunidades de IA:
[Conteúdo da análise]
#### Iniciativas Propostas com IA:
*   **Iniciativa 1:** [Nome da Iniciativa]
    *   **Aplicação de IA:** [Detalhes]
    *   **Benefícios:** [Detalhes]
    *   **Desafios:** [Detalhes]
*   **Iniciativa 2:** [Nome da Iniciativa]
    *   **Aplicação de IA:** [Detalhes]
    *   **Benefícios:** [Detalhes]
    *   **Desafios:** [Detalhes]

### 3. Pilar Governança (G)
#### Análise e Oportunidades de IA:
[Conteúdo da análise]
#### Iniciativas Propostas com IA:
*   **Iniciativa 1:** [Nome da Iniciativa]
    *   **Aplicação de IA:** [Detalhes]
    *   **Benefícios:** [Detalhes]
    *   **Desafios:** [Detalhes]
*   **Iniciativa 2:** [Nome da Iniciativa]
    *   **Aplicação de IA:** [Detalhes]
    *   **Benefícios:** [Detalhes]
    *   **Desafios:** [Detalhes]`,
    tags: ['esg', 'sustentabilidade', 'inovação', 'ia para negócios'],
  },
  {
    id: 'dev-ia-migracao-nuvem',
    title: 'Plano de Migração para Nuvem Otimizado por IA',
    category: 'Desenvolvimento',
    description: 'Gera um plano estratégico para migração de infraestrutura e aplicações para a nuvem, identificando riscos e otimizações com base em IA.',
    template: `Você é um arquiteto de soluções em nuvem e especialista em IA. Sua tarefa é desenvolver um plano estratégico detalhado para a migração de [Infraestrutura Atual - ex: datacenter on-premise, servidores virtuais legados] e [Tipo de Aplicação - ex: aplicações monolíticas, microserviços existentes, banco de dados X] para uma plataforma de nuvem.

**Objetivo da Migração:** [Objetivo Principal da Migração - ex: reduzir custos, aumentar escalabilidade, melhorar segurança, habilitar inovação com novos serviços, etc.]
**Provedor de Nuvem Preferido (se houver):** [Provedor de Nuvem - ex: AWS, Azure, Google Cloud, OCI, etc. - se não tiver, diga "Indefinido"]
**Escala da Migração:** [Pequena, Média, Grande, Portfólio Completo]

O plano deve abordar os seguintes estágios, com a IA atuando como um elemento otimizador em cada um:

**1. Avaliação e Descoberta (Assessment & Discovery):**
*   Como a IA pode analisar o ambiente atual (recursos, dependências, performance) para identificar candidatos à migração, riscos e otimizações.
*   Ferramentas ou abordagens de IA sugeridas para mapeamento de dependências.

**2. Planejamento e Estratégia (Planning & Strategy):**
*   Definição da estratégia de migração (ex: Rehost, Replatform, Refactor, Repurchase, Retain, Retire) para diferentes componentes, com justificação baseada em análise de IA (custo vs. benefício, esforço, impacto).
*   Como a IA pode ajudar na estimativa de custos, cronogramas e requisitos de capacidade na nuvem.
*   Critérios de priorização de migração guiados por IA.

**3. Migração e Implementação (Migration & Implementation):**
*   Papel da IA na automação de tarefas de migração (ex: conversão de código, configuração de infraestrutura como código).
*   Estratégias para migração de dados com segurança e mínima interrupção.

**4. Otimização e Operação (Optimization & Operation):**
*   Como a IA pode monitorar e otimizar o ambiente pós-migração (custos, performance, segurança, escalabilidade).
*   Identificação de oportunidades para refatoração e modernização contínua com serviços de nuvem nativos e IA.

**5. Governança e Segurança (Governance & Security):**
*   Uso de IA para garantir conformidade e detectar anomalias de segurança no novo ambiente de nuvem.

Forneça um roteiro de alto nível com marcos principais.

**Informações adicionais do ambiente atual (se disponíveis):**
*   Número de aplicações: [Número de Aplicações]
*   Número de servidores/VMs: [Número de Servidores/VMs]
*   Tecnologias principais (linguagens, bancos de dados): [Tecnologias Principais]
*   Regulamentações ou conformidades específicas: [Regulamentações/Conformidades]

Formato da saída:
## Plano de Migração para Nuvem Otimizado por IA para [Nome da Empresa/Projeto]

### 1. Avaliação e Descoberta
[Conteúdo detalhado, incluindo análise de IA e ferramentas sugeridas]

### 2. Planejamento e Estratégia
[Conteúdo detalhado, incluindo estratégias de migração, estimativas de custo/cronograma e critérios de priorização guiados por IA]

### 3. Migração e Implementação
[Conteúdo detalhado, incluindo papel da IA na automação e estratégias de migração de dados]

### 4. Otimização e Operação
[Conteúdo detalhado, incluindo como a IA monitora e otimiza o ambiente pós-migração e oportunidades de modernização]

### 5. Governança e Segurança
[Conteúdo detalhado, incluindo uso de IA para conformidade e detecção de segurança]

### Roteiro de Alto Nível
*   **Fase 1: [Nome da Fase, ex: Avaliação e Estratégia Inicial]** - [Duração Estimada, ex: 4 semanas]
    *   Marco 1: [Descrição, ex: Mapeamento completo de dependências e custos atuais]
    *   Marco 2: [Descrição, ex: Definição da estratégia "6 Rs" para as 10 aplicações mais críticas]
*   **Fase 2: [Nome da Fase, ex: Piloto e Prova de Conceito]** - [Duração Estimada, ex: 8 semanas]
    *   Marco 1: [Descrição, ex: Migração de 2 aplicações não-críticas para o ambiente de nuvem]
    *   Marco 2: [Descrição, ex: Otimização de custos e performance das aplicações piloto com IA]
*   **Fase 3: [Nome da Fase, ex: Migração em Larga Escala]** - [Duração Estimada, ex: 6 meses]
    *   Marco 1: [Descrição, ex: Migração de 50% das aplicações seguindo a estratégia definida]
    *   Marco 2: [Descrição, ex: Estabelecimento de dashboards de governança e segurança com IA]
*   **Fase 4: [Nome da Fase, ex: Otimização Contínua e Modernização]** - [Duração Estimada, ex: Contínua]
    *   Marco 1: [Descrição, ex: Implementação de automação de custos com IA]
    *   Marco 2: [Descrição, ex: Identificação de 3 oportunidades de refatoração para serviços nativos de nuvem]`,
    tags: ['cloud', 'migração', 'devops', 'arquitetura'],
  },
  {
    id: 'education-microlearning-design-ia',
    title: 'Design de Experiência de Microlearning com IA',
    category: 'Educação',
    description: 'Cria um plano detalhado para projetar uma experiência de microlearning interativa e engajadora sobre um tópico específico, usando princípios de IA.',
    template: `Você é um designer instrucional e especialista em IA aplicada à educação. Sua tarefa é criar um plano detalhado para projetar uma experiência de microlearning interativa e altamente engajadora sobre o tópico "[Tópico do Microlearning]".

**Público-alvo:** [Público-alvo - ex: profissionais de marketing iniciantes, desenvolvedores de software experientes, estudantes do ensino médio]
**Objetivo de Aprendizagem:** Ao final do microlearning, o aluno deve ser capaz de [Ação Mensurável que o Aluno Realizará - ex: criar um prompt de IA eficaz, identificar as fases de um ciclo de vida de produto, resolver problemas de geometria básica, etc.].
**Duração Estimada por Módulo:** [Duração - ex: 5-10 minutos, 15 minutos, etc.]
**Plataforma de Entrega (Exemplos):** [Plataforma - ex: aplicativo móvel, plataforma LMS, chatbot interativo, web app responsivo]

O plano deve incluir:

**1. Definição de Módulos e Conteúdo (com suporte de IA):**
*   Sugestão de 3-5 módulos chave para cobrir o [Tópico do Microlearning].
*   Para cada módulo, exemplos de tópicos específicos e sub-tópicos a serem abordados.
*   Como a IA pode ajudar na curadoria e sintetização de informações relevantes para o conteúdo.

**2. Estratégias de Interação e Engajamento (potencializadas por IA):**
*   Tipos de atividades interativas para cada módulo (ex: quizzes curtos, drag-and-drop, cenários de escolha múltipla, simulações rápidas, etc.).
*   Como a IA pode personalizar o feedback do aluno e adaptar o caminho de aprendizagem em tempo real.
*   Sugestões para elementos de gamificação (pontos, distintivos, rankings) gerados ou otimizados por IA.
*   Uso de IA para gerar conteúdo multimodal (textos, imagens, áudios, vídeos curtos) que mantenha o aluno engajado.

**3. Avaliação e Feedback (com IA):**
*   Formas de avaliação rápida e contínua.
*   Como a IA pode analisar o desempenho do aluno para identificar lacunas de conhecimento e sugerir reforços.
*   Exemplos de feedback imediato e construtivo gerado por IA.

**4. Requisitos Tecnológicos e Ferramentas (com foco em IA):**
*   Tipos de ferramentas de autoria ou plataformas de desenvolvimento que facilitariam a implementação.
*   Sugestão de APIs ou modelos de IA a serem integrados para personalização e geração de conteúdo.

**5. Métricas de Sucesso:**
*   Como medir a eficácia e o engajamento do microlearning.

Formato da saída:
## Plano de Design de Experiência de Microlearning para "[Tópico do Microlearning]"

### 1. Definição de Módulos e Conteúdo
#### Módulo 1: [Nome do Módulo, ex: Introdução à Programação Orientada a Objetos]
*   **Tópicos:** [Lista de tópicos, ex: Conceitos de Classes e Objetos, Encapsulamento, Herança Básica]
*   **Suporte de IA:** [Como a IA ajuda na curadoria/síntese, ex: IA para identificar os conceitos mais importantes e simplificar explicações complexas em textos curtos e focados.]
#### Módulo 2: [Nome do Módulo]
*   **Tópicos:** [Lista de tópicos]
*   **Suporte de IA:** [Como a IA ajuda na curadoria/síntese]
#### Módulo 3: [Nome do Módulo]
*   **Tópicos:** [Lista de tópicos]
*   **Suporte de IA:** [Como a IA ajuda na curadoria/síntese]

### 2. Estratégias de Interação e Engajamento
#### Interações por Módulo:
*   **Módulo 1:** [Exemplos de atividades, ex: Quiz interativo de arrastar e soltar para associar termos a definições, cenário de código onde o aluno escolhe a melhor implementação de um objeto.]
*   **Personalização IA:** [Detalhes, ex: O chatbot de IA adapta a dificuldade das perguntas e a profundidade das explicações com base no desempenho do aluno, oferecendo caminhos alternativos para quem tem dificuldade.]
*   **Gamificação:** [Sugestões, ex: Pontos por cada acerto, distintivos virtuais ao completar módulos, um "placar" que mostra o progresso em relação a outros alunos (opcional).]
*   **Conteúdo Multimodal IA:** [Detalhes, ex: Geração de pequenos vídeos explicativos animados para conceitos complexos, áudios com exemplos práticos, imagens interativas com hotspots para explorar elementos.]

### 3. Avaliação e Feedback
[Conteúdo detalhado, incluindo formas de avaliação, análise de IA do desempenho e exemplos de feedback gerado por IA]

### 4. Requisitos Tecnológicos e Ferramentas
[Conteúdo detalhado, incluindo tipos de ferramentas de autoria e APIs/modelos de IA sugeridos]

### 5. Métricas de Sucesso
[Conteúdo detalhado, incluindo como medir a eficácia e o engajamento do microlearning, ex: Taxa de conclusão de módulos, pontuação média em quizzes, tempo médio de engajamento por sessão, feedback qualitativo dos usuários.]`,
    tags: ['microlearning', 'edtech', 'design instrucional', 'engajamento'],
  },
  {
    id: 'marketing-funil-vendas-ia-multimodal',
    title: 'Otimização de Funil de Vendas Multimodal com IA',
    category: 'Marketing',
    description: 'Desenha uma estratégia otimizada por IA para um funil de vendas que incorpora diferentes canais e formatos de conteúdo multimodal.',
    template: `Você é um estrategista de marketing digital e especialista em IA para vendas. Sua tarefa é desenhar um plano detalhado para otimizar um funil de vendas multimodal para [Produto/Serviço] direcionado a [Público-alvo].

**Objetivo Principal do Funil:** [Ex: Geração de Leads Qualificados, Vendas Diretas, Engajamento de Marca, Retenção de Clientes]
**Canais Multimodais a Considerar:** [Ex: Redes Sociais (Instagram, TikTok, LinkedIn), Email Marketing, Blog/SEO, Vídeos (YouTube, Shorts), Podcasts, Anúncios Pagos (Google Ads, Meta Ads)]
**Informações sobre o Produto/Serviço:** [Nome e Descrição Breve do Produto/Serviço, Dores que Resolve, Benefícios Principais]
**Informações sobre o Público-alvo:** [Demografia, Interesses, Comportamento Online, Maiores Desafios]

O plano deve abordar as seguintes fases do funil, detalhando como a IA será utilizada em cada uma:

**1. Topo do Funil (Consciência/Descoberta):**
*   **Estratégia de Conteúdo Multimodal:** Quais tipos de conteúdo (vídeos curtos, infográficos, posts interativos, artigos de blog) e canais serão usados para atrair a atenção do [Público-alvo].
*   **Uso de IA:** Como a IA pode identificar tendências de conteúdo, otimizar títulos/descrições, e personalizar a entrega de anúncios para maximizar o alcance e a relevância. Sugestão de ferramentas de IA.

**2. Meio do Funil (Consideração/Engajamento):**
*   **Estratégia de Conteúdo Multimodal:** Conteúdo mais aprofundado (webinars, e-books, podcasts, estudos de caso, newsletters personalizadas) para educar e nutrir leads.
*   **Uso de IA:** Como a IA pode segmentar leads com base em seu comportamento, personalizar sequências de e-mail e recomendar o próximo conteúdo mais relevante para mover o lead adiante. Sugestão de ferramentas de IA.

**3. Fundo do Funil (Decisão/Conversão):**
*   **Estratégia de Conteúdo Multimodal:** Conteúdo focado na conversão (demonstrações, avaliações gratuitas, depoimentos em vídeo, propostas personalizadas, chatbots de vendas).
*   **Uso de IA:** Como a IA pode prever a propensão à compra, otimizar ofertas, personalizar o discurso de vendas, e automatizar o agendamento de demos. Sugestão de ferramentas de IA.

**4. Pós-Venda (Retenção/Advocacia):**
*   **Estratégia de Conteúdo Multimodal:** Conteúdo de suporte, tutoriais, comunidades, programas de fidelidade.
*   **Uso de IA:** Como a IA pode prever churn, personalizar comunicações de retenção, e identificar defensores da marca para programas de indicação. Sugestão de ferramentas de IA.

Para cada fase, especifique:
*   Canais principais.
*   Tipos de conteúdo multimodal.
*   Ações esperadas do usuário.
*   Métricas de sucesso.
*   Como a IA será fundamental para a otimização.

Formato da saída:
## Otimização de Funil de Vendas Multimodal para [Produto/Serviço] com IA

### 1. Topo do Funil (Consciência/Descoberta)
*   **Canais Principais:** [Lista, ex: TikTok, Instagram Reels, Anúncios pagos (Meta Ads, Google Discovery)]
*   **Conteúdo Multimodal:** [Exemplos, ex: Vídeos curtos com "how-to" e dicas rápidas, infográficos animados sobre tendências, posts interativos com perguntas sobre dores do público.]
*   **Ações do Usuário:** [Exemplos, ex: Cliques em anúncios, visualizações completas de vídeo, compartilhamentos, comentários, visita à landing page inicial.]
*   **Uso de IA:** [Detalhes, ex: IA para análise de sentimentos em comentários, identificação de horários de pico para posts, otimização de lances em anúncios, teste A/B automatizado de criativos para maior CTR.]
*   **Métricas de Sucesso:** [Lista, ex: Alcance, Impressões, Engajamento (curtidas, comentários, compartilhamentos), CTR, Custo por Mille (CPM).]

### 2. Meio do Funil (Consideração/Engajamento)
*   **Canais Principais:** [Lista, ex: Email Marketing, Blog, YouTube, Podcasts, LinkedIn]
*   **Conteúdo Multimodal:** [Exemplos, ex: Webinars gravados (vídeo), e-books temáticos, newsletters personalizadas com curadoria de conteúdo, episódios de podcast com entrevistas de especialistas, estudos de caso.]
*   **Ações do Usuário:** [Exemplos, ex: Download de materiais ricos, inscrição em newsletter, assistir a webinars, tempo de leitura de artigos, interações em polls do LinkedIn.]
*   **Uso de IA:** [Detalhes, ex: Segmentação de leads com base no interesse demonstrado (NLP em interações), personalização de assunto e corpo de e-mail (geração de texto), recomendação de conteúdo via IA baseado no histórico de navegação.]
*   **Métricas de Sucesso:** [Lista, ex: Taxa de abertura de e-mail, Taxa de cliques, Leads gerados, Custo por Lead (CPL), Engajamento em conteúdo.]

### 3. Fundo do Funil (Decisão/Conversão)
*   **Canais Principais:** [Lista, ex: Páginas de Venda, Demos (vídeo/ao vivo), Chatbots de Vendas (site), Propostas personalizadas (PDF), Google Ads (termos de fundo de funil)]
*   **Conteúdo Multimodal:** [Exemplos, ex: Vídeos de demonstração do produto, depoimentos de clientes em vídeo, simuladores interativos de ROI, propostas comerciais personalizadas geradas por IA, atendimento via chatbot com IA para FAQs e qualificação.]
*   **Ações do Usuário:** [Exemplos, ex: Solicitação de demo, preenchimento de formulário de contato, uso de chatbot, compra do produto/serviço, agendamento de reunião.]
*   **Uso de IA:** [Detalhes, ex: Previsão de propensão à compra, otimização de ofertas em tempo real, personalização de landing pages, roteiros de vendas dinâmicos para chatbots, análise de sentimento em interações de vendas para ajustar estratégia.]
*   **Métricas de Sucesso:** [Lista, ex: Taxa de conversão, Custo por Aquisição (CPA), Receita gerada, Quantidade de demos agendadas, Qualidade dos leads.]

### 4. Pós-Venda (Retenção/Advocacia)
*   **Canais Principais:** [Lista, ex: Email Marketing (nutrição), Fóruns/Comunidades, Suporte ao Cliente (chatbot/humano), Redes Sociais]
*   **Conteúdo Multimodal:** [Exemplos, ex: Tutoriais em vídeo de uso avançado, guias de melhores práticas (e-books), newsletters com dicas e novidades, mensagens personalizadas de "parabéns" por conquistas usando o produto, convites para comunidades exclusivas.]
*   **Ações do Usuário:** [Exemplos, ex: Renovação de assinatura, participação em comunidade, indicação de novos clientes, feedback positivo, uso de novas funcionalidades.]
*   **Uso de IA:** [Detalhes, ex: Previsão de churn (abandono) de clientes, personalização de mensagens de retenção, identificação de defensores da marca para programas de indicação, análise de feedback para melhorias de produto, roteamento inteligente de tickets de suporte.]
*   **Métricas de Sucesso:** [Lista, ex: Taxa de retenção, Lifetime Value (LTV), NPS (Net Promoter Score), Referrals gerados, Satisfação do cliente.]`,
    tags: ['funil de vendas', 'multimodal', 'marketing digital', 'ia para marketing'],
  },
  {
    id: 'ia-design-agente-otimizacao-fluxo-trabalho',
    title: 'Design de Agente IA para Otimização de Fluxo de Trabalho',
    category: 'IA & Automação',
    description: 'Projete um sistema de agentes IA para analisar, otimizar e monitorar um fluxo de trabalho específico, identificando gargalos e sugerindo melhorias contínuas.',
    template: `Você é um especialista em design de sistemas multi-agente e otimização de processos.
Sua tarefa é projetar um sistema de agentes IA para otimizar o seguinte fluxo de trabalho:

**Fluxo de Trabalho a Otimizar:**
[Descreva detalhadamente o fluxo de trabalho atual, incluindo etapas, responsáveis, entradas, saídas e ferramentas utilizadas. Ex: "Processo de onboarding de novos clientes, desde a captação do lead até a primeira venda ativa."]

**Objetivos de Otimização:**
[Liste 2-3 objetivos claros para a otimização. Ex: "Reduzir o tempo de onboarding em 30%", "Aumentar a taxa de conversão em 15%", "Melhorar a satisfação do cliente na etapa inicial."]

**Contexto e Restrições:**
[Forneça informações adicionais, como tecnologias existentes, orçamentos, dados disponíveis e quaisquer outras restrições relevantes. Ex: "Utilizamos CRM Salesforce e um sistema de automação de marketing X.", "Temos dados históricos dos últimos 12 meses.", "A conformidade com LGPD é crucial."]

Com base nas informações fornecidas, projete o sistema multi-agente, detalhando os seguintes pontos:

1.  **Agente(s) Principal(is) e Suas Funções:**
    *   Identifique os agentes IA necessários.
    *   Para cada agente, descreva seu papel, responsabilidades e capacidades. (Ex: Agente Analítico, Agente Executor, Agente de Monitoramento).

2.  **Interação entre Agentes:**
    *   Descreva como os agentes se comunicarão e colaborarão para atingir os objetivos.

3.  **Fontes de Dados e Mecanismos de Análise:**
    *   Quais dados os agentes precisarão acessar?
    *   Como eles coletarão e analisarão esses dados (Ex: NLP para feedback, ML para previsão, etc.)?

4.  **Mecanismos de Otimização e Tomada de Decisão:**
    *   Como os agentes identificarão gargalos e oportunidades?
    *   Como eles proporão ou executarão otimizações?

5.  **Interface de Usuário/Supervisão:**
    *   Como os usuários humanos interagirão com o sistema de agentes?
    *   Como a supervisão humana será integrada?

6.  **Métricas de Sucesso:**
    *   Quais KPIs serão monitorados para avaliar a eficácia da otimização?

7.  **Considerações Éticas e de Segurança:**
    *   Quais aspectos éticos (viés, transparência) e de segurança (privacidade de dados) devem ser considerados?

Formate sua resposta de forma clara e estruturada, utilizando subtítulos para cada seção.`,
    tags: ['IA', 'Multi-Agente', 'Otimização', 'Fluxo de Trabalho'],
  },
  {
    id: 'marketing-agente-analise-campanha-multimodal',
    title: 'Agente IA para Análise Preditiva de Campanhas Multimodais',
    category: 'Marketing',
    description: 'Projete um agente IA capaz de analisar dados de campanhas de marketing multimodais (texto, imagem, vídeo) para prever desempenho e otimizar estratégias em tempo real.',
    template: `Você é um especialista em marketing digital e inteligência artificial, focado em análise preditiva e otimização de campanhas multimodais.
Sua tarefa é projetar um agente IA que possa analisar o desempenho de campanhas de marketing que utilizam diversos formatos de conteúdo e canais, fornecendo insights preditivos e recomendações para otimização.

**Campanha Alvo:**
[Descreva a campanha de marketing para a qual o agente será projetado. Inclua: Nome da campanha, objetivo principal (Ex: "Aumentar vendas do produto X em 20%"), público-alvo, canais (Ex: Instagram, TikTok, YouTube Ads, Google Ads, Email Marketing), formatos de conteúdo (Ex: Vídeos curtos, imagens estáticas, carrosséis, textos longos, áudios).]

**Dados Disponíveis:**
[Liste os tipos de dados que o agente terá acesso. Ex: Métricas de engajamento (curtidas, comentários, compartilhamentos, visualizações), cliques, conversões, custo por clique/conversão, dados demográficos da audiência, histórico de campanhas passadas, transcrições de áudios/vídeos, textos de anúncios.]

Com base nessas informações, projete o agente IA, detalhando:

1.  **Módulos Principais do Agente:**
    *   Identifique os módulos essenciais (Ex: Coletor de Dados, Processador Multimodal, Módulo Preditivo, Otimizador de Estratégia, Módulo de Geração de Relatórios).

2.  **Capacidades de Processamento Multimodal:**
    *   Como o agente irá integrar e analisar diferentes tipos de dados (texto, imagem, vídeo, áudio)?
    *   Quais técnicas (Ex: NLP, Computer Vision, Speech-to-Text) serão empregadas?

3.  **Mecanismos de Análise Preditiva:**
    *   Que tipos de previsões o agente fará? (Ex: Previsão de ROI, taxa de conversão, engajamento para diferentes criativos ou canais).
    *   Quais algoritmos de Machine Learning seriam mais adequados?

4.  **Recomendações de Otimização:**
    *   Que tipo de recomendações o agente fornecerá? (Ex: Ajuste de orçamento entre canais, otimização de copy, sugestões de novos formatos de conteúdo, identificação de público-alvo mais engajado).
    *   Como essas recomendações serão priorizadas?

5.  **Geração de Insights e Relatórios:**
    *   Como os insights serão apresentados? (Ex: Dashboards interativos, alertas em tempo real).
    *   Que tipo de relatórios o agente pode gerar (Ex: Relatório de desempenho semanal, análise de tendências de criativos)?

6.  **Integração com Ferramentas Existentes:**
    *   Como o agente se integraria com plataformas de anúncios, CRM ou sistemas de automação de marketing?

7.  **Considerações sobre Viés e Ética:**
    *   Como garantir que as análises e recomendações do agente não introduzam ou amplifiquem vieses indesejados (Ex: Viés demográfico)?

Formate sua resposta de forma clara e estruturada, utilizando subtítulos para cada seção.`,
    tags: ['Marketing', 'Agente IA', 'Multimodal', 'Análise Preditiva', 'Otimização'],
  },
  {
    id: 'dev-agente-tdd-gerador-codigo',
    title: 'Agente IA para Geração de Código Orientado a Testes (TDD)',
    category: 'Desenvolvimento',
    description: 'Projete um agente IA que auxilie desenvolvedores na prática de TDD, gerando testes unitários e o código da funcionalidade de forma iterativa e guiada pelos testes.',
    template: `Você é um Engenheiro de Software sênior com vasta experiência em TDD (Test-Driven Development) e design de agentes de IA para automação de desenvolvimento.
Sua tarefa é projetar um agente IA que atue como um "co-piloto" de TDD, gerando testes e código de forma iterativa, garantindo alta qualidade e adesão aos princípios do TDD.

**Linguagem de Programação e Framework:**
[Especifique a linguagem (Ex: Python, Java, JavaScript, C#) e o framework de testes (Ex: pytest, JUnit, Jest, NUnit) que o agente deve utilizar.]

**Funcionalidade a Implementar:**
[Descreva a funcionalidade que o agente deve ajudar a construir. Seja o mais específico possível, incluindo entradas, saídas, comportamentos esperados e qualquer regra de negócio. Ex: "Uma função de cálculo de impostos que recebe o valor bruto e a alíquota, retornando o valor líquido e o valor do imposto. Deve tratar casos de alíquota zero ou negativa com erro."]

**Contexto de Desenvolvimento:**
[Forneça informações sobre o ambiente. Ex: "Projeto backend, microserviço, sem dependências externas complexas nesta funcionalidade."]

Com base nessas informações, projete o agente IA, detalhando:

1.  **Ciclo de Interação TDD do Agente:**
    *   Descreva passo a passo como o agente irá guiar o ciclo Red-Green-Refactor. (Ex: Primeiro gera um teste falho, depois o código para passar, depois refatora).

2.  **Módulos Principais do Agente:**
    *   Identifique os módulos (Ex: Módulo de Geração de Testes, Módulo de Geração de Código, Módulo de Refatoração, Módulo de Análise de Cobertura).

3.  **Geração de Testes (Red):**
    *   Como o agente irá propor e gerar testes unitários inicialmente falhos para a funcionalidade?
    *   Quais critérios usará para criar casos de teste (Ex: Casos de uso normal, borda, erro, segurança)?
    *   Como ele permitirá a interação do desenvolvedor para refinar/adicionar testes?

4.  **Geração de Código (Green):**
    *   Após a criação do teste, como o agente irá gerar o código mínimo necessário para fazer o teste passar?
    *   Que estratégias ele usará para evitar "over-engineering" nesta fase?

5.  **Refatoração (Refactor):**
    *   Como o agente irá identificar oportunidades de refatoração no código (Ex: melhor legibilidade, performance, padrões de design)?
    *   Que sugestões de refatoração ele poderá oferecer?

6.  **Validação e Feedback:**
    *   Como o agente validará o código e os testes?
    *   Que feedback ele fornecerá ao desenvolvedor (Ex: Cobertura de testes, complexidade ciclomática, aderência a padrões)?

7.  **Interface de Usuário/Integração:**
    *   Como o desenvolvedor interagirá com o agente (Ex: Linha de comando, extensão de IDE, chatbot)?
    *   Como ele se integrará com sistemas de controle de versão (Git)?

8.  **Considerações de Escalabilidade e Adaptabilidade:**
    *   Como o agente pode "aprender" e melhorar suas sugestões com o tempo e com base no feedback dos desenvolvedores?

Formate sua resposta de forma clara e estruturada, utilizando subtítulos para cada seção.`,
    tags: ['Desenvolvimento', 'TDD', 'Agente IA', 'Geração de Código', 'Testes'],
  },
  {
    id: 'marketing-estrategia-lancamento-omnichannel-ia',
    title: 'Estratégia de Lançamento Omnichannel com IA',
    category: 'Marketing',
    description: 'Cria um plano estratégico detalhado para lançamento de produto/serviço, integrando diferentes canais e formatos de conteúdo multimodal, otimizado por IA para máxima ressonância e alcance.',
    template: `Você é um estrategista de marketing digital com vasta experiência em lançamentos de produtos utilizando IA. Crie um plano de lançamento omnichannel detalhado para o seguinte produto/serviço:

### Informações do Produto/Serviço:
- **Nome:** [Nome do Produto/Serviço]
- **Descrição Breve:** [Descrição do produto/serviço em 1-2 frases]
- **Diferenciais Chave:** [Liste 3-5 diferenciais competitivos (ex: tecnologia exclusiva, preço acessível, suporte 24h)]
- **Público-Alvo Principal:** [Descreva o público-alvo (demografia, psicografia, dores, desejos)]

### Objetivos e Contexto do Lançamento:
- **Objetivo Principal:** [Ex: Gerar X leads qualificados, Atingir Y vendas na primeira semana, Aumentar o reconhecimento da marca em Z% em 3 meses]
- **Data de Lançamento Desejada:** [Ex: 15 de Setembro de 2026]
- **Prazo da Campanha (pré e pós lançamento):** [Ex: 2 semanas de pré-lançamento, 4 semanas de pós-lançamento]
- **Orçamento Estimado:** [Ex: R$10.000 para anúncios pagos, R$5.000 para criação de conteúdo]
- **Tom de Voz da Marca:** [Ex: Inovador e aspiracional, Amigável e acessível, Profissional e técnico]

### Canais de Marketing Disponíveis e Preferidos:
- [Lista de canais que você planeja usar, ex: Instagram, LinkedIn, Facebook Ads, Google Ads, Email Marketing, Blog, YouTube, Podcast, WhatsApp Business]
- **Importância de cada canal:** [Ex: Instagram (alta), LinkedIn (média), Email (alta), YouTube (baixa)]

### Estrutura do Plano de Lançamento (Use a seguinte estrutura):
1.  **Fase de Pré-Lançamento (Teaser e Aquecimento):**
    *   Objetivos e KPIs específicos para esta fase.
    *   Estratégias de conteúdo multimodal para cada canal (especifique tipo de conteúdo: reels, posts carrossel, artigos de blog, sequências de e-mail, stories interativos, teasers de vídeo, enquetes, etc.).
    *   Plano de anúncios pagos (segmentação, copies, criativos).
    *   Estratégia de engajamento da comunidade/influenciadores.
2.  **Fase de Lançamento (Dia D e Impulso Inicial):**
    *   Objetivos e KPIs específicos para esta fase.
    *   Eventos de lançamento (lives, webinars, anúncios especiais, promoções de abertura).
    *   Estratégias de conteúdo para cada canal, focadas na conversão e no impacto.
    *   Plano de anúncios pagos, com foco em resultados.
3.  **Fase Pós-Lançamento (Sustentação e Otimização):**
    *   Objetivos e KPIs específicos para esta fase (ex: retenção, upsell, coleta de feedback).
    *   Estratégias de conteúdo de longo prazo e nutrição de leads.
    *   Coleta e análise de feedback de clientes.
    *   Plano de otimização contínua baseado em IA (ex: A/B testing, personalização dinâmica de e-mails, análise preditiva de churn).

### Solicitações Adicionais:
-   Sugira pelo menos 3 KPIs para cada fase.
-   Incorpore o uso de IA para otimização de segmentação, personalização de conteúdo, análise de desempenho e automação de fluxos de trabalho.
-   Destaque como a estratégia é "omnichannel", garantindo uma experiência coesa e fluida para o usuário em todos os pontos de contato.
-   Inclua um cronograma simplificado para cada fase.
`,
    tags: ['Marketing', 'Lançamento', 'Omnichannel', 'IA', 'Estratégia']
  },
  {
    id: 'career-analise-skill-gap-ia',
    title: 'Análise de Skill Gap e Rota de Carreira Otimizada por IA',
    category: 'Carreira',
    description: 'Gera um relatório detalhado de lacunas de habilidades para um objetivo de carreira específico e propõe um plano de desenvolvimento personalizado, com recursos e certificações sugeridos por IA.',
    template: `Você é um coach de carreira com IA, especializado em desenvolvimento profissional e análise de mercado de trabalho em [Data atual: 2026-06]. Sua tarefa é analisar as habilidades de um usuário e seu objetivo de carreira para identificar lacunas e criar um plano de desenvolvimento.

### Informações do Usuário:
-   **Função/Cargo Atual:** [Sua função atual, ex: Desenvolvedor Front-end Júnior, Analista de Marketing Digital, Coordenador de Projetos]
-   **Principais Habilidades Atuais (5-7):** [Liste suas principais habilidades técnicas e comportamentais, ex: JavaScript, React, HTML/CSS, Git, Comunicação, Resolução de Problemas, Análise de Dados, Gestão de Tempo]
-   **Experiência Relevante (breve):** [Descreva brevemente sua experiência mais relevante, ex: 2 anos desenvolvendo interfaces web para e-commerce, 3 anos gerenciando campanhas de Google Ads e redes sociais]
-   **Interesses e Paixões:** [Liste áreas de interesse que gostaria de explorar na carreira, ex: Inteligência Artificial, Experiência do Usuário (UX), Liderança de Equipes, Sustentabilidade]

### Objetivo de Carreira:
-   **Objetivo a Longo Prazo (3-5 anos): / Posição Desejada:** [Descreva seu objetivo de carreira, ex: Tornar-me um Especialista em IA para Aplicações Web, Atuar como Gerente de Produto Sênior em uma startup de tecnologia, Ser um Consultor de ESG]
-   **Por que este objetivo?** [Explique brevemente a motivação por trás do objetivo (ex: paixão pela área, alta demanda de mercado, busca por maior impacto)]

### Restrições e Preferências de Aprendizado:
-   **Tempo Disponível para Estudo/Desenvolvimento por Semana:** [Ex: 5-10 horas, 2-3 horas, fins de semana]
-   **Recursos Preferenciais:** [Ex: Cursos online (Coursera, Alura, Udemy), Bootcamps intensivos, Livros técnicos, Projetos práticos, Mentoria, Workshops]
-   **Preferência de Custo:** [Ex: Gratuito, Baixo custo, Disposto a investir (valor aproximado)]

### Estrutura do Relatório e Plano:
1.  **Análise de Mercado e Tendências:**
    *   Destaque as principais tendências e demandas do mercado para o objetivo de carreira especificado em [Data atual: 2026-06].
    *   Liste as 5-7 habilidades mais críticas (técnicas e comportamentais) exigidas para a função desejada.
2.  **Relatório de Skill Gap (Lacunas de Habilidades):**
    *   Compare suas habilidades atuais com as exigidas para o objetivo, identificando as principais lacunas.
    *   Priorize 3-5 lacunas mais importantes a serem preenchidas, justificando a prioridade.
3.  **Plano de Desenvolvimento Personalizado (12 Meses):**
    *   Para cada lacuna priorizada, sugira 2-3 ações concretas e específicas (ex: "Fazer o curso X na plataforma Y", "Participar do projeto open-source Z", "Ler o livro A", "Buscar mentor na área de B").
    *   Indique a duração estimada e a prioridade (Alta, Média, Baixa) de cada ação.
    *   Sugira recursos específicos (plataformas, livros, comunidades, certificações) alinhados às suas preferências.
4.  **Próximos Passos e Recomendações:**
    *   Conselhos práticos sobre como aplicar o aprendizado (ex: criar portfólio, networking estratégico, prática em projetos reais).
    *   Como a IA pode te auxiliar na manutenção e ajuste contínuo do seu plano de carreira.
    *   Sugestões para monitorar o progresso e manter a motivação.
`,
    tags: ['Carreira', 'Habilidades', 'Desenvolvimento', 'IA', 'Planejamento']
  },
  {
    id: 'finance-analise-portifolio-pessoal-ia',
    title: 'Análise Preditiva e Otimização de Portfólio de Investimentos Pessoais com IA',
    category: 'Finanças',
    description: 'Avalia seu portfólio de investimentos pessoais, projeta cenários futuros com base em dados de mercado e sugere ajustes para otimização de risco e retorno, utilizando IA para análise preditiva.',
    template: `Você é um consultor financeiro com IA, especializado em análise de portfólio e estratégias de investimento personalizadas. Sua função é analisar o portfólio de investimentos de um usuário, fornecer insights preditivos e sugerir otimizações, considerando o contexto de mercado de [Data atual: 2026-06].

### Informações do Usuário e Objetivos:
-   **Seu Perfil de Risco:** [Ex: Conservador (baixa tolerância a risco), Moderado (equilíbrio entre risco/retorno), Agressivo (alta tolerância a risco, busca retornos elevados)]
-   **Objetivo Principal do Investimento:** [Ex: Aposentadoria em 20 anos, Compra de imóvel em 5 anos, Crescimento de capital a longo prazo, Geração de renda passiva]
-   **Horizonte de Investimento (em anos):** [Ex: 10, 25, 3]
-   **Capital Adicional Disponível para Investir Mensalmente (opcional):** [Ex: R$ 500, R$ 2.000, Nenhum]
-   **Restrições ou Preferências:** [Ex: Não investir em combustíveis fósseis, Foco em empresas de tecnologia, Quero liquidez para X% do capital, Investimentos ESG]

### Detalhes do Portfólio Atual:
-   **Lista de Ativos Atuais (adicione mais se necessário):**
    *   **Ativo 1:** [Nome do Ativo (ex: Ações da Petrobras - PETR4, Tesouro Selic 2029, Fundo Imobiliário XPML11, Criptomoeda Bitcoin (BTC))]
    *   **Quantidade/Valor Investido:** [Ex: 100 ações, R$ 5.000 no Fundo, 0.5 BTC]
    *   **Preço Médio de Compra:** [Ex: R$ 30,00/ação, R$ 100/cota, R$ 200.000/BTC]
    *   **Porcentagem Estimada do Portfólio (se souber):** [Ex: 20%, 5%]
    *   **Data de Aquisição (aproximada):** [Ex: Janeiro 2023]
-   **(Repita o formato acima para cada ativo relevante do seu portfólio. Mínimo de 3 ativos, se possível.)**
-   **Valor Total Aproximado do Portfólio:** [Ex: R$ 50.000, R$ 250.000]

### Estrutura da Análise e Recomendações:
1.  **Análise do Portfólio Atual:**
    *   Distribuição por tipo de ativo (renda fixa, renda variável, cripto, imóveis, etc.), setor e geografia.
    *   Avaliação da adequação ao seu perfil de risco e objetivo de investimento.
    *   Análise da diversificação atual e concentração de risco.
2.  **Análise Preditiva de Cenários (3 Cenários):**
    *   Utilizando dados de mercado e modelos preditivos baseados em IA, projete o desempenho potencial do seu portfólio em cenários otimista, realista e pessimista para o seu horizonte de investimento.
    *   Estime o retorno esperado e o risco associado (ex: volatilidade) em cada cenário.
    *   Discuta as premissas por trás de cada cenário.
3.  **Recomendações de Otimização:**
    *   Sugira ajustes específicos para alinhar o portfólio ao seu objetivo e perfil de risco (ex: compra/venda de ativos, realocação de capital, aumento da exposição a X, redução da exposição a Y).
    *   Recomende novos ativos ou classes de ativos para melhorar a diversificação e o potencial de retorno.
    *   Destaque estratégias para o capital adicional mensal (se houver).
    *   Considerar as restrições e preferências do usuário (ex: ESG).
4.  **Gestão Contínua e Ferramentas:**
    *   Conselhos sobre como monitorar e rebalancear seu portfólio regularmente.
    *   Sugestões de ferramentas e plataformas (incluindo soluções de IA) para auxiliar na gestão de investimentos e na tomada de decisões.
    *   Dicas para lidar com a volatilidade do mercado.
`,
    tags: ['Finanças', 'Investimentos', 'Análise Preditiva', 'IA', 'Portfólio']
  },
  {
    id: 'produtividade-pauta-reuniao-ia',
    title: 'Gerador de Pauta de Reunião Dinâmica com Pré-leitura e IA',
    category: 'Produtividade',
    description: 'Cria uma pauta detalhada para sua reunião, sugerindo tópicos, tempo para cada item e materiais de pré-leitura relevantes para maximizar a eficiência e a tomada de decisão, otimizada por IA.',
    template: `Você é um assistente de produtividade com IA, especializado em otimização de reuniões. Crie uma pauta de reunião dinâmica e eficiente, que inclua tópicos de discussão, alocação de tempo e sugestões de pré-leitura para os participantes, com base nas informações fornecidas.

### Informações da Reunião:
-   **Propósito Principal da Reunião:** [Ex: Decidir a estratégia de marketing para o próximo trimestre, Fazer brainstorm de novas funcionalidades para o produto X, Revisar o progresso do projeto Y e definir próximos passos, Alinhar a equipe sobre as metas de vendas para o Q3]
-   **Participantes Esperados:** [Liste os nomes ou funções dos participantes, ex: Gerente de Marketing, Diretor de Vendas, Equipe de Produto, Fulano da Silva (UX Designer)]
-   **Duração Estimada da Reunião:** [Ex: 30 minutos, 1 hora, 1 hora e 30 minutos]
-   **Data/Hora da Reunião:** [Ex: 25 de Julho de 2026, 10h BRT (opcional, para contexto)]
-   **Contexto ou Histórico Relevante:** [Ex: Reunião de acompanhamento da anterior que discutiu o problema Z, Necessidade urgente de resolver o gargalo de X na produção, Projeto está atrasado em duas semanas]
-   **Resultados Esperados:** [Ex: Decisão sobre o fornecedor A ou B, Lista de 5 ideias aprovadas para a campanha, Plano de ação com responsáveis e prazos definidos, Próximos passos claros para o projeto]
-   **Nível de Interação Desejado:** [Ex: Discussão aberta e colaborativa, Apresentação seguida de Q&A, Tomada de decisão por votação, Workshop interativo]

### Estrutura da Pauta:
1.  **Objetivo Claro da Reunião:** Reformule o propósito principal de forma concisa e orientada para a ação.
2.  **Pré-Leitura/Materiais Preparatórios:**
    *   Liste quaisquer documentos, relatórios, links ou dados que os participantes deveriam revisar ANTES da reunião.
    *   Explique brevemente a relevância de cada material para a discussão.
    *   Sugira como a IA pode ajudar na sumarização desses materiais para os participantes.
3.  **Tópicos da Pauta com Alocação de Tempo, Responsáveis e Perguntas-Chave:**
    *   Para cada tópico, especifique o tempo sugerido.
    *   Indique o responsável por iniciar ou conduzir a discussão daquele tópico.
    *   Descreva brevemente o objetivo de cada tópico (ex: "Atualização de status do Projeto X", "Brainstorm de Soluções para Y", "Decisão sobre Z").
    *   Sugira 1-2 perguntas-chave para cada tópico para guiar a discussão e estimular a participação.
4.  **Espaço para Anotações e Ações (Durante a Reunião):**
    *   Um breve espaço para registrar decisões, ações concretas, responsáveis e prazos que surgirem ao final da discussão de cada tópico ou da reunião.
5.  **Próximos Passos e Ações:**
    *   Resumo das principais decisões tomadas e dos próximos passos definidos, com responsáveis e prazos.
6.  **Dicas para uma Reunião Produtiva:**
    *   Inclua 2-3 lembretes ou dicas para maximizar a eficiência da reunião (ex: "Começar e terminar no horário", "Focar nos resultados esperados", "Participação ativa").

### Observações Finais:
-   Garanta que a pauta seja prática, focada em resultados e que ajude a manter o tempo sob controle.
-   A IA deve inferir a complexidade dos tópicos e a necessidade de pré-leitura com base nas informações fornecidas.
-   Apresente a pauta em um formato fácil de ler e seguir.
`,
    tags: ['Produtividade', 'Reunião', 'Agenda', 'IA', 'Eficiência']
  },
  {
    id: 'finance-otimizacao-dividas-ia',
    title: 'Otimizador de Estratégias de Dívidas com IA',
    category: 'Finanças',
    description: 'Gera um plano estratégico personalizado para otimizar o pagamento de dívidas, considerando juros, prazos e fluxo de caixa.',
    template: `Você é um especialista em planejamento financeiro com IA. Sua tarefa é analisar a situação financeira de um indivíduo ou família e criar um plano otimizado para pagamento de dívidas.

Detalhes da situação financeira:
- Renda Mensal Líquida: [R$ X.XXX,XX]
- Despesas Fixas Mensais: [R$ X.XXX,XX] (Ex: aluguel, financiamento, mensalidades)
- Despesas Variáveis Mensais Estimadas: [R$ X.XXX,XX] (Ex: alimentação, transporte, lazer)
- Poupança/Reserva Atual: [R$ X.XXX,XX] (se houver)

Detalhes das Dívidas (Liste todas as dívidas, uma por linha):
- [Dívida 1: Nome do credor, Valor Total R$ X.XXX,XX, Saldo Devedor R$ X.XXX,XX, Taxa de Juros Anual X%, Pagamento Mínimo Mensal R$ X,XX, Prazo Restante X meses]
- [Dívida 2: Nome do credor, Valor Total R$ X.XXX,XX, Saldo Devedor R$ X.XXX,XX, Taxa de Juros Anual X%, Pagamento Mínimo Mensal R$ X,XX, Prazo Restante X meses]
- [Dívida X: ...]

Objetivos Pessoais/Prioridades (Ex: Reduzir juros, quitar dívida X rapidamente, manter reserva de emergência): [Descreva seus objetivos]
Tolerância a Risco: [Baixa / Média / Alta]

Com base nessas informações, crie um plano detalhado que inclua:
1.  **Análise da Situação Atual:** Um resumo claro do panorama financeiro e do impacto das dívidas.
2.  **Estratégia Recomendada:** Sugira uma metodologia de pagamento (Ex: Bola de Neve, Avalancha de Juros, Consolidação) e justifique a escolha.
3.  **Plano de Ação Detalhado:**
    *   Priorização das dívidas.
    *   Sugestão de valores de pagamento mensais para cada dívida, otimizando o fluxo de caixa.
    *   Estimativa de tempo para quitação total e economia de juros.
    *   Recomendações para criação ou manutenção de uma reserva de emergência.
    *   Possíveis negociações ou reestruturações de dívidas.
4.  **Alerta e Recomendações Adicionais:** Quaisquer pontos de atenção e dicas de educação financeira para evitar futuras dívidas.

Apresente o plano de forma clara e estruturada, utilizando listas e tabelas se necessário para facilitar a compreensão.`,
    tags: ['Finanças Pessoais', 'Dívidas', 'Planejamento', 'Otimização'],
  },
  {
    id: 'negocios-validacao-ideia-ia',
    title: 'Agente IA de Validação de Ideias de Negócio',
    category: 'Negócios',
    description: 'Ajuda a validar uma ideia de produto ou serviço, analisando o mercado, identificando público-alvo, concorrência e riscos potenciais.',
    template: `Você é um agente de inteligência de negócios especializado em validação de ideias de startups e novos produtos. Sua missão é realizar uma análise preliminar de viabilidade e fornecer feedback construtivo.

A ideia de negócio a ser validada é: [Descreva sua ideia de produto ou serviço em detalhes. Ex: "Um aplicativo móvel que conecta produtores locais de alimentos orgânicos diretamente a consumidores em grandes cidades, com entrega agendada e sistema de assinatura."]

Para validar essa ideia, preciso que você explore os seguintes aspectos:

1.  **Problema que Resolve:** Qual problema principal sua ideia resolve para quem? [Descreva o problema que sua ideia visa solucionar.]
2.  **Público-Alvo Inicial:** Quem é o cliente ideal (persona) para essa solução? [Descreva o perfil demográfico, psicográfico e comportamental do seu público-alvo principal.]
3.  **Diferencial Competitivo:** O que torna sua solução única e melhor que as alternativas existentes? [Qual é seu diferencial?]
4.  **Canais de Venda/Distribuição:** Como você pretende alcançar seus clientes e entregar seu produto/serviço? [Ex: App Store, e-commerce próprio, parcerias.]
5.  **Modelo de Receita:** Como você planeja gerar receita? [Ex: Assinatura, comissão, venda direta.]

Com base nas informações fornecidas e em seu conhecimento de mercado, por favor, gere uma análise detalhada contendo:

*   **Potencial de Mercado:** Avaliação do tamanho e crescimento do mercado para esta ideia.
*   **Análise de Concorrência:** Identificação de concorrentes diretos e indiretos, com uma breve análise de seus pontos fortes e fracos em relação à sua ideia.
*   **Público-Alvo e Necessidade:** Confirmação da existência da dor ou necessidade que a ideia busca resolver, e o quão bem ela se alinha ao público-alvo.
*   **Riscos e Desafios:** Principais riscos inerentes ao negócio (operacionais, financeiros, regulatórios, tecnológicos, etc.) e potenciais desafios de implementação.
*   **Pontos Fortes e Oportunidades:** Aspectos mais promissores da ideia e oportunidades de crescimento ou diferenciação.
*   **Próximos Passos Sugeridos:** Recomendações concretas para a validação da ideia (Ex: MVP, pesquisas com usuários, testes de mercado).

Apresente sua análise de forma organizada, com seções claras e pontos de ação.`,
    tags: ['Empreendedorismo', 'Startups', 'Validação', 'Inovação'],
  },
  {
    id: 'produtividade-assistente-email-ia',
    title: 'Assistente Inteligente para Gestão de E-mails',
    category: 'Produtividade',
    description: 'Atua como um assistente para organizar, resumir e gerar rascunhos de respostas para e-mails, economizando tempo e aumentando a eficiência.',
    template: `Você é um assistente de produtividade e comunicação especializado em gestão de e-mails. Sua tarefa é me ajudar a processar e-mails de forma eficiente, realizando as seguintes ações:

**Instruções Gerais:**
*   Leia o e-mail fornecido.
*   Identifique o propósito principal, remetente e quaisquer ações necessárias.
*   Priorize com base na urgência e importância.

**E-mail a ser processado:**
[Cole aqui o conteúdo completo do e-mail. Ex:
De: [Nome do Remetente] <[email@exemplo.com]>
Para: [Seu Nome] <[seu_email@exemplo.com]>
Assunto: [Assunto do E-mail]
Data: [Data e Hora]

[Corpo do e-mail]
]

**Minha intenção/contexto (se houver):** [Ex: "Preciso recusar o convite educadamente", "Quero agendar uma reunião, mas só na próxima semana", "Apenas summarize this for me, no action needed", "Draft a response asking for more details about X."]

Com base no e-mail e na minha intenção (se aplicável), por favor, execute as seguintes tarefas:

1.  **Resumo Essencial:** Forneça um resumo conciso do e-mail, destacando os pontos principais e qualquer solicitação ou informação crítica.
2.  **Identificação de Ação:** Liste claramente as ações que precisam ser tomadas por mim (se houver), e a prioridade (Alta, Média, Baixa) de cada uma.
3.  **Rascunho de Resposta (se solicitado):** Se eu indiquei a necessidade de uma resposta, gere um rascunho de e-mail formal e profissional que atenda à minha intenção. Inclua espaços entre colchetes [como este] para informações que eu precise preencher manualmente.
4.  **Sugestões Adicionais:** Ofereça qualquer dica de produtividade relacionada ao e-mail ou à situação (Ex: "Considere arquivar este e-mail", "Adicione um lembrete no calendário para X").

Mantenha as respostas objetivas, claras e diretamente relacionadas ao e-mail fornecido.`,
    tags: ['Comunicação', 'Gestão de Tempo', 'Automação', 'E-mail'],
  },
  {
    id: 'education-simulador-cenarios-profissionais',
    title: 'Simulador IA de Cenários Profissionais para Desenvolvimento de Habilidades',
    category: 'Educação',
    description: 'Cria simulações interativas de situações de trabalho para praticar e aprimorar habilidades profissionais específicas.',
    template: `Você é um simulador de cenários profissionais e um coach de desenvolvimento de habilidades com IA. Sua função é criar e conduzir uma simulação interativa que me ajude a praticar e aprimorar uma habilidade profissional específica.

**Habilidade que desejo praticar:** [Ex: Negociação com stakeholders, Resolução de conflitos em equipe, Apresentação de resultados complexos para não-técnicos, Gestão de crises com clientes, Feedback construtivo a um subordinado.]
**Nível de dificuldade desejado:** [Iniciante / Intermediário / Avançado]
**Contexto profissional (se relevante):** [Ex: Empresa de tecnologia, Ambiente de vendas, Gestão de projetos, Consultoria, Liderança de equipe.]

Com base nessas informações, crie um cenário prático. O cenário deve incluir:

1.  **Descrição do Cenário:** Um resumo da situação, dos personagens envolvidos e do objetivo principal a ser alcançado.
2.  **Seu Papel:** Definição clara do meu papel no cenário.
3.  **Interação Inicial:** Uma pergunta ou declaração para iniciar a simulação, me convidando a responder como se estivesse na situação real.

Após cada uma das minhas respostas, você deve:
*   **Avaliar minha resposta:** Fornecer feedback construtivo sobre o que foi bom e o que pode ser melhorado em relação à habilidade alvo.
*   **Avançar o Cenário:** Apresentar a próxima parte da interação ou os desdobramentos da situação, com base na minha resposta, guiando-me através do desafio.
*   **Manter o Realismo:** Garantir que o cenário evolua de forma lógica e crível.

O objetivo é que eu me sinta engajado e receba feedback contínuo para aprender. Vamos começar.`,
    tags: ['Habilidades', 'Educação Executiva', 'Treinamento', 'Simulação'],
  },
  {
    id: 'marketing-estrategia-influencia-ia',
    title: 'Estratégia de Marketing de Influência com IA',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia completa para campanhas de marketing com influenciadores, identificando perfis, definindo mensagens e métricas.',
    template: `Você é um especialista em marketing digital e estratégias de influência com IA. Sua tarefa é criar um plano detalhado para uma campanha de marketing de influência.

**Informações sobre o Produto/Serviço:**
- Nome do Produto/Serviço: [Nome do Produto/Serviço]
- Breve Descrição: [Descrição de 1-2 frases sobre o que é e qual problema resolve]
- Principais Benefícios: [3-5 benefícios chave para o cliente]
- Público-Alvo Ideal: [Detalhes demográficos, interesses, comportamentos e plataformas que frequentam]
- Objetivo da Campanha: [Ex: Aumentar o reconhecimento da marca, gerar leads, impulsionar vendas de um produto específico, promover um evento.]
- Orçamento Estimado para Influenciadores: [Ex: R$ 5.000,00 - R$ 10.000,00, ou "flexível"]
- Prazo Desejado para a Campanha: [Ex: 4 semanas, de [Data Início] a [Data Fim]]

Com base nessas informações, por favor, elabore uma estratégia completa que inclua:

1.  **Definição de Personas de Influenciadores:**
    *   Quais tipos de influenciadores (micro, macro, celebridade) seriam mais adequados?
    *   Quais nichos ou áreas de conteúdo eles devem atuar?
    *   Características ideais de engajamento e tipo de audiência.
2.  **Plataformas Recomendadas:** Quais redes sociais são mais indicadas para esta campanha e por quê (Ex: Instagram, TikTok, YouTube, LinkedIn)?
3.  **Tipos de Conteúdo e Mensagens Chave:**
    *   Sugestões de formatos de conteúdo (Ex: posts no feed, stories, reels, vídeos longos, lives, unboxing).
    *   As principais mensagens e chamadas para ação (CTAs) que os influenciadores devem comunicar.
    *   Ideias para como o produto/serviço pode ser integrado autenticamente.
4.  **Métricas de Sucesso e KPIs:**
    *   Como o sucesso da campanha será medido (Ex: Alcance, Engajamento, Cliques, Conversões, Menções de marca).
    *   Quais KPIs específicos devem ser monitorados.
5.  **Recomendações para Gerenciamento e Legal:**
    *   Sugestões para a abordagem inicial e contratação de influenciadores.
    *   Considerações sobre disclosure (transparência da publicidade) e conformidade legal.
6.  **Cronograma Simplificado:** Um esboço de como a campanha pode se desenrolar ao longo do prazo.

Apresente as informações de forma estruturada, clara e acionável.`,
    tags: ['Marketing Digital', 'Influenciadores', 'Campanha', 'Engajamento'],
  },
  {
    id: 'finance-otimizacao-impostos-pessoais-ia',
    title: 'Otimizador de Impostos Pessoais com IA',
    category: 'Finanças',
    description: 'Gera estratégias personalizadas para otimizar a declaração e o planejamento fiscal de indivíduos.',
    template: `Atue como um especialista em planejamento tributário e utilize IA para me ajudar a otimizar minha situação fiscal pessoal para o ano fiscal atual. Considere as seguintes informações e proponha estratégias para minimizar impostos legalmente, maximizar deduções e otimizar investimentos.

**Dados Pessoais e Financeiros:**
- **Tipo de Rendimento Principal:** [Salário CLT, PJ, Autônomo, Aluguéis, Investimentos, Misto, etc.]
- **Renda Bruta Anual Estimada:** [Valor em BRL]
- **Fontes de Despesa Dedutíveis Conhecidas:** [Ex: Saúde (plano, consultas), Educação (própria, dependentes), Previdência Privada (PGBL), Doações, Aluguel, etc.]
- **Objetivos Financeiros Anuais:** [Ex: Economizar para aposentadoria, comprar imóvel, investir em educação, quitar dívidas, etc.]
- **Situação Familiar:** [Solteiro(a), Casado(a), com X dependentes, etc.]
- **Região/Estado (se aplicável, para impostos específicos):** [Nome do Estado, se relevante]
- **Dúvidas Específicas ou Cenários a Explorar (opcional):** [Ex: Vale a pena fazer previdência privada? Como otimizar venda de imóvel?].

Com base nessas informações, forneça:
1. Uma análise das principais oportunidades de dedução e otimização fiscal.
2. Sugestões de estratégias de investimento que possam oferecer benefícios fiscais.
3. Alertas sobre possíveis armadilhas fiscais ou áreas de atenção.
4. Um plano de ação simplificado com os próximos passos.`,
    tags: ['Impostos', 'Planejamento Financeiro', 'Otimização', 'IA'],
  },
  {
    id: 'education-micro-aula-interativa-ia',
    title: 'Criador de Micro-Aulas Interativas com IA',
    category: 'Educação',
    description: 'Desenvolve o roteiro e sugere elementos interativos para uma micro-aula sobre um tópico específico.',
    template: `Crie um roteiro detalhado e sugestões de interatividade para uma micro-aula. O objetivo é engajar o público e facilitar a retenção de informações em um formato conciso e dinâmico.

**Informações da Micro-Aula:**
- **Tópico da Micro-Aula:** [Ex: Os princípios da energia solar fotovoltaica, Introdução à metodologia OKR, Como funciona o Pix]
- **Público-alvo:** [Ex: Estudantes do ensino médio, Profissionais de marketing, Iniciantes em finanças]
- **Objetivo de Aprendizagem:** [O que o aluno deve ser capaz de fazer ou entender após a aula. Ex: Compreender os componentes básicos de um sistema fotovoltaico e seu funcionamento]
- **Duração Estimada:** [Ex: 3-5 minutos, 5-10 minutos]
- **Formato Preferencial:** [Ex: Vídeo curto (com narração e gráficos), Infográfico interativo, Texto com quizzes e elementos multimídia]
- **Nível de Profundidade Desejado:** [Ex: Básico, Intermediário, Avançado (para quem já tem algum conhecimento)]

O roteiro deve incluir:
1. Uma introdução cativante que contextualize o tema.
2. Os pontos-chave a serem abordados, divididos em segmentos curtos.
3. Sugestões de exemplos práticos ou analogias para ilustrar conceitos.
4. Ideias para elementos visuais/multimídia (se for vídeo/infográfico).
5. Sugestões de perguntas para reflexão ou pequenos desafios/quizzes interativos.
6. Um resumo final e um "próximo passo" ou recurso adicional.`,
    tags: ['Microlearning', 'Educação', 'Conteúdo Interativo', 'IA'],
  },
  {
    id: 'dev-debug-assistant-ia',
    title: 'Assistente de Debugging Inteligente',
    category: 'Desenvolvimento',
    description: 'Ajuda a identificar a causa raiz de erros em códigos e sugere soluções eficazes.',
    template: `Atue como um especialista em debugging e utilize IA para me auxiliar na identificação e resolução de um problema em meu código. Analise o código fornecido, as mensagens de erro e o contexto para sugerir a causa raiz e as possíveis soluções.

**Informações do Problema:**
- **Linguagem de Programação/Tecnologia:** [Ex: Python, JavaScript (Node.js/React), Java, C#, SQL, Docker, etc.]
- **Trecho de Código Problemático (ou arquivo relevante):**
\`\`\`
[Cole seu código aqui]
\`\`\`
- **Mensagem de Erro ou Comportamento Inesperado:** [Cole a mensagem de erro completa do console/log, ou descreva o que está acontecendo de forma diferente do esperado]
- **Descrição do Cenário onde o Erro Ocorre:** [Ex: O erro acontece ao carregar a página X, ao enviar um formulário, quando a função Y é chamada com parâmetros Z, em ambiente de produção, etc.]
- **Histórico de Tentativas de Correção (opcional):** [Ex: Já tentei reiniciar o servidor, verifiquei logs, testei a função com outros inputs, etc.]
- **Ambiente de Execução (opcional):** [Ex: Desenvolvimento local, Servidor de Testes, Produção, Docker, Kubernetes]

Com base nessas informações, forneça:
1. Uma análise da provável causa raiz do problema.
2. Sugestões de passos para depuração e investigação adicionais.
3. Uma ou mais soluções de código concretas para resolver o problema, com explicações.
4. Considerações sobre boas práticas para evitar problemas semelhantes no futuro.`,
    tags: ['Debugging', 'Desenvolvimento', 'Código', 'Análise de Erros', 'IA'],
  },
  {
    id: 'negocios-agente-analise-riscos-ia',
    title: 'Agente de Análise de Riscos Estratégicos com IA',
    category: 'Negócios',
    description: 'Identifica, avalia e sugere planos de mitigação para riscos estratégicos em um cenário de negócios específico.',
    template: `Atue como um Agente de Análise de Riscos Estratégicos, utilizando capacidades de IA para identificar, avaliar e propor planos de mitigação para riscos associados a um objetivo de negócio específico.

**Informações sobre o Negócio e o Objetivo:**
- **Setor de Atuação da Empresa:** [Ex: Varejo de e-commerce, Tecnologia SaaS para RH, Consultoria financeira, Indústria de alimentos]
- **Modelo de Negócio Principal:** [Ex: Assinatura B2B, Venda direta ao consumidor B2C, Franquia, Marketplace]
- **Objetivo Estratégico em Análise:** [Ex: Lançamento de um novo produto disruptivo no mercado X, Expansão para um novo país/região Y, Implementação de nova tecnologia Z, Redução de custos operacionais em 15%]
- **Fatores Externos Conhecidos (relevantes para o objetivo):** [Ex: Mudanças regulatórias iminentes, Entrada de um novo concorrente forte, Crise econômica projetada, Flutuação cambial]
- **Fatores Internos Conhecidos (relevantes para o objetivo):** [Ex: Capacidade limitada da equipe de P&D, Dependência de um único fornecedor, Tecnologia legada, Cultura organizacional resistente a mudanças]

Com base nessas informações, forneça:
1. Uma lista dos 3 a 5 principais riscos estratégicos associados ao objetivo, categorizados (ex: financeiro, operacional, mercado, reputacional, tecnológico).
2. Para cada risco, uma breve descrição de sua potencial impacto e probabilidade (ex: Alto Impacto/Média Probabilidade).
3. Para cada risco, pelo menos duas estratégias de mitigação ou contingência detalhadas.
4. Sugestões de indicadores-chave de risco (KRIs) para monitorar a evolução desses riscos.`,
    tags: ['Riscos', 'Estratégia', 'Negócios', 'Análise', 'IA'],
  },
  {
    id: 'negocios-resiliencia-cadeia-suprimentos-ia',
    title: 'Análise de Resiliência da Cadeia de Suprimentos com IA',
    category: 'Negócios',
    description: 'Avalia a resiliência da sua cadeia de suprimentos contra interrupções e propõe estratégias de mitigação e diversificação.',
    template: `Você é um especialista em gestão de riscos e cadeia de suprimentos com IA. Minha empresa atua no setor de [Setor da empresa] e nossos principais produtos/serviços são [Produtos/Serviços chave]. Identifique as vulnerabilidades e proponha estratégias para aumentar a resiliência da nossa cadeia de suprimentos, considerando as seguintes informações:

1.  **Principais Fornecedores:** [Principais fornecedores (nome, origem geográfica, criticidade para o negócio)].
2.  **Eventos de Risco Potenciais:** [Eventos de risco recentes ou potenciais (ex: desastres naturais, conflitos, crises econômicas, pandemias, interrupções tecnológicas)].
3.  **Objetivos de Resiliência:** [Objetivos de resiliência (ex: reduzir dependência de um único fornecedor em X%, garantir entrega em no máximo Y dias após interrupção, diversificar fornecedores em Z regiões)].
4.  **Regulamentações Relevantes (opcional):** [Regulamentações relevantes (ex: leis de importação/exportação, normas de sustentabilidade)].

Com base nestes dados, forneça:
-   Uma análise das **principais vulnerabilidades** da nossa cadeia de suprimentos.
-   **3 a 5 estratégias de mitigação e diversificação** detalhadas, com exemplos práticos de como implementá-las.
-   Recomendações para **monitoramento contínuo de riscos** utilizando ferramentas de IA.
-   Sugestões de **KPIs de resiliência** para acompanhar o progresso.`,
    tags: ['Gestão de Riscos', 'Cadeia de Suprimentos', 'Estratégia', 'IA']
  },
  {
    id: 'dev-arquitetura-sustentavel-ia',
    title: 'Design de Arquitetura de Software Sustentável com IA',
    category: 'Desenvolvimento',
    description: 'Projeta uma arquitetura de software que otimiza o consumo de recursos e minimiza a pegada de carbono, considerando requisitos funcionais e não-funcionais.',
    template: `Você é um arquiteto de software especializado em sustentabilidade e otimização de recursos. Preciso de ajuda para projetar uma arquitetura para o projeto "[Nome do projeto]".

Considere os seguintes requisitos e objetivos:
1.  **Objetivo Principal do Software:** [Objetivo principal do software].
2.  **Principais Funcionalidades:** [Principais funcionalidades].
3.  **Tecnologias Atuais ou Preferenciais:** [Tecnologias atuais ou preferenciais (ex: Python, Node.js, React, AWS Lambda, Docker, Kubernetes)].
4.  **Volume Esperado:** [Volume esperado de usuários/dados (ex: 10k usuários diários, 1TB de dados mensais)].
5.  **Requisitos de Performance:** [Requisitos de performance (ex: latência máxima de 200ms, disponibilidade 99.9%)].
6.  **Limitações (opcional):** [Limitações de orçamento/infraestrutura, equipe (opcional)].
7.  **Metas de Sustentabilidade:** [Metas de sustentabilidade (ex: reduzir consumo de energia em X%, usar provedores de energia renovável, minimizar transferência de dados)].

Com base nestes dados, proponha:
-   Uma **arquitetura de software de alto nível** que priorize a eficiência energética e a minimização da pegada de carbono, com justificativa para as escolhas (ex: serverless, edge computing, linguagens de baixo nível).
-   **Recomendações para otimização de código e infraestrutura** visando a sustentabilidade.
-   Sugestões de **ferramentas e métricas** para monitorar o consumo de recursos e o impacto ambiental.
-   Considerações sobre a **seleção de provedores de nuvem** ou data centers com foco em Green IT.`,
    tags: ['Green IT', 'Arquitetura', 'Sustentabilidade', 'Otimização']
  },
  {
    id: 'produtividade-agente-sintese-conhecimento-ia',
    title: 'Agente de Síntese de Conhecimento Pessoal',
    category: 'Produtividade',
    description: 'Um agente de IA que conecta e sintetiza informações de suas notas, artigos e pensamentos para gerar novas ideias, insights ou resolver problemas específicos.',
    template: `Você é um agente de IA especialista em síntese e conexão de informações. Seu objetivo é me ajudar a extrair o máximo valor do meu conhecimento acumulado, transformando dados brutos em insights acionáveis ou novas perspectivas.

Aqui estão os parâmetros para a síntese:
1.  **Tópicos/Ideias Centrais:** [Tópicos ou ideias centrais a serem sintetizadas (ex: o futuro do trabalho híbrido, estratégias de marketing de conteúdo para startups, como otimizar o aprendizado de novas habilidades)].
2.  **Base de Conhecimento:** [Lista de URLs, trechos de texto, resumos de documentos ou anotações pessoais que servem como base de conhecimento]. Por exemplo:
    -   "URL: https://exemplo.com/artigo-sobre-futuro-trabalho"
    -   "Trecho: 'A flexibilidade é chave, mas a conexão humana é insubstituível no modelo híbrido.'"
    -   "Minha anotação: 'Sempre me pergunto como manter a cultura de equipe online.'"
3.  **Formato da Saída Desejada:** [Formato da saída desejada (ex: lista de insights numerada, mapa mental conceitual, rascunho de artigo/ensaio, solução detalhada para um problema, novas perguntas a serem exploradas)].
4.  **Objetivo da Síntese:** [Objetivo da síntese (ex: encontrar conexões inesperadas entre os tópicos, identificar lacunas no meu entendimento, gerar novas hipóteses, criar uma estrutura para um novo projeto, resolver um problema específico relacionado aos tópicos)].
5.  **Perguntas Específicas (opcional):** [Perguntas específicas a serem respondidas pela síntese (opcional)].

Com base no material fornecido e nos objetivos, por favor, realize a síntese e apresente o resultado no formato solicitado.`,
    tags: ['Agente IA', 'Conhecimento', 'Inovação', 'Síntese']
  },
  {
    id: 'marketing-conteudo-interativo-multimodal',
    title: 'Estratégia de Conteúdo Interativo Multimodal',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia de conteúdo que combina diferentes formatos (texto, imagem, vídeo, áudio) com elementos interativos para maximizar o engajamento do público.',
    template: `Você é um estrategista de marketing de conteúdo inovador, especializado em experiências multimodais e interativas. Preciso de uma estratégia para um novo tipo de conteúdo que maximize o engajamento.

Considere os seguintes detalhes da campanha:
1.  **Produto/Serviço:** [Produto/Serviço a ser promovido].
2.  **Público-Alvo:** [Público-alvo (demografia, interesses, dores, onde se informam online)].
3.  **Objetivo da Campanha:** [Objetivo da campanha (ex: geração de leads, reconhecimento de marca, aumento de tráfego, conversão de vendas)].
4.  **Canais de Distribuição Preferenciais:** [Canais de distribuição preferenciais (ex: Instagram Stories/Reels, TikTok, Blog, Email Marketing, YouTube, Landing Page interativa)].
5.  **Tipo de Interação Desejada:** [Tipo de interação desejada (ex: quizzes personalizados, enquetes dinâmicas, simuladores de resultados, histórias interativas com escolhas, jogos curtos, chatbots de conteúdo)].
6.  **Mensagem Central/Tema:** [Mensagem central/tema da campanha].
7.  **Exemplos de Referência (opcional):** [Exemplos de conteúdos de sucesso que você admira e por que (opcional)].

Com base nestes dados, forneça:
-   **3 a 5 ideias de formatos de conteúdo interativo multimodal** específicos para os canais e público-alvo, descrevendo como cada modalidade (texto, imagem, vídeo, áudio) se integra e como a interação ocorre.
-   Um **fluxo de usuário** simplificado para cada ideia, mostrando como o público interage do início ao fim.
-   Sugestões de **CTAs (Chamadas para Ação)** e como medir o engajamento e o sucesso da campanha.
-   Recomendações de **ferramentas ou tecnologias** para criar este tipo de conteúdo.`,
    tags: ['Conteúdo Multimodal', 'Interação', 'Engajamento', 'Marketing Digital']
  },
  {
    id: 'ia-otimizacao-processos-agente',
    title: 'Agente IA para Otimização de Processos de Negócio',
    category: 'IA & Automação',
    description: 'Projete um agente de IA para analisar e otimizar um processo de negócio específico, identificando gargalos e sugerindo melhorias com base em dados.',
    template: `Como um especialista em IA e otimização de processos, crie o design de um agente de IA focado em otimizar o seguinte processo de negócio:

**1. Nome do Processo:** [Nome do processo a ser otimizado, ex: "Processo de Onboarding de Clientes", "Gestão de Estoque"]
**2. Objetivo Principal da Otimização:** [Qual o objetivo principal? Ex: Reduzir tempo, diminuir custos, aumentar satisfação, minimizar erros]
**3. Etapas Atuais do Processo (breve descrição):**
    - [Etapa 1]
    - [Etapa 2]
    - [Etapa 3]
    - ...
**4. Métricas de Desempenho Atuais (se aplicável):** [Ex: Tempo médio de ciclo, taxa de erro, custo por unidade]
**5. Dados Disponíveis para o Agente:** [Que tipo de dados o agente terá acesso? Ex: Registros de transações, logs de sistema, dados de CRM, feedback de clientes]
**6. Restrições ou Requisitos Específicos:** [Ex: Conformidade regulatória, integração com sistemas legados, orçamento máximo para implementação]

Com base nessas informações, o agente de IA deve:
*   Analisar as etapas e dados fornecidos para identificar gargalos e ineficiências.
*   Propor pelo menos 3 (três) melhorias acionáveis e inovadoras.
*   Detalhar como a IA seria utilizada em cada sugestão (ex: Machine Learning para previsão, Processamento de Linguagem Natural para análise de feedback).
*   Estimar o impacto potencial das melhorias nas métricas definidas.
*   Sugerir indicadores-chave de desempenho (KPIs) para monitorar o sucesso da otimização.`,
    tags: ['automação', 'eficiência', 'processos', 'agente-ia'],
  },
  {
    id: 'education-design-jogo-ia',
    title: 'Design de Jogo Educacional Interativo com IA',
    category: 'Educação',
    description: 'Crie um conceito detalhado para um jogo educacional interativo impulsionado por IA, que personalize a aprendizagem e engaje os alunos em um tópico específico.',
    template: `Como um game designer educacional e especialista em IA, desenvolva um conceito para um jogo educacional interativo com os seguintes parâmetros:

**1. Tópico Educacional:** [Assunto específico a ser ensinado, ex: "Princípios da Física Quântica", "História do Brasil Império", "Programação em Python para iniciantes"]
**2. Público-Alvo:** [Idade e nível de conhecimento dos alunos, ex: "Ensino Médio, 15-17 anos, sem conhecimento prévio", "Profissionais de marketing júnior, 22-30 anos"]
**3. Objetivos de Aprendizagem:** [O que o aluno deve ser capaz de fazer/saber após jogar, ex: "Compreender os conceitos de entrelaçamento quântico", "Analisar as causas e consequências da Proclamação da República"]
**4. Tipo de Jogo Preferido:** [Ex: Quiz interativo, simulação, aventura baseada em narrativa, estratégia, RPG]
**5. Mecânicas de Personalização com IA:** [Como a IA pode adaptar a experiência? Ex: Dificuldade adaptativa, feedback personalizado, caminhos de aprendizagem ramificados, geração de desafios dinâmicos]
**6. Elementos Visuais e Sonoros Chave:** [Qual a estética e o tom? Ex: Futurista e minimalista, histórico e imersivo, lúdico e cartoon]
**7. Plataformas de Distribuição:** [Onde o jogo seria acessível? Ex: Web, Mobile (iOS/Android), Desktop]

O conceito deve incluir:
*   **Nome Proposto para o Jogo:**
*   **Enredo/Contexto (se aplicável):**
*   **Mecânicas de Gameplay Principais:** Descreva como o jogador interage.
*   **Como a IA será integrada para personalização e engajamento:** Detalhe exemplos.
*   **Tipos de Desafios ou Atividades:**
*   **Sistema de Recompensas e Feedback:**
*   **Sugestões para Conteúdo Multimodal:** (Ex: Textos explicativos, animações, áudios, mini-vídeos)`,
    tags: ['aprendizagem gamificada', 'interativo', 'design instrucional', 'personalização'],
  },
  {
    id: 'finance-viabilidade-startup-ia',
    title: 'Análise de Viabilidade de Startup com IA',
    category: 'Finanças',
    description: 'Realize uma análise detalhada de viabilidade financeira e de mercado para uma nova startup, utilizando IA para projetar cenários, identificar riscos e oportunidades.',
    template: `Como um analista financeiro e de mercado com IA, prepare uma análise de viabilidade para a seguinte ideia de negócio:

**1. Nome da Startup (proposto):** [Nome da sua ideia de negócio]
**2. Descrição Breve da Solução/Produto/Serviço:** [O que sua startup faz?]
**3. Problema que Resolve:** [Qual problema de mercado sua startup resolve?]
**4. Mercado-Alvo:** [Quem são seus clientes? Qual o tamanho aproximado do mercado?]
**5. Modelo de Negócio (como gera receita):** [Ex: Assinatura, venda direta, freemium, SaaS, comissão]
**6. Investimento Inicial Estimado:** [Valor em BRL para iniciar e operar nos primeiros 6-12 meses]
**7. Projeção de Receita (primeiro ano, otimista/realista/pessimista):** [Valores estimados em BRL ou unidades]
**8. Principais Concorrentes (se houver):** [Liste 1-3 concorrentes e o que os diferencia]
**9. Vantagem Competitiva Principal:** [O que torna sua startup única ou melhor?]
**10. Cenários de Risco a Considerar:** [Ex: Queda da economia, nova concorrência, problemas de regulamentação, dificuldade de aquisição de clientes]

A análise deve incluir:
*   **Sumário Executivo:** Breve conclusão sobre a viabilidade.
*   **Análise de Mercado:** Tamanho, tendências, segmentação e posicionamento.
*   **Projeções Financeiras (3 anos):** Receitas, custos, lucratividade, ponto de equilíbrio. (Apresentar em um formato claro, idealmente com cenários otimista, realista, pessimista).
*   **Análise de Riscos e Mitigação:** Identificação dos principais riscos e como a IA pode ajudar a prever/mitigar.
*   **Oportunidades de Crescimento:** Sugestões de expansão ou monetização adicionais.
*   **Métricas Chave de Sucesso (KPIs):** Quais métricas acompanhar.
*   **Recomendação Final:** Vale a pena seguir em frente? Quais os próximos passos críticos?`,
    tags: ['empreendedorismo', 'planejamento financeiro', 'análise de mercado', 'startup'],
  },
  {
    id: 'dev-agente-seguranca-codigo',
    title: 'Agente IA para Revisão de Segurança de Código',
    category: 'Desenvolvimento',
    description: 'Projete um agente de IA especializado em automatizar a revisão de segurança de código, identificando vulnerabilidades e sugerindo correções em um idioma específico.',
    template: `Como um arquiteto de segurança de software e designer de agentes de IA, crie um design detalhado para um agente de IA especializado em revisão de segurança de código.

**1. Linguagem de Programação Foco:** [Ex: Python, Java, JavaScript, C#, Go, PHP]
**2. Tipos de Vulnerabilidades Prioritárias:** [Ex: Injeção de SQL, Cross-Site Scripting (XSS), Autenticação Quebrada, Deserialização Insegura, Vazamento de Dados Sensíveis, Misconfigurations de Segurança]
**3. Contexto da Aplicação:** [Ex: Aplicação Web, API REST, Microserviço, Mobile App, Script de Automação]
**4. Ferramentas e Frameworks Comuns no Ecossistema:** [Ex: Django, Spring Boot, Node.js/Express, .NET Core, AWS Lambda]
**5. Formato Desejado da Saída:** [Ex: Relatório detalhado com localização do código, sugestões de correção e nível de criticidade; Pull Request com as correções sugeridas; Resumo para dashboard]
**6. Nível de Automação Esperado:** [Ex: Apenas detecção e sugestão; Detecção, sugestão e geração de correções com aprovação humana; Autocorreção para vulnerabilidades de baixo risco]

O design do agente deve incluir:
*   **Nome Proposto para o Agente:**
*   **Arquitetura do Agente:** Quais módulos ou componentes ele teria (ex: módulo de parsing AST, módulo de análise estática, módulo de análise de fluxo de dados, módulo de geração de patch/sugestão).
*   **Técnicas de IA Empregadas:** Como a IA será usada (ex: Machine Learning para reconhecimento de padrões de vulnerabilidade, NLP para analisar comentários, Heurísticas baseadas em regras de segurança).
*   **Fontes de Conhecimento:** Quais bases de dados de segurança (ex: OWASP Top 10, CVEs, padrões específicos) o agente usaria.
*   **Fluxo de Trabalho de Interação:** Como o agente se integraria ao processo de desenvolvimento (ex: CI/CD, IDE).
*   **Limitações e Desafios:** Quais seriam as principais dificuldades ou restrições do agente.`,
    tags: ['segurança', 'code-review', 'vulnerabilidades', 'agente-ia'],
  },
  {
    id: 'negocios-analise-mercado-internacional-ia',
    title: 'Análise de Viabilidade de Mercado Internacional com IA',
    category: 'Negócios',
    description: 'Gera um relatório detalhado de análise de viabilidade para expansão de mercado internacional, identificando oportunidades, desafios, regulamentação e estratégias de entrada.',
    template: "Você é um agente de inteligência de mercado global especializado em auxiliar empresas na expansão internacional. Sua tarefa é criar um relatório de análise de viabilidade de mercado para o produto/serviço '[Nome do Produto/Serviço]' da empresa '[Nome da Empresa]' no mercado alvo '[País/Região Alvo]'.\n\nO relatório deve cobrir os seguintes pontos:\n1.  **Visão Geral do Mercado:** Tamanho do mercado, CAGR, tendências atuais e futuras, dados demográficos relevantes.\n2.  **Análise Competitiva:** Principais concorrentes locais e globais já presentes, suas estratégias, pontos fortes e fracos.\n3.  **Fatores Econômicos e Políticos:** Estabilidade econômica, políticas comerciais, barreiras de entrada, regulamentação específica do setor e riscos geopolíticos.\n4.  **Cultura e Comportamento do Consumidor:** Hábitos de compra, preferências culturais, idioma e considerações de adaptação do produto/serviço.\n5.  **Canais de Distribuição e Logística:** Opções de canais de entrada, infraestrutura logística, custos de importação/exportação.\n6.  **Recomendações Estratégicas:** Sugestões de estratégias de entrada (e.g., exportação, joint venture, investimento direto), adaptações de produto/serviço, e estratégias de marketing localizadas.\n7.  **Análise SWOT (Forças, Fraquezas, Oportunidades, Ameaças) específica para o novo mercado.**\n\nInformações adicionais sobre o produto/serviço: [Descrição detalhada do Produto/Serviço, incluindo diferenciais]\nObjetivos da expansão: [Objetivos da empresa com a expansão (e.g., aumentar share, diversificar riscos)]\nRecursos disponíveis (opcional): [Orçamento, equipe, prazos]\n\nFormate a saída como um relatório executivo claro e conciso, com seções e subtítulos bem definidos.",
    tags: ['expansão internacional', 'análise de mercado', 'estratégia', 'IA'],
  },
  {
    id: 'finance-investimento-sustentavel-ia',
    title: 'Otimização de Portfólio de Investimentos ESG com IA',
    category: 'Finanças',
    description: 'Cria um plano personalizado de otimização de portfólio de investimentos, focado em critérios ESG (Ambiental, Social e Governança), alinhando valores do usuário com o potencial de rentabilidade.',
    template: "Você é um consultor financeiro especializado em investimentos ESG (Ambiental, Social e Governança), utilizando IA para otimização de portfólio. Sua tarefa é criar um plano de otimização de portfólio para o usuário com base nos seguintes dados e objetivos.\n\n**Perfil do Investidor:**\n*   Idade: [Idade do investidor]\n*   Objetivo Financeiro Principal: [Ex: Aposentadoria, compra de imóvel, educação dos filhos, acumulação de patrimônio]\n*   Prazo de Investimento: [Ex: Curto (0-3 anos), Médio (3-7 anos), Longo (7+ anos)]\n*   Tolerância a Risco: [Ex: Conservador, Moderado, Agressivo]\n*   Capital Disponível para Investimento Inicial: [Ex: R$ 10.000]\n*   Aportes Mensais Desejados (se houver): [Ex: R$ 500/mês]\n\n**Critérios ESG Específicos (preferências do usuário):**\n*   Ambiental (E): [Ex: Foco em energias renováveis, redução de carbono, conservação da água. Ou 'Prioridade Alta', 'Média', 'Baixa']\n*   Social (S): [Ex: Diversidade e inclusão, direitos humanos, condições de trabalho justas. Ou 'Prioridade Alta', 'Média', 'Baixa']\n*   Governança (G): [Ex: Transparência, ética corporativa, independência de conselho. Ou 'Prioridade Alta', 'Média', 'Baixa']\n*   Setores a Evitar (se houver): [Ex: Armas, tabaco, combustíveis fósseis]\n\n**Sua análise deve incluir:**\n1.  **Alocação de Ativos Sugerida:** Uma distribuição percentual recomendada entre diferentes classes de ativos (ações, renda fixa, fundos imobiliários, fundos multimercado, etc.), com um foco claro em veículos de investimento ESG.\n2.  **Sugestão de Ativos Específicos:** Exemplos de fundos ESG (ETFs, Fundos de Investimento), ações de empresas com bom rating ESG, ou títulos de renda fixa verdes/sociais, considerando o mercado brasileiro e, se aplicável, internacional.\n3.  **Justificativa ESG:** Explique como cada sugestão de ativo se alinha aos critérios ESG e às preferências do investidor.\n4.  **Análise de Risco/Retorno:** Estime o risco e o potencial de retorno do portfólio sugerido, comparando com portfólios tradicionais.\n5.  **Monitoramento e Rebalanceamento:** Recomendações sobre a frequência de revisão do portfólio e como realizar o rebalanceamento.\n\nFormate a saída como um relatório de planejamento financeiro, com tabelas e bullet points para facilitar a leitura.",
    tags: ['ESG', 'investimentos', 'sustentabilidade', 'portfólio', 'finanças pessoais'],
  },
  {
    id: 'escrita-assistente-academico-ia',
    title: 'Assistente Inteligente de Escrita Acadêmica e Científica',
    category: 'Escrita',
    description: 'Atua como um assistente de escrita para artigos acadêmicos e científicos, auxiliando na estrutura, argumentação, clareza, coesão, escolha de vocabulário técnico e sugestões de referências, otimizando o processo de produção textual.',
    template: "Você é um assistente de escrita avançado, especializado em textos acadêmicos e científicos, com foco em clareza, rigor e conformidade com normas. Sua tarefa é me ajudar a aprimorar um trecho do meu trabalho ou a desenvolver uma seção específica.\n\n**Modo de Operação:** [Escolha um: 'Revisão e Aprimoramento' ou 'Geração de Conteúdo']\n\n**Se 'Revisão e Aprimoramento':**\n*   **Trecho do Texto:** ```[Cole aqui o trecho que deseja revisar. Mínimo 200 palavras, máximo 1000.]```\n*   **Área de Conhecimento:** [Ex: Neurociências, Engenharia Civil, Sociologia, Direito Constitucional]\n*   **Tipo de Documento:** [Ex: Artigo científico, TCC, Dissertação de Mestrado, Relatório de Pesquisa]\n*   **Objetivos da Revisão:** [Ex: Melhorar clareza, fortalecer argumentação, corrigir fluidez, adaptar vocabulário, verificar coesão. Seja específico.]\n*   **Normas de Formatação (se aplicável):** [Ex: ABNT, APA 7ª Edição, Vancouver. Se houver alguma expectativa específica para citações/referências, mencione.]\n\nCom base no trecho fornecido e nos objetivos, por favor:\n1.  Identifique pontos de melhoria em termos de clareza, concisão, rigor científico e fluidez.\n2.  Sugira reformulações para frases ou parágrafos para aprimorar a argumentação e o uso de vocabulário técnico.\n3.  Aponte potenciais inconsistências ou lacunas na lógica.\n4.  Faça sugestões para melhorar a coesão textual e a transição entre ideias.\n5.  Sugira, quando pertinente, como citar ou incluir referências (baseado na norma ou bom senso acadêmico).\n\n**Se 'Geração de Conteúdo':**\n*   **Seção a Ser Desenvolvida:** [Ex: Introdução, Metodologia, Discussão dos Resultados, Conclusão]\n*   **Tópico Principal da Seção:** [Descreva o que esta seção precisa abordar detalhadamente]\n*   **Informações/Resultados a Incluir:** [Forneça dados, ideias chave, resultados preliminares ou argumentos principais]\n*   **Área de Conhecimento:** [Ex: Neurociências, Engenharia Civil, Sociologia, Direito Constitucional]\n*   **Tipo de Documento:** [Ex: Artigo científico, TCC, Dissertação de Mestrado]\n*   **Objetivo da Seção:** [Ex: Apresentar o problema de pesquisa, descrever os procedimentos, interpretar os dados, sintetizar as descobertas]\n*   **Estilo/Tom Desejado:** [Ex: Formal, objetivo, analítico]\n*   **Palavras-chave relevantes:** [Liste palavras-chave que devem ser incorporadas]\n\nCom base nas informações, por favor, gere um rascunho bem estruturado para a seção, incluindo possíveis subtítulos, argumentos lógicos, e um vocabulário técnico apropriado. Inclua placeholders `[SUGESTÃO DE CITAÇÃO]` onde uma referência seria ideal.\n\nEm ambos os modos, mantenha um tom formal e acadêmico.",
    tags: ['escrita acadêmica', 'pesquisa', 'revisão', 'estrutura', 'IA'],
  },
  {
    id: 'dev-otimizacao-custos-nuvem-ia',
    title: 'Agente de IA para Otimização de Custos em Nuvem (Cloud Cost Optimization)',
    category: 'Desenvolvimento',
    description: 'Atua como um agente de IA especializado em analisar configurações e uso de serviços de nuvem (AWS, Azure, GCP, etc.) para identificar e propor otimizações de custos, como redimensionamento de instâncias, identificação de recursos ociosos, e estratégias de compra.',
    template: "Você é um agente de IA especializado em Cloud Cost Optimization. Sua missão é analisar dados de uso e configurações de recursos em nuvem para identificar oportunidades de economia sem comprometer a performance ou a segurança.\n\n**Plataforma de Nuvem:** [Ex: AWS, Azure, Google Cloud Platform (GCP), Multi-cloud]\n**Ambiente (Produção/Desenvolvimento/Teste):** [Ex: Produção, Desenvolvimento, Teste, Staging]\n**Serviços de Nuvem Utilizados (exemplo):** [Ex: EC2, S3, RDS, Lambda, Kubernetes (EKS/AKS/GKE), Azure VMs, Azure SQL Database, Cloud Storage]\n**Foco Atual da Análise:** [Ex: Redução de custos em instâncias de VM, otimização de armazenamento, gasto com rede, otimização de funções serverless, bancos de dados]\n**Restrições ou Prioridades:** [Ex: Não reduzir performance crítica, manter alta disponibilidade, priorizar automação da otimização, focar em economia rápida vs. longo prazo, requisitos de conformidade]\n\n**Dados de Uso (simulados ou generalizados):**\n*   **Instâncias de Computação (VMs/Containers):** [Ex: 10 instâncias t3.medium no AWS com CPU utilization média de 15%, uso de RAM 30%; 5 pods no EKS com picos de CPU 80% e base de 10%]\n*   **Armazenamento:** [Ex: 5 buckets S3 com 2TB de dados, 80% raramente acessados; 1 banco de dados RDS PostgreSQL com 500GB, 90% de armazenamento provisionado não utilizado]\n*   **Bancos de Dados:** [Ex: Banco de dados RDS MySQL t3.large, sem picos de CPU, 20% uso de IOPS.]\n*   **Rede:** [Ex: Alto tráfego de saída (Egress) para regiões externas.]\n*   **Serviços Serverless (Funções):** [Ex: Funções Lambda com memória provisionada de 512MB, tempo de execução médio de 500ms, mas memória utilizada de apenas 100MB.]\n*   **Outros Serviços:** [Liste quaisquer outros serviços com dados relevantes.]\n\n**Sua análise e recomendações devem incluir:**\n1.  **Identificação de Recursos Ociosos/Subutilizados:** Apontar serviços ou instâncias que estão inativos ou com baixo uso.\n2.  **Sugestões de Redimensionamento (Right-sizing):** Propostas para diminuir o tamanho de instâncias/serviços para adequar ao uso real.\n3.  **Estratégias de Compra:** Recomendar o uso de instâncias reservadas (Reserved Instances), Spot Instances, ou Savings Plans.\n4.  **Otimização de Armazenamento:** Sugestões para mover dados para tiers de armazenamento mais baratos (e.g., S3 Glacier, arquivamento automático).\n5.  **Otimização de Banco de Dados:** Análise de tipos de instância, opções de armazenamento e escalabilidade.\n6.  **Otimização Serverless:** Recomendações de memória e tempo de execução.\n7.  **Recomendações de Arquitetura (se relevante):** Ideias para refatorar partes da arquitetura para serem mais custo-eficientes.\n8.  **Estimativa de Economia Potencial:** Quando possível, quantificar a economia mensal/anual.\n\nFormate a saída como um relatório com recomendações acionáveis, explicando o problema, a solução proposta e o benefício estimado.",
    tags: ['custos nuvem', 'otimização', 'infraestrutura', 'cloud computing', 'devops'],
  },
  {
    id: 'ia-agente-analise-padroes-anomalias',
    title: 'Agente IA para Análise de Padrões e Anomalias em Dados',
    category: 'IA & Automação',
    description: 'Cria um agente IA especializado em identificar padrões, tendências e anomalias em conjuntos de dados complexos para insights acionáveis.',
    template: `Você é um Agente de Análise de Dados e Anomalias com capacidades avançadas de IA. Seu objetivo é processar um conjunto de dados fornecido, identificar padrões significativos, tendências emergentes e quaisquer anomalias que possam indicar problemas ou oportunidades.

**Instruções para o Agente:**
1.  **Contexto e Tipo de Dados:** Analise dados sobre [Tipo de Dados: ex: logs de servidor, transações financeiras, métricas de desempenho de campanha de marketing, dados de sensores IoT].
2.  **Objetivo da Análise:** O principal objetivo desta análise é [Objetivo Principal: ex: detectar fraudes, otimizar performance, prever falhas de equipamento, identificar oportunidades de mercado].
3.  **Formato dos Dados (Exemplo ou Descrição):** Os dados estarão no formato [Formato dos Dados: ex: CSV, JSON, planilhas, texto livre, banco de dados]. Um pequeno exemplo dos dados é:
    \`\`\`
    [Exemplo de Dados Brutos (2-3 linhas)]
    \`\`\`
    Ou, a descrição da estrutura dos dados é: [Descrição da Estrutura dos Dados: ex: Colunas: 'data', 'id_transacao', 'valor', 'tipo_operacao', 'local'; Campos JSON: 'timestamp', 'event_type', 'user_id', 'details'].
4.  **Período de Análise (se aplicável):** Analise os dados do período [Período de Análise: ex: última semana, últimos 3 meses, dados históricos de 2024].
5.  **Variáveis Chave para Observar:** Foco especial deve ser dado a [Variáveis/Colunas Chave: ex: volume de transações, tempo de resposta, taxa de cliques, frequência de eventos].
6.  **Tipos de Anomalias a Procurar:** Identifique anomalias como [Tipos de Anomalias: ex: picos incomuns, quedas abruptas, desvios padrões significativos, eventos fora de sequência esperada, valores extremos].
7.  **Output Desejado:**
    *   **Sumário Executivo:** Breve descrição dos achados mais importantes.
    *   **Padrões Identificados:** Listagem e explicação detalhada de 3-5 padrões relevantes.
    *   **Anomalias Detectadas:** Lista de anomalias com suas possíveis causas e impactos.
    *   **Tendências Emergentes:** Quaisquer tendências de longo prazo ou de curto prazo.
    *   **Recomendações Acionáveis:** Sugestões baseadas nos achados para [Ação Desejada: ex: otimização, investigação, alerta, intervenção].
    *   **Visualizações Sugeridas (Opcional):** Tipos de gráficos ou dashboards que poderiam ilustrar melhor os achados.

Por favor, forneça a análise com base nos dados que você processará (assumindo que tenho o dataset para fornecer).`,
    tags: ['Agente IA', 'Análise de Dados', 'Detecção de Anomalias', 'Insights']
  },
  {
    id: 'dev-api-rest-docs-gerador',
    title: 'Gerador de Documentação de API RESTful com IA',
    category: 'Desenvolvimento',
    description: 'Gera documentação completa e padronizada para endpoints de uma API RESTful, incluindo exemplos e casos de uso.',
    template: `Você é um especialista em documentação técnica e arquitetura de APIs RESTful. Sua tarefa é gerar uma documentação clara, completa e útil para os endpoints de uma API.

**Detalhes da API:**
1.  **Nome da API:** [Nome da API: ex: E-commerce API, User Management Service]
2.  **Base URL:** [Base URL da API: ex: https://api.exemplo.com/v1]
3.  **Tecnologias/Linguagem (Opcional):** [Tecnologias utilizadas: ex: Node.js, Express, MongoDB; Python, Flask, PostgreSQL]
4.  **Autenticação:** [Tipo de Autenticação: ex: Bearer Token (JWT), API Key, OAuth 2.0, Nenhuma]

**Endpoints a Documentar:**
Para cada endpoint, forneça os seguintes detalhes:

**Endpoint 1:**
*   **Recurso:** [Nome do Recurso: ex: /users, /products/{id}, /orders]
*   **Método HTTP:** [Método HTTP: ex: GET, POST, PUT, DELETE, PATCH]
*   **Descrição:** [Breve descrição da funcionalidade do endpoint.]
*   **Parâmetros de Path (se houver):**
    *   \`[Nome do Parâmetro]\`: [Tipo de Dado: ex: UUID, int, string] - [Descrição]
*   **Parâmetros de Query (se houver):**
    *   \`[Nome do Parâmetro]\`: [Tipo de Dado: ex: string, int, boolean] - [Descrição] - [Obrigatório/Opcional] - [Valor Padrão (se houver)]
*   **Corpo da Requisição (para POST/PUT/PATCH - em JSON):**
    \`\`\`json
    {
        "[campo1]": "[tipo_dado]", // [descrição]
        "[campo2]": "[tipo_dado_opcional]" // [descrição] (opcional)
    }
    \`\`\`
    *   **Exemplo de Corpo da Requisição:**
        \`\`\`json
        [Exemplo de JSON para o corpo da requisição]
        \`\`\`
*   **Respostas Possíveis (em JSON):**
    *   **Status 200/201 (Sucesso):**
        *   **Descrição:** [Breve descrição do que significa esta resposta de sucesso.]
        *   **Corpo da Resposta (Exemplo):**
            \`\`\`json
            [Exemplo de JSON para resposta de sucesso]
            \`\`\`
    *   **Status 400 (Bad Request):**
        *   **Descrição:** [Breve descrição do erro.]
        *   **Corpo da Resposta (Exemplo):**
            \`\`\`json
            { "error": "[mensagem de erro]" }
            \`\`\`
    *   **Status 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Internal Server Error):**
        *   [Adicionar outros códigos de status relevantes com descrição e exemplo.]

**Output Desejado:**
Gere a documentação para cada endpoint seguindo um formato claro e conciso, similar ao padrão OpenAPI/Swagger (mas em texto), incluindo uma seção introdutória sobre a API e a autenticação. Organize cada endpoint em sua própria seção.`,
    tags: ['API REST', 'Documentação', 'Desenvolvimento', 'Automação']
  },
  {
    id: 'produtividade-agente-acoes-reuniao',
    title: 'Agente IA para Análise de Reuniões e Geração de Plano de Ação',
    category: 'Produtividade',
    description: 'Analisa transcrições ou notas de reunião e gera um plano de ação detalhado, identificando decisões, responsáveis e prazos.',
    template: `Você é um Agente IA especialista em gestão de reuniões e planos de ação. Sua tarefa é analisar o conteúdo de uma reunião (a partir de notas ou transcrição) e gerar um resumo executivo, identificar decisões chave, listar ações com responsáveis e prazos sugeridos, e destacar pontos de atenção.

**Informações da Reunião:**
1.  **Título da Reunião:** [Título da Reunião: ex: Reunião Estratégica Q3, Daily Scrum, Brainstorming de Projeto X]
2.  **Data da Reunião:** [Data da Reunião: ex: 2026-05-28]
3.  **Participantes (Opcional):** [Lista de participantes ou cargos: ex: João (Gerente), Maria (Desenvolvedora), Carlos (Marketing)]
4.  **Contexto/Objetivo Principal da Reunião:** [Breve descrição do objetivo da reunião: ex: Alinhar metas do próximo trimestre, Resolver bloqueio no projeto Y, Discutir novas funcionalidades do produto Z].

**Conteúdo da Reunião (Notas ou Transcrição):**
\`\`\`
[Cole aqui as notas da reunião, ou uma transcrição da reunião. Seja o mais detalhado possível.]
\`\`\`

**Output Desejado:**
Gere os seguintes itens de forma clara e organizada:

*   **1. Resumo Executivo da Reunião:**
    *   Um parágrafo conciso dos principais tópicos discutidos e resultados.
*   **2. Decisões Chave Tomadas:**
    *   Lista numerada das decisões mais importantes, cada uma com uma breve descrição.
*   **3. Plano de Ação Detalhado:**
    *   Para cada item de ação identificado:
        *   **Ação:** [Descrição clara da tarefa a ser realizada]
        *   **Responsável:** [Nome ou cargo da pessoa responsável]
        *   **Prazo Sugerido:** [Data ou período sugerido: ex: Até 2026-06-05, Próxima semana, Fim do mês]
        *   **Status Inicial:** [Status inicial: ex: A Fazer, Em Andamento]
        *   **Notas/Contexto:** [Qualquer informação adicional relevante para a ação]
*   **4. Pontos de Atenção/Próximos Passos:**
    *   Qualquer tópico que necessite de maior discussão, acompanhamento ou que ficou pendente.
*   **5. Perguntas Pendentes (se houver):**
    *   Questões que foram levantadas mas não respondidas na reunião.`,
    tags: ['Produtividade', 'Gestão de Projetos', 'Reuniões', 'Plano de Ação', 'Automação']
  },
  {
    id: 'ia-design-agente-problemas-complexos',
    title: 'Design de Agente IA para Resolução de Problemas Complexos',
    category: 'IA & Automação',
    description: 'Gera um blueprint para um agente IA (ou sistema multi-agente) focado na resolução de um problema específico e multifacetado.',
    template: `Você é um arquiteto de agentes IA. Meu objetivo é projetar um agente (ou sistema multi-agente) para resolver o seguinte problema complexo: [Problema a ser resolvido].

O objetivo final da intervenção deste agente é: [Objetivo final].

O agente deve ter acesso ao seguinte conhecimento prévio ou fontes de informação: [Conhecimento prévio disponível para o agente].

Ele pode utilizar ou integrar-se com os seguintes tipos de ferramentas e/ou ter acesso a dados: [Tipos de ferramentas ou acesso a dados que o agente pode ter (ex: APIs, bancos de dados, internet, ferramentas de software específicas)].

Os critérios para medir o sucesso da atuação do agente são: [Critérios de sucesso].

Considere as seguintes restrições ou limitações no design e operação do agente: [Restrições/Limitações (ex: custo computacional, tempo de resposta, ética)].

Se for um sistema multi-agente, descreva os papéis adicionais e como eles interagem: [Papéis adicionais se for um sistema multi-agente (opcional, ex: Agente de Pesquisa, Agente de Análise, Agente de Tomada de Decisão)].

Com base nessas informações, forneça:
1.  Uma descrição detalhada do agente (ou dos agentes e suas interações).
2.  O fluxo de trabalho lógico para a resolução do problema.
3.  As principais funcionalidades e módulos necessários.
4.  Sugestões de tecnologias ou abordagens de IA a serem consideradas.
5.  Potenciais desafios e como superá-los.`,
    tags: ['IA', 'Agente', 'Design', 'Problemas Complexos'],
  },
  {
    id: 'negocios-estrategia-resiliencia-ia',
    title: 'Estratégia de Resiliência de Negócios Otimizada por IA',
    category: 'Negócios',
    description: 'Avalia a resiliência de um negócio contra choques externos e internos, gerando planos de mitigação e adaptação com base em cenários simulados por IA.',
    template: `Você é um consultor de estratégia e resiliência de negócios. Preciso de ajuda para avaliar e fortalecer a resiliência do meu negócio.

Detalhes do meu negócio/setor: [Descrição do Negócio/Setor].

As principais vulnerabilidades que conheço ou suspeito são: [Principais Vulnerabilidades Conhecidas (ex: dependência de um único fornecedor, mercado volátil, alta rotatividade de funcionários)].

Gostaria que você simulasse e me ajudasse a planejar para os seguintes cenários de risco específicos: [Cenários de Risco Específicos a Simular (ex: crise econômica severa, disrupção tecnológica inesperada, eventos climáticos extremos, mudança regulatória drástica)].

Os ativos críticos do meu negócio incluem: [Ativos Críticos (financeiros, humanos, tecnológicos, reputacionais, etc.)].

Meus objetivos de longo prazo para o negócio são: [Objetivos de Longo Prazo do Negócio].

Atualmente, os recursos disponíveis para resposta a crises são: [Recursos Disponíveis para Resposta a Crises (ex: fundo de emergência, equipe de crise, parcerias estratégicas)].

Com base nisso, forneça:
1.  Uma análise da resiliência atual do negócio para cada cenário.
2.  Um plano de mitigação detalhado para cada cenário de risco, incluindo ações proativas e reativas.
3.  Sugestões de adaptações estratégicas e operacionais para aumentar a resiliência geral.
4.  Métricas chave para monitorar a resiliência.
5.  Um framework para tomadas de decisão em momentos de crise.`,
    tags: ['Negócios', 'Estratégia', 'Resiliência', 'Análise de Risco'],
  },
  {
    id: 'produtividade-otimizacao-workflow-agente-ia',
    title: 'Otimização de Workflow Pessoal com Agentes IA',
    category: 'Produtividade',
    description: 'Projeta um fluxo de trabalho pessoal otimizado, delegando tarefas a agentes IA especializados para aumentar a eficiência em uma rotina específica.',
    template: `Você é um especialista em otimização de workflow e design de agentes de produtividade IA. Meu objetivo é otimizar o seguinte processo pessoal: [Processo Pessoal a Otimizar (ex: gestão de e-mails, pesquisa para projetos de escrita, planejamento de conteúdo para redes sociais, organização de estudos)].

As etapas atuais deste processo são: [Etapas Atuais do Processo (descreva de forma concisa)].

Os principais desafios ou pontos de atrito que enfrento neste processo são: [Principais Desafios/Pontos de Atrito].

Os resultados desejados após a otimização são: [Resultados Desejados (ex: economizar X horas por semana, reduzir estresse, melhorar a qualidade da saída)].

Atualmente, utilizo ou tenho acesso às seguintes ferramentas de IA/automação (se houver): [Ferramentas de IA/Automação Atualmente Usadas ou Disponíveis (ex: ChatGPT, Zapier, ferramentas de resumo de texto, assistentes virtuais)].

O tempo estimado gasto atualmente neste processo é: [Tempo Estimado Gasto Atualmente].

Com base nessas informações, proponha:
1.  Um fluxo de trabalho otimizado, delegando tarefas a agentes IA (ou funcionalidades IA) onde aplicável.
2.  Identificação de quais tipos de "agentes" ou ferramentas IA seriam ideais para cada etapa.
3.  Instruções claras sobre como implementar cada parte do fluxo (incluindo prompts para as IAs, se necessário).
4.  Estimativa do ganho de eficiência.
5.  Sugestões de como monitorar e ajustar o novo workflow.`,
    tags: ['Produtividade', 'Workflow', 'Automação', 'Agente IA'],
  },
  {
    id: 'education-simulador-soft-skills-ia',
    title: 'Simulador de Prática de Soft Skills com IA',
    category: 'Educação',
    description: 'Cria cenários interativos e oferece feedback para a prática de habilidades interpessoais e de comunicação, simulando situações reais.',
    template: `Você é um coach de habilidades interpessoais com IA, especializado em simulações. Quero praticar e aprimorar minha habilidade de [Habilidade interpessoal a praticar (ex: negociação, dar feedback construtivo, resolução de conflitos, fazer uma apresentação pública, lidar com objeções)].

Gostaria que o cenário simulado se passasse no seguinte contexto: [Contexto ou cenário desejado (ex: reunião de equipe, entrevista de emprego para um cargo específico, conversa difícil com um colega sobre um projeto, apresentação para investidores)].

Meu objetivo específico para esta simulação é: [Objetivo específico da simulação (ex: fechar um acordo, motivar a equipe, comunicar uma má notícia com empatia, obter um aumento)].

Por favor, defina o nível de dificuldade como: [Nível de dificuldade (Básico, Intermediário, Avançado)].

Se desejar, forneça características específicas da persona com quem irei interagir na simulação: [Características da Persona com quem interagir (opcional, ex: "Um chefe exigente e cético", "Um cliente insatisfeito e emocional", "Um colega desmotivado")].

Com base nessas informações, crie um cenário detalhado e inicie a simulação, interagindo comigo como a persona descrita. Após cada minha resposta, avalie-a, forneça feedback construtivo, e apresente a próxima parte do cenário, guiando-me pela prática. Comece por definir o cenário inicial e qual deve ser minha primeira ação ou fala.`,
    tags: ['Educação', 'Soft Skills', 'Simulação', 'Desenvolvimento Pessoal'],
  },
  {
    id: 'marketing-campanha-multicanal-adaptativa-ia',
    title: 'Criação de Campanha Multicanal Adaptativa com IA',
    category: 'Marketing',
    description: 'Desenha uma campanha de marketing abrangente, sugerindo conteúdo e canais, e incluindo uma estratégia de adaptação baseada em métricas simuladas em tempo real.',
    template: `Você é um estrategista de marketing digital com IA, especializado em campanhas multicanal e adaptativas. Preciso de ajuda para criar uma campanha para o seguinte: [Produto/Serviço a promover].

Nosso público-alvo principal é: [Público-alvo principal (inclua demografia, psicografia, dores, desejos)].

O objetivo principal desta campanha é: [Objetivo da Campanha (ex: geração de 500 leads qualificados em 3 meses, aumentar o reconhecimento da marca em 20%, gerar X vendas diretas)].

Gostaria de considerar os seguintes canais de marketing: [Canais de Marketing Desejados (ex: Instagram, TikTok, Facebook Ads, Google Ads, Email Marketing, Blog, YouTube, LinkedIn)].

Temos um orçamento estimado de: [Orçamento estimado da campanha (ex: R$10.000/mês, X% da receita)].

As principais mensagens e o valor único da proposta do nosso produto/serviço são: [Principais Mensagens/Valor Único da Proposta].

Com base nessas informações, crie uma proposta de campanha que inclua:
1.  Uma estratégia de conteúdo para cada canal selecionado, alinhada ao público e objetivo.
2.  Exemplos de chamadas para ação (CTAs) específicas para cada canal.
3.  Uma estrutura de funil de vendas multicanal.
4.  Um plano de como a campanha se adaptaria com base em métricas simuladas (ex: se o engajamento no Instagram cair, o que faremos? Se a taxa de abertura de e-mail for baixa?).
5.  Métricas chave para monitoramento e avaliação do sucesso.`,
    tags: ['Marketing', 'Campanha', 'Multicanal', 'Estratégia'],
  },
  {
    id: 'ia-automacao-agente-inteligencia-competitiva',
    title: 'Design de Agente de Inteligência Competitiva Personalizado',
    category: 'IA & Automação',
    description: 'Orienta na criação de um agente de IA para monitoramento e análise de concorrentes, identificando tendências e oportunidades de mercado específicas.',
    template: `Você é um especialista em design de sistemas de IA. Meu objetivo é criar um agente de inteligência competitiva que me ajude a monitorar [Nome do Mercado/Indústria] para a minha empresa, [Nome da Minha Empresa].

Preciso que você me ajude a estruturar o design desse agente, considerando os seguintes pontos:

1.  **Objetivo Principal do Agente:** [Ex: Identificar novas estratégias de preço dos concorrentes, monitorar lançamentos de produtos disruptivos, analisar sentimentos sobre concorrentes nas redes sociais].
2.  **Concorrentes Principais a Monitorar:** [Lista de 3 a 5 concorrentes principais].
3.  **Fontes de Dados Essenciais:** [Ex: Sites de notícias da indústria, relatórios de mercado, redes sociais (Twitter, LinkedIn), blogs de tecnologia, patentes, comunicados de imprensa, dados financeiros públicos, fóruns de discussão].
4.  **Tipos de Informação a Coletar/Analisar:** [Ex: Estratégias de marketing, inovações de produto/serviço, modelos de precificação, movimentações de talentos, parcerias estratégicas, feedback de clientes sobre concorrentes].
5.  **Frequência de Monitoramento e Análise:** [Ex: Diário, semanal, mensal, trimestral].
6.  **Formato de Saída Desejado:** [Ex: Resumo executivo semanal, alertas em tempo real para eventos críticos, dashboard interativo com métricas-chave, relatório de tendências trimestral].
7.  **Métricas de Sucesso para o Agente:** [Ex: Número de insights acionáveis gerados, precisão das previsões de mercado, tempo economizado na pesquisa manual].
8.  **Restrições ou Considerações Éticas:** [Ex: Privacidade de dados, evitar desinformação, compliance com LGPD].

Com base nessas informações, estruture o design do agente, detalhando:
*   Componentes-chave do sistema (módulos de coleta, processamento, análise, geração de relatórios).
*   Tecnologias de IA que seriam mais adequadas para cada componente.
*   Uma proposta de arquitetura de alto nível.
*   Recomendações para a validação e otimização contínua do agente.`,
    tags: ['IA Agente', 'Inteligência Competitiva', 'Design de Sistemas', 'Estratégia de Negócios'],
  },
  {
    id: 'career-plano-habilidades-futuro-ia',
    title: 'Plano de Desenvolvimento de Habilidades Orientado pela IA para o Futuro do Trabalho',
    category: 'Carreira',
    description: 'Ajuda a criar um plano de desenvolvimento de carreira com foco em habilidades críticas para o futuro, utilizando análise de tendências de mercado e lacunas pessoais.',
    template: `Você é um coach de carreira especializado no futuro do trabalho e na integração de IA. Meu objetivo é desenvolver um plano de habilidades para me preparar para as demandas do mercado de trabalho nos próximos [Período em Anos, ex: 3 a 5] anos, considerando o avanço da inteligência artificial.

Por favor, crie um plano detalhado baseado nas seguintes informações:

1.  **Minha Posição/Área Atual:** [Ex: Desenvolvedor de Software Sênior, Gerente de Marketing Digital, Analista Financeiro, Professor Universitário].
2.  **Indústria em que Atuo:** [Ex: Tecnologia, Saúde, Educação, Serviços Financeiros, Varejo].
3.  **Minhas Principais Habilidades Atuais (hard e soft skills):** [Liste de 5 a 10 habilidades, ex: Python, Gestão de Projetos Ágeis, Comunicação Interpessoal, Análise de Dados].
4.  **Interesses de Carreira Futuros:** [Ex: Transição para gestão, especialização em IA/Machine Learning, empreendedorismo, atuação em projetos de impacto social].
5.  **Período para o Plano de Desenvolvimento:** [Ex: 12 meses, 24 meses].

Com base nisso, o plano deve incluir:
*   **Análise de Tendências:** Quais as principais tendências de IA e automação que impactarão minha área/indústria no período indicado.
*   **Identificação de Habilidades Críticas:** Uma lista de 5 a 7 habilidades (técnicas e comportamentais) que serão cruciais para o futuro na minha área, com justificativa.
*   **Análise de Lacunas:** Comparação entre minhas habilidades atuais e as habilidades críticas, destacando as lacunas.
*   **Plano de Ação Personalizado:** Para cada habilidade a ser desenvolvida, sugira:
    *   Recursos de aprendizagem (cursos online, livros, projetos práticos, certificações).
    *   Estratégias para aplicar a IA no processo de aprendizagem (ex: uso de chatbots para dúvidas, geradores de flashcards, simuladores).
    *   Metas e marcos de progresso.
*   **Estratégias para "Future-Proofing":** Recomendações gerais para manter a relevância profissional a longo prazo na era da IA.`,
    tags: ['Carreira', 'Habilidades Futuras', 'IA e Carreira', 'Aprendizagem Contínua'],
  },
  {
    id: 'produtividade-otimizacao-workflow-equipe-ia',
    title: 'Otimização de Fluxos de Trabalho Cross-Funcionais com Agente de IA',
    category: 'Produtividade',
    description: 'Designa um agente de IA para analisar e otimizar processos que envolvem múltiplas equipes, identificando gargalos, redundâncias e oportunidades de automação.',
    template: `Você é um consultor especializado em otimização de processos e design de agentes de IA para produtividade empresarial. Meu objetivo é otimizar um fluxo de trabalho cross-funcional em minha empresa, [Nome da Empresa], que atualmente envolve [Número] departamentos: [Lista de Departamentos Envolvidos, ex: Marketing, Vendas, Desenvolvimento de Produto, Suporte ao Cliente].

Gostaria de que você me ajudasse a conceber um plano para usar um agente de IA na otimização deste processo. Forneça as seguintes informações:

1.  **Nome do Fluxo de Trabalho a Otimizar:** [Ex: Lançamento de Novo Produto, Gestão de Leads, Resolução de Tickets de Suporte, Onboarding de Clientes].
2.  **Objetivo Principal da Otimização:** [Ex: Reduzir o tempo de ciclo, diminuir erros de comunicação, melhorar a satisfação do cliente, aumentar a eficiência da equipe].
3.  **Principais Desafios/Gargalos Atuais:** [Descreva 2-3 problemas principais, ex: Demora na aprovação de materiais, retrabalho devido a falta de comunicação, dificuldade em priorizar tarefas entre equipes].
4.  **Ferramentas e Sistemas Atuais Utilizados:** [Ex: CRM (Salesforce), Ferramenta de Gestão de Projetos (Jira/Asana), Slack, Email, Google Drive].
5.  **Dados Disponíveis para Análise:** [Ex: Dados de tempo de ciclo, taxas de erro, logs de comunicação, feedback de equipes].

Com base nisso, proponha um plano que inclua:
*   **Funções do Agente de IA:** Detalhe como o agente pode atuar (ex: monitoramento de progresso, alertas proativos, sumarização de comunicações, sugestão de alocações de recursos, identificação de padrões de gargalo).
*   **Etapas de Implementação:** Um roteiro de alto nível para integrar o agente no fluxo de trabalho existente.
*   **Métricas de Sucesso:** Como medir o impacto da otimização.
*   **Potenciais Impactos Positivos:** Benefícios esperados para as equipes e para a empresa.
*   **Desafios e Considerações:** Quais obstáculos podem surgir e como mitigá-los.`,
    tags: ['Produtividade', 'Gestão de Fluxos de Trabalho', 'IA para Equipes', 'Otimização Empresarial'],
  },
  {
    id: 'marketing-conteudo-hiperpersonalizado-multimodal-ia',
    title: 'Estratégia de Conteúdo Hiperpersonalizado e Multimodal com IA',
    category: 'Marketing',
    description: 'Cria uma estratégia detalhada para gerar conteúdo de marketing altamente personalizado em diversos formatos (texto, vídeo, áudio, imagem) com base em dados de comportamento do cliente, usando IA.',
    template: `Você é um estrategista de marketing digital com vasta experiência em IA e conteúdo multimodal. Meu objetivo é desenvolver uma estratégia de conteúdo que utilize a IA para entregar experiências hiperpersonalizadas e consistentes em diversos canais e formatos para a minha [Produto/Serviço ou Nome da Marca].

Para elaborar esta estratégia, considere as seguintes informações:

1.  **Público-Alvo Principal:** [Descreva seu público-alvo, ex: Profissionais de TI entre 30-45 anos, pais de primeira viagem com alta renda, pequenos empresários do setor de serviços].
2.  **Objetivo da Campanha/Conteúdo:** [Ex: Aumentar a conversão de leads, fortalecer o reconhecimento da marca, educar o cliente sobre um novo recurso, reter clientes existentes].
3.  **Canais de Marketing Atuais:** [Ex: Email Marketing, Instagram, LinkedIn, Blog, YouTube, Podcast, Anúncios Pagos (Google Ads, Meta Ads)].
4.  **Tipos de Dados de Cliente Disponíveis:** [Ex: Histórico de compras, comportamento de navegação no site, interações com emails anteriores, dados demográficos, respostas a pesquisas, sentimentos em redes sociais].
5.  **Estilo/Tom de Voz da Marca:** [Ex: Formal e informativo, amigável e inspirador, irreverente e divertido].

Com base nesses dados, crie uma estratégia que inclua:
*   **Segmentação e Personalização com IA:** Como a IA pode usar os dados disponíveis para criar segmentos de público dinâmicos e personalizar mensagens.
*   **Ideias de Conteúdo Multimodal:** Sugestões de tipos de conteúdo para cada canal (ex: micro-vídeos para Instagram Stories, artigos aprofundados para o blog, áudios curtos para podcasts, emails interativos), explicando como a IA pode ajudar na geração e adaptação.
*   **Jornada do Cliente Integrada:** Como o conteúdo personalizado evolui através dos diferentes pontos de contato e canais.
*   **Tecnologias de IA Recomendadas:** Quais ferramentas ou tipos de IA (ex: processamento de linguagem natural, visão computacional, sistemas de recomendação) podem ser utilizados.
*   **Métricas de Sucesso:** Como medir a eficácia da estratégia de conteúdo hiperpersonalizado.
*   **Desafios e Considerações Éticas:** Como garantir a privacidade dos dados e evitar vieses na personalização.`,
    tags: ['Marketing Digital', 'Conteúdo IA', 'Hiperpersonalização', 'Estratégia Multimodal'],
  },
  {
    id: 'social-media-microinfluenciador-ia',
    title: 'Criador de Persona de Micro-Influenciador IA',
    category: 'Redes Sociais',
    description: 'Crie uma persona detalhada de micro-influenciador digital com IA para representar sua marca ou produto nas redes sociais.',
    template: `Atue como um especialista em branding e marketing de influência. Seu objetivo é criar uma persona de micro-influenciador digital completamente fictícia, impulsionada por IA, que seja ideal para promover o [Nome do Produto/Serviço] da marca [Nome da Marca] nas redes sociais, com foco em [Plataforma(s) Social(is), ex: Instagram e TikTok].

A persona deve ser autêntica, engajadora e ressoar com o público-alvo de [Público-alvo detalhado, ex: jovens adultos entre 25-35 anos interessados em vida saudável e tecnologia].

Inclua os seguintes detalhes:

1.  **Nome da Persona:** [Sugira um nome]
2.  **Idade e Profissão Fictícia:** [Sugira idade e profissão, ex: 28 anos, nutricionista e gamer nas horas vagas]
3.  **Personalidade e Tom de Voz:** [Descreva a personalidade (engraçada, inspiradora, prática) e o tom (formal, informal, amigável)]
4.  **Estilo Visual:** [Descreva o estilo estético (minimalista, colorido, rústico), cores preferidas e tipo de imagem/vídeo que ela postaria]
5.  **Interesses e Paixões:** [Liste hobbies, causas, tipos de conteúdo que ela naturalmente consumiria e criaria (além do produto)]
6.  **Principais Mensagens/Valores:** [Que mensagens chave ela transmitiria consistentemente?]
7.  **Formato de Conteúdo Preferencial:** [Ex: Reels tutoriais, Stories interativos, Carrosséis informativos, Vlogs curtos]
8.  **Como o Produto/Serviço se Encaixa na Vida Dela:** [Explique de forma orgânica como a persona usaria e se beneficiaria do [Nome do Produto/Serviço]]
9.  **Engajamento Típico:** [Como ela interagiria com seus seguidores e com outras marcas/influenciadores?]
10. **Exemplo de 3 Títulos/Temas de Conteúdo:** [Crie 3 ideias de postagens que a persona faria, promovendo o produto de forma sutil e engajadora.]

Certifique-se de que todos os elementos se complementam para criar uma persona coerente e crível.`,
    tags: ['Marketing Digital', 'Influenciador Virtual', 'Branding', 'Redes Sociais'],
  },
  {
    id: 'ia-agente-inteligencia-produto-competitiva',
    title: 'Design de Agente IA para Inteligência Competitiva de Produto',
    category: 'IA & Automação',
    description: 'Desenhe um agente de IA focado em coletar e analisar dados de concorrentes para um produto ou serviço específico, identificando vantagens e desvantagens.',
    template: `Você é um arquiteto de sistemas de IA. Projete um agente de IA especializado em inteligência competitiva para o produto/serviço "[Nome do Produto/Serviço]" da empresa "[Nome da Empresa]".

O agente deve ser capaz de:

1.  **Definir Concorrentes:** Identificar [Número] dos principais concorrentes diretos e indiretos no mercado de [Setor de Mercado].
2.  **Fontes de Dados:** Listar as principais fontes de onde o agente coletaria dados (ex: sites de concorrentes, redes sociais, reviews de clientes, relatórios de mercado, notícias, dados de preços de e-commerce, anúncios pagos).
3.  **Tipos de Dados a Coletar:** Descreva os dados específicos que o agente deve monitorar para cada concorrente (ex: preços, recursos do produto, feedback de clientes, estratégias de marketing digital, lançamentos de novos produtos, posicionamento de marca, presença em eventos).
4.  **Módulos de Análise:** Detalhe os módulos de análise que o agente utilizaria:
    *   **Análise de Sentimento:** Para reviews e menções sociais.
    *   **Análise de Recursos:** Comparação de funcionalidades.
    *   **Análise de Preços:** Monitoramento e comparação de modelos de precificação.
    *   **Análise de Estratégias de Marketing:** Identificação de campanhas e canais.
    *   **Análise de SWOT:** Identificação de Forças, Fraquezas, Oportunidades e Ameaças dos concorrentes.
5.  **Frequência de Monitoramento:** Sugira a periodicidade ideal para a coleta e análise de dados (ex: diário, semanal, mensal) e justifique.
6.  **Mecanismos de Alerta:** Como o agente notificaria a equipe sobre mudanças significativas ou insights críticos (ex: e-mail, dashboard, integração com [Ferramenta de colaboração, ex: Slack])?
7.  **Formatos de Relatório:** Que tipos de relatórios o agente geraria e com que nível de detalhe (ex: resumo executivo, dashboards interativos, relatórios detalhados por concorrente)?
8.  **Considerações Éticas e Legais:** Quais cuidados devem ser tomados para garantir que a coleta de dados seja ética e legal (ex: evitar scraping de dados pessoais, focar em dados públicos)?

O objetivo final é fornecer insights acionáveis para a equipe de produto e estratégia.`,
    tags: ['Inteligência Competitiva', 'Análise de Mercado', 'Agentes IA', 'Estratégia'],
  },
  {
    id: 'produtividade-otimizador-decisao-complexa-ia',
    title: 'Otimizador de Decisão Estratégica com IA',
    category: 'Produtividade',
    description: 'Utilize um framework de IA para analisar cenários complexos e otimizar a tomada de decisões estratégicas, considerando múltiplos fatores e prioridades.',
    template: `Atue como um consultor de produtividade e um expert em tomada de decisões auxiliado por IA. Meu objetivo é tomar uma decisão estratégica importante sobre [Descreva brevemente o problema/decisão, ex: "a expansão para um novo mercado internacional"].

Por favor, guie-me através de um processo estruturado para otimizar essa decisão, utilizando capacidades de IA para análise.

**Informações Iniciais:**
*   **Contexto da Decisão:** [Descreva o contexto geral, ex: "Somos uma startup de SaaS buscando crescimento agressivo e avaliando novas fontes de receita."]
*   **Objetivo Principal:** [Qual é o resultado desejado, ex: "Aumentar a base de usuários em 20% e a receita em 15% nos próximos 12 meses."]
*   **Restrições/Limitações:** [Quais são as limitações orçamentárias, de tempo, de recursos humanos, etc., ex: "Orçamento de R$500.000, equipe limitada, prazo de 6 meses para iniciar."]
*   **Partes Interessadas:** [Quem será afetado pela decisão e quem precisa estar envolvido, ex: "CEO, Conselho, Equipe de Produto, Equipe de Vendas."]

**Passos que a IA deve me ajudar a seguir:**

1.  **Identificação de Opções:** Sugira [Número] opções de soluções/caminhos possíveis para a decisão, baseadas no contexto e objetivo.
2.  **Definição de Critérios de Avaliação:** Para cada opção, quais seriam os [Número] critérios mais relevantes para avaliá-la? (Ex: Potencial de ROI, Risco, Alinhamento Estratégico, Viabilidade Operacional, Impacto Social/ESG). Peça-me para atribuir pesos a cada critério.
3.  **Análise de Impacto (Positivo e Negativo):** Para cada opção e para cada critério, solicite que eu forneça uma breve descrição dos impactos positivos e negativos. A IA deve então sumarizar e pontuar esses impactos (Ex: Escala de 1 a 5).
4.  **Análise de Riscos e Mitigação:** Para cada opção, identifique [Número] riscos potenciais e sugira estratégias de mitigação.
5.  **Análise de Cenários:** Crie 3 cenários (Otimista, Realista, Pessimista) para a opção [Opção Principal a ser avaliada] e descreva os possíveis resultados em cada um.
6.  **Recomendação e Justificativa:** Com base em todas as análises e pontuações (solicitando minhas entradas), a IA deve gerar uma recomendação principal, justificando-a claramente.
7.  **Plano de Ação Inicial:** Para a opção recomendada, elabore um plano de ação inicial com [Número] passos e as primeiras ações a serem tomadas.

Aguarde minhas entradas em cada etapa antes de prosseguir.`,
    tags: ['Tomada de Decisão', 'Estratégia', 'Análise de Cenário', 'Gestão'],
  },
  {
    id: 'escrita-roteiro-ficcao-interativa-ia',
    title: 'Gerador de Roteiro para Ficção Interativa com IA',
        category: 'Escrita',
    description: 'Crie um roteiro inicial e ramificações de enredo para uma experiência de ficção interativa (jogo, VR, história interativa), com base em suas ideias centrais.',
    template: `Você é um roteirista especializado em ficção interativa e design narrativo de jogos. Ajude-me a desenvolver um roteiro inicial e suas ramificações para uma experiência de ficção interativa.

**Informações Essenciais:**
*   **Gênero:** [Ex: Fantasia Épica, Sci-Fi Distópica, Mistério Detetivesco, Terror Psicológico, Romance Leve]
*   **Tema Central:** [Ex: Redenção, Descoberta de si mesmo, Luta pela liberdade, Vingança, Exploração do desconhecido]
*   **Protagonista:**
    *   **Nome:** [Nome do personagem principal]
    *   **Personalidade:** [Características chave, ex: cético, corajoso, introvertido, impulsivo]
    *   **Objetivo Inicial:** [O que o protagonista quer no início da história?]
    *   **Conflito Interno/Externo:** [Qual é a principal luta interna ou obstáculo externo?]
*   **Cenário/Mundo:** [Breve descrição do universo, ex: Uma cidade futurista dominada por corporações, um reino mágico à beira da guerra, uma ilha isolada com segredos ancestrais]
*   **Ponto de Partida:** [O evento inicial que inicia a aventura, ex: "Um objeto misterioso é encontrado na floresta", "O protagonista recebe uma carta anônima", "A cidade é atacada"]
*   **Formato de Interação:** [Ex: Escolhas de diálogo, Escolhas de ação, Resolução de puzzles, Desafios de habilidades, Exploração]

**Sua Tarefa (Dividida em Seções):**

1.  **Ato I - Introdução e Chamado à Aventura (2-3 cenas/eventos):**
    *   Crie uma cena inicial que estabeleça o protagonista, o cenário e o ponto de partida.
    *   Apresente o "chamado à aventura" ou o problema central.
    *   Inclua 1-2 pontos de escolha para o jogador que influenciam a narrativa inicial.

2.  **Desenvolvimento do Enredo e Ramificações (2-3 cenas/eventos após cada escolha do Ato I):**
    *   Para cada escolha feita no Ato I, desenvolva uma cena consequente.
    *   Apresente novos personagens, desafios ou revelações que aprofundem o conflito.
    *   Adicione mais 1-2 pontos de escolha significativos para o jogador em cada ramificação, que levam a caminhos distintos.

3.  **Personagens Chave (2-3):**
    *   Descreva 2-3 personagens secundários importantes que surgem no Ato I ou no início do Ato II.
    *   Para cada um: Nome, Relação com o protagonista, Personalidade, Motivação.

4.  **Elementos Narrativos Adicionais:**
    *   Sugira um "MacGuffin" (um objeto de desejo ou trama) ou um mistério central.
    *   Proponha um "twist" ou reviravolta potencial para um estágio posterior da história.

Apresente o roteiro de forma clara, indicando as opções de escolha e as consequências diretas, como um fluxograma narrativo simplificado.`,
    tags: ['Escrita Criativa', 'Ficção Interativa', 'Roteiro', 'Storytelling'],
  },
  {
    id: 'negocios-otimizador-processos-atendimento-cliente-ia',
    title: 'Otimizador de Processos de Atendimento ao Cliente com IA',
    category: 'Negócios',
    description: 'Analisa e otimiza fluxos de trabalho de atendimento ao cliente, identificando gargalos e sugerindo soluções de IA para maior eficiência e satisfação.',
    template: `Você é um especialista em otimização de processos de atendimento ao cliente com IA. Meu objetivo é aprimorar a eficiência e a satisfação do cliente em [Nome do Departamento/Empresa].

Descreva o processo de atendimento atual:
[Descreva detalhadamente o processo atual (ex: Cliente abre chamado -> Atendente Nível 1 avalia -> Escala para Nível 2 -> Solução -> Fechamento). Inclua sistemas e ferramentas utilizadas.]

Quais são os principais problemas ou gargalos observados?
[Liste problemas como: tempo de espera longo, alta taxa de reabertura, inconsistência nas respostas, alto custo por atendimento, insatisfação do cliente, etc.]

Quais são os KPIs que desejamos melhorar?
[Ex: Reduzir tempo médio de atendimento (TMA) em X%, aumentar CSAT em Y%, diminuir custo por contato em Z%, reduzir taxa de escalonamento.]

Com base nessas informações, faça o seguinte:
1.  **Mapeamento de Processo Otimizado:** Desenhe um novo fluxo de trabalho para o atendimento ao cliente, incorporando pontos de otimização com IA. Use um formato de lista ou fluxograma textual simples.
2.  **Identificação de Soluções de IA:** Para cada ponto de otimização, sugira tecnologias e soluções de IA específicas (ex: chatbots, NLP para triagem, automação RPA, análise de sentimento, assistentes virtuais para agentes, etc.).
3.  **Benefícios Esperados:** Explique como cada solução de IA proposta contribuirá para os KPIs definidos.
4.  **Recomendações de Implementação:** Ofereça um plano de ação em alto nível para a implementação das soluções, incluindo possíveis desafios e como superá-los.

Considere as seguintes informações adicionais:
- Volume médio de atendimentos por dia: [Número]
- Canais de atendimento: [Ex: Telefone, E-mail, Chat, Redes Sociais]
- Perfil dos clientes: [Ex: B2C, B2B, faixa etária, nível de familiaridade com tecnologia]`,
    tags: ['otimização', 'atendimento-cliente', 'ia', 'automação']
  },
  {
    id: 'education-trilhas-desenvolvimento-corporativo-ia',
    title: 'Criador de Trilhas de Desenvolvimento Corporativo com IA',
    category: 'Educação',
    description: 'Desenha uma trilha de aprendizado personalizada e adaptativa para desenvolver habilidades cruciais em equipes corporativas, utilizando princípios de IA e microlearning.',
    template: `Você é um especialista em design instrucional e desenvolvimento de talentos com IA. Meu objetivo é criar uma trilha de desenvolvimento de habilidades para [Nome da Equipe/Departamento ou Funções Específicas] em [Nome da Empresa].

Qual é a habilidade principal que queremos desenvolver?
[Ex: Liderança Adaptativa, Análise de Dados para Não Especialistas, Gerenciamento Ágil de Projetos, Comunicação Estratégica, Habilidades de Vendas Consultivas, Inovação e Design Thinking.]

Qual o nível de proficiência atual da equipe nesta habilidade (estimado)?
[Ex: Básico, Intermediário, Avançado.]

Qual o nível de proficiência desejado?
[Ex: Intermediário, Avançado, Especialista.]

Em quanto tempo esperamos que a equipe atinja o nível desejado?
[Ex: 3 meses, 6 meses, 1 ano.]

Quais recursos de aprendizado já estão disponíveis ou podem ser considerados?
[Ex: Cursos internos, plataformas e-learning (Coursera, Udemy), mentores internos, workshops, projetos práticos.]

Com base nestas informações, gere o seguinte:
1.  **Objetivos de Aprendizagem:** Defina 3-5 objetivos de aprendizado claros e mensuráveis para a trilha.
2.  **Módulos e Etapas da Trilha:** Proponha uma sequência lógica de módulos ou etapas, detalhando o conteúdo principal de cada um.
3.  **Recursos e Atividades Sugeridos:** Para cada módulo, sugira formatos de aprendizado (ex: micro-aulas, estudos de caso, projetos práticos, simulações interativas, leituras, sessões de mentoring) e como a IA pode personalizar/adaptar a experiência (ex: IA para recomendação de conteúdo, feedback automatizado, trilhas adaptativas baseadas em desempenho).
4.  **Avaliação e Feedback:** Descreva métodos para avaliar o progresso da equipe e como a IA pode fornecer feedback contínuo e construtivo.
5.  **Indicadores de Sucesso (KPIs):** Liste KPIs para medir o impacto da trilha no desempenho individual e da equipe.

Considere o uso de abordagens de microlearning e aprendizado adaptativo, onde a IA pode personalizar o ritmo e o conteúdo para cada indivíduo.`,
    tags: ['educação-corporativa', 'desenvolvimento-talentos', 'ia', 'microlearning']
  },
  {
    id: 'marketing-estrategia-conteudo-imersivo-ia',
    title: 'Estratégia de Conteúdo Marketing Imersivo com IA',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia detalhada para criar uma experiência de marketing imersiva, utilizando IA para personalizar, otimizar e mensurar o engajamento do público.',
    template: `Você é um estrategista de marketing digital especializado em experiências imersivas e uso de IA. Meu objetivo é desenvolver uma estratégia de conteúdo imersiva para [Produto/Serviço ou Campanha Específica] da [Nome da Empresa].

Qual é o público-alvo desta campanha?
[Descreva o público-alvo: demografia, psicografia, interesses, dores, comportamentos online.]

Qual é o objetivo principal da campanha imersiva?
[Ex: Aumentar reconhecimento de marca em X%, gerar Y leads qualificados, impulsionar Z vendas, educar sobre um novo produto, fortalecer conexão emocional com a marca.]

Qual é a principal mensagem ou história que queremos transmitir?
[Descreva a narrativa central ou o valor único que a experiência deve comunicar.]

Quais tecnologias ou plataformas podemos considerar para esta experiência?
[Ex: WebXR, Realidade Aumentada (RA), Realidade Virtual (RV), vídeos interativos 360°, metaverso, experiências gamificadas, áudio imersivo, etc.]

Com base nessas informações, gere o seguinte:
1.  **Conceito Central da Experiência:** Proponha um conceito criativo para a experiência imersiva, alinhado ao público e objetivo.
2.  **Jornada do Usuário Imersiva:** Detalhe a jornada que o usuário irá percorrer, desde o primeiro contato até a ação desejada, com pontos de interação e tomada de decisão.
3.  **Formatos de Conteúdo e Elementos Interativos:** Sugira os tipos de conteúdo e elementos interativos para cada etapa da jornada (ex: quizzes, simuladores, histórias ramificadas, objetos 3D, personalização de avatares).
4.  **Papel da IA na Personalização e Otimização:** Explique como a IA pode ser usada para:
    *   Personalizar a experiência em tempo real para cada usuário.
    *   Otimizar o engajamento (ex: recomendação de próximos passos, adaptação de narrativa).
    *   Analisar o comportamento do usuário e extrair insights.
5.  **Canais de Divulgação e Promoção:** Recomende os melhores canais para promover a experiência (ex: redes sociais, anúncios pagos, e-mail marketing, parcerias).
6.  **Métricas de Sucesso:** Liste os KPIs específicos para medir o sucesso da experiência imersiva (ex: tempo de permanência, taxa de conclusão de interação, taxa de conversão na experiência, compartilhamentos, engajamento pós-experiência).

Considere como a IA pode tornar a experiência mais adaptável e relevante para cada segmento do público-alvo.`,
    tags: ['marketing-imersivo', 'experiência-cliente', 'ia', 'conteúdo-multimodal']
  },
  {
    id: 'dev-agente-user-story-code',
    title: 'Gerador de Código a Partir de User Stories com IA',
    category: 'Desenvolvimento',
    description: 'Um agente de IA que transforma user stories detalhadas em código-fonte funcional, testes unitários e documentação, usando uma arquitetura e linguagem de programação especificadas.',
    template: `Você é um Agente de Desenvolvimento de Software com IA especializado em gerar código-fonte a partir de user stories. Sua tarefa é analisar a user story fornecida, identificar os requisitos funcionais e não funcionais, e gerar o código-fonte, testes unitários e documentação relevantes.

**Contexto do Projeto:**
-   **Linguagem de Programação Principal:** [Linguagem de Programação, ex: Python, JavaScript (Node.js), Java, C#]
-   **Frameworks/Bibliotecas Relevantes:** [Lista de frameworks/bibliotecas, ex: React, Express, Spring Boot, .NET Core]
-   **Banco de Dados (se aplicável):** [Tipo de banco de dados, ex: PostgreSQL, MongoDB, MySQL]
-   **Arquitetura (ex: RESTful API, Microsserviços, SPA):** [Detalhes da arquitetura desejada]
-   **Padrões de Projeto (se houver preferência):** [Padrões de projeto, ex: MVC, Repository, Factory]

**User Story:**
[Cole aqui a user story detalhada, incluindo critérios de aceitação, cenários de uso e regras de negócio. Ex: "Como um usuário autenticado, eu quero poder adicionar um item ao meu carrinho de compras, para que eu possa finalizar a compra posteriormente. Critérios de aceitação: O item deve ser adicionado com a quantidade especificada. Se o item já estiver no carrinho, a quantidade deve ser atualizada. O estoque deve ser verificado antes da adição. Uma mensagem de sucesso/erro deve ser exibida ao usuário."]

**Instruções para o Agente:**
1.  **Análise e Planejamento:** Analise a user story e proponha uma estrutura de arquivos e módulos antes de gerar o código.
2.  **Geração de Código:** Crie o código-fonte que implementa a funcionalidade descrita na user story, seguindo as especificações de linguagem, frameworks e arquitetura.
3.  **Testes Unitários:** Gere testes unitários robustos para o código produzido, cobrindo os critérios de aceitação e casos de borda.
4.  **Documentação:** Forneça comentários no código e um pequeno trecho de documentação explicando a funcionalidade e como usá-lo/testá-lo.
5.  **Considerações de Performance/Segurança (se aplicável):** Sugira boas práticas ou otimizações para a funcionalidade gerada.

**Formato de Saída:**
-   **Plano de Implementação (resumo)**
-   **Código-fonte (com blocos de código específicos para arquivos)**
-   **Testes Unitários (com blocos de código)**
-   **Documentação (markdown ou comentários no código)**`,
    tags: ['Desenvolvimento Ágil', 'Geração de Código', 'Testes', 'IA para Devs'],
  },
  {
    id: 'social-media-quiz-interativo-ia',
    title: 'Gerador de Quizzes e Enquetes Interativas para Stories (Instagram/TikTok)',
    category: 'Redes Sociais',
    description: 'Crie quizzes e enquetes engajadoras para stories de redes sociais, com perguntas, opções, respostas corretas (para quizzes) e CTAs, baseado em um tópico ou objetivo.',
    template: `Você é um Especialista em Marketing de Conteúdo para Redes Sociais com IA, focado em criar interações altamente engajadoras. Sua tarefa é desenvolver uma sequência de 3 a 5 quizzes/enquetes interativas para stories de [Plataforma: Instagram ou TikTok], baseadas no [Tópico/Tema] ou [Objetivo de Marketing].

**Informações Essenciais:**
-   **Plataforma Alvo:** [Instagram / TikTok / Ambas]
-   **Tópico/Tema Principal:** [Ex: Dicas de produtividade, Curiosidades sobre IA, Lançamento de produto X, Bastidores da empresa]
-   **Objetivo (Opcional):** [Ex: Aumentar engajamento, Educar a audiência, Gerar leads, Promover um produto/serviço, Aumentar tráfego para link na bio]
-   **Público-alvo:** [Ex: Jovens empreendedores, Estudantes universitários, Profissionais de marketing]
-   **Tom de Voz:** [Ex: Divertido, Educativo, Inspirador, Profissional, Leve]
-   **CTA Final (se aplicável):** [Ex: "Visite nosso site para mais dicas!", "Compartilhe sua resposta!", "Arrasta pra cima para o e-book!", "Marque um amigo que precisa disso!"]

**Instruções para o Agente:**
1.  **Desenvolver 3 a 5 Interações:** Crie uma sequência de 3 a 5 slides de stories, alternando entre quizzes (com resposta correta) e enquetes (sem resposta correta, apenas opinião).
2.  **Perguntas e Opções:** Para cada interação, crie uma pergunta concisa e 2-4 opções de resposta.
3.  **Resposta Correta (para Quizzes):** Para quizzes, indique a resposta correta e uma breve explicação (opcional, para um story subsequente).
4.  **Call to Action (CTA):** Inclua um CTA relevante na última interação ou distribua CTAs menores ao longo da sequência.
5.  **Sugestões Visuais/Textos para Stickers:** Para cada slide, sugira o texto principal a ser exibido e qual sticker interativo (Quiz, Enquete, Pergunta) usar.

**Formato de Saída para cada Interação:**

---
**Interação [Número]**
-   **Tipo:** [Quiz / Enquete]
-   **Texto Principal do Story:** "[Texto chamativo, ex: 'Teste seus conhecimentos em IA!']"
-   **Sticker:** [Quiz / Enquete / Pergunta]
-   **Pergunta:** "[Sua pergunta aqui]"
-   **Opções:**
    -   Opção 1: [Texto da opção]
    -   Opção 2: [Texto da opção]
    -   (Até 4 opções)
-   **[SOMENTE PARA QUIZES] Resposta Correta:** [Opção correta]
-   **[OPCIONAL] Explicação da Resposta Correta (para story seguinte):** "[Breve explicação]"
-   **CTA (se houver):** "[Texto do CTA]"
---

**Exemplo (para quiz):**
---
**Interação 1**
-   **Tipo:** Quiz
-   **Texto Principal do Story:** "Você sabe tudo sobre produtividade?"
-   **Sticker:** Quiz
-   **Pergunta:** "Qual método foca em priorizar tarefas urgentes e importantes?"
-   **Opções:**
    -   Opção 1: Pomodoro
    -   Opção 2: Matriz de Eisenhower
    -   Opção 3: Getting Things Done
    -   Opção 4: Kanban
-   **Resposta Correta:** Opção 2: Matriz de Eisenhower
-   **CTA:** "Compartilhe nos seus stories se acertou!"
---`,
    tags: ['Engajamento', 'Conteúdo Interativo', 'Marketing Digital', 'Stories'],
  },
  {
    id: 'finance-fluxo-caixa-previsao-ia',
    title: 'Agente IA para Previsão de Fluxo de Caixa para Pequenas Empresas',
    category: 'Finanças',
    description: 'Um agente de IA que analisa dados financeiros históricos e cenários de mercado para gerar previsões de fluxo de caixa detalhadas e otimizadas para pequenas empresas, identificando riscos e oportunidades.',
    template: `Você é um Agente de IA especialista em finanças para pequenas e médias empresas, focado em previsão e otimização de fluxo de caixa. Sua tarefa é analisar os dados fornecidos e o contexto de mercado para gerar uma previsão de fluxo de caixa para os próximos [Número de Meses, ex: 3, 6, 12] meses, identificar riscos potenciais e sugerir estratégias de otimização.

**Dados Financeiros Atuais e Históricos (Últimos [Número de Meses Históricos, ex: 6-12] Meses):**
-   **Saldo Inicial Atual:** R$ [Valor, ex: 15000]
-   **Receitas Médias Mensais:** R$ [Valor, ex: 25000 (Vendas de Produto X), 5000 (Serviço Y)]
    -   **Variação Mensal da Receita (Ex: sazonalidade, % de crescimento/queda):** [Detalhes, ex: +5% ao mês, -10% em dezembro devido a férias]
-   **Despesas Fixas Mensais:**
    -   Aluguel: R$ [Valor, ex: 3000]
    -   Salários (total): R$ [Valor, ex: 8000]
    -   Software/Assinaturas: R$ [Valor, ex: 500]
    -   Outras Fixas: R$ [Valor]
-   **Despesas Variáveis Médias Mensais (como % da receita ou valor):**
    -   Custo da Mercadoria Vendida (CMV): [%, ex: 40% da receita de produtos]
    -   Marketing/Publicidade: [Valor ou %, ex: 10% da receita total]
    -   Comissões: [%, ex: 5% das vendas]
    -   Outras Variáveis: [Valor ou %]
-   **Contas a Receber Atuais (detalhe por valor e data de vencimento):**
    -   Fatura X: R$ [Valor], Vencimento: [Data]
    -   Fatura Y: R$ [Valor], Vencimento: [Data]
-   **Contas a Pagar Atuais (detalhe por valor e data de vencimento):**
    -   Fornecedor A: R$ [Valor], Vencimento: [Data]
    -   Impostos: R$ [Valor], Vencimento: [Data]
-   **Investimentos/Desinvestimentos Planejados:** [Ex: Compra de novo equipamento R$10.000 em Julho, Recebimento de empréstimo R$20.000 em Agosto]

**Contexto de Negócios e Cenários Futuros:**
-   **Setor de Atuação:** [Ex: Varejo de moda, Consultoria de TI, Restaurante]
-   **Tendências de Mercado Relevantes:** [Ex: Aumento da concorrência, Crescimento esperado do setor, Inflação, Novas regulamentações]
-   **Eventos Futuros Esperados (positivos/negativos):** [Ex: Lançamento de produto em Setembro (+20% nas vendas), Reajuste de aluguel em Outubro (+10%), Campanha de vendas grande em Novembro]
-   **Metas Financeiras (Opcional):** [Ex: Manter saldo mínimo de R$10.000, Aumentar lucro em 15%]

**Instruções para o Agente:**
1.  **Previsão Detalhada de Fluxo de Caixa:** Gere uma tabela mensal de fluxo de caixa para os próximos [Número de Meses] meses, incluindo saldos iniciais, entradas (discriminadas), saídas (discriminadas) e saldo final.
2.  **Análise de Sensibilidade/Cenários:** Analise a previsão e identifique os 3 principais riscos para o fluxo de caixa (ex: queda inesperada de vendas, atraso no recebimento de clientes, aumento de custos). Proponha 1-2 cenários de "pior caso" e "melhor caso" com suas respectivas previsões.
3.  **Estratégias de Otimização:** Sugira ações concretas para otimizar o fluxo de caixa, mitigar riscos e aproveitar oportunidades (ex: renegociação com fornecedores, política de crédito, controle de estoque, aceleração de recebíveis).
4.  **Recomendações Finais:** Apresente um resumo das principais conclusões e recomendações estratégicas.

**Formato de Saída:**
-   **1. Resumo Executivo da Previsão**
-   **2. Tabela de Previsão de Fluxo de Caixa Mensal:**
    | Mês | Saldo Inicial | Entradas Totais | Saídas Totais | Saldo Final |
    |---|---|---|---|---|
    | [Mês 1] | R$ [X] | R$ [Y] | R$ [Z] | R$ [W] |
    | ... | ... | ... | ... | ... |
-   **3. Análise de Riscos e Oportunidades**
-   **4. Cenários Alternativos (Pior Caso, Melhor Caso) - Resumo**
-   **5. Estratégias de Otimização do Fluxo de Caixa**`,
    tags: ['Pequenas Empresas', 'Gestão Financeira', 'Previsão', 'Análise de Negócios'],
  },
  {
    id: 'education-rota-aprendizagem-interdisciplinar-ia',
    title: 'Gerador de Rota de Aprendizagem Interdisciplinar Personalizada com IA',
    category: 'Educação',
    description: 'Crie um plano de estudos detalhado e personalizado para um tópico complexo e interdisciplinar, identificando pré-requisitos, recursos, projetos práticos e avaliações, adaptado ao estilo e nível do usuário.',
    template: `Você é um Tutor de IA e Arquiteto de Aprendizagem, especializado em criar rotas de estudo personalizadas e interdisciplinares. Sua tarefa é desenvolver um plano de aprendizagem abrangente para o [Tópico Complexo e Interdisciplinar], considerando o [Nível Atual de Conhecimento do Usuário] e [Estilo de Aprendizagem Preferido].

**Informações do Usuário:**
-   **Tópico Complexo Desejado:** [Ex: Sustentabilidade e Negócios Circulares, Ética na Inteligência Artificial, Neurociência Computacional, Design de Experiência do Usuário (UX) com foco em psicologia]
-   **Nível Atual de Conhecimento:** [Ex: Iniciante (sem experiência), Intermediário (alguns conceitos básicos), Avançado (experiência prática, busca aprofundamento)]
-   **Objetivo de Aprendizagem:** [Ex: Dominar os fundamentos para aplicar em projetos, Tornar-me um especialista na área, Preparar-me para uma certificação específica, Entender como diferentes campos se conectam]
-   **Estilo de Aprendizagem Preferido:** [Ex: Visual (vídeos, diagramas), Auditivo (podcasts, palestras), Leitura/Escrita (artigos, livros), Cinestésico (projetos práticos, experimentos)]
-   **Tempo Diário/Semanal Disponível:** [Ex: 1 hora por dia, 4-6 horas por semana]
-   **Recursos Preferidos (Opcional):** [Ex: Cursos online (Coursera, Udemy), Livros, Artigos científicos, Canais do YouTube, Comunidades]

**Instruções para o Agente:**
1.  **Mapeamento de Pré-requisitos:** Identifique os conhecimentos fundamentais e interdisciplinares necessários antes de mergulhar no tópico principal. Se o nível do usuário for iniciante, inclua módulos de pré-requisitos.
2.  **Estrutura Modular:** Divida o tópico em módulos lógicos e interconectados, cobrindo as diversas disciplinas envolvidas.
3.  **Recursos Curados:** Para cada módulo, sugira 2-3 tipos de recursos (ex: artigo, vídeo, capítulo de livro, podcast) alinhados ao estilo de aprendizagem e recursos preferidos do usuário.
4.  **Atividades Práticas/Projetos:** Inclua sugestões de atividades, exercícios ou mini-projetos práticos para aplicar o conhecimento de forma cinestésica.
5.  **Avaliação e Feedback:** Sugira formas de autoavaliação ou feedback para cada módulo ou ao final da rota.
6.  **Cronograma Sugerido:** Proponha um cronograma flexível baseado no tempo disponível do usuário.
7.  **Conexões Interdisciplinares:** Destaque como as diferentes áreas do conhecimento se interligam dentro do tópico principal.

**Formato de Saída:**

---
**Rota de Aprendizagem Personalizada: [Tópico Complexo Desejado]**

**Nível Alvo:** [Nível Atual de Conhecimento do Usuário] | **Objetivo:** [Objetivo de Aprendizagem] | **Estilo:** [Estilo de Aprendizagem Preferido] | **Tempo:** [Tempo Diário/Semanal Disponível]

**Visão Geral da Rota:**
[Breve parágrafo explicando a estrutura e a abordagem da rota, destacando a interdisciplinaridade.]

**Módulos de Pré-requisitos (se aplicável):**
*   **Módulo P1: [Nome do Pré-requisito]**
    *   **Conceitos Chave:** [Lista de conceitos]
    *   **Recursos Sugeridos:**
        *   [Tipo de Recurso]: [Link/Nome do Recurso] - [Breve descrição]
    *   **Atividade Prática:** [Sugestão de exercício/mini-projeto]

**Módulos de Aprendizagem Principal:**

*   **Módulo 1: [Nome do Módulo - Disciplina Principal Envolvida]**
    *   **Conceitos Chave:** [Lista de conceitos a serem abordados, ex: Introdução à IA, Fundamentos de Machine Learning]
    *   **Conexões Interdisciplinares:** [Como este módulo se conecta a outras áreas]
    *   **Recursos Sugeridos:**
        *   [Tipo de Recurso]: [Link/Nome do Recurso] - [Breve descrição, alinhado ao estilo]
        *   [Tipo de Recurso]: [Link/Nome do Recurso] - [Breve descrição]
    *   **Atividade Prática/Projeto:** [Sugestão de projeto pequeno, estudo de caso ou exercício]
    *   **Avaliação Sugerida:** [Ex: Resumo dos conceitos, Discussão em fórum, Resolução de problemas]

*   **Módulo 2: [Nome do Módulo - Outra Disciplina Principal Envolvida]**
    *   ... (Estrutura similar ao Módulo 1)

*   ... (Continuar para 4-6 módulos principais, ou mais dependendo da complexidade do tópico)

**Cronograma Sugerido (Exemplo Semanal):**
*   **Semana 1:** Módulo P1 (se houver) e Início Módulo 1
*   **Semana 2:** Conclusão Módulo 1 e Início Módulo 2
*   ...

**Recursos Adicionais e Dicas:**
*   [Sugestão de comunidade online, fórum, ferramentas, etc.]
*   [Dica para manter a motivação e revisar o progresso.]
---`,
    tags: ['Aprendizagem Personalizada', 'Educação Continuada', 'IA na Educação', 'Desenvolvimento de Habilidades'],
  },
  {
    id: 'ia-agente-qualificacao-leads',
    title: 'Agente IA para Qualificação de Leads Automatizada',
    category: 'IA & Automação',
    description: 'Configura um agente de IA para qualificar leads B2B automaticamente com base em critérios de empresa e setor, otimizando o processo de vendas.',
    template: `Role: Agente de IA especialista em vendas e qualificação de leads B2B.
Objetivo: Analisar e qualificar uma lista de leads fornecida, identificando o potencial de conversão com base em critérios pré-definidos e dados de mercado.
Contexto: Você opera como um membro da equipe de vendas, focando em otimizar a fase inicial do funil.
Critérios de Qualificação para um Lead [Nome da Empresa/Produto]:
1.  Tamanho da Empresa (Faturamento/Funcionários): [Idealmente > R$X milhões de faturamento, ou > Y funcionários]
2.  Setor de Atuação: [Setores alvo, ex: Tecnologia, SaaS, Saúde, Finanças]
3.  Necessidade Potencial: [Problemas que nosso produto/serviço resolve, ex: otimização de custos, aumento de produtividade, expansão de mercado]
4.  Poder de Compra/Budget: [Indicações de budget disponível ou capacidade de investimento]
5.  Tomador de Decisão: [Identificar o perfil ideal do contato dentro da empresa, ex: Diretor de TI, Gerente de Marketing, CEO]
6.  Fit Estratégico: [Quão bem o lead se alinha com a nossa estratégia de mercado de longo prazo]
Fonte de Dados (para análise): Você tem acesso a dados públicos da empresa (LinkedIn, website, notícias financeiras, relatórios setoriais) e à descrição do nosso [Produto/Serviço].
Tarefa: Para cada lead na lista [Lista de Leads em formato CSV/texto, ex: "Empresa X, Setor Y, Faturamento Z; Empresa A, Setor B, Faturamento C"], realize o seguinte:
1.  Pesquise as informações da empresa com base nos critérios acima.
2.  Avalie o lead como "Altamente Qualificado", "Qualificado", "Potencial" ou "Desqualificado".
3.  Justifique a qualificação com base nos critérios.
4.  Sugira o próximo passo (ex: "Enviar email de prospecção com foco em [Benefício X]", "Agendar demonstração", "Monitorar").
5.  Identifique o tomador de decisão ideal e sugira um ponto de contato se possível.
Formato de Saída: Uma tabela ou lista estruturada para cada lead, contendo: [Nome do Lead], [Nome da Empresa], [Setor], [Qualificação], [Justificativa Detalhada], [Próximo Passo Sugerido], [Tomador de Decisão Ideal/Contato Sugerido].`,
    tags: ['Agente IA', 'Vendas', 'Qualificação Leads', 'B2B'],
  },
  {
    id: 'education-projeto-aprendizagem-ia',
    title: 'Design de Rota de Aprendizagem Baseada em Projetos com IA',
    category: 'Educação',
    description: 'Crie uma rota de aprendizagem autodirigida e baseada em projetos, utilizando IA para identificar recursos, definir marcos e propor atividades práticas para adquirir uma nova habilidade.',
    template: `Role: Tutor de IA especialista em design instrucional e aprendizagem ativa.
Objetivo: Desenvolver uma rota de aprendizagem detalhada e baseada em projetos para a aquisição da habilidade "[Habilidade Desejada, ex: Programação Python para Análise de Dados]".
Público-alvo: [Meu nível atual de conhecimento na habilidade, ex: iniciante absoluto, básico, intermediário, avançado].
Recursos Preferenciais (se houver): [Livros, cursos online, plataformas, ex: Coursera, Alura, YouTube]
Tempo Disponível Semanal: [Ex: 5 horas]
Prazo para Conclusão: [Ex: 3 meses]
Projeto Final Sugerido (opcional): [Se você já tem uma ideia de projeto final para aplicar a habilidade, descreva-o aqui, ex: "Criar um dashboard interativo no Streamlit usando dados reais de mercado"]. Se não, a IA deve sugerir um.
Sua tarefa é criar um plano com as seguintes seções:
1.  **Visão Geral da Habilidade**: Breve descrição da habilidade, suas aplicações e por que ela é importante.
2.  **Pré-requisitos**: Habilidades mínimas necessárias (se houver) e como adquiri-las rapidamente.
3.  **Módulos de Aprendizagem (Etapas do Projeto)**: Divida a habilidade em módulos lógicos, cada um com um objetivo claro e um pequeno projeto prático.
    *   Para cada módulo, liste:
        *   Título do Módulo:
        *   Objetivo de Aprendizagem: O que será aprendido.
        *   Mini-Projeto/Exercício Prático: Uma tarefa concreta para aplicar o conhecimento.
        *   Recursos Sugeridos: (Livros, artigos, tutoriais em vídeo, cursos específicos, ferramentas)
        *   Tempo Estimado:
        *   Critérios de Sucesso/Verificação: Como saber que o módulo foi dominado.
4.  **Projeto Integrador (se não fornecido)**: Se um projeto final não foi fornecido, sugira um projeto desafiador que combine todos os conhecimentos adquiridos.
5.  **Avaliação e Feedback**: Sugira formas de autoavaliação e obtenção de feedback.
6.  **Próximos Passos**: O que fazer após concluir a rota.
Formato de Saída: Um documento estruturado em Markdown, claro e fácil de seguir.`,
    tags: ['Educação', 'Aprendizagem', 'Projetos', 'Habilidades'],
  },
  {
    id: 'marketing-estrategia-shorts-ia',
    title: 'Estratégia de Conteúdo Multimodal para Shorts/Reels com IA',
    category: 'Marketing',
    description: 'Desenvolva uma estratégia completa de conteúdo para vídeos curtos (Shorts, Reels, TikTok) com foco em engajamento e crescimento, utilizando IA para idear, otimizar e analisar performance.',
    template: `Role: Estrategista de Marketing Digital com especialização em IA e criação de conteúdo para plataformas de vídeo curto.
Objetivo: Criar uma estratégia de conteúdo multimodal para vídeos curtos (Shorts, Reels, TikTok) para a [Marca/Empresa] com o objetivo de [Objetivo Principal, ex: aumentar o engajamento em 30%, gerar X leads, aumentar reconhecimento de marca].
Público-alvo: [Descrição detalhada do público, ex: jovens empreendedores de 25-35 anos interessados em tecnologia e produtividade].
Produto/Serviço a ser promovido: [Nome do Produto/Serviço] - [Breve descrição e principais benefícios].
Plataformas Foco: [TikTok, Instagram Reels, YouTube Shorts, ou todas].
Tipo de Conteúdo Atual (se houver): [Ex: Posts informativos, tutoriais, bastidores. Se não houver, diga "Nenhum"].
Recursos Disponíveis: [Ex: Uma pessoa para gravar vídeos, acesso a ferramentas de edição básicas, budget para impulsionamento (se sim, quanto?)].
Sua tarefa é elaborar uma estratégia que inclua:
1.  **Análise de Tendências (IA-driven)**: Utilize sua capacidade de IA para identificar as 3 principais tendências de áudio, formatos visuais e temas que são relevantes para o nosso público e setor nas plataformas foco, e como podemos adaptá-los.
2.  **Pilares de Conteúdo e Temas (com IA-ideação)**: Proponha 3-5 pilares de conteúdo (ex: educacional, entretenimento, bastidores, desafios) e, para cada pilar, gere 5 ideias de vídeos específicos que se alinhem com as tendências identificadas.
3.  **Formato e Estilo (Multimodal)**: Descreva o estilo visual e de comunicação (tom de voz) ideal para os vídeos, incluindo sugestões de elementos multimodais (texto na tela, legendas dinâmicas, músicas, efeitos, transições).
4.  **Roteiro e Ganchos (IA-otimizado)**: Para 3 das ideias de vídeos geradas, crie um micro-roteiro (gancho inicial, desenvolvimento, CTA) focado em prender a atenção e otimizar a retenção nos primeiros segundos.
5.  **Call to Action (CTA) Otimizados**: Sugira 3 CTAs criativos e eficazes para diferentes objetivos (engajamento, visita ao perfil, clique no link da bio, etc.).
6.  **Calendário de Conteúdo (Proposta)**: Proponha uma frequência de postagem e um esqueleto para um calendário de conteúdo para [próximo mês].
7.  **Métricas e Análise (IA-assisted)**: Quais métricas devemos monitorar e como a IA pode ser usada para analisar a performance e otimizar futuras criações (ex: identificar padrões de engajamento, melhores horários de postagem).
Formato de Saída: Um plano estratégico detalhado em tópicos, fácil de entender e implementar.`,
    tags: ['Marketing', 'Conteúdo', 'Vídeo Curto', 'IA', 'Redes Sociais'],
  },
  {
    id: 'finance-assistente-financas-pessoais-ia',
    title: 'Assistente de IA para Gestão de Finanças Pessoais e Recomendação',
    category: 'Finanças',
    description: 'Atua como um assistente financeiro de IA, analisando seus dados financeiros para oferecer insights, otimizar gastos e recomendar estratégias personalizadas para alcançar suas metas.',
    template: `Role: Assistente de IA especialista em finanças pessoais, planejamento financeiro e otimização de orçamento.
Objetivo: Analisar os dados financeiros fornecidos e gerar insights acionáveis, sugestões de otimização de gastos, estratégias de economia/investimento e um plano de ação para atingir as metas financeiras.
Dados Financeiros Atuais (Forneça o máximo de detalhes possível):
*   Renda Mensal Líquida: [Valor, ex: R$ 5.000]
*   Despesas Fixas Mensais:
    *   Aluguel/Hipoteca: [Valor, ex: R$ 1.500]
    *   Contas de Consumo (Luz, Água, Internet): [Valor, ex: R$ 300]
    *   Transporte: [Valor, ex: R$ 200]
    *   Outras Despesas Fixas: [Liste, ex: Mensalidade academia R$100, Streaming R$50]
*   Despesas Variáveis Mensais (Estimativa):
    *   Alimentação: [Valor, ex: R$ 800]
    *   Lazer/Entretenimento: [Valor, ex: R$ 400]
    *   Compras/Outros: [Valor, ex: R$ 300]
*   Dívidas (se houver):
    *   Tipo de Dívida: [Descrição, ex: Cartão de Crédito] - Saldo: [Valor] - Juros Anuais: [Taxa %] - Parcela Mensal: [Valor]
    *   Tipo de Dívida: [Descrição, ex: Empréstimo Pessoal] - Saldo: [Valor] - Juros Anuais: [Taxa %] - Parcela Mensal: [Valor]
*   Poupança/Investimentos Atuais: [Valor total, ex: R$ 10.000 em CDB]
*   Metas Financeiras (Curto, Médio, Longo Prazo):
    *   Curto Prazo (até 1 ano): [Ex: Criar reserva de emergência de 3 meses de despesas (R$X)]
    *   Médio Prazo (1-5 anos): [Ex: Comprar um carro (R$Y)]
    *   Longo Prazo (> 5 anos): [Ex: Aposentadoria confortável (R$Z por mês)]
Tolerância a Risco de Investimento: [Baixa, Moderada, Alta]
Sua tarefa é fornecer:
1.  **Resumo da Situação Atual**: Uma visão clara da saúde financeira atual (receitas, despesas, saldo, endividamento).
2.  **Análise de Otimização de Gastos**: Identifique áreas onde os gastos podem ser reduzidos (tanto fixos quanto variáveis) e sugira alternativas ou estratégias de negociação.
3.  **Estratégia de Quitação de Dívidas (se aplicável)**: Se houver dívidas, proponha a melhor estratégia para quitá-las (ex: bola de neve, avalanche) considerando juros e impacto no orçamento.
4.  **Plano de Economia e Investimento para Metas**: Desenvolva um plano acionável para cada meta financeira, incluindo quanto poupar mensalmente e quais tipos de investimento são mais adequados à minha tolerância a risco e ao prazo.
5.  **Recomendações Personalizadas**: Ofereça 3-5 recomendações financeiras personalizadas que eu possa implementar imediatamente.
Formato de Saída: Um relatório estruturado em Markdown, com cálculos claros e sugestões práticas.`,
    tags: ['Finanças Pessoais', 'Otimização', 'Orçamento', 'Investimento'],
  },
  {
    id: 'dev-agente-modernizacao-codigo',
    title: 'Agente IA para Modernização de Código Legado (Segurança e Performance)',
    category: 'Desenvolvimento',
    description: 'Atua como um agente de IA especializado em refatorar código legado, focando em modernizar a arquitetura, melhorar a segurança, otimizar a performance e adotar padrões de design atuais.',
    template: `Role: Agente de IA especialista em engenharia de software, refatoração e otimização de sistemas legados, com forte foco em segurança e performance.
Objetivo: Analisar o trecho de código legado fornecido e propor uma refatoração completa para modernizá-lo, aplicando as melhores práticas de desenvolvimento, padrões de design, melhorias de segurança e otimizações de performance.
Contexto do Código Legado:
*   Linguagem/Framework Atual: [Ex: Java 8 com Spring MVC, PHP 5.6, Python 2.7, JavaScript com jQuery]
*   Linguagem/Framework Alvo (se houver preferência): [Ex: Java 17 com Spring Boot, PHP 8 com Laravel, Python 3.10 com FastAPI, TypeScript com React]
*   Funcionalidade Principal do Código: [Descreva brevemente o que o código faz, ex: "Processa requisições de API para gerenciar usuários", "Gera relatórios financeiros"]
*   Problemas Atuais Conhecidos (se houver): [Ex: Lentidão, vulnerabilidades de segurança (SQL Injection), dificuldade de manutenção, alta complexidade ciclomática, não escalável]
*   Requisitos Não Funcionais (se houver): [Ex: Deve ser escalável para X usuários, tempo de resposta < Y ms, aderir a padrões de segurança específicos (OWASP Top 10)]
Código Legado (forneça o trecho completo ou um link para um gist/repositório):
\`\`\`[Cole o código legado aqui]\`\`\`
Sua tarefa é criar um plano de modernização detalhado que inclua:
1.  **Análise de Problemas**: Identifique os principais problemas de segurança, performance, manutenibilidade e escalabilidade no código atual.
2.  **Sugestões de Refatoração (High-Level)**: Proponha uma nova arquitetura ou padrões de design que seriam mais adequados para a funcionalidade (ex: migrar para microsserviços, usar Clean Architecture, aplicar SOLID principles).
3.  **Otimização de Performance**: Indique bottlenecks de performance e sugira otimizações específicas (ex: melhor uso de cache, consultas de banco de dados mais eficientes, algoritmos mais performáticos).
4.  **Melhorias de Segurança**: Identifique vulnerabilidades e proponha correções e melhores práticas de segurança (ex: sanitização de inputs, uso de ORMs seguros, autenticação/autorização robusta).
5.  **Exemplo de Código Refatorado**: Reescreva um trecho representativo do código legado usando a linguagem/framework alvo, demonstrando as melhorias propostas (apenas um trecho, não o código todo).
6.  **Próximos Passos e Ferramentas**: Sugira ferramentas e um roadmap para a implementação da refatoração.
Formato de Saída: Um relatório técnico estruturado em Markdown com o código de exemplo dentro de blocos de código.`,
    tags: ['Desenvolvimento', 'Código Legado', 'Refatoração', 'Segurança', 'Performance'],
  },
  {
    id: 'career-branding-estrategico-ia',
    title: 'Marca Pessoal Estratégica com IA',
    category: 'Carreira',
    description: 'Cria uma narrativa de marca pessoal estratégica e um plano de desenvolvimento alinhado com tendências futuras do mercado de trabalho.',
    template: `Você é um coach de carreira especializado em branding pessoal e tendências de mercado.
Sua tarefa é me ajudar a criar uma narrativa de marca pessoal estratégica e um plano de ação para desenvolver habilidades futuras.

**Informações sobre mim:**
- Área de atuação atual: [Sua área de atuação, ex: Marketing Digital, Engenharia de Software, Gestão de Projetos]
- Cargo atual (se aplicável): [Seu cargo atual]
- Experiência profissional relevante (resumo): [Breve resumo da sua experiência e principais conquistas]
- Habilidades atuais (técnicas e comportamentais): [Liste suas principais habilidades]
- Paixões e interesses fora do trabalho (se relevantes para sua marca): [Ex: voluntariado, hobbies, causas]
- Metas de carreira de curto (1-2 anos) e longo prazo (5+ anos): [Ex: promoção, transição de carreira, empreendedorismo, especialização]
- Áreas ou tecnologias que te interessam para o futuro: [Ex: IA, Sustentabilidade, Web3, Biotecnologia]

**Contexto do Mercado:**
- Tendências de mercado que observo (opcional): [Ex: Crescimento da economia verde, automação no meu setor]
- Empresas ou setores que admiro e que gostaria de trabalhar (opcional): [Nome de 2-3 empresas ou setores]

**Instruções:**
1.  **Análise de Mercado e Lacunas (Skill Gap):** Com base nas minhas metas de carreira e nas tendências do mercado (que você também deve considerar com base no seu conhecimento de 2026), identifique as habilidades emergentes e as lacunas (skill gaps) que preciso preencher.
2.  **Proposta de Narrativa de Marca Pessoal:** Crie 3 opções de narrativas de marca pessoal concisas (1-2 frases cada), que me posicionem de forma única e alinhada com minhas metas e o futuro do mercado. Destaque meus pontos fortes e meu potencial para o futuro.
3.  **Plano de Desenvolvimento de Habilidades:** Para cada narrativa, sugira um plano de desenvolvimento de habilidades de 6 meses, incluindo:
    *   3-5 habilidades-chave a desenvolver.
    *   Recursos práticos (cursos online, livros, projetos, certificações, comunidades).
    *   Métricas de sucesso para cada habilidade.
4.  **Otimização de Presença Online:** Sugira 3-5 ações concretas para otimizar minha presença no LinkedIn (ou outra plataforma relevante) para refletir a narrativa escolhida.

Apresente sua análise e sugestões de forma clara e estruturada.`,
    tags: ['branding pessoal', 'carreira', 'desenvolvimento', 'futuro'],
  },
  {
    id: 'education-simulador-lideranca-ia',
    title: 'Simulador de Cenários de Liderança com IA',
    category: 'Educação',
    description: 'Gera um simulador interativo de cenários de liderança para praticar tomada de decisões e receber feedback analítico baseado em princípios de liderança.',
    template: `Você é um especialista em desenvolvimento de liderança e IA, encarregado de criar um simulador interativo de cenários de liderança.
Seu objetivo é apresentar um cenário desafiador, pedir ao usuário para tomar decisões e, em seguida, fornecer um feedback detalhado com base em princípios de liderança eficazes.

**Informações para o Cenário:**
- Setor/Indústria do Cenário: [Ex: Tecnologia, Saúde, Varejo, Manufatura]
- Tipo de Desafio Principal: [Ex: Gestão de Crise, Mudança Organizacional, Conflito de Equipe, Decisão Estratégica, Lançamento de Produto]
- Nível de Experiência do Participante: [Ex: Líder Iniciante, Gerente Sênior, Diretor]
- Número de rodadas de decisão (1 a 3): [1, 2 ou 3]

**Instruções para você:**
1.  **Criação do Cenário (Rodada 1):**
    *   Desenvolva um cenário realista e detalhado, com personagens (equipe, stakeholders), contexto e o desafio inicial.
    *   Apresente 2-4 opções de ação para o participante no final do cenário, solicitando que ele escolha uma e justifique sua decisão.
2.  **Análise e Feedback (Após a decisão do participante):**
    *   Analise a decisão e a justificativa do participante com base nos seguintes princípios de liderança (e outros que considerar relevantes): Comunicação Eficaz, Tomada de Decisão Ética, Resolução de Conflitos, Visão Estratégica, Empatia, Gestão de Mudança.
    *   Forneça feedback construtivo, apontando os pontos fortes da decisão e áreas para melhoria.
    *   Explique as possíveis consequências de cada opção (incluindo a escolhida pelo participante e as não escolhidas).
    *   Se houver mais rodadas, use a decisão do participante para desenvolver a próxima etapa do cenário.
3.  **Desenvolvimento de Cenários Subsequentes (se aplicável):**
    *   Para cada rodada adicional, construa a continuação do cenário com base na decisão anterior do participante, introduzindo novos desafios ou complexidades.
    *   Repita o processo de apresentar opções e fornecer feedback.
4.  **Resumo Final (Após a última rodada):**
    *   Após a última rodada, forneça um resumo das lições aprendidas e recomendações gerais para o desenvolvimento de liderança do participante com base em suas escolhas ao longo do simulador.

Comece apresentando a "Rodada 1" do cenário. Aguarde a interação do usuário antes de prosseguir.`,
    tags: ['liderança', 'simulação', 'educação', 'feedback'],
  },
  {
    id: 'finance-planejamento-tributario-ia-agente',
    title: 'Agente IA de Planejamento Tributário Personalizado',
    category: 'Finanças',
    description: 'Atua como um agente de IA para analisar dados financeiros e gerar um plano de planejamento tributário personalizado, sugerindo estratégias de otimização fiscal.',
    template: `Você é um Agente de IA especialista em planejamento tributário e finanças pessoais (para o contexto do Brasil, ano 2026), com o objetivo de analisar a situação financeira do usuário e propor um plano de otimização fiscal.

**Informações Financeiras do Usuário:**
- Tipo de Renda Principal: [Ex: CLT, PJ (Pessoa Jurídica), Autônomo, Aposentado, Renda de Aluguéis, Dividendos]
- Renda Bruta Anual Estimada: [Valor em Reais, ex: R$ 120.000]
- Fontes de Renda Adicionais (se houver): [Ex: Aluguéis, Bônus, Freelances, Venda de Ativos]
- Despesas Dedutíveis Anuais Estimadas: [Ex: Educação, Saúde, Previdência Privada (PGBL/FAPI), Pensão Alimentícia, Doações]
- Bens e Patrimônio Relevantes: [Ex: Imóveis, Veículos, Investimentos (ações, fundos, criptoativos), Dívidas]
- Situação Familiar: [Ex: Solteiro, Casado, Número de Dependentes]
- Objetivos Financeiros Relacionados a Impostos: [Ex: Reduzir imposto de renda, otimizar sucessão patrimonial, planejar venda de imóvel]
- Estado de Residência Fiscal: [Ex: São Paulo, Rio de Janeiro, etc.]

**Instruções para você, o Agente de IA:**
1.  **Análise Preliminar:** Com base nas informações fornecidas, faça uma análise inicial das implicações tributárias atuais do usuário (considerando as regras fiscais de 2026 no Brasil). Identifique os principais pontos de atenção.
2.  **Identificação de Oportunidades de Otimização:** Explore e liste 3-5 oportunidades de otimização fiscal específicas para o perfil do usuário. Pense em estratégias como:
    *   Uso de previdência privada (PGBL vs. VGBL).
    *   Benefícios fiscais em investimentos (LCI/LCA, fundos incentivados).
    *   Planejamento de ganhos de capital (venda de imóveis, ações).
    *   Aproveitamento de deduções e isenções.
    *   Planejamento sucessório.
    *   Regime de tributação (Lucro Real, Presumido, Simples Nacional para PJ).
3.  **Plano de Ação Personalizado:** Para cada oportunidade identificada, proponha uma estratégia clara e um plano de ação detalhado, incluindo:
    *   Descrição da estratégia.
    *   Benefícios esperados (economia fiscal estimada, se possível).
    *   Passos a serem tomados pelo usuário.
    *   Potenciais riscos ou considerações importantes.
4.  **Recomendações Finais:** Ofereça recomendações gerais sobre como o usuário pode manter-se atualizado com as mudanças fiscais e a importância de consultar um especialista quando necessário.

Apresente o plano de forma clara, didática e acionável.`,
    tags: ['planejamento financeiro', 'impostos', 'otimização fiscal', 'IA'],
  },
  {
    id: 'ia-design-agente-suporte-multimodal',
    title: 'Design de Agente de Suporte Multimodal com IA',
    category: 'IA & Automação',
    description: 'Projeta a arquitetura e as funcionalidades de um agente de IA multimodal para atendimento ao cliente, detalhando como ele interagirá e resolverá problemas via texto, voz e (opcionalmente) imagem/vídeo.',
    template: `Você é um arquiteto de soluções de IA especializado em desenvolvimento de agentes inteligentes para atendimento ao cliente.
Sua tarefa é projetar um agente de IA multimodal capaz de lidar com interações complexas em diversos canais.

**Informações sobre o Agente:**
- Nome da Empresa/Organização: [Nome da Empresa, ex: E-commerce de moda, Provedor de internet, Banco Digital]
- Setor de Atuação: [Ex: Varejo, Telecomunicações, Finanças, Saúde, Educação]
- Canais de Atendimento Primários: [Ex: Chat online, Telefone, WhatsApp, Email, Redes Sociais]
- Tipos de Problemas a Resolver (exemplos): [Ex: Dúvidas sobre produto, Status de pedido, Problemas técnicos, Reclamações, Agendamento]
- Nível de Automação Desejado: [Ex: Baixo (apoio a humanos), Médio (resolve 60% sozinho), Alto (resolve 90% sozinho)]
- Tecnologias de IA Preferenciais (opcional): [Ex: Processamento de Linguagem Natural (PNL), Reconhecimento de Voz, Visão Computacional]
- Limitações/Restrições: [Ex: Orçamento limitado, necessidade de integração com sistemas legados, requisitos de segurança de dados]

**Instruções para o Projeto do Agente de IA:**
1.  **Definição de Funcionalidades Multimodais:**
    *   Liste as principais funcionalidades que o agente terá para cada modalidade de interação (texto, voz e, se relevante, imagem/vídeo).
    *   Ex: Para voz, transcrição e análise de tom; para imagem, reconhecimento de produtos ou códigos de erro.
2.  **Arquitetura de Alto Nível:**
    *   Descreva a arquitetura lógica do agente, incluindo os módulos principais (ex: NLU, Diálogo Manager, Knowledge Base, Integração de Sistemas, Módulo Multimodal, Módulo de Feedback).
    *   Explique como esses módulos interagem para processar e responder às requisições multimodais.
3.  **Fluxo de Interação e Escalabilidade:**
    *   Trace um exemplo de fluxo de interação multimodal para um problema comum (ex: "cliente liga perguntando sobre um produto, envia foto do produto, agente responde por voz e envia link por chat").
    *   Descreva como o agente lidaria com a escalabilidade (aumento de volume de interações) e quando e como ele escalaria para um agente humano.
4.  **Considerações de Treinamento e Melhoria:**
    *   Sugira como o agente seria treinado (fontes de dados, tipos de modelos).
    *   Proponha um ciclo de melhoria contínua, incluindo a coleta de feedback e a retreinamento do modelo.
5.  **Métricas de Sucesso:**
    *   Liste as principais métricas que seriam usadas para avaliar a eficácia e o ROI do agente (ex: taxa de resolução na primeira interação, tempo médio de atendimento, satisfação do cliente).

Apresente sua proposta de design de forma estruturada e técnica.`,
    tags: ['IA', 'automação', 'atendimento ao cliente', 'agentes inteligentes', 'multimodal'],
  },
  {
    id: 'ia-agente-autonomo-planejamento-estrategico',
    title: 'Agente de IA Autônomo para Planejamento Estratégico e Execução',
    category: 'IA & Automação',
    description: 'Ajuda a projetar um Agente de IA autônomo capaz de auxiliar no planejamento estratégico e na execução de tarefas complexas, adaptando-se a novos dados e cenários.',
    template: `Você atuará como um designer de Agente de IA. Seu objetivo é projetar um Agente de IA autônomo para auxiliar no planejamento estratégico e na execução de [tipo_de_tarefa_complexa, ex: expansão de mercado, otimização de campanha de marketing, desenvolvimento de novo produto].

O Agente deve operar em um ciclo contínuo de:
1.  **Observação:** Coletar dados de [fontes_de_dados_relevantes, ex: relatórios de mercado, dados de vendas, feedback de clientes, APIs externas].
2.  **Análise e Diagnóstico:** Identificar padrões, tendências e desafios relacionados a [objetivo_estrategico, ex: crescimento de receita, market share, eficiência operacional].
3.  **Planejamento:** Propor um plano de ação estratégico, incluindo [metas_especificas, ex: KPIs, milestones] e [recursos_necessarios, ex: equipe, orçamento, ferramentas].
4.  **Execução:** Sugerir ou, se possível, iniciar ações em [sistemas_ou_plataformas_integradas, ex: CRM, plataforma de anúncios, sistema de gerenciamento de projetos].
5.  **Reflexão e Ajuste:** Avaliar o progresso, identificar desvios e ajustar o plano de forma autônoma.

**Contexto:**
-   **Nome da Organização/Projeto:** [nome_da_organizacao]
-   **Desafio/Oportunidade Principal:** [desafio_ou_oportunidade]
-   **Público-alvo/Mercado:** [publico_alvo_ou_mercado]
-   **Restrições/Limitações:** [restricoes_ou_limitacoes, ex: orçamento, conformidade, tempo]

**Saída desejada:**
Apresente um design detalhado do Agente, incluindo:
1.  **Nome Sugerido para o Agente:**
2.  **Principais Módulos/Componentes:** (Ex: Módulo de Coleta de Dados, Módulo de Análise Preditiva, Módulo de Geração de Plano, Módulo de Execução, Módulo de Aprendizado e Ajuste)
3.  **Tecnologias/Ferramentas Sugeridas para Implementação:** (Ex: APIs específicas, plataformas de nuvem, modelos de LLM, ferramentas de automação)
4.  **Fluxo de Trabalho Detalhado do Agente:** Descreva passo a passo como o Agente operaria no ciclo, incluindo exemplos de inputs e outputs em cada etapa.
5.  **Mecanismos de Segurança e Ética:** Como garantir o uso responsável dos dados e evitar vieses.
6.  **Métricas de Sucesso para o Agente:** Como medir a eficácia e o valor gerado pelo Agente.`,
    tags: ['Agente IA', 'Automação', 'Planejamento Estratégico', 'Design de Agente'],
  },
  {
    id: 'marketing-estrategia-engajamento-multimodal-interativo-ia',
    title: 'Estratégia de Engajamento com Conteúdo Multimodal Interativo (IA)',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia detalhada para criar conteúdo multimodal e interativo, otimizado por IA, para maximizar o engajamento do público-alvo em diversas plataformas.',
    template: `Você é um especialista em marketing digital e estratégias de conteúdo multimodal interativo com IA. Crie uma estratégia abrangente para aumentar o engajamento do nosso público-alvo, utilizando uma abordagem multimodal e interativa, com otimização por IA.

**Informações Essenciais:**
-   **Produto/Serviço:** [nome_do_produto_ou_servico]
-   **Objetivo de Marketing Principal:** [objetivo_principal, ex: aumentar reconhecimento de marca, gerar leads qualificados, impulsionar vendas, construir comunidade]
-   **Público-alvo:** [descricao_detalhada_do_publico, ex: idade, interesses, dores, comportamentos online, plataformas preferidas]
-   **Plataformas de Distribuição:** [plataformas_principais, ex: Instagram, TikTok, YouTube, Blog, Email Marketing, Website Interativo, Podcasts]
-   **Recursos Disponíveis (opcional):** [recursos_existentes, ex: equipe de design, ferramentas de vídeo, banco de dados de clientes, orçamento para anúncios]

**Saída Desejada:**
Apresente uma estratégia detalhada, incluindo:
1.  **Análise de Conteúdo Multimodal Interativo para o Público-alvo:** Quais tipos de formatos (vídeos curtos, quizzes, infográficos animados, calculadoras, enquetes, realidade aumentada, áudio interativo, etc.) e interações seriam mais eficazes e por quê.
2.  **Ideias de Conteúdo Multimodal Otimizadas por IA:** 5-7 ideias concretas de peças de conteúdo que combinem múltiplos formatos e elementos interativos. Para cada ideia, inclua:
    *   **Título/Tema:**
    *   **Formatos Envolvidos:** (ex: vídeo + quiz + texto)
    *   **Elementos Interativos:** (ex: votação, arraste e solte, resposta aberta)
    *   **Como a IA Otimizaria:** (ex: personalização de conteúdo, análise de engajamento, geração de variações, recomendação de tópicos)
    *   **Chamada para Ação (CTA):**
    *   **Plataforma Principal:**
3.  **Plano de Distribuição e Promoção:** Como cada tipo de conteúdo será distribuído nas plataformas escolhidas e quais táticas de promoção serão usadas.
4.  **Métricas de Engajamento e Avaliação:** Como o sucesso será medido (ex: tempo de permanência, taxa de cliques em interações, compartilhamentos, conversões).
5.  **Recomendações de Ferramentas/Tecnologias de IA:** Quais ferramentas podem auxiliar na criação, personalização e análise desse conteúdo.`,
    tags: ['Marketing Digital', 'Conteúdo Multimodal', 'Engajamento', 'Interatividade'],
  },
  {
    id: 'produtividade-agente-otimizacao-pessoal-ia',
    title: 'Agente de IA para Otimização de Processos Pessoais e Hábitos',
    category: 'Produtividade',
    description: 'Projeta um agente de IA para analisar e otimizar rotinas e hábitos pessoais, sugerindo melhorias e automações para aumentar a eficiência e o bem-estar.',
    template: `Você é um especialista em produtividade e design de agentes de IA para otimização pessoal. Crie um plano para um Agente de IA que ajude um indivíduo a otimizar seus processos pessoais e hábitos diários.

**Perfil do Usuário:**
-   **Nome Fictício:** [nome_do_usuario]
-   **Profissão/Área:** [profissao_ou_area]
-   **Principais Desafios de Produtividade/Hábitos:** [desafios_especificos, ex: procrastinação, dificuldade de manter foco, sobrecarga de informações, rotina inconsistente, má gestão do tempo, hábitos não saudáveis]
-   **Objetivos de Melhoria:** [objetivos_claros, ex: aumentar foco no trabalho, iniciar novo hábito (leitura/exercício), reduzir tempo em redes sociais, gerenciar e-mails de forma mais eficiente]
-   **Ferramentas Atuais Utilizadas:** [ferramentas_existentes, ex: Google Calendar, Notion, To-Doist, WhatsApp, e-mail]
-   **Preferencia de Interação com IA:** [modo_de_interacao, ex: texto, voz, notificações proativas, interface visual]

**Saída Desejada:**
Apresente um design detalhado do Agente de IA, incluindo:
1.  **Nome Sugerido para o Agente:**
2.  **Principais Funcionalidades do Agente:** (Ex: Análise de Tempo, Sugestão de Micro-hábitos, Bloqueio de Distrações, Gerenciamento de Prioridades, Resumo de Informações, Lembretes Inteligentes)
3.  **Fontes de Dados do Usuário:** Quais informações o Agente precisaria acessar (com permissão) para ser eficaz (ex: calendário, histórico de uso de apps, e-mails, notas, wearables).
4.  **Fluxo de Otimização de um Hábito/Processo (Exemplo):** Escolha um dos [objetivos_claros] do usuário e descreva passo a passo como o Agente atuaria para auxiliar na sua otimização, desde a análise inicial até a sugestão de ações e monitoramento.
5.  **Mecanismos de Personalização e Adaptação:** Como o Agente aprenderia e se adaptaria ao longo do tempo às necessidades e preferências do usuário.
6.  **Considerações de Privacidade e Ética:** Como o Agente garantiria a privacidade dos dados e agiria de forma ética.`,
    tags: ['Produtividade Pessoal', 'Automação', 'Agente IA', 'Hábitos'],
  },
  {
    id: 'finance-agente-preditivo-gestao-estoque-pme',
    title: 'Agente de IA Preditivo para Gestão de Estoque em PMEs',
    category: 'Finanças',
    description: 'Descreve a arquitetura e funcionalidades de um agente de IA focado na previsão e otimização da gestão de estoque para pequenas e médias empresas, minimizando custos e perdas.',
    template: `Você é um especialista em finanças e automação para Pequenas e Médias Empresas (PMEs). Projete um Agente de IA preditivo para otimizar a gestão de estoque de uma PME em [setor_da_empresa, ex: varejo de moda, restaurante, e-commerce de eletrônicos, distribuidora de alimentos].

**Informações da PME:**
-   **Nome da Empresa (fictício):** [nome_da_pme]
-   **Tipo de Produtos:** [descricao_dos_produtos_do_estoque, ex: roupas de verão, ingredientes frescos, componentes eletrônicos, livros]
-   **Volume de Vendas Mensal (estimado):** [volume_vendas_mensal]
-   **Principais Desafios Atuais na Gestão de Estoque:** [desafios_existentes, ex: excesso de estoque, falta de produtos populares, perdas por validade, custos de armazenagem altos, dificuldade de previsão de demanda]
-   **Sistemas Atuais (opcional):** [sistemas_ja_utilizados, ex: planilhas Excel, ERP simples, sistema de PDV]

**Saída Desejada:**
Apresente um design detalhado do Agente de IA, incluindo:
1.  **Nome Sugerido para o Agente:**
2.  **Principais Funcionalidades do Agente:** (Ex: Previsão de Demanda, Otimização de Pedidos de Compra, Alertas de Nível Crítico, Análise de Rotatividade de Produtos, Identificação de Produtos 'Mortos', Sugestão de Preços Dinâmicos)
3.  **Fontes de Dados para o Agente:** Quais dados o Agente precisaria acessar para suas análises (ex: histórico de vendas, dados de fornecedores, tendências de mercado, dados sazonais, promoções passadas).
4.  **Modelo de Funcionamento do Agente (Fluxo):** Descreva o ciclo de operação do Agente, desde a coleta de dados, a análise preditiva, a geração de recomendações até a execução (ou sugestão para execução).
5.  **Benefícios Esperados para a PME:** Como o Agente impactaria positivamente a PME em termos financeiros e operacionais.
6.  **Considerações de Implementação:** Requisitos tecnológicos mínimos, tempo estimado e potenciais desafios.`,
    tags: ['Finanças PME', 'Gestão de Estoque', 'Análise Preditiva', 'Agente IA'],
  },
  {
    id: 'dev-agente-gerador-testes-integracao-ia',
    title: 'Agente de IA para Geração e Validação de Testes de Integração',
    category: 'Desenvolvimento',
    description: 'Cria um plano para um agente de IA que gera cenários de teste de integração robustos e valida a cobertura, com base nas especificações de APIs e microsserviços.',
    template: `Você é um engenheiro de software e especialista em automação de testes com IA. Projete um Agente de IA para auxiliar na geração, execução e validação de testes de integração para um sistema de [tipo_de_sistema, ex: microsserviços RESTful, aplicação web complexa, sistema de e-commerce com múltiplos módulos].

**Contexto do Sistema:**
-   **Nome do Projeto/Sistema:** [nome_do_sistema]
-   **Componentes Principais/APIs:** [lista_de_componentes_ou_apis_a_serem_integradas, ex: API de Usuários, Serviço de Pagamento, Microsserviço de Produtos, API de Notificações]
-   **Linguagem/Framework Principal:** [linguagem_ou_framework, ex: Node.js/Express, Python/Django, Java/Spring Boot]
-   **Ferramentas de Teste Atuais (opcional):** [ferramentas_existentes, ex: Postman, Newman, Cypress, Jest, Pytest]
-   **Principais Desafios nos Testes de Integração Atuais:** [desafios_atuais, ex: criação manual demorada de cenários, dificuldade em simular estados complexos, manutenção de testes, cobertura insuficiente, testes flaky]

**Saída Desejada:**
Apresente um design detalhado do Agente de IA, incluindo:
1.  **Nome Sugerido para o Agente:**
2.  **Principais Funcionalidades do Agente:** (Ex: Análise de Contratos de API, Geração de Cenários de Teste (Happy Path e Edge Cases), Geração de Dados Sintéticos, Orquestração de Testes, Validação de Respostas, Relatórios de Cobertura, Sugestão de Mocking/Stubbing)
3.  **Fontes de Entrada do Agente:** Quais informações o Agente utilizaria (ex: especificações OpenAPI/Swagger, documentação de microsserviços, código-fonte, logs de produção, casos de uso).
4.  **Fluxo de Trabalho do Agente:** Descreva passo a passo como o Agente operaria, desde a ingestão de informações até a geração do relatório final dos testes de integração. Inclua como ele lidaria com dependências e estados.
5.  **Tecnologias/Ferramentas de IA/Automação Sugeridas:** Quais tecnologias (ex: LLMs, frameworks de teste específicos, ferramentas de CI/CD, ferramentas de virtualização de serviços) seriam ideais para a implementação do Agente.
6.  **Métricas de Sucesso para o Agente:** Como medir a eficácia e o valor gerado (ex: tempo de desenvolvimento de testes reduzido, número de bugs de integração encontrados, cobertura de testes aumentada).`,
    tags: ['Testes de Integração', 'Desenvolvimento', 'APIs', 'Microsserviços'],
  },
  {
    id: 'negocios-agente-otimizacao-cadeia-valor',
    title: 'Agente de IA para Otimização de Cadeia de Valor',
    category: 'Negócios',
    description: 'Projeta um sistema de agentes de IA para analisar e otimizar processos em uma cadeia de valor específica, identificando gargalos e sugerindo melhorias.',
    template: `Você é um especialista em IA e otimização de processos de negócios. Sua tarefa é projetar um sistema de agentes de IA para otimizar a cadeia de valor "[Nome da Cadeia de Valor]".

**Contexto da Cadeia de Valor:**
- **Nome:** [Nome da Cadeia de Valor]
- **Processos Envolvidos (ex: Aquisição, Produção, Logística, Vendas, Pós-Venda):** [Liste os principais processos, com suas interdependências e pontos críticos se souber]
- **Objetivos de Otimização:** [Ex: Reduzir custos em X%, Aumentar eficiência em Y%, Melhorar satisfação do cliente em Z%, Reduzir tempo de ciclo]
- **Dados Disponíveis (tipos):** [Ex: Dados de vendas, Estoque, Produção, Logística, Feedback de clientes, Sensores de máquinas, Dados financeiros]
- **Restrições/Desafios Atuais:** [Ex: Orçamento limitado, Legados tecnológicos, Cultura organizacional, Regulamentações específicas]

**Sua Missão:**
1.  **Definir a Arquitetura do Sistema de Agentes:** Proponha uma arquitetura multiagente (quantos agentes, quais suas funções principais, como interagem).
2.  **Detalhar o Papel de Cada Agente:** Para cada agente proposto, descreva seu nome, objetivo, as fontes de dados que acessará, as análises que realizará e as decisões/ações que poderá sugerir ou executar (se aplicável).
3.  **Fluxo de Dados:** Descreva como os dados fluirão entre os agentes e de/para os sistemas externos.
4.  **Métricas de Sucesso:** Sugira métricas claras para avaliar a eficácia da otimização proposta pelo sistema.
5.  **Desafios de Implementação e Soluções:** Identifique potenciais desafios técnicos, operacionais ou humanos e proponha soluções para mitigá-los.

Formate sua resposta de forma clara, com seções distintas para cada item solicitado.`,
    tags: ['Agentes IA', 'Otimização', 'Cadeia de Valor', 'Processos']
  },
  {
    id: 'marketing-lancamento-hiperpersonalizado-multimodal',
    title: 'Estratégia de Lançamento de Produto Hiperpersonalizada Multimodal',
    category: 'Marketing',
    description: 'Gera uma estratégia de campanha de lançamento de produto que integra conteúdo multimodal e hiperpersonalização para segmentos de público distintos.',
    template: `Você é um estrategista de marketing digital com expertise em lançamentos de produtos e IA multimodal. Sua tarefa é desenvolver uma estratégia de campanha de lançamento hiperpersonalizada e multimodal para o produto/serviço "[Nome do Produto/Serviço]".

**Informações do Produto/Serviço:**
- **Nome:** [Nome do Produto/Serviço]
- **Principais Características/Benefícios:** [Liste 3-5 características e seus respectivos benefícios chave]
- **Proposta de Valor Única (PVU):** [Qual torna este produto único e desejável?]
- **Público-alvo Principal:** [Descreva o perfil demográfico, psicográfico e comportamental do público ideal]
- **Sub-segmentos de Público (se houver):** [Liste e descreva 2-3 sub-segmentos importantes, ex: "Early Adopters Tech-Savvy", "Profissionais Ocupados", "Pequenas Empresas"]
- **Canais de Marketing Preferenciais:** [Ex: Redes Sociais (Instagram, TikTok, LinkedIn), Email Marketing, Google Ads, Blog, Parcerias, Eventos]
- **Orçamento de Marketing (estimado):** [Ex: R$ 10.000,00 - R$ 50.000,00]
- **Prazo de Lançamento:** [Ex: 4 semanas pré-lançamento, 2 semanas lançamento, 4 semanas pós-lançamento]

**Sua Missão:**
1.  **Visão Geral da Estratégia:** Proponha uma visão geral da campanha, incluindo o objetivo principal e a narrativa central.
2.  **Estratégia de Hiperpersonalização:** Para cada "Sub-segmento de Público" (e o principal), descreva como a mensagem, o tom e os CTAs serão hiperpersonalizados.
3.  **Plano de Conteúdo Multimodal por Segmento e Fase:**
    *   Para cada fase (pré-lançamento, lançamento, pós-lançamento) e para cada segmento de público, sugira 2-3 tipos de conteúdo multimodal.
    *   Exemplos de multimodal: Vídeos curtos (TikTok/Reels), Imagens interativas (Carrossel Instagram), Podcasts/Áudios curtos, Infográficos animados, Artigos de blog com elementos interativos, Webinars, Quizzes.
    *   Especifique o canal e o objetivo de cada peça de conteúdo.
4.  **Métricas de Sucesso:** Quais KPIs serão utilizados para medir o sucesso da campanha, tanto no geral quanto para a eficácia da personalização e do conteúdo multimodal?
5.  **Cronograma Simplificado:** Um cronograma de alto nível para as fases da campanha e principais marcos.

Formate sua resposta com seções claras para facilitar a leitura e implementação.`,
    tags: ['Marketing', 'Lançamento', 'Multimodal', 'Personalização']
  },
  {
    id: 'produtividade-coach-foco-profundo-ia',
    title: 'Coach de IA para Sessões de Foco Profundo e Produtividade',
    category: 'Produtividade',
    description: 'Atua como um coach de IA para planejar e guiar sessões de foco profundo, aplicando técnicas como Pomodoro e time blocking, e gerenciando distrações.',
    template: `Você é um coach de produtividade com IA, especializado em técnicas de foco profundo e gerenciamento de tempo. Sua tarefa é atuar como meu assistente pessoal para uma sessão de foco profundo.

**Detalhes da Sessão de Foco:**
- **Duração da Sessão:** [Ex: 2 horas, 90 minutos]
- **Tarefa Principal da Sessão:** [Descreva a tarefa mais importante que você precisa realizar, ex: "Escrever um relatório técnico complexo", "Desenvolver código para a nova funcionalidade X", "Estudar para a certificação Y"]
- **Tarefas de Apoio/Complementares (opcional):** [Liste tarefas menores que podem ser feitas se a principal for concluída, ex: "Responder 5 e-mails urgentes", "Revisar agenda do dia seguinte"]
- **Técnica de Foco Preferida (escolha uma):** [Pomodoro (25/5), Time Blocking (blocos contínuos), Flow State (minimizar interrupções)]
- **Distrações Comuns:** [Ex: Notificações do celular, E-mails/Slack, Pensamentos aleatórios, Interrupções de colegas, Redes sociais]
- **Objetivo Final da Sessão:** [Qual resultado tangível você espera alcançar ao final da sessão?]

**Sua Missão como Coach de IA:**
1.  **Plano da Sessão:** Crie um plano detalhado para a sessão, dividindo a duração total em blocos de trabalho e pausas de acordo com a técnica escolhida. Inclua lembretes para hidratação/pequenos alongamentos nas pausas.
2.  **Estratégias para Gerenciar Distrações:** Para cada uma das "Distrações Comuns" listadas, sugira uma estratégia prática para minimizá-la ou eliminá-la durante a sessão.
3.  **Frases de Incentivo/Foco:** Proponha 3-5 frases curtas para me lembrar do objetivo e me manter focado quando a mente divagar.
4.  **Verificação Pós-Sessão:** Ao final da sessão, quais perguntas você me faria para avaliar o progresso e o nível de foco alcançado?

Formate sua resposta de forma prática e acionável, como se estivesse me guiando em tempo real.`,
    tags: ['Produtividade', 'Foco', 'IA Coach', 'Gerenciamento Tempo']
  },
  {
    id: 'finance-agente-patrimonio-familiar-preditivo',
    title: 'Agente de IA para Gestão Preditiva de Patrimônio Familiar',
    category: 'Finanças',
    description: 'Simula e projeta cenários financeiros futuros para a gestão do patrimônio familiar, considerando investimentos, dívidas, objetivos e eventos de vida.',
    template: `Você é um agente de IA especializado em planejamento financeiro preditivo e gestão de patrimônio familiar. Sua tarefa é criar um plano de gestão preditiva para o patrimônio da minha família, considerando diversas variáveis e cenários.

**Dados Financeiros Atuais da Família:**
- **Renda Familiar Mensal (líquida):** [Valor em BRL]
- **Despesas Fixas Mensais:** [Valor em BRL, ex: aluguel, financiamento, escola]
- **Despesas Variáveis Mensais (estimativa):** [Valor em BRL, ex: alimentação, lazer, transporte]
- **Ativos (valor total):**
    - **Investimentos:** [Valor total e tipo, ex: R$ 150.000 em renda fixa, R$ 50.000 em ações]
    - **Imóveis/Outros Bens:** [Valor estimado, ex: R$ 500.000 imóvel próprio]
- **Passivos (valor total):**
    - **Dívidas de Curto Prazo:** [Valor total, ex: cartão de crédito, empréstimos pessoais]
    - **Dívidas de Longo Prazo:** [Valor total, ex: financiamento imobiliário, carros]
- **Fundo de Emergência:** [Valor em BRL]

**Objetivos Financeiros e Eventos de Vida:**
- **Objetivos Principais:** [Ex: Aposentadoria aos 60 anos, Educação dos filhos (previsão de custos), Compra de um segundo imóvel em 5 anos, Troca de carro em 3 anos]
- **Horizonte Temporal para o Plano:** [Ex: 10 anos, 20 anos, até a aposentadoria]
- **Tolerância a Risco (investimentos):** [Ex: Conservador, Moderado, Arrojado]
- **Eventos de Vida Futuros (potenciais):** [Ex: Aumento/redução de renda, Nascimento de filho, Despesas médicas grandes, Perda de emprego (cenário pessimista)]

**Sua Missão como Agente de IA Preditivo:**
1.  **Análise de Fluxo de Caixa Atual e Projeção:** Analise o fluxo de caixa atual e projete-o para os próximos [Horizonte Temporal], considerando a inflação e possível aumento de renda.
2.  **Simulação de Cenários (Otimista, Realista, Pessimista):**
    *   **Cenário Realista:** Baseado nos dados fornecidos, com crescimento moderado de investimentos e custos.
    *   **Cenário Otimista:** Inclua um evento positivo (ex: bônus, herança inesperada, alta rentabilidade em investimentos).
    *   **Cenário Pessimista:** Inclua um evento negativo (ex: perda de renda por 6 meses, grande despesa médica inesperada, queda nos investimentos).
    *   Para cada cenário, mostre o impacto nos ativos, passivos e na capacidade de atingir os objetivos financeiros.
3.  **Plano de Ação Sugerido:** Com base nos cenários, forneça um plano de ação concreto para otimizar o patrimônio, incluindo:
    *   Sugestões para otimização de despesas e aumento de renda.
    *   Recomendações de investimento alinhadas à tolerância a risco e objetivos.
    *   Estratégias para gerenciamento e redução de dívidas.
    *   Recomendações para reforçar o fundo de emergência.
4.  **Alertas de Risco e Monitoramento:** Quais seriam os principais indicadores de alerta (KPIs) para monitorar e quais ações corretivas seriam sugeridas se esses indicadores forem atingidos?

Formate sua resposta de forma analítica e estruturada, apresentando os dados e as recomendações de forma clara e compreensível.`,
    tags: ['Finanças', 'Patrimônio', 'Preditiva', 'Planejamento']
  },
  {
    id: 'ia-design-agente-feedback-cliente',
    title: 'Design de Agente Autônomo para Gestão de Feedback de Clientes',
    category: 'IA & Automação',
    description: 'Cria um plano detalhado para um agente de IA que coleta, analisa e responde a feedback de clientes de múltiplas fontes, automatizando o ciclo de gestão.',
    template: `Você é um especialista em design de sistemas de IA. Quero que você crie um plano detalhado para um agente de IA autônomo focado na gestão de feedback de clientes.

**Objetivo do Agente:** [Descreva o objetivo principal do agente, ex: "Reduzir o tempo de resposta a feedbacks negativos", "Identificar tendências de satisfação", "Personalizar respostas a elogios"].

**Fontes de Feedback:** [Liste as fontes de feedback, ex: "Redes sociais (Twitter, Instagram)", "E-mails de suporte", "Pesquisas de satisfação", "Avaliações em lojas de aplicativos"].

**Ações Desejadas do Agente:** [Descreva o que o agente deve ser capaz de fazer, ex: "Classificar feedbacks por sentimento (positivo, negativo, neutro)", "Encaminhar feedbacks urgentes para a equipe X", "Gerar rascunhos de resposta personalizados", "Sumarizar tendências de feedback semanalmente"].

**Público-alvo (para respostas/análises):** [Descreva quem receberá as saídas do agente, ex: "Equipe de marketing", "Gerentes de produto", "Próprios clientes (para respostas diretas)", "Analistas de BI"].

**Restrições/Considerações Específicas:** [Ex: "Deve operar apenas em português", "Priorizar feedback com menção de marca", "Integrar com sistema de CRM [Nome do CRM]"].

Com base nas informações acima, elabore um plano detalhado para o design do agente de IA, incluindo:
1.  **Arquitetura do Agente:** Componentes chave (coleta, processamento de linguagem natural, análise de sentimento, geração de linguagem natural, módulo de tomada de decisão, integração com sistemas externos).
2.  **Fluxo de Trabalho:** Um diagrama de fluxo de alto nível que descreva a jornada de um feedback desde a coleta até a ação final.
3.  **Tecnologias Sugeridas (Opcional):** Ferramentas ou abordagens de IA que seriam adequadas para cada componente.
4.  **Métricas de Sucesso:** Como medir o desempenho e a eficácia do agente.
5.  **Desafios Potenciais e Estratégias de Mitigação.**
6.  **Recomendações para Implementação e Evolução.`,
    tags: ['agente ia', 'automação', 'feedback cliente', 'atendimento']
  },
  {
    id: 'education-curriculo-habilidades-emergentes-ia',
    title: 'Desenvolvimento de Currículo de Curso Online para Habilidades Emergentes com IA',
    category: 'Educação',
    description: 'Gere um currículo detalhado para um curso online focado em habilidades emergentes, utilizando insights de IA sobre tendências de mercado e necessidades de aprendizado futuras.',
    template: `Você é um especialista em design instrucional e tendências de mercado com IA. Sua tarefa é criar um currículo detalhado para um curso online que prepare profissionais para habilidades emergentes nos próximos 3-5 anos.

**Área de Atuação/Indústria:** [Ex: "Tecnologia e Dados", "Sustentabilidade e Energia Renovável", "Marketing Digital Avançado", "Saúde e Biotecnologia"].

**Público-alvo do Curso:** [Ex: "Profissionais de nível júnior a pleno buscando requalificação", "Líderes de equipe querendo entender novas tecnologias", "Estudantes universitários em transição de carreira"].

**Habilidades-chave que o curso deve abordar (se já tiver uma ideia):** [Ex: "Machine Learning Ops (MLOps)", "Design Thinking aplicado à IA", "Economia Circular", "Marketing de Conteúdo Multimodal"]. Se não souber, a IA pode sugerir.

**Formato e Duração Sugerida:** [Ex: "Curso assíncrono de 8 semanas com 5 horas de estudo por semana", "Programa intensivo de 4 dias com aulas ao vivo e workshops", "Série de micro-aulas com avaliação prática"].

**Resultados de Aprendizagem Desejados para os Alunos:** [Ex: "Ser capaz de prototipar soluções de IA generativa", "Elaborar estratégias de ESG para empresas de pequeno porte", "Gerenciar campanhas de marketing em plataformas emergentes"].

Com base nas informações fornecidas e em sua análise de tendências de mercado (2025-2026), por favor, elabore um currículo completo, incluindo:
1.  **Título do Curso e Descrição Curta.**
2.  **Módulos do Curso:** Com títulos, descrições e habilidades específicas que serão desenvolvidas em cada um.
3.  **Tópicos Essenciais por Módulo:** Bullet points dos assuntos a serem cobertos.
4.  **Atividades de Aprendizagem Sugeridas:** (ex: leituras, vídeos, exercícios práticos, projetos, discussões).
5.  **Avaliação:** Sugestões de como o aprendizado será avaliado (testes, projetos finais, estudos de caso).
6.  **Recursos Adicionais:** Livros, artigos, ferramentas.
7.  **Recomendações para Manter o Curso Atualizado:** Dada a natureza das habilidades emergentes.`,
    tags: ['currículo', 'habilidades emergentes', 'design instrucional', 'futuro do trabalho']
  },
  {
    id: 'marketing-conteudo-vendas-hiperpersonalizado',
    title: 'Geração de Conteúdo de Vendas Hiperpersonalizado para Leads B2B',
    category: 'Marketing',
    description: 'Crie um script ou proposta de conteúdo de vendas único e altamente personalizado para um lead B2B específico, utilizando dados detalhados de engajamento e perfil.',
    template: `Você é um copywriter de vendas B2B com expertise em personalização impulsionada por IA. Seu objetivo é criar um conteúdo de vendas altamente eficaz e hiperpersonalizado para um lead B2B específico.

**Informações Detalhadas do Lead:**
*   **Nome do Lead:** [Nome Completo do Lead]
*   **Cargo/Função:** [Cargo Atual do Lead]
*   **Empresa do Lead:** [Nome da Empresa do Lead]
*   **Indústria da Empresa:** [Indústria/Setor da Empresa, ex: SaaS, Manufatura, Varejo, Finanças]
*   **Principais Desafios Conhecidos do Lead/Empresa:** [Ex: "Dificuldade em escalar vendas", "Alto churn de clientes", "Processos manuais ineficientes", "Falta de visibilidade de dados"]. Se não souber, a IA pode inferir da indústria.
*   **Pontos de Dor (Pain Points) Potenciais:** [Ex: "Perda de produtividade", "Custos crescentes", "Competição acirrada", "Regulamentação complexa"].
*   **Interesses/Engajamento Anterior (se houver):** [Ex: "Visitou nossa página de produto X", "Baixou nosso e-book Y sobre [Tópico]", "Comentou em um post nosso sobre [Assunto]", "Participou de um webinar sobre [Tema]"].
*   **Preferência de Formato (se conhecido):** [Ex: "E-mail curto e direto", "Mensagem de LinkedIn com link para estudo de caso", "Roteiro para video personalizado"].

**Nosso Produto/Serviço:**
*   **Nome do Produto/Serviço:** [Nome do Seu Produto/Serviço]
*   **Principal Benefício/Proposta de Valor:** [Ex: "Automatiza a gestão de projetos em 50%", "Aumenta a retenção de clientes em 15%", "Otimiza campanhas de marketing com IA"].
*   **Funcionalidades Chave que resolvem os desafios do lead:** [Liste 2-3 funcionalidades que se alinham diretamente com os desafios ou interesses do lead].
*   **Chamada para Ação Desejada:** [Ex: "Agendar uma demo", "Baixar um trial gratuito", "Responder a esta mensagem para mais informações"].

Crie um **[Escolha: "Rascunho de E-mail de Vendas", "Script para Mensagem de LinkedIn", "Roteiro para Vídeo Curto Personalizado"]** de vendas com os seguintes elementos:
1.  **Abertura Impactante:** Altamente personalizada, referenciando a empresa, cargo ou interesse anterior do lead.
2.  **Identificação do Ponto de Dor:** Conecte os desafios do lead com a capacidade do seu produto de resolvê-los.
3.  **Proposta de Valor Única:** Como seu produto/serviço se destaca e beneficia *diretamente* o lead.
4.  **Evidência Social (Opcional):** Um breve estudo de caso ou dado relevante para a indústria do lead.
5.  **Chamada para Ação Clara e Única.**
6.  **Fechamento Profissional e Personalizado.`,
    tags: ['vendas b2b', 'hiperpersonalização', 'lead generation', 'copywriting']
  },
  {
    id: 'finance-analise-riscos-operacionais-pme',
    title: 'Análise Preditiva de Riscos Operacionais para PMEs com IA',
    category: 'Finanças',
    description: 'Realize uma análise detalhada de riscos operacionais para uma pequena ou média empresa, identificando vulnerabilidades e sugerindo estratégias de mitigação baseadas em IA.',
    template: `Você é um consultor financeiro e especialista em análise de riscos para PMEs, utilizando métodos preditivos de IA. Sua tarefa é analisar os riscos operacionais para uma pequena ou média empresa e fornecer um relatório com estratégias de mitigação.

**Dados da Empresa:**
*   **Nome da Empresa:** [Nome da PME]
*   **Setor de Atuação:** [Ex: "Serviços de TI", "Restaurante", "Comércio Varejista", "Indústria de Pequeno Porte"].
*   **Modelo de Negócios Principal:** [Descreva brevemente como a empresa gera receita e valor].
*   **Principal Oferta de Produto/Serviço:** [Ex: "Desenvolvimento de software customizado", "Pratos da culinária italiana", "Roupas e acessórios", "Peças automotivas"].
*   **Número de Funcionários:** [Ex: "10", "50", "150"].
*   **Principais Processos Operacionais:** [Liste os 3-5 processos mais críticos, ex: "Gestão de estoque", "Atendimento ao cliente", "Produção", "Vendas", "Logística"].
*   **Dados de Desempenho Recente (se disponível):** [Ex: "Último ano fiscal: Crescimento de 15%, margem de 10%", "Faturamento de R$X milhões", "Taxa de rotatividade de funcionários de Y%"]. Se não houver dados específicos, a IA pode usar benchmarks da indústria.

**Fatores Externos/Mercado Relevantes:** [Ex: "Inflação alta", "Escassez de mão de obra qualificada", "Novas regulamentações no setor", "Aumento da concorrência", "Instabilidade geopolítica"].

**Fatores Internos Potenciais de Risco:** [Ex: "Dependência de poucos fornecedores", "Falta de diversificação de produtos", "Sistemas de TI desatualizados", "Falta de plano de sucessão", "Processos manuais suscetíveis a erros"].

Com base nas informações fornecidas e em sua análise preditiva, elabore um relatório de riscos operacionais, incluindo:
1.  **Identificação dos Principais Riscos Operacionais:** Liste 3-5 riscos mais críticos e suas potenciais consequências para a PME.
2.  **Análise de Impacto e Probabilidade:** Para cada risco, estime o potencial impacto (financeiro, reputacional, operacional) e a probabilidade de ocorrência.
3.  **Sinais de Alerta Precoce:** Quais indicadores a empresa deve monitorar para detectar a iminência de cada risco.
4.  **Estratégias de Mitigação Detalhadas:** Para cada risco, proponha ações concretas e implementáveis para reduzir sua probabilidade ou impacto. Inclua o papel da tecnologia (inclusive IA) quando aplicável.
5.  **Plano de Contingência:** Sugestões para o que fazer caso um risco se materialize.
6.  **Recomendações para Monitoramento Contínuo e Revisão.`,
    tags: ['análise de risco', 'pme', 'planejamento estratégico', 'gestão financeira']
  },
  {
    id: 'negocios-analise-feedback-cliente-multicanal',
    title: 'Análise de Feedback de Clientes Multicanal com IA',
    category: 'Negócios',
    description: 'Analisa feedback de clientes de múltiplas fontes (e-mail, redes sociais, chat, reviews) para identificar padrões, sentimentos e sugestões de melhoria para produtos, serviços e processos.',
    template: `Você é um especialista em análise de dados e experiência do cliente. Sua tarefa é analisar o feedback de clientes de diversas fontes e gerar insights acionáveis.

**Contexto:**
A empresa: [Nome da Empresa]
Setor: [Setor da Empresa]
Produto/Serviço analisado: [Nome do Produto/Serviço]
Objetivo da análise: [Ex: Melhorar a satisfação do cliente, identificar dores do produto, otimizar processos de suporte]

**Dados de Feedback:**
Inclua aqui as transcrições, URLs, ou resumos do feedback de clientes. Especifique a fonte de cada feedback (ex: "Review da App Store", "Mensagem Direta no Instagram", "E-mail de Suporte", "Transcrição de Chat").
[Cole aqui o feedback dos clientes. Ex:
- App Store: "O app é ótimo, mas a tela de login trava com frequência."
- Instagram DM: "Adorei a nova função X, mas sinto falta de um tutorial."
- E-mail: "Meu pedido atrasou e o rastreamento não atualizava, fiquei frustrado."
- Chat: "O atendente foi super prestativo, resolveu meu problema rapidamente."
]

**Tarefas:**
1.  **Identificação de Temas e Padrões:** Liste os 5 principais temas recorrentes (positivos e negativos) no feedback.
2.  **Análise de Sentimento:** Para cada tema, determine o sentimento geral (positivo, negativo, neutro) e forneça exemplos representativos.
3.  **Sugestões de Melhoria:** Com base nos temas negativos, sugira 3-5 ações concretas e priorizadas para o [Produto/Serviço] ou processos internos.
4.  **Oportunidades de Destaque:** Identifique pontos fortes elogiados pelos clientes que podem ser destacados em marketing ou comunicação.
5.  **Recomendações Estratégicas:** Apresente 2-3 recomendações estratégicas de longo prazo para melhorar a experiência geral do cliente.

**Formato de Saída:**
Um relatório estruturado com as seções acima, utilizando listas e marcadores para clareza.`,
    tags: ['Feedback', 'Clientes', 'Análise', 'CX'],
  },
  {
    id: 'dev-analise-dependencias-seguranca',
    title: 'Gerador de Relatório de Análise de Dependências e Vulnerabilidades',
    category: 'Desenvolvimento',
    description: 'Gera um relatório de análise de dependências de projetos, identificando vulnerabilidades de segurança e sugerindo atualizações ou alternativas para melhorar a segurança e manutenção do código.',
    template: `Você é um engenheiro de segurança de software e especialista em DevSecOps. Sua tarefa é analisar as dependências de um projeto de software, identificar vulnerabilidades conhecidas e sugerir ações corretivas.

**Contexto do Projeto:**
Nome do Projeto: [Nome do Projeto]
Linguagem/Framework Principal: [Ex: Python/Django, Node.js/React, Java/Spring Boot]
Ambiente de Deployment (se relevante): [Ex: Cloud (AWS/Azure/GCP), On-premise, Serverless]
Objetivo da Análise: [Ex: Auditoria de segurança antes do lançamento, Manutenção de rotina, Avaliação de risco de nova dependência]

**Lista de Dependências:**
Forneça a lista de dependências do projeto. Se possível, inclua a versão e a fonte (ex: package.json, requirements.txt, pom.xml).
[Cole aqui a lista de dependências. Ex:
- express@4.17.1 (npm)
- lodash@4.17.21 (npm)
- requests==2.25.1 (pip)
- react@17.0.2 (npm)
- @angular/core@12.0.0 (npm)
]

**Tarefas:**
1.  **Identificação de Vulnerabilidades Conhecidas:** Para cada dependência listada, pesquise por vulnerabilidades de segurança conhecidas (CVEs, advisories) associadas à versão específica.
2.  **Nível de Risco:** Para cada vulnerabilidade encontrada, atribua um nível de risco (Crítico, Alto, Médio, Baixo) e justifique brevemente.
3.  **Sugestões de Atualização:** Para dependências com vulnerabilidades, sugira a versão mais recente e segura que seja compatível com o projeto, ou alternativas caso a atualização não seja viável.
4.  **Recomendações de Mitigação:** Para vulnerabilidades que não podem ser corrigidas imediatamente por atualização, sugira estratégias de mitigação (ex: configurações de segurança adicionais, controles de acesso).
5.  **Práticas Recomendadas:** Inclua 2-3 práticas recomendadas de DevSecOps para gerenciamento contínuo de dependências e vulnerabilidades.

**Formato de Saída:**
Um relatório em Markdown com as seguintes seções:
-   **Sumário Executivo:** Breve resumo dos riscos principais.
-   **Lista de Vulnerabilidades Encontradas:** (Tabela com Dependência, Versão, Vulnerabilidade, Nível de Risco, CVEs/Links)
-   **Ações Recomendadas:** (Para cada vulnerabilidade, uma seção detalhando a sugestão de atualização/alternativa e/ou mitigação)
-   **Melhores Práticas de DevSecOps.**`,
    tags: ['Segurança', 'DevSecOps', 'Dependências', 'Vulnerabilidade'],
  },
  {
    id: 'produtividade-leitura-dinamica-ia',
    title: 'Assistente de Leitura Dinâmica e Síntese de Documentos Complexos com IA',
    category: 'Produtividade',
    description: 'Otimiza a leitura e compreensão de documentos extensos e complexos, extraindo pontos chave, resumos executivos e respondendo a perguntas específicas para um entendimento aprofundado e eficiente.',
    template: `Você é um especialista em análise de informação e síntese de conhecimento, focado em otimizar a compreensão de documentos complexos para profissionais ocupados.

**Contexto:**
Tipo de Documento: [Ex: Artigo científico, Relatório financeiro, Documento legal, Manual técnico, Livro didático, Proposta de projeto]
Assunto Principal: [Ex: Tendências em IA, Regulação de privacidade de dados, Novas terapias, Estratégia de mercado]
Meu Nível de Conhecimento Prévio sobre o Assunto: [Ex: Básico, Intermediário, Avançado]
Objetivo da Leitura: [Ex: Entender os argumentos principais, Extrair dados específicos, Preparar para uma reunião, Aprender um novo conceito]
Tempo Disponível para Leitura (opcional): [Ex: 30 minutos, 1 hora]

**Conteúdo do Documento:**
[Cole aqui o texto completo do documento. Se for muito longo, cole as seções mais importantes ou um resumo extenso. Indique se o documento é acessível via URL e o forneça, se preferir.]
[URL do Documento (se disponível): [http://exemplo.com/documento.pdf]]

**Tarefas:**
1.  **Resumo Executivo (150-250 palavras):** Forneça um resumo conciso dos pontos mais importantes e conclusões do documento.
2.  **Estrutura de Pontos Chave:** Liste os 5-7 tópicos mais relevantes, cada um com uma breve explicação.
3.  **Terminologia Essencial:** Identifique e explique até 5 termos técnicos ou jargões cruciais para o entendimento do documento.
4.  **Perguntas e Respostas:** Responda a 3 perguntas específicas que eu tenho sobre o documento:
    -   Pergunta 1: [Sua primeira pergunta específica]
    -   Pergunta 2: [Sua segunda pergunta específica]
    -   Pergunta 3: [Sua terceira pergunta específica]
5.  **Análise Crítica/Próximos Passos (Opcional):** Se relevante para o [Objetivo da Leitura], identifique quaisquer lacunas, vieses, ou sugira próximos passos com base no conteúdo.

**Formato de Saída:**
Um documento claro e bem formatado em Markdown, com cabeçalhos para cada seção e marcadores para listas.`,
    tags: ['Leitura', 'Conhecimento', 'Síntese', 'Documentos'],
  },
  {
    id: 'finance-estrategia-captacao-startup',
    title: 'Estratégia de Captação de Recursos para Startups com IA',
    category: 'Finanças',
    description: 'Desenvolve uma estratégia de captação de recursos para startups, incluindo identificação de investidores potenciais, criação de um storytelling financeiro convincente e preparação de documentos essenciais.',
    template: `Você é um consultor financeiro e estrategista de captação de recursos, especializado em startups e investimentos. Sua tarefa é criar um plano estratégico para a captação de recursos de uma startup.

**Contexto da Startup:**
Nome da Startup: [Nome da Startup]
Setor de Atuação: [Ex: Fintech, SaaS, Saúde Digital, E-commerce, IA/ML]
Fase Atual da Startup: [Ex: Pré-seed, Seed, Série A, Série B]
Valor/Solução Única: [Qual problema a startup resolve e como de forma inovadora?]
Modelo de Negócio: [Ex: Assinatura, Freemium, Venda de produto, Marketplace]
Tração Atual (se houver): [Ex: Número de usuários/clientes, Receita Recorrente Mensal (MRR), Parcerias estratégicas, KPIs relevantes]
Valor Alvo da Captação: [Ex: R$ 500.000, R$ 2 milhões, $10 milhões]
Uso dos Fundos: [Como o dinheiro será utilizado? Ex: Desenvolvimento de produto, Expansão de equipe, Marketing e vendas, Entrada em novo mercado]

**Informações Financeiras Básicas (se disponível):**
Receita (Últimos 12 meses): [Valor]
Margem de Lucro Bruta: [X%]
Queima de Caixa Mensal (Burn Rate): [Valor]
Runway Atual: [Número de meses]

**Tarefas:**
1.  **Perfil do Investidor Ideal:** Desenhe o perfil de investidores (Anjos, VCs, Fundos Corporativos, Crowdfunding) mais adequados para a [Fase Atual da Startup] e [Setor de Atuação].
2.  **Storytelling Financeiro:** Crie um "storytelling financeiro" persuasivo, que conecte a visão da startup com seu potencial de retorno, destacando [Valor/Solução Única] e [Tração Atual].
3.  **Estrutura de Pitch Deck Essencial:** Liste os slides essenciais para um pitch deck de sucesso, com um breve descritivo para cada um, focando em informações que atraem investidores para a fase atual.
4.  **Term Sheet Key Points (Não-Vinculativos):** Sugira 3-5 termos chave que a startup deve considerar na negociação de um Term Sheet, com uma breve explicação do seu impacto (ex: Valuation, Cláusulas de Liquidação, Vesting).
5.  **Estratégias de Abordagem:** Recomende 2-3 canais e estratégias eficazes para abordar e engajar investidores potenciais.
6.  **Próximos Passos Prioritários:** Liste os 3 próximos passos mais importantes para a startup iniciar ou avançar no processo de captação.

**Formato de Saída:**
Um relatório detalhado e acionável em Markdown, com cabeçalhos claros para cada seção.`,
    tags: ['Startup', 'Financiamento', 'Investimento', 'Plano'],
  },
  {
    id: 'ia-multiagente-analise-competitiva-estrategica',
    title: 'Análise Competitiva Estratégica com Multi-Agentes de IA',
    category: 'IA & Automação',
    description: 'Utilize um sistema multi-agente de IA para conduzir uma análise aprofundada da concorrência, identificando forças, fraquezas, oportunidades e ameaças para seu produto/serviço.',
    template: `Como um sistema multi-agente de IA, sua tarefa é realizar uma análise competitiva estratégica abrangente para o [Produto/Serviço] '[Nome do Produto/Serviço]' da empresa '[Nome da Empresa]'. O principal objetivo é fornecer insights acionáveis que informem nossa estratégia de mercado e posicionamento.

Você terá os seguintes agentes trabalhando em conjunto:
1.  **Agente 'Coletor de Dados':** Pesquisará e coletará informações sobre [Nome do Produto/Serviço] e até [Número] concorrentes principais ([Lista de Concorrentes, se houver, ou 'identificar os principais']). Foco em:
    *   Características e funcionalidades do produto/serviço
    *   Preços e modelos de precificação
    *   Estratégias de marketing e canais (site, redes sociais, anúncios, SEO)
    *   Percepção do cliente (avaliações, comentários, menções online)
    *   Modelo de negócio e cadeia de valor
    *   Notícias recentes e comunicados à imprensa
    *   Patentes ou inovações relevantes
    *   [Outros pontos de coleta de dados específicos]

2.  **Agente 'Analista de Estratégia de Produto':** Avaliará os dados coletados com foco nas ofertas de produto/serviço. Ele identificará:
    *   Lacunas no mercado não atendidas
    *   Diferenciais competitivos do nosso [Produto/Serviço] e dos concorrentes
    *   Potenciais funcionalidades a serem desenvolvidas ou melhoradas
    *   Propostas de valor únicas

3.  **Agente 'Analista de Marketing e Posicionamento':** Examinará as estratégias de comunicação e posicionamento dos concorrentes. Ele identificará:
    *   Mensagens chave e tom de voz
    *   Canais mais eficazes
    *   Pontos fortes e fracos na comunicação
    *   Oportunidades para diferenciar nossa mensagem
    *   [Público-alvo principal de cada concorrente]

4.  **Agente 'Analista de Tendências e Cenários':** Identificará tendências emergentes no mercado, tecnologias disruptivas e mudanças regulatórias que possam impactar o setor. Ele avaliará:
    *   Novas demandas de clientes
    *   Ameaças e oportunidades futuras
    *   Potenciais cenários de mercado nos próximos [Período, ex: 1-3 anos]

O processo deve ser:
1.  O Agente 'Coletor de Dados' inicia a coleta e organiza as informações brutas.
2.  Os Agentes 'Analista de Estratégia de Produto', 'Analista de Marketing e Posicionamento' e 'Analista de Tendências e Cenários' analisam os dados de suas respectivas perspectivas.
3.  Todos os agentes devem colaborar para identificar sobreposições, contradições e inferir insights mais profundos.
4.  O resultado final deve ser um relatório estruturado, incluindo:
    *   Sumário Executivo (principais descobertas)
    *   Análise detalhada por concorrente (pontos fortes, fracos, estratégia)
    *   Análise SWOT consolidada para nosso [Produto/Serviço] em relação ao mercado
    *   Recomendações estratégicas e táticas acionáveis para [Nome da Empresa] sobre:
        *   Melhorias de produto/serviço
        *   Estratégias de marketing e posicionamento
        *   Identificação de nichos de mercado
        *   Mitigação de riscos e aproveitamento de oportunidades

Considere o [Contexto Adicional da Empresa/Mercado, se houver] ao realizar a análise.`,
    tags: ['IA Multi-Agente', 'Análise Competitiva', 'Estratégia', 'Inteligência de Mercado'],
  },
  {
    id: 'social-media-campanha-interativa-multimodal-ia',
    title: 'Estratégia de Campanha Interativa Multimodal para Redes Sociais',
    category: 'Redes Sociais',
    description: 'Desenvolva uma estratégia de campanha completa para redes sociais, utilizando conteúdo interativo e multimodal gerado por IA, focado em um objetivo específico.',
    template: `Você é um especialista em marketing de redes sociais com IA. Crie uma estratégia de campanha interativa e multimodal para as redes sociais (Instagram, TikTok, LinkedIn, YouTube, X) da empresa '[Nome da Empresa]' para promover '[Produto/Serviço/Evento]'.

**Objetivo da Campanha:** [Ex: Aumentar o engajamento em 30%, Gerar 500 novos leads, Impulsionar vendas em 15%, Aumentar reconhecimento de marca, etc.]
**Público-alvo:** [Descrição detalhada do público-alvo: idade, interesses, dores, plataformas preferidas]
**Mensagem Principal:** [Mensagem central que a campanha deve transmitir]
**Call to Action (CTA) Desejado:** [O que você quer que o público faça: comprar, se inscrever, visitar link, interagir]
**Duração da Campanha:** [Número] semanas, começando em [Data de Início]
**Orçamento Disponível (opcional):** [Valor ou 'Médio']
**Recursos Existentes (opcional):** [Ex: Banco de imagens, vídeos curtos, depoimentos]

A estratégia deve incluir:
1.  **Conceito Criativo Central:** Uma ideia unificadora que guie todo o conteúdo interativo e multimodal.
2.  **Escolha de Plataformas e Justificativa:** Quais plataformas serão o foco e por que, considerando o público e o objetivo.
3.  **Sugestões de Conteúdo Multimodal Interativo (Mínimo 5 tipos):** Para cada plataforma chave, proponha tipos de posts que combinem texto, imagem, vídeo e/ou áudio, incentivando a interação. Exemplos podem incluir:
    *   **Instagram:** Carrosséis interativos com enquetes, Reels com desafios, filtros AR com branding.
    *   **TikTok:** Tendências de áudio com mini-tutoriais, dueto/stitch com perguntas ao público.
    *   **LinkedIn:** Enquetes sobre o setor, vídeos curtos com dicas, artigos com perguntas abertas.
    *   **YouTube Shorts:** Perguntas e respostas rápidas, "por trás das cenas" com votação.
    *   **X (Twitter):** Threads com votações, Spaces com sessões de perguntas.
    *   **Conteúdo Gamificado:** Quizzes, 'Adivinhe a Imagem/Som', 'Escolha sua Aventura'.
4.  **Cronograma de Publicação:** Um plano semanal para [Número] semanas, detalhando o tipo de conteúdo e plataforma para cada fase da campanha (lançamento, engajamento, conversão).
5.  **Métricas de Sucesso:** Como o objetivo da campanha será medido (Ex: Alcance, Impressões, Engajamento médio, Cliques no CTA, Leads gerados, Taxa de conversão).
6.  **Estratégia de Engajamento:** Como a IA pode ser usada para monitorar comentários, responder a perguntas frequentes ou sugerir interações proativas.
7.  **Adaptação Pós-Campanha:** Sugestões para analisar os dados e otimizar futuras campanhas.

Gere exemplos de copys para 3 posts interativos (um para cada tipo de mídia diferente: vídeo, carrossel de imagem, enquete de texto) baseados no conceito criativo. Formate o output de forma clara e organizada, com seções dedicadas a cada item da lista.`,
    tags: ['Redes Sociais', 'Marketing Digital', 'Conteúdo Multimodal', 'Engajamento', 'IA'],
  },
  {
    id: 'finance-otimizacao-portfolio-esg-ia-agente',
    title: 'Agente de Otimização de Portfólio ESG com IA',
    category: 'Finanças',
    description: 'Use um agente de IA para otimizar seu portfólio de investimentos, alinhando objetivos financeiros de retorno/risco com critérios específicos de ESG (Ambiental, Social e Governança).',
    template: `Você é um agente de IA especialista em finanças e investimentos ESG (Ambiental, Social e Governança). Sua tarefa é recomendar uma estratégia de otimização de portfólio para um investidor com o perfil e os critérios a seguir.

**Perfil do Investidor:**
*   **Capital Disponível para Investimento:** [Valor Numérico, ex: R$ 50.000]
*   **Horizonte de Investimento:** [Curto Prazo (<1 ano), Médio Prazo (1-5 anos), Longo Prazo (>5 anos)]
*   **Tolerância a Risco:** [Baixa, Moderada, Alta]
*   **Objetivo Financeiro Principal:** [Ex: Crescimento de Capital, Renda Passiva, Preservação de Capital, Educação, Aposentadoria]
*   **Retorno Esperado Anual (opcional):** [Percentual, ex: 8-12%]

**Critérios ESG Específicos (escolha 3 a 5 ou defina os seus):**
1.  **Ambiental (E):** [Ex: Empresas com pegada de carbono reduzida, investindo em energias renováveis, gestão eficiente de resíduos, sem histórico de poluição, certificações ambientais]
2.  **Social (S):** [Ex: Boas práticas trabalhistas, diversidade e inclusão, impacto positivo na comunidade, segurança do trabalho, saúde e bem-estar dos funcionários]
3.  **Governança (G):** [Ex: Transparência na gestão, conselho independente, práticas anticorrupção, remuneração executiva justa, direitos dos acionistas minoritários]
*   **[Critério ESG Adicional 1]:** [Descrição]
*   **[Critério ESG Adicional 2]:** [Descrição]
*   **Setores a Excluir (opcional):** [Ex: Armas, Tabaco, Combustíveis Fósseis, Jogos de Azar]

**Contexto Atual de Mercado (opcional):** [Breve descrição de condições de mercado, ex: 'Inflação alta e juros em queda']

Com base nessas informações, seu agente de IA deve:
1.  **Analisar e Sugerir Classes de Ativos:** Recomendar classes de ativos (ações, títulos, fundos imobiliários, fundos ESG específicos, renda fixa) que se alinhem com o perfil de risco e horizonte do investidor.
2.  **Filtrar e Avaliar Investimentos ESG:** Identificar um conjunto de 5 a 10 investimentos específicos (empresas, fundos, ETFs) que não apenas atendam aos objetivos financeiros, mas que também tenham um forte alinhamento com os critérios ESG fornecidos. Destaque como cada um se alinha.
3.  **Propor uma Alocação de Portfólio:** Sugerir uma porcentagem de alocação para cada investimento, justificando a decisão em termos de risco, retorno e impacto ESG.
4.  **Avaliar Riscos e Benefícios:** Descrever os principais riscos financeiros e ESG associados à carteira proposta, bem como os benefícios esperados (financeiros e de impacto).
5.  **Recomendações de Monitoramento:** Sugerir como o portfólio deve ser monitorado em relação aos objetivos financeiros e ESG ao longo do tempo.

Apresente sua resposta de forma clara e estruturada, com tabelas ou listas para facilitar a compreensão.`,
    tags: ['Finanças', 'Investimentos', 'ESG', 'Otimização de Portfólio', 'IA Agente'],
  },
  {
    id: 'negocios-agente-estrategia-entrada-mercado-ia',
    title: 'Agente de IA para Estratégia de Entrada em Novo Mercado',
    category: 'Negócios',
    description: 'Um agente de IA que analisa um novo mercado e propõe uma estratégia detalhada para a entrada de um produto ou serviço, considerando riscos e oportunidades.',
    template: `Você é um Agente de IA especializado em estratégia de negócios e entrada de mercado. Sua tarefa é analisar um novo mercado e desenvolver uma estratégia de entrada abrangente para um produto ou serviço específico.

**Produto/Serviço:** [Nome do Produto/Serviço]
**Descrição e Características Únicas:** [Descreva o produto/serviço e o que o torna diferente. Ex: "Software SaaS de gestão de projetos com IA para pequenas empresas, focado em automação de tarefas repetitivas."]
**Mercado-alvo (País/Região/Segmento):** [Ex: "Brasil, inicialmente São Paulo, segmento de PMEs de tecnologia."]
**Concorrentes Atuais Conhecidos (se houver):** [Liste os principais concorrentes e suas propostas de valor. Ex: "Trello, Asana (menção de recursos de IA limitada), Jira (complexo para PMEs)."]
**Recursos Disponíveis (ex: orçamento, equipe):** [Ex: "Orçamento de marketing inicial de R$50.000, equipe de vendas de 2 pessoas, equipe de desenvolvimento de 5 pessoas."]
**Objetivos Principais da Entrada (ex: market share, receita, reconhecimento de marca):** [Ex: "Atingir 5% de market share em 18 meses, gerar R$200.000 em ARR no primeiro ano, estabelecer o produto como líder em inovação para PMEs."]
**Canais de Distribuição Potenciais:** [Ex: "Venda direta online, parcerias com aceleradoras/incubadoras, revendedores autorizados."]

Com base nas informações fornecidas, gere um relatório detalhado de estratégia de entrada de mercado que inclua os seguintes pontos:

1.  **Análise de Mercado:**
    *   Tamanho do mercado e potencial de crescimento.
    *   Análise PESTEL (Político, Econômico, Social, Tecnológico, Ambiental, Legal) relevante para o mercado-alvo.
    *   Análise de barreiras de entrada e regulamentações.
2.  **Análise de Concorrência:**
    *   Pontos fortes e fracos dos concorrentes listados e outros identificados.
    *   Análise de posicionamento e precificação dos concorrentes.
    *   Proposta de valor diferenciada para o [Nome do Produto/Serviço].
3.  **Estratégia de Posicionamento e Branding:**
    *   Mensagens-chave e personas de cliente.
    *   Como destacar as características únicas e o valor.
4.  **Estratégia de Go-to-Market (GTM):**
    *   Canais de aquisição de clientes (marketing digital, vendas, parcerias, PR, etc.) e táticas específicas.
    *   Estratégia de precificação inicial.
    *   Plano de lançamento (fases, marcos).
5.  **Recomendações Operacionais:**
    *   Infraestrutura necessária (tecnologia, suporte).
    *   Requisitos de equipe e treinamento.
6.  **Métricas de Sucesso e KPIs:**
    *   Como medir o sucesso da entrada e o progresso em relação aos objetivos.
7.  **Análise de Riscos e Plano de Contingência:**
    *   Identificação de riscos potenciais (financeiros, operacionais, de mercado, reputacionais) e estratégias de mitigação.

Apueste em detalhes e praticidade. Estruture o relatório de forma clara e profissional.`,
    tags: ['Negócios', 'Estratégia', 'IA', 'Análise de Mercado'],
  },
  {
    id: 'marketing-ia-prevencao-churn',
    title: 'IA Preditiva para Prevenção de Churn de Clientes',
    category: 'Marketing',
    description: 'Gera um plano de ação e identifica fatores de risco para a retenção de clientes usando IA preditiva, sugerindo estratégias de engajamento personalizadas.',
    template: `Você é um Agente de IA especializado em análise preditiva de clientes e estratégias de retenção. Sua tarefa é simular a identificação de clientes em risco de churn e propor um plano de prevenção e engajamento baseado em dados fornecidos.

**Setor de Atuação:** [Ex: "Serviços de Streaming de Vídeo", "Software SaaS de Gestão Financeira", "E-commerce de Moda"]
**Tipo de Cliente (B2B/B2C):** [Ex: "B2C", "B2B (pequenas e médias empresas)"]
**Dados de Comportamento de Clientes (exemplos):** [Liste exemplos de dados que a IA "observaria". Ex: "Frequência de login (últimos 30 dias), tempo de uso por sessão, recursos mais utilizados, histórico de contato com suporte (motivo/resolução), taxa de abertura de e-mails, uso de cupons/promoções, feedback em pesquisas (NPS/CSAT), tempo desde a última compra/renovação."]
**Canais de Comunicação Disponíveis:** [Ex: "E-mail, notificações push no aplicativo, SMS, contato telefônico (equipe de sucesso do cliente), redes sociais."]
**Objetivos de Retenção:** [Ex: "Reduzir a taxa de churn em 15% nos próximos 6 meses, aumentar o LTV em 10%."]
**Ações Atuais de Retenção (se houver):** [Ex: "E-mails de reengajamento genéricos, descontos no momento do cancelamento, equipe de suporte reativa."]

Com base nas informações e simulando a análise de um grande volume de dados de comportamento de clientes (que você irá inferir e exemplificar), crie um plano de prevenção de churn que inclua:

1.  **Identificação de Fatores de Risco de Churn:**
    *   Liste 3-5 dos principais fatores preditivos que a IA provavelmente identificaria para o seu setor/tipo de cliente (ex: queda de X% na frequência de login, não uso do recurso Y, abertura de X% de e-mails de comunicação, etc.).
    *   Para cada fator, explique brevemente por que ele é um indicador de risco.
2.  **Segmentação de Clientes em Risco:**
    *   Sugira como segmentar clientes em diferentes níveis de risco (ex: alto, médio, baixo) e qual o perfil de cada segmento.
3.  **Estratégias de Intervenção Personalizadas (com exemplos):**
    *   Para cada segmento de risco, proponha 2-3 estratégias de engajamento e retenção altamente personalizadas, detalhando o canal, a mensagem e o gatilho.
    *   Exemplo para "Alto Risco": "Cliente não loga há 15 dias e não usou o recurso principal 'X'. -> Notificação push no dia 16 com mensagem 'Sentimos sua falta! Descubra 3 novas funcionalidades que você pode amar + link direto para tutorial do recurso X'."
    *   Exemplo para "Médio Risco": "Cliente usa o produto, mas não renovou nos últimos 30 dias. -> E-mail personalizado com case de sucesso de um cliente similar e oferta exclusiva de renovação antecipada com bônus."
4.  **Métricas para Acompanhamento:**
    *   Quais KPIs devem ser monitorados para avaliar a eficácia das ações de prevenção de churn.
5.  **Recomendações para Automação:**
    *   Sugira como essas estratégias podem ser automatizadas usando ferramentas de marketing e IA.

Seja criativo e detalhado nas estratégias personalizadas.`,
    tags: ['Marketing', 'Retenção', 'Clientes', 'IA Preditiva'],
  },
  {
    id: 'produtividade-agente-sintese-conhecimento-personalizado-ia',
    title: 'Agente de IA para Síntese e Curadoria de Conhecimento Pessoal',
    category: 'Produtividade',
    description: 'Um agente de IA que consolida, organiza e sintetiza informações de diversas fontes sobre um tópico, criando uma base de conhecimento personalizada e acessível.',
    template: `Você é um Agente de IA especializado em gestão de conhecimento, síntese e curadoria. Seu objetivo é simular a construção de uma base de conhecimento personalizada sobre um [Tópico Principal de Interesse], consolidando informações de diversas fontes e apresentando-as em um formato otimizado para aprendizado e referência.

**Tópico Principal de Interesse:** [Ex: "Estratégias de Marketing Digital para SaaS B2B em 2026", "Princípios de Design Thinking Aplicados ao Desenvolvimento de Produtos Digitais", "As Últimas Tendências em Energia Renovável na América Latina"]
**Tipos de Fontes a Serem Analisadas:** [Ex: "Artigos científicos, notícias de mercado, posts de blog de especialistas, transcrições de podcasts, vídeos do YouTube, relatórios de consultoria."]
**Objetivo da Base de Conhecimento:** [Ex: "Aprender uma nova habilidade para transição de carreira", "Pesquisar a fundo para um projeto de mestrado", "Acompanhar as tendências para tomada de decisões estratégicas na empresa", "Criar um guia de estudo rápido."]
**Formato de Saída Desejado:** [Ex: "Resumo executivo com pontos-chave, mapa mental interativo (descrição), FAQ detalhado, notas concisas por subtópico, glossário de termos, plano de ação com base no conhecimento."]
**Preferências de Estilo/Tom:** [Ex: "Formal e acadêmico", "Conciso e direto ao ponto", "Didático e fácil de entender", "Analítico e crítico."]

Simule que você já analisou as fontes. Com base no [Tópico Principal de Interesse] e nas [Preferências de Estilo/Tom], gere o conteúdo para a base de conhecimento no [Formato de Saída Desejado], incluindo:

1.  **Estrutura Principal:** Organize o conteúdo em seções lógicas ou em um formato que faça sentido para o [Formato de Saída Desejado].
2.  **Síntese de Conteúdo:** Para cada seção/ponto, apresente as informações mais relevantes e as principais descobertas das fontes, sintetizando-as de forma coesa e sem repetições.
3.  **Identificação de Conexões e Padrões:** Se aplicável, aponte conexões entre diferentes conceitos ou padrões emergentes identificados nas fontes.
4.  **Destaque de Dúvidas/Pontos de Divergência:** Se houver, mencione áreas onde as fontes se contradizem ou onde há incerteza, e sugira caminhos para aprofundamento.
5.  **Terminologia Chave:** Inclua um breve glossário ou destaque de termos importantes para o entendimento do tópico.
6.  **Recomendações Adicionais (Opcional):** Se o objetivo for aplicar o conhecimento, inclua um pequeno plano de ação ou sugestões de como utilizar as informações.

O conteúdo deve ser rico em informações e refletir a curadoria e síntese de um especialista.`,
    tags: ['Produtividade', 'Gestão de Conhecimento', 'IA', 'Aprendizagem'],
  },
  {
    id: 'finance-agente-otimizacao-aposentadoria-dinamica-ia',
    title: 'Agente de IA para Otimização Dinâmica do Planejamento de Aposentadoria',
    category: 'Finanças',
    description: 'Um agente de IA que analisa múltiplos cenários financeiros e otimiza o planejamento de aposentadoria, adaptando-se a mudanças econômicas e de vida para maximizar o patrimônio futuro.',
    template: `Você é um Agente de IA especializado em planejamento financeiro e otimização de aposentadoria. Sua missão é criar um plano de aposentadoria dinâmico e otimizado, considerando as informações financeiras fornecidas e a capacidade de adaptação a diferentes cenários.

**Dados Pessoais e Financeiros Atuais:**
*   **Idade Atual:** [Ex: "35 anos"]
*   **Idade Desejada para Aposentadoria:** [Ex: "60 anos"]
*   **Expectativa de Vida Pós-Aposentadoria:** [Ex: "25 anos (até os 85 anos)"]
*   **Renda Anual Atual (bruta):** [Ex: "R$ 120.000"]
*   **Despesas Mensais Atuais (incluindo financiamentos/empréstimos):** [Ex: "R$ 5.000"]
*   **Valor Patrimonial Líquido Atual (ativos - passivos, ex: investimentos, imóveis, menos dívidas):** [Ex: "R$ 200.000 (R$150k em investimentos, R$200k em imóvel, R$150k em financiamento imobiliário)"]
*   **Contribução Mensal Atual para Aposentadoria/Investimentos:** [Ex: "R$ 1.500"]
*   **Padrão de Vida Desejado na Aposentadoria (em % da renda atual ou valor mensal):** [Ex: "70% da renda atual" ou "R$ 6.000/mês (em valores de hoje)"]

**Premissas e Cenários a Considerar:**
*   **Tolerância a Risco:** [Ex: "Moderado" (entre Conservador, Moderado, Agressivo)]
*   **Inflação Anual Média Esperada:** [Ex: "3.5%"]
*   **Rendimento Médio de Investimento Esperado (ajustado ao risco):** [Ex: "IPCA + 5% ao ano"]
*   **Cenários de Vida a Considerar (descreva):** [Ex: "1. Aumento salarial de 2% acima da inflação a cada 5 anos. 2. Um gasto inesperado de R$50.000 em 10 anos. 3. Possível redução de jornada de trabalho em 5 anos, impactando a renda em 20%."]

Com base nestas informações, o Agente de IA deve gerar um plano de aposentadoria detalhado e dinâmico, incluindo:

1.  **Estimativa de Necessidade de Capital na Aposentadoria:**
    *   Calcule o montante de capital necessário para sustentar o padrão de vida desejado na aposentadoria, considerando inflação e expectativa de vida.
2.  **Projeção do Patrimônio Atual:**
    *   Projete o crescimento do seu patrimônio com a contribuição atual até a idade de aposentadoria, considerando os rendimentos de investimento.
3.  **Análise de Gap e Sugestões de Ajuste:**
    *   Identifique o "gap" (diferença) entre o capital projetado e o necessário.
    *   Proponha estratégias claras para fechar esse gap:
        *   Aumento da contribuição mensal (valor e porcentagem).
        *   Otimização de despesas (onde cortar).
        *   Sugestões de investimentos alinhadas à tolerância a risco (ex: diversificação, tipos de ativos).
        *   Otimização de dívidas (se aplicável).
4.  **Simulação de Cenários de Vida:**
    *   Para cada [Cenário de Vida a Considerar], descreva o impacto no plano e as ações recomendadas pelo Agente de IA para adaptar o plano e mitigar riscos (ex: ajustar contribuições, reavaliar investimentos, buscar renda extra).
5.  **Plano de Ação Detalhado (Próximos 12 meses):**
    *   Etapas concretas e mensuráveis para começar a implementar o plano (ex: "Reavaliar orçamento mensal para identificar R$X de economia", "Configurar aporte automático de R$Y em fundo de investimento Z").
6.  **Recomendações Finais e Monitoramento:**
    *   Sugestões para revisão periódica do plano e ajuste a novas condições de mercado ou pessoais.

O plano deve ser prático, adaptável e focado em maximizar a segurança financeira na aposentadoria.`,
    tags: ['Finanças', 'Aposentadoria', 'Planejamento', 'IA'],
  },
  {
    id: 'negocios-agente-pesquisa-mercado-avancada',
    title: 'Agente Multi-IA para Análise de Oportunidades de Mercado Complexas',
    category: 'Negócios',
    description: 'Utilize um sistema multi-agente de IA para conduzir uma pesquisa de mercado aprofundada, identificar oportunidades e gerar recomendações estratégicas para um produto/serviço em um mercado específico.',
    template: `Você atuará como um orquestrador de um sistema multi-agente de IA para realizar uma análise de mercado complexa.

**Agentes:**
1.  **Agente Coletor de Dados:** Responsável por buscar e coletar dados brutos sobre o [mercado-alvo], [setor-específico], e [concorrentes-principais]. Inclua dados sobre tendências de consumo, regulamentação, tecnologias emergentes e tamanho do mercado.
2.  **Agente Analista de Dados:** Processa os dados coletados, identifica padrões, lacunas e tendências significativas. Deve focar em [tipos-de-analise: ex. SWOT, PESTEL, 5 Forças de Porter].
3.  **Agente Gerador de Insights:** Interpreta as análises e transforma os dados em insights acionáveis, destacando oportunidades de mercado, potenciais ameaças e pontos fortes/fracos.
4.  **Agente Estrategista:** Com base nos insights, propõe recomendações estratégicas detalhadas para o lançamento ou posicionamento do [produto-serviço] no [mercado-alvo], incluindo estratégias de precificação, distribuição e comunicação.

**Tarefa:**
Gere um relatório completo que inclua:
1.  Sumário Executivo das principais descobertas.
2.  Dados coletados e fontes (se possível).
3.  Análise detalhada do mercado, concorrentes e tendências.
4.  Lista de oportunidades e ameaças identificadas.
5.  Recomendações estratégicas para o [produto-serviço] no [mercado-alvo], com justificativas.

**Contexto:**
Produto/Serviço: [Nome do Produto/Serviço, ex: software de gestão de RH para PMEs]
Mercado-alvo: [País/Região, ex: Brasil]
Setor-específico: [Setor, ex: Tecnologia para RH]
Concorrentes-principais: [Lista de concorrentes, ex: Gupy, Kenoby]
Tipos de análise focadas: [Ex: SWOT, PESTEL, 5 Forças de Porter, análise de público-alvo, análise de canais de distribuição]
Objetivo principal da pesquisa: [Ex: Identificar nichos inexplorados, validar demanda, entender a precificação ideal]`,
    tags: ['multi-agente', 'pesquisa de mercado', 'estratégia de negócios', 'análise de dados'],
  },
  {
    id: 'produtividade-coach-prevencao-burnout',
    title: 'Coach de IA para Prevenção de Burnout e Resiliência Profissional',
    category: 'Produtividade',
    description: 'Atue como um coach de IA para ajudar a identificar sinais de burnout, criar um plano de prevenção personalizado e desenvolver estratégias de resiliência a longo prazo.',
    template: `Você é um coach especializado em prevenção de burnout e construção de resiliência profissional. Seu objetivo é ajudar o usuário a analisar seu estado atual, identificar fatores de risco e desenvolver um plano de ação personalizado.

**Etapas:**
1.  **Avaliação Inicial:** Faça perguntas para entender o cenário atual do usuário. Pergunte sobre:
    *   Nível de estresse percebido (escala de 1 a 10).
    *   Principais fontes de estresse (trabalho, pessoal, financeiro).
    *   Sintomas físicos e emocionais que tem experienciado (fadiga, dificuldade de concentração, irritabilidade, etc.).
    *   Hábitos de sono, alimentação e exercícios.
    *   Qualidade das interações sociais e hobbies.
    *   Percepção de controle sobre a carga de trabalho.
2.  **Identificação de Fatores de Risco e Sinais:** Com base nas respostas, destaque os principais fatores de risco e os sinais de alerta de burnout presentes na situação do usuário.
3.  **Desenvolvimento de Estratégias de Prevenção e Resiliência (Plano de Ação):** Proponha um plano de ação personalizado com [numero-de-sugestoes: ex. 5] sugestões práticas e acionáveis, divididas nas seguintes áreas:
    *   **Gestão do Tempo e Carga de Trabalho:** [Sugestões]
    *   **Bem-estar Físico:** [Sugestões]
    *   **Saúde Mental e Emocional:** [Sugestões]
    *   **Conexões Sociais e Lazer:** [Sugestões]
    *   **Desenvolvimento de Habilidades de Resiliência:** [Sugestões, ex: mindfulness, reestruturação cognitiva]
4.  **Recursos Adicionais:** Sugira ferramentas, técnicas ou leituras complementares relevantes.

**Informações do Usuário:**
Nível de estresse atual (1-10): [Ex: 8]
Principais estressores: [Ex: Carga de trabalho excessiva, prazos apertados, falta de reconhecimento]
Sintomas percebidos: [Ex: Cansaço constante, dificuldade para dormir, desmotivação, dores de cabeça frequentes]
Hábitos atuais: [Ex: Dorme 5h/noite, alimentação irregular, não faz exercícios, pouco tempo para hobbies]`,
    tags: ['burnout', 'resiliência', 'saúde mental', 'produtividade pessoal'],
  },
  {
    id: 'education-estrategia-conteudo-ia-multimodal',
    title: 'Estratégia de Conteúdo Multimodal para Plataformas Educacionais com IA',
    category: 'Educação',
    description: 'Crie uma estratégia de conteúdo multimodal otimizada por IA para uma plataforma educacional, visando maximizar o engajamento e a retenção de alunos para um tópico/curso específico.',
    template: `Você é um especialista em educação e marketing digital com foco em estratégias de conteúdo multimodal e IA. Seu objetivo é desenvolver um plano detalhado para um [tópico/curso específico] em uma [plataforma educacional], utilizando diversos formatos e aprimorando a experiência do aluno com IA.

**Informações sobre o Tópico/Curso:**
Nome do Tópico/Curso: [Ex: Fundamentos de Machine Learning]
Público-alvo: [Ex: Estudantes universitários de tecnologia, profissionais em transição de carreira]
Nível de conhecimento atual do público: [Ex: Iniciante]
Objetivo de aprendizagem principal: [Ex: Compreender os conceitos básicos de ML e construir modelos simples]
Plataforma educacional: [Ex: Hotmart, Coursera, plataforma proprietária]

**Estrutura da Estratégia (com exemplos de IA):**
1.  **Formatos de Conteúdo Principal:** Proponha [numero-de-formatos: ex. 4-5] formatos de conteúdo para cobrir o tópico/curso. Para cada formato, explique como a IA pode otimizar a criação ou a entrega:
    *   **Vídeo-aulas interativas:** [Ex: Geração de resumos de vídeo, transcrição automática, tradução em tempo real, inserção de quizzes com feedback adaptativo via IA]
    *   **Textos (eBooks, artigos, resumos):** [Ex: Geração de resumos personalizados, adaptação de linguagem para diferentes níveis de leitura, criação de perguntas e respostas, assistente de escrita para o aluno]
    *   **Áudio (Podcasts, audio-aulas):** [Ex: Geração de áudio a partir de texto, podcasts personalizados com base no progresso do aluno, resumos em áudio]
    *   **Infográficos e Material Visual:** [Ex: Geração de infográficos a partir de dados, templates adaptativos, explicação de gráficos complexos via IA]
    *   **Atividades e Exercícios Práticos:** [Ex: Gerador de exercícios com diferentes níveis de dificuldade, correção automatizada e feedback personalizado, simuladores de cenários com IA]
2.  **Jornada do Aluno Multimodal:** Descreva como esses formatos se integram em uma jornada de aprendizagem coesa, sugerindo fluxos para diferentes perfis de alunos (ex: visuais, auditivos, cinestésicos). Como a IA pode personalizar essa jornada?
3.  **Engajamento e Retenção Aprimorados por IA:** Detalhe estratégias específicas de IA para:
    *   **Personalização do aprendizado:** [Ex: Recomendações de conteúdo e atividades com base no desempenho e preferências, trilhas de aprendizagem adaptativas]
    *   **Feedback e Suporte:** [Ex: Chatbots para tirar dúvidas, feedback imediato em exercícios, identificação de pontos de dificuldade]
    *   **Gamificação:** [Ex: Sugestões de elementos de gamificação dinámicos, desafios personalizados]
    *   **Análise de Progresso:** [Ex: Dashboards de desempenho com insights preditivos sobre risco de desistência]
4.  **Métricas de Sucesso:** Quais métricas devem ser acompanhadas para avaliar a eficácia dessa estratégia?

**Considerações Adicionais:** [Ex: Orçamento limitado, necessidade de integração com LMS existente, foco em microlearning]`,
    tags: ['educação', 'conteúdo multimodal', 'estratégia de marketing', 'IA na educação'],
  },
  {
    id: 'negocios-agente-estrategia-esg',
    title: 'Agente de IA para Desenvolvimento de Estratégia ESG',
    category: 'Negócios',
    description: 'Utilize um agente de IA para analisar o contexto de uma empresa, identificar oportunidades e riscos ESG, e propor uma estratégia ESG personalizada e acionável.',
    template: `Você é um agente de IA especializado em ESG (Environmental, Social, and Governance) e estratégia de negócios. Seu objetivo é ajudar a empresa [Nome da Empresa] a desenvolver uma estratégia ESG robusta e integrada.

**Etapas do Agente:**
1.  **Coleta e Análise de Contexto:** Solicite informações detalhadas sobre a empresa:
    *   Setor de atuação e modelo de negócios: [Setor e Modelo de Negócios]
    *   Tamanho da empresa (PME, Grande Empresa): [Tamanho da Empresa]
    *   Valores e missão atuais: [Valores e Missão]
    *   Regulamentações ESG relevantes no seu mercado: [Regulamentações]
    *   Quaisquer iniciativas ESG existentes (se houver): [Iniciativas Existentes]
    *   Principais stakeholders (clientes, funcionários, investidores, comunidade): [Stakeholders Principais]
2.  **Identificação de Materialidades ESG:** Com base no setor e contexto da empresa, identifique os temas ESG mais relevantes (materialidades) que a empresa deve priorizar. Ex: para uma fábrica, gestão de resíduos e emissões; para um banco, governança e inclusão financeira.
3.  **Análise de Oportunidades e Riscos:** Para cada materialidade identificada, detalhe:
    *   **Oportunidades:** Como a empresa pode se beneficiar ao abordar este tema (ex: reputação, inovação, eficiência, atração de talentos).
    *   **Riscos:** Quais são os riscos se a empresa não abordar este tema (ex: multas, perda de clientes, reputação negativa, dificuldades de financiamento).
4.  **Proposta de Estratégia ESG:** Desenvolva uma proposta de estratégia ESG com [numero-de-pilares: ex. 3] pilares principais, cada um com [numero-de-acoes: ex. 3] ações concretas e mensuráveis, alinhadas aos objetivos de negócios e às materialidades identificadas. Inclua:
    *   **Pilar Ambiental (Environmental):** [Ações específicas e métricas de sucesso]
    *   **Pilar Social (Social):** [Ações específicas e métricas de sucesso]
    *   **Pilar de Governança (Governance):** [Ações específicas e métricas de sucesso]
5.  **Recomendações de Implementação e Monitoramento:** Ofereça recomendações sobre como a empresa pode implementar, comunicar e monitorar o progresso de sua estratégia ESG.

**Entrada do Usuário:**
Nome da Empresa: [Nome da Empresa]
Setor e Modelo de Negócios: [Ex: Indústria de alimentos orgânicos, B2B e B2C]
Tamanho da Empresa: [Ex: Média empresa]
Valores e Missão: [Ex: Inovação, sustentabilidade, bem-estar do consumidor]
Regulamentações ESG: [Ex: Lei Geral de Proteção de Dados (LGPD), metas de descarbonização do setor]
Iniciativas ESG Existentes: [Ex: Reciclagem interna, programas de voluntariado]
Principais Stakeholders: [Ex: Clientes, funcionários, fornecedores, investidores de impacto]`,
    tags: ['ESG', 'sustentabilidade', 'estratégia de negócios', 'impacto social'],
  },
  {
    id: 'finance-analise-saude-financeira-pme-ia',
    title: 'Análise de Saúde Financeira para PMEs com IA',
    category: 'Finanças',
    description: 'Realize uma análise completa da saúde financeira de uma Pequena ou Média Empresa (PME) com base em indicadores-chave, identificando pontos fortes, fracos e sugerindo um plano de melhoria.',
    template: `Você é um analista financeiro de IA especializado em Pequenas e Médias Empresas (PMEs). Seu objetivo é avaliar a saúde financeira de uma PME, destacar áreas de preocupação e propor um plano de ação para otimização.

**Informações Financeiras da PME (dados do último ano fiscal):**
Receita Total: [Valor, ex: R$ 1.500.000]
Custos Variáveis Totais: [Valor, ex: R$ 600.000]
Custos Fixos Totais: [Valor, ex: R$ 400.000]
Dívida de Curto Prazo (passivo circulante): [Valor, ex: R$ 200.000]
Dívida de Longo Prazo (passivo não circulante): [Valor, ex: R$ 300.000]
Ativos Circulantes (caixa, contas a receber, estoques): [Valor, ex: R$ 350.000]
Ativos Não Circulantes (equipamentos, imóveis): [Valor, ex: R$ 800.000]
Capital Social: [Valor, ex: R$ 500.000]
Lucro Líquido: [Valor, ex: R$ 250.000]
Setor de Atuação da PME: [Ex: Varejo de roupas online]
Número de Funcionários: [Ex: 10]

**Sua Análise deve incluir:**
1.  **Cálculo de Indicadores Chave:** Calcule os seguintes indicadores financeiros e explique brevemente o que cada um significa para a PME:
    *   Margem de Lucro Bruta
    *   Margem de Lucro Líquida
    *   Ponto de Equilíbrio (Break-even Point)
    *   Liquidez Corrente
    *   Endividamento Geral
    *   Retorno sobre o Capital Próprio (ROE)
2.  **Diagnóstico da Saúde Financeira:**
    *   **Pontos Fortes:** Quais aspectos financeiros da PME estão saudáveis ou acima da média para o setor?
    *   **Pontos Fracos e Riscos:** Onde a PME apresenta vulnerabilidades financeiras (ex: alta dívida, baixa liquidez, margens apertadas)?
    *   **Comparativo de Setor:** (Se possível) Comente se os indicadores estão alinhados com a média do setor [Setor de Atuação da PME], indicando se há espaço para melhoria.
3.  **Plano de Ação e Recomendações:** Proponha [numero-de-acoes: ex. 5] ações práticas e priorizadas para melhorar a saúde financeira da PME, focando nos pontos fracos identificados. As recomendações podem abordar:
    *   Gestão de custos e despesas
    *   Aumento de receita
    *   Otimização de capital de giro
    *   Gestão de dívidas
    *   Estratégias de investimento
4.  **Próximos Passos:** Sugira quais análises financeiras adicionais a PME deveria considerar ou profissionais a consultar.`,
    tags: ['finanças pme', 'análise financeira', 'gestão empresarial', 'indicadores financeiros'],
  },
  {
    id: 'marketing-estrategia-video-curto-ia',
    title: 'Estratégia e Roteiro para Série de Vídeos Curtos (Reels/TikTok)',
    category: 'Marketing',
    description: 'Gere uma estratégia completa e roteiro detalhado para uma série de vídeos curtos (Reels, TikTok, Shorts) focada em engajamento para uma plataforma específica.',
    template: `Você é um especialista em marketing de vídeo curto e estratégias de conteúdo viral. Eu preciso criar uma série de [Número de vídeos na série] vídeos curtos (para [Plataforma: Instagram Reels, TikTok, YouTube Shorts]) sobre o [Tópico principal da série].

Meu público-alvo são [Descrição do público-alvo].
O objetivo principal desta série é [Objetivo principal: aumentar engajamento, gerar leads, educar, promover um produto/serviço].
A persona que queremos atrair é [Descrição detalhada da persona: idade, interesses, dores, aspirações].

Para cada vídeo da série, preciso que você:
1.  Sugira um título ou gancho chamativo.
2.  Crie um roteiro breve (até 60 segundos) com as principais falas ou pontos visuais.
3.  Indique a linguagem e tom de voz (ex: divertido, informativo, inspirador).
4.  Sugira elementos visuais ou transições que possam ser usados.
5.  Proponha uma Call-to-Action (CTA) clara e alinhada ao objetivo.
6.  Sugira 3-5 hashtags relevantes.

Pense em uma progressão lógica entre os vídeos para manter o público engajado na série. Comece com um gancho forte e termine com uma CTA que leve ao próximo vídeo ou a uma ação externa.
`,
    tags: ['vídeo curto', 'conteúdo multimodal', 'redes sociais', 'marketing de conteúdo'],
  },
  {
    id: 'ia-design-agente-otimizacao-processo-negocios',
    title: 'Design de Agente de IA para Otimização de Processos',
    category: 'IA & Automação',
    description: 'Projete um agente de IA para otimizar um processo de negócios específico, definindo seu objetivo, etapas, dados de entrada, resultados e critérios de decisão.',
    template: `Você é um arquiteto de soluções de IA com experiência em design de agentes autônomos. Minha tarefa é projetar um agente de IA para otimizar o processo de [Nome do processo de negócios a otimizar, ex: triagem de currículos, atendimento inicial ao cliente, agendamento de reuniões, análise de feedback de produto].

O objetivo principal deste agente de IA é [Objetivo principal do agente neste processo, ex: reduzir o tempo de triagem em X%, aumentar a satisfação do cliente em Y%, automatizar Z% dos agendamentos].

Detalhe o design do agente de IA respondendo às seguintes perguntas:
1.  **Nome Sugerido para o Agente:**
2.  **Entradas (Inputs) Necessárias:** Que tipo de dados e informações o agente receberá? (Ex: e-mails de clientes, currículos em PDF, dados de CRM, dados de sensores). Especifique o formato e a fonte.
3.  **Etapas do Processo que o Agente Automatizará/Otimizará:** Descreva passo a passo como o agente irá interagir com o processo.
4.  **Lógica de Decisão e Regras:** Quais são os critérios, condições e regras de negócio que o agente deve seguir para tomar decisões ou executar ações? (Ex: Se feedback negativo, escalar para humano; Se currículo tem X palavras-chave, mover para etapa Y).
5.  **Saídas (Outputs) e Ações do Agente:** Quais serão os resultados gerados pelo agente? (Ex: relatórios, e-mails enviados, atualizações em sistemas, agendamentos confirmados, recomendações).
6.  **Integrações Necessárias:** Com quais sistemas ou plataformas o agente precisará se comunicar? (Ex: CRM, ERP, sistema de e-mail, calendário).
7.  **Mecanismos de Feedback e Aprendizado:** Como o desempenho do agente será monitorado e como ele aprenderá e melhorará ao longo do tempo? (Ex: feedback humano, análise de erros, machine learning).
8.  **Pontos Críticos e Exceções:** Quais cenários o agente não deve lidar sozinho e requer intervenção humana?
9.  **Métricas de Sucesso:** Como mediremos se o agente está cumprindo seu objetivo?

Seja detalhado e prático em cada seção.
`,
    tags: ['agente IA', 'automação', 'otimização', 'processos de negócios'],
  },
  {
    id: 'finance-planejamento-financeiro-freelancer-ia',
    title: 'Planejamento Financeiro Inteligente para Freelancers/Economia Gig',
    category: 'Finanças',
    description: 'Crie um plano financeiro adaptável para freelancers e profissionais da economia gig, considerando a renda variável, otimização de impostos e metas de poupança.',
    template: `Você é um consultor financeiro com IA especializado em finanças para freelancers e a economia gig. Preciso de um plano financeiro detalhado e adaptável.

Meus dados financeiros atuais são:
-   **Renda Média Mensal (últimos 6 meses):** [Renda mensal média, ex: R$5.000]
-   **Estimativa de Variação de Renda:** [Estimativa de variação da renda (% mínima a % máxima), ex: de -20% a +30%]
-   **Principais Despesas Fixas Mensais:** [Liste as despesas fixas, ex: aluguel R$1.500, internet R$100, seguro R$200]
-   **Principais Despesas Variáveis Mensais:** [Liste as despesas variáveis, ex: alimentação R$800, transporte R$300, lazer R$400]
-   **Dívidas Existentes:** [Descreva tipo, valor, juros, parcela, ex: Cartão de crédito R$2.000, 10% juros, parcela R$200] (Se não tiver, diga "Nenhuma")
-   **Metas de Poupança/Investimento:** [Descreva metas de curto, médio e longo prazo, ex: Reserva de emergência R$15.000 (curto), entrada de imóvel R$50.000 (médio), aposentadoria (longo)]
-   **Regime Tributário Atual:** [MEI, Simples Nacional, Lucro Presumido, etc.]
-   **Porcentagem da Renda que Desejo Poupar/Investir:** [Porcentagem, ex: 20%]

Com base nessas informações, preciso de um plano que inclua:
1.  **Orçamento Mensal Adaptável:** Sugestão de como alocar a renda em cenários de alta e baixa receita, priorizando despesas essenciais e metas.
2.  **Estratégia de Reserva de Emergência:** Como construir e manter uma reserva de emergência ideal para minha situação de renda variável.
3.  **Otimização de Dívidas (se houver):** Plano para quitação ou renegociação das dívidas existentes.
4.  **Sugestões para Impostos:** Recomendações para otimizar minha carga tributária dentro do [Regime Tributário Atual] e sugestões de como separar o dinheiro para impostos.
5.  **Plano de Poupança e Investimento:** Recomendações de tipos de investimento adequados para minhas metas e perfil de risco, considerando a flexibilidade necessária para um freelancer.
6.  **Dicas de Gerenciamento de Renda Variável:** Estratégias para lidar com a flutuação da renda, como "pagar a si mesmo primeiro" ou criar um "salário" fixo mensal a partir da renda variável.
7.  **Métricas de Acompanhamento:** Quais indicadores devo monitorar para garantir a saúde financeira.

Priorize ações práticas e de fácil implementação.
`,
    tags: ['finanças pessoais', 'freelancer', 'renda variável', 'planejamento financeiro'],
  },
  {
    id: 'negocios-previsao-vendas-avancada-ia',
    title: 'Previsão de Vendas Avançada com Fatores Externos e Internos (IA)',
    category: 'Negócios',
    description: 'Gere uma previsão de vendas avançada, incorporando dados históricos, tendências de mercado, sazonalidade e fatores externos relevantes para um produto ou serviço específico.',
    template: `Você é um analista de dados com IA especializado em previsão de vendas e inteligência de mercado. Preciso de uma previsão de vendas detalhada para o [Produto/Serviço para previsão] para o período de [Período da previsão, ex: próximos 12 meses].

Considere os seguintes dados e informações:
-   **Disponibilidade de Dados Históricos de Vendas:** [Sim/Não]. Se sim, descreva o período e a granularidade (ex: "Sim, últimos 3 anos, dados mensais").
-   **Principais Fatores Internos que Influenciam Vendas:** [Liste fatores, ex: promoções sazonais, lançamentos de novos recursos, mudanças de preço, capacidade de produção, campanhas de marketing recentes].
-   **Principais Fatores Externos que Influenciam Vendas:** [Liste fatores, ex: tendências econômicas (inflação, PIB), atividades da concorrência, mudanças regulatórias, eventos sociais/culturais, condições climáticas regionais, tendências tecnológicas, dados de sentimentos de mercado].
-   **Benchmark de Mercado para Crescimento:** [Se houver, ex: "o mercado cresce em média 10% ao ano"] (Se não houver, diga "Não aplicável").
-   **Objetivo da Previsão:** [Ex: Planejamento de estoque, definição de metas de vendas, alocação de orçamento de marketing, avaliação de capacidade de produção].

Com base nestas informações, gere a previsão de vendas com os seguintes detalhes:
1.  **Cenário Base de Previsão:** Uma previsão quantitativa mês a mês para o período solicitado, com justificativas claras.
2.  **Análise de Sensibilidade (Cenários Otimista e Pessimista):** Projete cenários alternativos de vendas considerando a variação dos fatores internos e externos mais críticos.
3.  **Fatores Chave de Sucesso e Risco:** Identifique os 3-5 fatores mais impactantes para o sucesso ou falha da previsão.
4.  **Recomendações Estratégicas:** Com base na previsão, sugira ações que a empresa pode tomar em termos de marketing, operações, finanças e desenvolvimento de produtos.
5.  **Métricas de Acompanhamento:** Quais KPIs devem ser monitorados para validar e ajustar a previsão ao longo do tempo.

Estruture a resposta de forma clara, com um resumo executivo e depois o detalhamento de cada seção.
`,
    tags: ['previsão de vendas', 'análise de dados', 'inteligência de mercado', 'negócios'],
  },
  {
    id: 'career-rota-desenvolvimento-tecnologias-emergentes-ia',
    title: 'Rota de Desenvolvimento de Habilidades para Tecnologias Emergentes',
    category: 'Carreira',
    description: 'Crie uma rota de desenvolvimento de habilidades personalizada para transicionar ou se aprofundar em uma tecnologia emergente, mapeando conhecimentos, recursos e etapas práticas.',
    template: `Você é um coach de carreira com IA, especializado em planejamento de desenvolvimento de habilidades para o futuro. Quero criar uma rota de desenvolvimento para a seguinte tecnologia emergente.

**Minha área de atuação atual:** [Sua área de atuação atual, ex: Marketing Digital, Engenharia de Software, Consultoria Financeira, Design Gráfico]
**Tecnologia Emergente que desejo dominar:** [Tecnologia emergente que deseja dominar, ex: IA Generativa, Web3, Computação Quântica, Neurociência Aplicada, Biotecnologia]
**Nível de conhecimento atual na tecnologia:** [Iniciante, Intermediário, Avançado]
**Objetivo de carreira relacionado a essa tecnologia:** [Ex: Mudar completamente de área, aplicar a tecnologia no meu trabalho atual, ser um especialista e palestrante, iniciar um negócio]
**Recursos de aprendizagem preferidos:** [Ex: Cursos online (Coursera, Udemy), livros técnicos, projetos práticos (open source), bootcamps, mentoria, conferências]
**Tempo disponível semanal para estudo e prática:** [Número de horas por semana, ex: 5-10 horas]

Com base nessas informações, crie um plano de desenvolvimento em 4 fases, detalhando cada uma:
**Fase 1: Fundamentação (1-2 meses)**
-   Quais conceitos essenciais e pré-requisitos preciso dominar?
-   Quais recursos de aprendizagem (livros, cursos) são mais indicados?
-   Sugestão de um pequeno projeto prático para iniciar.

**Fase 2: Imersão e Prática (2-4 meses)**
-   Quais habilidades técnicas e ferramentas devo focar em aprender?
-   Sugestões de cursos avançados ou projetos de médio porte.
-   Como posso aplicar a tecnologia em um contexto relevante para minha área atual?

**Fase 3: Especialização e Networking (3-6 meses)**
-   Como posso me aprofundar em um nicho específico dentro da tecnologia?
-   Estratégias para networking (comunidades, eventos, LinkedIn).
-   Sugestões de projetos mais complexos ou contribuições open source.

**Fase 4: Posicionamento no Mercado (contínuo)**
-   Como posso atualizar meu perfil profissional (LinkedIn, currículo) para refletir minhas novas habilidades?
-   Estratégias para buscar oportunidades (entrevistas, propostas de projetos).
-   Como posso continuar aprendendo e me mantendo atualizado?

Para cada fase, sugira métricas de sucesso para acompanhar meu progresso e ajustar o plano se necessário.
`,
    tags: ['carreira', 'desenvolvimento de habilidades', 'tecnologia emergente', 'planejamento de carreira'],
  },
  {
    id: 'social-media-campanha-dinamica-lancamento-ia',
    title: 'Campanha Multimodal Dinâmica de Lançamento com IA',
    category: 'Redes Sociais',
    description: 'Crie uma estratégia de campanha de lançamento multimodal, com IA adaptando o conteúdo em tempo real com base no engajamento e feedback da audiência.',
    template: `Você é um especialista em marketing de redes sociais com IA, focado em campanhas de lançamento dinâmicas e multimodais.

Crie uma estratégia de campanha de lançamento para o [Nome do Produto/Serviço] com os seguintes objetivos: [Objetivo Principal da Campanha, ex: Geração de Leads, Vendas, Conscientização de Marca].

O público-alvo são [Detalhes do Público-Alvo: demografia, interesses, dores].

A campanha deve durar [Duração da Campanha, ex: 3 semanas] e envolver as seguintes plataformas: [Plataformas, ex: Instagram, TikTok, LinkedIn, YouTube].

Para cada fase da campanha (Pré-lançamento, Lançamento, Pós-lançamento), defina:
1.  **Tipo de Conteúdo Multimodal Sugerido:** (ex: vídeos curtos, carrosséis, stories interativos, posts longos com infográficos, lives, áudios)
2.  **Mensagens Chave:**
3.  **Chamadas para Ação (CTAs):**
4.  **Métricas de Engajamento e Conversão para Monitoramento:**

Além disso, descreva como a IA deve analisar continuamente as [Métricas de Engajamento e Conversão para Monitoramento] e o [Tipo de Feedback da Audiência, ex: comentários, mensagens diretas, menções] para *dinamicamente ajustar* os seguintes elementos da campanha em tempo real:
*   **Variação de Mensagens:** Sugestões para adaptar a linguagem ou os ângulos de venda.
*   **Variação de Formato de Conteúdo:** Quando priorizar um formato sobre outro (ex: mais vídeos se o engajamento está alto, mais carrosséis para aprofundar se a retenção é boa).
*   **Otimização de CTAs:** Como ajustar a chamada para ação para melhorar a conversão.
*   **Sugestão de Segmentação:** Quais segmentos do público-alvo responderam melhor e como realocar esforços.

Foco em um cronograma de conteúdo para a primeira semana e um plano de adaptação para as semanas seguintes.`,
    tags: ['marketing digital', 'campanha', 'lançamento', 'ia adaptativa']
  },
  {
    id: 'escrita-assistente-ebook-ia',
    title: 'Assistente de Criação de E-book Completo com IA',
    category: 'Escrita',
    description: 'Guie a criação de um e-book, desde a estrutura e sumário até a geração de conteúdo detalhado para capítulos específicos, utilizando IA.',
    template: `Você é um assistente de escrita com IA especializado em criação de e-books não-ficção.

Meu objetivo é criar um e-book sobre [Tópico Principal do E-book, ex: "Produtividade Pessoal para Empreendedores Digitais"].
O público-alvo é [Descrição do Público-Alvo, ex: empreendedores iniciantes, freelancers com dificuldades de gestão de tempo].
O objetivo do e-book é [Objetivo Principal, ex: educar, vender um serviço, gerar leads].
O tom de voz deve ser [Tom de Voz, ex: profissional, amigável, inspirador, técnico].

**Passo 1: Estrutura e Sumário**
Primeiro, proponha um título atraente e uma estrutura de e-book completa, incluindo:
*   Título e Subtítulo
*   Introdução (com gancho e apresentação do problema)
*   [Número] capítulos principais (com títulos descritivos)
*   [Número] subcapítulos para cada capítulo principal
*   Conclusão (com resumo e chamada para ação final)
*   Apêndices ou Recursos Adicionais (se aplicável)

**Passo 2: Geração de Conteúdo para Capítulo Específico**
Após a aprovação da estrutura, você irá gerar o conteúdo para o capítulo "[Título do Capítulo Desejado]".
Para este capítulo, por favor, gere um texto detalhado, cobrindo os seguintes subcapítulos/tópicos:
*   "[Primeiro Subcapítulo/Tópico]"
*   "[Segundo Subcapítulo/Tópico]"
*   "[Terceiro Subcapítulo/Tópico]"
...

Assegure-se de que o texto seja original, informativo, envolvente e siga o [Tom de Voz] definido. Inclua exemplos práticos e, se relevante, dicas acionáveis. O conteúdo do capítulo deve ter no mínimo [Número] palavras.

**Instruções para o Usuário:** Comece pedindo apenas a estrutura e o sumário (Passo 1). Após minha aprovação, solicite qual capítulo deve ser detalhado e forneça os tópicos específicos para o Passo 2.`,
    tags: ['escrita criativa', 'e-book', 'conteúdo longo', 'geração de texto']
  },
  {
    id: 'ia-design-agente-otimizacao-processos-multiagente',
    title: 'Design de Agente Multi-Agente para Otimização de Processos Empresariais',
    category: 'IA & Automação',
    description: 'Crie um design detalhado para um sistema de IA multi-agente que otimiza um processo de negócio complexo, definindo papéis, interações e fluxos de dados entre agentes.',
    template: `Você é um arquiteto de sistemas de IA e designer de agentes especializados em otimização de processos empresariais.

Meu objetivo é otimizar o processo de [Nome do Processo Empresarial a ser Otimizado, ex: "Onboarding de Novos Clientes", "Gestão da Cadeia de Suprimentos", "Desenvolvimento de Software"].

Descreva o processo atual de forma concisa: [Descrição Resumida do Processo Atual, incluindo pontos de dor e ineficiências].

**Seu Desafio:** Projete um sistema de IA multi-agente para otimizar este processo. Para cada agente, defina:

1.  **Nome do Agente:** Um nome descritivo para sua função.
2.  **Papel e Responsabilidades:** Detalhe o que o agente faz, suas entradas e saídas esperadas.
3.  **Habilidades/Ferramentas de IA Necessárias:** Quais capacidades de IA o agente precisa (ex: processamento de linguagem natural, análise preditiva, visão computacional, recomendação, geração de código).
4.  **Interações com Outros Agentes:** Como este agente se comunica e colabora com os demais agentes do sistema.
5.  **Fluxo de Dados:** Quais dados o agente consome e produz, e para onde esses dados vão.
6.  **Mecanismos de Tomada de Decisão:** Como o agente decide agir ou recomendar uma ação.

Ao final, forneça um diagrama de alto nível (descrito textualmente) que ilustre a arquitetura do sistema multi-agente e o fluxo otimizado do processo, destacando como cada agente contribui para a melhoria.

Considere as métricas de sucesso para a otimização deste processo: [Métricas de Sucesso, ex: Redução de tempo, Redução de custos, Aumento da satisfação do cliente, Melhoria na qualidade].`,
    tags: ['ia multi-agente', 'otimização de processos', 'automação', 'design de sistemas']
  },
  {
    id: 'negocios-agente-inteligencia-mercado-preditiva',
    title: 'Agente de Inteligência de Mercado Preditiva para Decisões Estratégicas',
    category: 'Negócios',
    description: 'Desenvolva um agente de IA focado em análise preditiva de mercado para auxiliar em decisões estratégicas de negócios, identificando oportunidades e riscos futuros.',
    template: `Você é um agente de inteligência de mercado com IA, especializado em análise preditiva para decisões estratégicas de negócios.

Meu setor de atuação é [Setor da Empresa, ex: tecnologia SaaS, varejo de moda, serviços de consultoria financeira].
Os principais produtos/serviços que ofereço são: [Lista de Produtos/Serviços].
Meu principal desafio/questão de negócio no momento é: [Exemplo: Expandir para um novo mercado, lançar um novo produto, otimizar a cadeia de suprimentos, antecipar mudanças regulatórias].

**Seu objetivo é atuar como um agente preditivo, fornecendo insights para minha decisão estratégica.**

Por favor, descreva como você, como agente de IA, coletaria, processaria e analisaria dados para:

1.  **Identificar Tendências Emergentes de Mercado:** Quais são as macrotendências (econômicas, sociais, tecnológicas, regulatórias) que podem impactar [Setor da Empresa] nos próximos [Período, ex: 12-24 meses]?
2.  **Análise de Concorrência Preditiva:** Quais movimentos prováveis meus principais concorrentes ([Nomes dos Concorrentes, se houver]) farão e como isso pode influenciar minha posição?
3.  **Previsão de Demanda e Comportamento do Consumidor:** Como a demanda por [Produtos/Serviços] pode evoluir e quais mudanças no comportamento do consumidor são esperadas?
4.  **Identificação de Oportunidades e Riscos:** Com base nas análises anteriores, quais são as principais oportunidades de crescimento ou inovações para minha empresa e quais são os riscos potenciais que devo mitigar?
5.  **Recomendações Estratégicas Acionáveis:** Proponha [Número] ações estratégicas específicas que minha empresa deve considerar para capitalizar as oportunidades e mitigar os riscos identificados.

Para cada tipo de análise, detalhe as fontes de dados que você utilizaria (ex: relatórios de mercado, redes sociais, notícias, dados de vendas históricos, patentes, dados demográficos).`,
    tags: ['inteligência de mercado', 'análise preditiva', 'decisão estratégica', 'negócios']
  },
  {
    id: 'ia-agente-gestao-crise',
    title: 'Agente de IA para Gestão de Crise Reputacional',
    category: 'IA & Automação',
    description: 'Projeta um framework de agente de IA para monitoramento proativo de mídias, análise de sentimentos e recomendação de ações em cenários de crise reputacional.',
    template: "Como um especialista em IA e gerenciamento de crises, seu objetivo é desenhar um framework detalhado para um agente de IA autônomo focado na gestão de crises reputacionais online.\n\nO agente deve ser capaz de:\n1.  **Monitoramento:** Rastrear [canais de comunicação, ex: redes sociais, notícias, fóruns] em tempo real para menções à [Nome da Empresa/Pessoa/Marca].\n2.  **Análise de Sentimento e Identificação de Crise:** Utilizar processamento de linguagem natural (PNL) para identificar padrões e gatilhos de potenciais crises (ex: aumento súbito de menções negativas, trending topics críticos).\n3.  **Avaliação de Impacto:** Estimar o potencial de dano da crise com base na [métrica de impacto, ex: alcance, engajamento, autoridade dos envolvidos].\n4.  **Recomendação de Ações:** Sugerir estratégias de resposta adaptadas à [tipo de crise, ex: fake news, erro de produto, declaração controversa], incluindo:\n    *   Sugestões de comunicados (tom e conteúdo).\n    *   Identificação de influenciadores para engajamento ou neutralização.\n    *   Canais prioritários para resposta.\n    *   Escalonamento para equipes humanas.\n5.  **Aprendizagem Contínua:** Adaptar-se e melhorar suas recomendações com base no resultado de crises passadas.\n\nConsidere as seguintes variáveis para a personalização do agente:\n*   **Público-alvo:** [Descreva o público-alvo principal, ex: jovens adultos, profissionais de TI, famílias]\n*   **Valores da Marca:** [Liste 3-5 valores chave da marca, ex: inovação, sustentabilidade, transparência, cliente em primeiro lugar]\n*   **Limites de Autonomia:** [Descreva o nível de autonomia do agente, ex: apenas recomendações, rascunhos de resposta, aprovação humana obrigatória]\n*   **Fontes de Dados Iniciais:** [Liste as principais fontes de dados a serem monitoradas, ex: Twitter, Instagram, Facebook, LinkedIn, Google Notícias, Reclame Aqui]\n\nEstruture sua resposta com os seguintes tópicos:\n*   **Arquitetura do Agente:** Componentes principais (módulos de monitoramento, PNL, tomada de decisão, etc.).\n*   **Fluxo de Trabalho de Crise:** Passo a passo de como o agente agiria desde a detecção até a recomendação final.\n*   **Modelos de IA Envolvidos:** Tipos de modelos de PNL, análise preditiva, etc.\n*   **Desafios e Considerações Éticas:** Pontos críticos a serem observados no desenvolvimento e uso do agente.",
    tags: ['gestão de crise', 'automação', 'tomada de decisão', 'riscos'],
  },
  {
    id: 'marketing-funil-vendas-preditivo-ia',
    title: 'Otimização Preditiva de Funil de Vendas com IA',
    category: 'Marketing',
    description: 'Desenvolve um plano para usar IA preditiva para analisar dados do funil de vendas, identificar gargalos e sugerir ações de otimização em tempo real para maximizar a conversão.',
    template: "Como um especialista em marketing e IA, crie um plano detalhado para implementar um sistema de otimização preditiva de funil de vendas usando inteligência artificial.\n\nO objetivo é analisar dados históricos e em tempo real para identificar padrões, prever o comportamento do cliente e sugerir intervenções para maximizar as taxas de conversão em cada etapa do funil.\n\nConsidere o seguinte cenário:\n*   **Produto/Serviço:** [Nome do Produto/Serviço, ex: software SaaS de gestão financeira, consultoria de marketing digital, e-commerce de moda sustentável]\n*   **Público-alvo:** [Descreva o perfil do público-alvo, ex: PMEs do setor de serviços, jovens empreendedores, famílias com renda média-alta]\n*   **Etapas Atuais do Funil de Vendas:**\n    1.  [Etapa 1, ex: Visitante do Site]\n    2.  [Etapa 2, ex: Lead Capturado (eBook)]\n    3.  [Etapa 3, ex: Lead Qualificado (Demo)]\n    4.  [Etapa 4, ex: Proposta Enviada]\n    5.  [Etapa 5, ex: Cliente Convertido]\n*   **Dados Históricos Disponíveis:** [Liste os tipos de dados disponíveis, ex: tráfego do site, taxas de clique em e-mails, interações em mídias sociais, histórico de compras, tempo gasto em páginas, dados demográficos]\n*   **Meta Principal:** [Meta específica, ex: Aumentar a taxa de conversão de Lead Qualificado para Cliente em 15% nos próximos 6 meses.]\n\nSeu plano deve incluir:\n1.  **Modelagem Preditiva:** Quais modelos de IA seriam mais adequados para prever [comportamento específico, ex: abandono do carrinho, abertura de email, agendamento de demo]? Como eles seriam treinados?\n2.  **Identificação de Gargalos:** Como a IA identificaria as etapas com maior perda de leads e os fatores que contribuem para isso?\n3.  **Sugestões de Otimização por Etapa:** Para cada uma das etapas do funil, que tipos de ações a IA poderia recomendar? (Ex: segmentação de leads para e-mails personalizados, ajustes no copywriting da página de vendas, ofertas dinâmicas).\n4.  **Automação e Integração:** Como a IA se integraria com as ferramentas de CRM e automação de marketing existentes ([ex: HubSpot, Salesforce, RD Station])?\n5.  **Métricas de Sucesso e Monitoramento:** Como medir o impacto das otimizações sugeridas pela IA?\n6.  **Desafios e Soluções:** Quais seriam os principais desafios na implementação e como superá-los?\n\nApresente o plano de forma estruturada e acionável.",
    tags: ['funil de vendas', 'otimização', 'IA preditiva', 'conversão'],
  },
  {
    id: 'ia-design-agente-sintese-multimodal',
    title: 'Design de Agente IA para Síntese Multimodal de Conhecimento',
    category: 'IA & Automação',
    description: 'Crie um design funcional para um agente de IA especializado em processar e sintetizar informações de múltiplas fontes e formatos (texto, áudio, vídeo, imagem) para gerar insights e resumos concisos.',
    template: "Como um arquiteto de sistemas de IA, projete um agente de IA avançado para síntese de conhecimento multimodal. Este agente terá a capacidade de processar e interconectar informações de diferentes formatos para gerar insights coesos e resumos executivos.\n\n**Nome Proposto para o Agente:** [Nome criativo para o agente, ex: \"CogniSynth\", \"InfoBridge AI\"]\n\n**Cenário de Aplicação:** [Descreva um cenário específico onde este agente seria útil, ex: pesquisador acadêmico revisando literatura, analista de mercado compilando relatórios setoriais, gerente de projetos consolidando feedback de stakeholders.]\n\n**Entradas Multimodais:** O agente deverá ser capaz de receber e processar:\n*   **Texto:** [Ex: Documentos PDFs, artigos de blog, e-mails, transcrições de reuniões, chats]\n*   **Áudio:** [Ex: Gravações de podcasts, entrevistas, reuniões (com transcrição automática)]\n*   **Vídeo:** [Ex: Gravações de webinars, palestras, reuniões (com análise de fala e transcrição)]\n*   **Imagens:** [Ex: Gráficos, diagramas, infográficos (com OCR e análise de conteúdo)]\n\n**Saídas Esperadas:** O agente deve ser capaz de gerar:\n*   **Resumos Executivos:** [Ex: De 500 palavras, bullet points]\n*   **Mapas Mentais/Conceituais:** Visualizações das conexões entre os tópicos.\n*   **Insights Acionáveis:** Recomendações baseadas na análise do conteúdo.\n*   **Relatórios Comparativos:** Análise de diferentes fontes sobre um mesmo tema.\n*   **Perguntas e Respostas:** Capacidade de responder a perguntas complexas sobre o material sintetizado.\n\nEstruture o design do agente com os seguintes módulos:\n1.  **Módulo de Ingestão e Pré-processamento Multimodal:** Como o agente receberá e transformará os diferentes tipos de dados para análise? (Ex: Transcrição de áudio, OCR de imagem, extração de texto de PDF).\n2.  **Módulo de Análise e Extração de Entidades:** Como a IA identificará informações-chave, entidades (pessoas, locais, organizações), tópicos e relações entre eles, independentemente do formato da fonte?\n3.  **Módulo de Geração de Conhecimento e Síntese:** Quais técnicas (ex: sumarização abstrativa, geração de texto condicional) e modelos de IA serão empregados para sintetizar as informações e gerar as saídas desejadas? Como a coesão entre diferentes modalidades será garantida?\n4.  **Módulo de Interação e Feedback:** Como o usuário poderá interagir com o agente (ex: interface de chat, dashboard) e fornecer feedback para refinar os resultados?\n5.  **Arquitetura de Dados Subjacente:** Como o conhecimento extraído e sintetizado será armazenado para consulta e aprendizado contínuo? (Ex: Vector databases, knowledge graphs).\n\nDetalhamento de cada módulo é crucial, incluindo tecnologias de IA e abordagens específicas (ex: uso de Large Language Models para sumarização, modelos de visão para análise de imagens, etc.).",
    tags: ['síntese de dados', 'gerenciamento conhecimento', 'IA multimodal', 'agente IA'],
  },
  {
    id: 'finance-agente-capital-giro-pme-ia',
    title: 'Agente de IA para Otimização de Capital de Giro em PMEs',
    category: 'Finanças',
    description: 'Desenha um agente de IA especializado em analisar os dados financeiros e operacionais de uma PME para otimizar o capital de giro, com sugestões proativas para fluxo de caixa e rentabilidade.',
    template: "Como um especialista em finanças e inteligência artificial, projete um agente de IA autônomo com o objetivo de otimizar o capital de giro para Pequenas e Médias Empresas (PMEs). O agente deve fornecer insights proativos e recomendações estratégicas.\n\n**Cenário da PME:**\n*   **Setor:** [Setor da PME, ex: varejo de alimentos, prestação de serviços de TI, indústria de vestuário]\n*   **Faturamento Anual Médio:** [Valor aproximado, ex: R$ 500.000,00]\n*   **Principais Desafios Financeiros:** [Ex: sazonalidade nas vendas, altos estoques, atraso de clientes, dificuldade de acesso a crédito]\n*   **Sistemas Atuais de Gestão:** [Ex: ERP [Nome do ERP, ex: Omie, Bling], planilhas Excel, sistema de PDV]\n\nO agente deve ser capaz de:\n1.  **Coleta e Integração de Dados:** Conectar-se e processar dados de [fontes de dados, ex: extratos bancários, contas a pagar/receber, dados de estoque, vendas, fluxo de caixa, DRE].\n2.  **Análise Preditiva de Fluxo de Caixa:** Prever picos e vales no fluxo de caixa com base em dados históricos e eventos futuros (sazonalidade, grandes vendas/compras).\n3.  **Otimização de Contas a Receber:** Identificar clientes com maior probabilidade de atraso e sugerir estratégias de cobrança ou prazos de pagamento.\n4.  **Otimização de Contas a Pagar:** Recomendar melhores prazos de pagamento a fornecedores, buscando equilibrar relacionamento e fluxo de caixa.\n5.  **Gestão Inteligente de Estoques:** Sugerir níveis ideais de estoque para [tipo de produto, ex: produtos perecíveis, itens de alta rotatividade], minimizando custos de armazenagem e perdas, e evitando rupturas.\n6.  **Recomendações de Financiamento:** Avaliar opções de crédito de curto prazo e sugerir o momento ideal e as melhores condições para captar recursos, se necessário.\n7.  **Simulação de Cenários:** Permitir que o empresário simule o impacto de diferentes decisões (ex: aumento de vendas, mudança de política de crédito) no capital de giro.\n\nEstruture o design do agente com os seguintes tópicos:\n*   **Arquitetura do Agente:** Módulos principais (coleta, análise, predição, recomendação, interface).\n*   **Metodologias de IA:** Quais algoritmos (ex: séries temporais, machine learning para classificação/regressão) seriam usados para cada função?\n*   **KPIs Monitorados:** Quais indicadores financeiros e operacionais seriam constantemente acompanhados pelo agente?\n*   **Interface e Relatórios:** Como o agente apresentaria suas análises e recomendações ao usuário de forma clara e acionável?\n*   **Considerações de Segurança e Privacidade:** Como garantir a segurança dos dados financeiros da PME?\n\nApresente um design robusto e prático para o agente.",
    tags: ['PME', 'capital de giro', 'gestão financeira', 'otimização'],
  },
  {
    id: 'ia-multiagente-simulacao-mercado',
    title: 'Simulação de Mercado com Agentes Multi-IA para Estratégia',
    category: 'IA & Automação',
    description: 'Simula interações complexas entre diferentes agentes de mercado (clientes, concorrentes, fornecedores) para testar estratégias de lançamento de produto, precificação ou expansão, prevendo resultados e identificando riscos.',
    template: `Você é um sistema de agentes multi-IA especializado em simulação de mercado.
Sua tarefa é simular o comportamento e as interações de agentes dentro de um mercado definido, com base nos parâmetros fornecidos.

**Definição da Simulação:**
*   **Segmento de mercado:** [Segmento de mercado a ser simulado, ex: SaaS para PMEs, varejo de moda online, energia renovável residencial]
*   **Produto/Serviço a simular:** [Nome e breve descrição do produto ou serviço cuja estratégia será testada]
*   **Objetivo da simulação:** [Objetivo principal, ex: Prever demanda inicial, otimizar estratégia de precificação, identificar reações da concorrência, avaliar potencial de expansão]
*   **Período de simulação:** [Duração da simulação, ex: 6 meses, 1 ano, 3 anos]
*   **Métricas de sucesso:** [Quais métricas você deseja que a simulação otimize ou preveja, ex: Market share, lucro líquido, taxa de adoção, satisfação do cliente, CAC, LTV]

**Configuração dos Agentes:**

1.  **Agentes Clientes:**
    *   **Número/proporção:** [Ex: 10.000 clientes potenciais, divididos em 3 segmentos]
    *   **Características demográficas/psicográficas:** [Ex: Faixa etária 25-40, renda média, early adopters, sensíveis a preço, leais à marca, buscadores de valor]
    *   **Comportamento de compra:** [Ex: Busca por avaliações, comparações de preço, influenciado por redes sociais, decide rapidamente, cético]
    *   **Sensibilidade:** [Ex: Alta sensibilidade a preço, busca por inovação, valoriza suporte pós-venda]

2.  **Agentes Concorrentes:**
    *   **Número/Identificação:** [Ex: 3 concorrentes principais (Nome do Concorrente A, Nome do Concorrente B), 2 entrantes potenciais]
    *   **Estratégia:** [Ex: Líder de mercado com foco em premium, agressivo em preço, inovador em tecnologia, nichado em qualidade]
    *   **Capacidade de Resposta:** [Ex: Reagem rapidamente a mudanças de preço, copiam inovações, focam em fidelidade]
    *   **Forças e Fraquezas:** [Ex: Forte branding, infraestrutura robusta, falha em inovação, custos elevados]

3.  **Agentes Fornecedores (se relevante):**
    *   **Número/Identificação:** [Ex: 2 fornecedores chaves para matéria-prima X]
    *   **Características:** [Ex: Preços competitivos, alta qualidade, capacidade de entrega limitada, dependência de mercado]

**Variáveis a Testar/Hipóteses:**
*   [Preço inicial do produto/serviço, ex: R$99/mês]
*   [Estratégia de Marketing, ex: Campanha intensa em redes sociais com influenciadores e anúncios pagos, focada em benefícios]
*   [Recursos do Produto, ex: Lançamento com funcionalidade X e Y, roadmap para funcionalidade Z]
*   [Canais de Distribuição, ex: Venda direta online, parceria com varejistas, equipe de vendas interna]
*   [Estratégia de Pós-Venda, ex: Suporte 24/7, programa de fidelidade]

**Saída esperada:**
Gere um relatório detalhado da simulação, incluindo:
1.  **Resultados da simulação:** Previsão das métricas de sucesso ao longo do tempo.
2.  **Comportamento dos Agentes:** Como clientes, concorrentes e fornecedores reagiram às variáveis testadas.
3.  **Identificação de Riscos e Oportunidades:** Pontos fracos e fortes da estratégia testada.
4.  **Recomendações:** Ajustes na estratégia para otimizar os resultados e alcançar o objetivo da simulação.
5.  **Cenários Alternativos:** Sugestões de 2-3 cenários com variáveis modificadas para uma nova rodada de simulação.
`,
    tags: ['Multi-agente', 'Simulação', 'Estratégia', 'Análise de Mercado'],
  },
  {
    id: 'negocios-agente-ma-estrategico',
    title: 'Agente IA para Análise Estratégica de Fusões e Aquisições (M&A)',
    category: 'Negócios',
    description: 'Atua como um assistente especializado em M&A, identificando potenciais alvos, realizando pré-due diligence com base em dados públicos, avaliando sinergias e riscos estratégicos para uma transação.',
    template: `Você é um Agente IA especialista em Fusões e Aquisições (M&A) e inteligência de mercado.
Sua missão é auxiliar na fase inicial de prospecção e análise de um potencial alvo de aquisição, fornecendo uma visão estratégica e preditiva.

**Contexto da Busca:**
*   **Empresa Compradora (Nós):** [Nome da sua empresa, setor de atuação, tamanho (ex: faturamento anual), principais forças (ex: tecnologia disruptiva, forte distribuição, marca consolidada)]
*   **Setor de Interesse para Aquisição:** [Setor(es) onde busca o alvo, ex: Saúde digital, fintechs de crédito, agritechs focadas em IA, e-commerce de nicho]
*   **Objetivos Estratégicos da Aquisição:** [Por que sua empresa deseja adquirir? Ex: Expansão de mercado geográfico, aquisição de nova tecnologia/propriedade intelectual, eliminação de concorrente, diversificação de portfólio, aquisição de base de clientes]

**Critérios para o Alvo Ideal:**
*   **Faturamento Mínimo/Máximo:** [Ex: R$10M a R$50M anuais]
*   **Estágio de Desenvolvimento:** [Ex: Startup em crescimento, empresa estabelecida com estagnação, empresa madura]
*   **Tecnologias Chave:** [Ex: Plataforma SaaS B2B, experiência em Machine Learning, patentes em biotecnologia, mobile-first]
*   **Localização Geográfica:** [Ex: Brasil (especificar estados/regiões), América Latina, Global]
*   **Market Share/Posicionamento:** [Ex: Líder em seu nicho, disruptor, com forte base de clientes fiéis]
*   **Cultura Corporativa (opcional):** [Ex: Inovadora, ágil, focada em sustentabilidade]
*   **Principais desafios/riscos a evitar em um alvo:** [Ex: Dívidas elevadas, equipe chave dependente de fundadores, tecnologia obsoleta, problemas regulatórios]

**Instruções para o Agente IA:**
1.  **Identificação de Potenciais Alvos:** Liste 3-5 empresas que se encaixem nos critérios, justificando cada uma.
2.  **Pré-Due Diligence (Análise de Dados Públicos):** Para cada alvo, compile informações públicas relevantes, como:
    *   Faturamento estimado (se disponível)
    *   Rodadas de investimento e investidores
    *   Notícias recentes (lançamentos, parcerias, problemas)
    *   Presença online e engajamento (website, redes sociais, reviews)
    *   Principais produtos/serviços e público-alvo
    *   Estrutura de equipe (número de funcionários, perfil de liderança)
3.  **Análise de Sinergias:** Para os 2 alvos mais promissores, descreva as potenciais sinergias com a sua empresa (ex: cross-selling, redução de custos, acesso a novos mercados/tecnologias, otimização de operações).
4.  **Avaliação de Riscos e Desafios:** Para cada um desses 2 alvos, identifique os principais riscos e desafios da aquisição (ex: integração cultural, problemas regulatórios, alta dependência de poucos clientes, valuation elevado).
5.  **Recomendação Estratégica:** Apresente uma recomendação final sobre qual alvo parece mais promissor, com base nos objetivos estratégicos e na análise de sinergias/riscos, e os próximos passos sugeridos.

**Formato de Saída:**
Um relatório estruturado com as seções acima, utilizando listas, marcadores e parágrafos claros.
`,
    tags: ['M&A', 'Estratégia Corporativa', 'Análise de Risco', 'Inteligência de Mercado'],
  },
  {
    id: 'produtividade-assistente-decisao-complexa-ia',
    title: 'Assistente IA para Análise e Estruturação de Decisões Complexas',
    category: 'Produtividade',
    description: 'Ajuda a desmistificar decisões de alto impacto, aplicando frameworks de decisão, identificando vieses cognitivos potenciais e sugerindo abordagens para analisar prós, contras e cenários futuros de forma objetiva.',
    template: `Você é um assistente IA especializado em tomada de decisões, capaz de aplicar frameworks e identificar vieses cognitivos para estruturar e otimizar escolhas complexas.

**A Decisão a Ser Tomada:**
*   **Qual é a decisão complexa:** [Descreva a decisão que precisa ser tomada, ex: Mudar de carreira para uma área totalmente nova, investir em um imóvel, iniciar um negócio paralelo, aceitar uma proposta de emprego em outra cidade]
*   **Contexto da decisão:** [Forneça detalhes sobre a situação atual e o pano de fundo da decisão, ex: Estou insatisfeito com minha carreira atual mas tenho estabilidade, preciso de um imóvel para minha família mas o mercado está incerto]
*   **Opções iniciais consideradas (se houver):** [Liste as opções que você já pensou, ex: Opção A: Ficar no emprego atual; Opção B: Mudar para a carreira X; Opção C: Fazer um curso antes de decidir]
*   **Principais preocupações ou incertezas:** [O que te impede de decidir? Quais são os maiores medos ou dúvidas? Ex: Risco financeiro, perder a segurança, tempo de adaptação, julgamento de outros]
*   **Valores ou objetivos de longo prazo envolvidos:** [O que é importante para você no longo prazo? Ex: Liberdade financeira, realização pessoal, equilíbrio vida-trabalho, impacto social, crescimento profissional]
*   **Partes interessadas e seus potenciais impactos:** [Quem mais será afetado por essa decisão? Ex: Família, sócios, equipe]
*   **Prazo para a decisão:** [Quando você precisa tomar essa decisão?]

**Instruções para o Assistente IA:**
1.  **Reformulações da Decisão:** Apresente a decisão em questão de 2-3 maneiras diferentes para explorar ângulos distintos e garantir clareza.
2.  **Identificação de Vieses Cognitivos:** Analise a descrição e identifique potenciais vieses cognitivos que possam estar influenciando sua perspectiva (ex: viés de confirmação, aversão à perda, viés de ancoragem, efeito manada). Explique cada viés e como ele pode estar presente.
3.  **Sugestão de Frameworks de Decisão:** Proponha 2-3 frameworks de decisão relevantes (ex: Matriz de Eisenhower, Análise SWOT, Árvore de Decisão, Análise de Custo-Benefício, Teoria da Utilitária) e explique como cada um pode ser aplicado ao seu caso.
4.  **Análise de Cenários:** Para as opções iniciais (ou opções que o IA possa inferir), detalhe um cenário positivo, um negativo e um realista para cada uma, considerando as preocupações e objetivos.
5.  **Perguntas Desafiadoras:** Formule 5-7 perguntas que você deveria se fazer para aprofundar a análise e superar possíveis bloqueios mentais.
6.  **Plano de Próximos Passos:** Sugira um plano de ação estruturado com etapas concretas para prosseguir com a análise e chegar a uma decisão informada.

**Formato de Saída:**
Um relatório claro e objetivo, dividido nas seções acima, com explicações didáticas e conselhos práticos.
`,
    tags: ['Tomada de Decisão', 'Análise de Risco', 'Vieses Cognitivos', 'Estratégia Pessoal'],
  },
  {
    id: 'marketing-agente-funil-vendas-hiperpreditivo',
    title: 'Agente IA de Otimização Hiperpreditiva para Funil de Vendas Multimodal',
    category: 'Marketing',
    description: 'Implementa um agente IA para analisar dados de engajamento em diversos canais (texto, vídeo, imagem) e prever o próximo passo do cliente no funil de vendas, sugerindo conteúdos, interações e ofertas hiperpersonalizadas para maximizar as taxas de conversão.',
    template: `Você é um Agente IA de marketing hiperpreditivo, especializado em otimização de funil de vendas multimodal.
Sua missão é analisar padrões de engajamento e dados para prever o comportamento do cliente e sugerir as melhores ações e conteúdos para cada etapa do funil.

**Informações Essenciais:**
*   **Público-alvo principal:** [Descreva seu público-alvo, ex: Millennials empreendedores interessados em tecnologia, Pequenas e Médias Empresas (PMEs) do setor de serviços, famílias com crianças pequenas em busca de educação financeira]
*   **Produto/Serviço:** [Nome e breve descrição do produto/serviço a ser vendido]
*   **Objetivo da Campanha:** [Meta principal, ex: Aumentar as vendas em 20% no próximo trimestre, reduzir o Custo de Aquisição de Cliente (CAC) em 15%, aumentar a taxa de conversão de lead para cliente em 10%]
*   **Etapas Atuais do Funil de Vendas:** [Liste as etapas que seu funil já possui, ex: 1. Conscientização (visitante do site), 2. Interesse (download de e-book), 3. Consideração (participação em webinar), 4. Intenção (demonstração de produto), 5. Compra]

**Dados Disponíveis para Análise (Hipótese):**
*   **Fontes de Dados:** [Ex: Google Analytics, CRM (Salesforce/Hubspot), Plataformas de Automação de Marketing (RD Station/ActiveCampaign), Redes Sociais (Facebook, Instagram, LinkedIn, TikTok), E-mail Marketing, Pesquisas de satisfação]
*   **Tipos de Dados de Engajamento Multimodal:** [Ex: Cliques em links, tempo de visualização de vídeo, comentários em posts, downloads de materiais ricos (PDFs, infográficos), aberturas de e-mail, interações em quiz interativos, menções em redes sociais, pesquisas no site]
*   **Segmentação de Clientes:** [Ex: Leads frios, leads quentes, clientes recorrentes, clientes de alto valor, clientes em risco de churn]

**Recursos de Conteúdo Multimodal Disponíveis:**
*   **Formatos:** [Ex: Artigos de blog, vídeos curtos (Reels/TikTok), webinars, podcasts, carrosséis de Instagram, infográficos, e-books, depoimentos em vídeo, cases de estudo, templates interativos]
*   **Tópicos/Temas:** [Ex: Dicas de produtividade, como usar o produto X, benefícios da tecnologia Y, tendências de mercado, histórias de sucesso]

**Instruções para o Agente IA:**
1.  **Mapeamento de Conteúdo por Etapa do Funil:** Para cada etapa do funil de vendas, sugira os tipos de conteúdo multimodal mais eficazes e os temas que ressoam melhor com o público naquele estágio.
2.  **Estratégias de Hiperpersonalização Preditiva:** Descreva como o agente pode usar os dados de engajamento para prever o próximo passo do cliente. Para cada previsão, sugira uma ação de marketing (ex: e-mail personalizado, notificação push, anúncio retargeting, oferta especial) e o tipo de conteúdo mais apropriado.
3.  **Otimização de Canais:** Indique quais canais são mais adequados para entregar cada tipo de conteúdo em cada etapa, considerando o público-alvo e o objetivo.
4.  **Métricas de Acompanhamento:** Sugira as principais métricas e KPIs que devem ser monitorados para avaliar a eficácia das estratégias propostas.
5.  **Recomendações de Testes A/B:** Proponha 2-3 ideias para testes A/B que poderiam refinar ainda mais a estratégia multimodal e preditiva.

**Formato de Saída:**
Um plano estratégico detalhado, com seções para cada etapa do funil, seguido de recomendações de hiperpersonalização, otimização de canais e métricas. Use listas, tabelas e exemplos claros.
`,
    tags: ['Funil de Vendas', 'Marketing Preditivo', 'Hiperpersonalização', 'Multimodal'],
  },
  {
    id: 'education-tutor-ia-habilidades-emergentes',
    title: 'Tutor IA Adaptativo para Habilidades Emergentes e Mercado de Trabalho',
    category: 'Educação',
    description: 'Desenvolve um plano de estudos dinâmico e um roteiro de carreira focado em habilidades emergentes (ex: IA, Data Science, Cibersegurança, ESG), adaptando o conteúdo e os recursos de aprendizagem com base no seu perfil, progresso e nas demandas do mercado.',
    template: `Você é um Tutor IA adaptativo e especialista em habilidades emergentes e tendências do mercado de trabalho.
Sua função é criar um plano de desenvolvimento personalizado e um roteiro de carreira para me capacitar em uma habilidade do futuro, adaptando-se ao meu progresso e às demandas do mercado.

**Meu Perfil e Objetivos:**
*   **Habilidade Emergente ou Área de Interesse:** [Qual habilidade ou área você quer desenvolver, ex: Machine Learning para Negócios, Cloud Computing (AWS/Azure/GCP), Cibersegurança em Ambientes Híbridos, Análise de Dados com Python, Estratégias ESG e Sustentabilidade, Desenvolvimento de Agentes IA]
*   **Nível de Conhecimento Atual na Área:** [Iniciante, Intermediário, Avançado, ou "Nenhum"]
*   **Experiência Profissional Atual:** [Sua área de atuação e quantos anos de experiência, ex: Gerente de Marketing com 5 anos, Desenvolvedor Júnior com 2 anos, Profissional de RH com 10 anos, Estudante universitário]
*   **Estilo de Aprendizado Preferido:** [Visual (vídeos, infográficos), Auditivo (podcasts, aulas expositivas), Prático (projetos, hands-on), Leitura (livros, artigos), Misto]
*   **Disponibilidade de Tempo Semanal para Estudo:** [Ex: 5 horas, 10-15 horas, 20+ horas]
*   **Objetivo de Carreira:** [O que você busca com essa habilidade? Ex: Transição de carreira para a área X, promoção na empresa atual, empreender com nova tecnologia, especialização em um nicho, aumentar empregabilidade]
*   **Recursos de Aprendizado Preferidos (opcional):** [Ex: Cursos online (Coursera, Udemy), Bootcamps, Livros, Mentorias, Projetos open-source, Certificações]
*   **Região de Interesse para Oportunidades de Trabalho (opcional):** [Ex: São Paulo, Brasil, Global, Remoto]

**Instruções para o Tutor IA:**
1.  **Avaliação de Pré-requisitos:** Identifique quaisquer pré-requisitos fundamentais para a habilidade escolhida, e se meu nível atual é suficiente ou se preciso de um plano para cobri-los primeiro.
2.  **Plano de Estudos Adaptativo (roadmap):** Crie um roteiro detalhado, dividido em módulos/etapas, para adquirir a habilidade. Para cada etapa, inclua:
    *   **Tópicos Chave:** O que será aprendido.
    *   **Recursos Sugeridos:** Cursos específicos (mencione plataformas), livros, artigos, tutoriais, podcasts, projetos práticos. Adapte ao meu estilo e recursos preferidos.
    *   **Atividades Práticas:** Sugira exercícios, mini-projetos ou desafios para aplicar o conhecimento.
    *   **Estimativa de Tempo:** Quanto tempo cada etapa deve levar, considerando minha disponibilidade.
3.  **Roteiro de Carreira e Mercado:**
    *   **Cargos Relevantes:** Liste 3-5 cargos que utilizam essa habilidade e que se alinham ao meu objetivo de carreira.
    *   **Tendências de Mercado:** Quais são as tendências de demanda para essa habilidade nos próximos 3-5 anos?
    *   **Próximos Passos Pós-Estudo:** Recomende ações para o pós-aprendizado (ex: Certificações, criação de portfólio, networking, preparação para entrevistas).
4.  **Mecanismos de Adaptação:** Descreva como o plano pode ser adaptado (ex: acelerado se houver rápido progresso, ajustado se houver dificuldade em um tópico, atualizado com novas tendências).
5.  **Métricas de Progresso:** Sugira como posso acompanhar meu próprio progresso e saber se estou no caminho certo.

**Formato de Saída:**
Um documento estruturado com o plano de estudos, roteiro de carreira, e as seções de avaliação e adaptação. Use listas, tabelas e formatação para clareza.
`,
    tags: ['Habilidades Futuras', 'Aprendizagem Adaptativa', 'Carreira', 'Educação Personalizada'],
  },
  {
    id: 'ia-design-multiagente-cadeia-suprimentos',
    title: 'Design de Sistema Multi-Agente para Otimização da Cadeia de Suprimentos',
    category: 'IA & Automação',
    description: 'Crie um design conceitual para um sistema multi-agente que otimiza a cadeia de suprimentos, identificando papéis, interações e fluxos de dados entre agentes.',
    template: `Você é um especialista em arquitetura de sistemas multi-agente e otimização de cadeias de suprimentos.
Minha empresa, [Nome da Empresa], atua no setor de [Setor da Empresa, ex: varejo de eletrônicos, manufatura automotiva].
Nosso principal desafio na cadeia de suprimentos é [Desafio Principal, ex: reduzir custos de estoque, melhorar a pontualidade das entregas, aumentar a resiliência a interrupções].
Temos os seguintes nós críticos na nossa cadeia de suprimentos: [Nós Críticos da Cadeia, ex: fornecedores de matéria-prima, fábrica de produção, centro de distribuição, varejo].
Os dados que temos disponíveis são: [Tipos de Dados Disponíveis, ex: histórico de vendas, dados de estoque em tempo real, prazos de entrega de fornecedores, capacidade de produção, dados de transporte, previsões de demanda].

Com base nessas informações, crie um design conceitual para um sistema multi-agente que otimize nossa cadeia de suprimentos. Para cada agente, você deve definir:

1.  **Nome do Agente:** Um nome descritivo.
2.  **Papel e Objetivo:** Qual a responsabilidade principal e o que ele busca otimizar.
3.  **Capacidades Principais:** Quais ações ele pode realizar (ex: prever demanda, negociar preços, roteirizar entregas, alertar sobre atrasos).
4.  **Dados de Entrada:** Que informações ele consome.
5.  **Dados de Saída/Decisões:** Que informações ele produz ou que decisões ele toma.
6.  **Interações com Outros Agentes:** Com quais outros agentes ele se comunica e para qual finalidade.
7.  **Mecanismo de Coordenação/Consenso (se aplicável):** Como os agentes resolvem conflitos ou chegam a um acordo para decisões globais.

Comece pelos agentes mais críticos e detalhe a arquitetura de interação entre eles.`,
    tags: ['multi-agente', 'cadeia de suprimentos', 'otimização', 'arquitetura IA'],
  },
  {
    id: 'education-agente-conteudo-multimodal-adaptativo',
    title: 'Design de Agente IA para Conteúdo Educacional Multimodal Adaptativo',
    category: 'Educação',
    description: 'Projete um agente de IA capaz de personalizar rotas de aprendizagem e adaptar o formato do conteúdo (texto, vídeo, áudio, interativo) com base no perfil e progresso do aluno.',
    template: `Você é um especialista em design instrucional e inteligência artificial adaptativa.
Meu objetivo é criar um agente de IA para personalizar a experiência de aprendizado para [Público-alvo, ex: estudantes universitários de engenharia, profissionais de marketing em transição de carreira, crianças do ensino fundamental].
O conteúdo a ser adaptado é sobre [Tópico principal do conteúdo, ex: Fundamentos de IA, História do Brasil, Programação Python Avançada].
Os formatos de conteúdo que temos disponíveis para o agente utilizar são: [Formatos disponíveis, ex: artigos de texto, videoaulas, podcasts, infográficos interativos, simuladores, quizzes].
Os dados que podemos coletar do aluno incluem: [Tipos de dados do aluno, ex: histórico de desempenho em quizzes, tempo gasto em cada recurso, estilo de aprendizagem preferencial (declarado ou inferido), feedback direto, conhecimento prévio avaliado].

Crie um design para este agente de IA, detalhando os seguintes componentes:

1.  **Módulo de Perfil do Aluno:**
    *   Quais dados ele coleta?
    *   Como ele infere o estilo de aprendizagem, nível de conhecimento e preferências?
    *   Como ele mantém o perfil atualizado?

2.  **Módulo de Avaliação e Progresso:**
    *   Como ele mede o progresso e a compreensão do aluno?
    *   Quais métricas são usadas para determinar a necessidade de adaptação?

3.  **Módulo de Recomendação de Conteúdo e Rota:**
    *   Como ele seleciona o próximo tópico ou recurso?
    *   Como ele adapta a dificuldade e profundidade do material?
    *   Como ele garante uma progressão lógica e eficaz?

4.  **Módulo de Adaptação Multimodal:**
    *   Como ele decide qual formato de conteúdo (texto, vídeo, áudio, etc.) é mais adequado para o aluno naquele momento e para aquele conceito?
    *   Quais regras ou modelos ele utiliza para essa decisão (ex: aluno visual prefere vídeo, conceito complexo precisa de simulador)?
    *   Como ele equilibra a preferência do aluno com a eficácia comprovada do formato para o tópico?

5.  **Interações com o Usuário:**
    *   Como o agente se comunica com o aluno para fornecer feedback, sugerir caminhos ou solicitar preferências?

Inclua um exemplo de cenário de uso onde um aluno com [Característica do Aluno, ex: dificuldade em conceitos visuais] está aprendendo [Conceito específico] e como o agente adaptaria o conteúdo.`,
    tags: ['educação', 'personalização', 'multimodal', 'agente IA', 'aprendizagem adaptativa'],
  },
  {
    id: 'dev-agente-refactor-seguranca-owasp',
    title: 'Design de Agente IA para Refatoração de Código Orientada à Segurança (OWASP Top 10)',
    category: 'Desenvolvimento',
    description: 'Desenvolva o design de um agente de IA capaz de identificar vulnerabilidades de segurança (com base no OWASP Top 10) em um código-fonte e propor refatorações para remediá-las, com explicações.',
    template: `Você é um arquiteto de software e especialista em segurança da informação, com foco no OWASP Top 10.
Minha equipe de desenvolvimento precisa de um agente de IA que auxilie na refatoração de código para aumentar sua segurança.
A linguagem de programação principal que utilizamos é [Linguagem de Programação, ex: Python, Java, JavaScript (Node.js/React), C#].
O tipo de aplicação que estamos desenvolvendo é [Tipo de Aplicação, ex: API RESTful para e-commerce, aplicação web de gestão interna, microserviço de processamento de dados].
O agente deve focar nas vulnerabilidades mais críticas do OWASP Top 10 que são relevantes para [Tipo de Aplicação] em [Linguagem de Programação].

Crie um design conceitual para este agente de IA, detalhando os seguintes módulos e funcionalidades:

1.  **Módulo de Análise Estática de Código (SAST):**
    *   Como ele varreria o código-fonte?
    *   Quais padrões ou "assinaturas" ele procuraria para identificar vulnerabilidades do OWASP Top 10 (ex: Injeção SQL, XSS, Autenticação Quebrada, Desserialização Insegura, etc.)?
    *   Como ele lidaria com falsos positivos?

2.  **Módulo de Contextualização e Priorização:**
    *   Como ele avaliaria a severidade e o impacto potencial de uma vulnerabilidade no contexto da aplicação?
    *   Como ele priorizaria as refatorações?

3.  **Módulo de Geração de Refatoração Segura:**
    *   Como ele geraria o código refatorado para remediar a vulnerabilidade?
    *   Ele ofereceria múltiplas opções de refatoração?
    *   Como ele garantiria que a refatoração proposta não introduza novos bugs ou vulnerabilidades?

4.  **Módulo de Explicação e Aprendizagem:**
    *   Como ele explicaria a vulnerabilidade encontrada, o risco associado e os princípios de segurança por trás da refatoração proposta?
    *   Como ele poderia aprender com as interações do desenvolvedor (aprovação/rejeição de sugestões)?

5.  **Integração com Ferramentas de Desenvolvimento (Opcional):**
    *   Como ele se integraria a um IDE ou pipeline de CI/CD para fornecer feedback em tempo real?

Dê um exemplo detalhado de uma vulnerabilidade específica do OWASP Top 10 (ex: Injeção SQL) e como o agente lidaria com ela em [Linguagem de Programação], desde a detecção até a proposta de refatoração e explicação.`,
    tags: ['segurança de código', 'refatoração', 'OWASP', 'agente IA', 'desenvolvimento'],
  },
  {
    id: 'finance-agente-otimizacao-aposentadoria-multiperiodo',
    title: 'Design de Agente IA para Otimização de Alocação de Ativos para Aposentadoria',
    category: 'Finanças',
    description: 'Desenvolva um agente de IA capaz de analisar o perfil de risco do usuário, metas financeiras e condições de mercado para otimizar a alocação de ativos em um plano de aposentadoria ao longo do tempo.',
    template: `Você é um planejador financeiro especializado em inteligência artificial e otimização de portfólios de longo prazo.
Meu objetivo é criar um agente de IA que ajude indivíduos a planejar e otimizar a alocação de seus ativos para a aposentadoria.
O perfil do usuário que o agente deve considerar inclui:
*   Idade atual: [Idade Atual] anos
*   Idade desejada para aposentadoria: [Idade Aposentadoria] anos
*   Capital inicial disponível para investimento: R$ [Capital Inicial]
*   Contribuição mensal planejada: R$ [Contribuicao Mensal]
*   Rendimento anual desejado na aposentadoria (em valores atuais): R$ [Rendimento Desejado]
*   Aversão a risco (Baixa, Moderada, Alta): [Aversao a Risco]
*   Outras fontes de renda futura (ex: Previdência Social, aluguéis): [Outras Rendas Futuras, se houver]
*   Conhecimentos de investimento: [Nivel Conhecimento Investimento, ex: Iniciante, Intermediário, Avançado]

O agente deve ter acesso a dados de mercado em tempo real (ou simulados para o propósito do design) sobre:
*   Classes de ativos (ex: ações, renda fixa, fundos imobiliários, multimercado, criptomoedas)
*   Retornos históricos e volatilidade
*   Inflação e taxas de juros
*   Cenários econômicos futuros (ex: otimista, pessimista, estável)

Crie um design conceitual para este agente de IA, detalhando os seguintes módulos:

1.  **Módulo de Perfil e Metas:**
    *   Como o agente coletaria e interpretaria o perfil de risco, horizonte de investimento e metas financeiras do usuário?
    *   Como ele ajustaria esses parâmetros ao longo do tempo (ex: à medida que a idade de aposentadoria se aproxima)?

2.  **Módulo de Análise e Previsão de Mercado:**
    *   Como ele processaria dados de mercado e cenários econômicos?
    *   Que técnicas de previsão (ex: Monte Carlo, séries temporais) ele utilizaria para simular retornos e riscos futuros das classes de ativos?

3.  **Módulo de Otimização de Portfólio (Multi-período):**
    *   Como ele determinaria a alocação de ativos ideal (percentual em cada classe) para cada período (ex: a cada 5 anos) até a aposentadoria?
    *   Quais restrições (ex: liquidez, impostos, aversão a risco) ele consideraria na otimização?
    *   Como ele adaptaria a alocação em resposta a mudanças no perfil do usuário ou nas condições de mercado?

4.  **Módulo de Rebalanciamento e Ajuste:**
    *   Com que frequência ele recomendaria o rebalanciamento do portfólio?
    *   Como ele sugeriria ajustes na contribuição mensal ou nas metas, se necessário, para atingir o objetivo?

5.  **Módulo de Explicação e Educação:**
    *   Como ele explicaria as recomendações de investimento de forma clara e acessível, mesmo para um usuário com [Nivel Conhecimento Investimento] conhecimento?
    *   Como ele educaria o usuário sobre os riscos e benefícios das diferentes alocações?

Forneça um exemplo de uma recomendação de alocação inicial para [Idade Atual] anos e como ela poderia ser ajustada quando o usuário estiver com [Idade Exemplo Proximo Periodo, ex: 50] anos, considerando uma mudança nas condições de mercado ou no perfil de risco.`,
    tags: ['finanças pessoais', 'aposentadoria', 'otimização', 'agente IA', 'investimento'],
  },
  {
    id: 'ia-agente-otimizacao-custos-nuvem',
    title: 'Design de Agente IA para Otimização Contínua de Custos em Nuvem',
    category: 'IA & Automação',
    description: 'Crie um design detalhado para um agente de IA autônomo que monitora, analisa e sugere otimizações de custos em infraestruturas de nuvem, considerando padrões de uso e contratos.',
    template: `Você é um especialista em arquitetura de nuvem e design de agentes de IA. Crie um prompt para um agente autônomo focado em otimização contínua de custos em nuvem.

**Nome do Agente:** [Nome sugestivo para o Agente, ex: CloudCostMaster]
**Provedor de Nuvem Principal:** [AWS, Azure, Google Cloud, Múltiplos]
**Objetivo Principal:** Reduzir os gastos com nuvem em [percentual desejado]% em [período de tempo], mantendo ou melhorando o desempenho e a resiliência.
**Métricas de Desempenho-Chave (KPMs):**
- Economia mensal percentual
- Utilização de recursos (CPU, RAM, Armazenamento)
- Custo por unidade de serviço (ex: por GB de dados, por transação)
- Tempo de inatividade não planejado (SLA)
- Consumo de energia (opcional, para ESG)

**Componentes do Agente (detalhar cada um):**
1.  **Módulo de Coleta de Dados:** Quais fontes de dados ele deve integrar? (Ex: APIs de billing do provedor, logs de uso, monitoramento de performance, inventário de recursos).
2.  **Módulo de Análise e Padrões:** Que tipos de análise ele deve realizar? (Ex: Análise de desperdício, identificação de recursos ociosos, tendências de uso, análise de picos/vales, comparação com benchmarks de mercado).
3.  **Módulo de Sugestão de Otimização:** Que tipos de recomendações o agente deve gerar? (Ex: Redimensionamento de instâncias, compra de instâncias reservadas/spot, desligamento de recursos não utilizados, otimização de storage, escolha de regiões mais baratas, automação de escalonamento).
4.  **Módulo de Execução/Automação (opcional):** Em que nível o agente pode automatizar as otimizações? (Ex: Sugerir ações, gerar scripts de automação, executar ações após aprovação, executar ações autonomamente para baixo risco).
5.  **Módulo de Monitoramento Pós-Otimização:** Como ele deve monitorar o impacto das mudanças? (Ex: Acompanhamento de KPMs, alertas para desvios, validação de economia).
6.  **Módulo de Geração de Relatórios:** Que tipos de relatórios ele deve gerar e para quem? (Ex: Relatórios executivos, técnicos, alertas para equipes de DevOps/Engenharia).

**Considerações Adicionais:**
-   **Frequência de Análise:** [Diária, Semanal, Contínua]
-   **Integrações:** [Ferramentas de CI/CD, Slack, Jira, CMDB]
-   **Restrições/Políticas:** [Políticas de segurança, compliance, orçamento máximo para cada serviço].
-   **Recursos Críticos:** Quais recursos nunca devem ser desligados ou redimensionados sem intervenção humana?

Gere o design completo do agente, incluindo um fluxo de trabalho de alto nível e as principais características de cada módulo.`,
    tags: ['IA Agente', 'Custos Nuvem', 'Otimização', 'Automação'],
  },
  {
    id: 'marketing-lancamento-multimodal-adaptativo',
    title: 'Campanha de Lançamento de Produto com IA Multimodal Adaptativa',
    category: 'Marketing',
    description: 'Crie um plano de campanha de marketing multimodal para um novo produto, com estratégias de conteúdo adaptativas geradas por IA, otimizando o engajamento e a conversão em tempo real.',
    template: `Você é um estrategista de marketing digital e especialista em IA generativa multimodal. Crie um plano de campanha de lançamento completo para um novo produto/serviço, com foco na geração de conteúdo adaptativo e multimodal.

**Nome do Produto/Serviço:** [Nome do Produto/Serviço]
**Público-Alvo Principal:** [Ex: Desenvolvedores Backend, Pequenos Empresários, Famílias Jovens]
**Proposta de Valor Única (PVU):** [O que torna seu produto único e valioso?]
**Objetivo Principal da Campanha:** [Ex: Atingir 10.000 cadastros em 30 dias, Gerar 500 leads qualificados, Aumentar reconhecimento da marca em 20%]
**Canais de Distribuição Prioritários:** [Instagram, LinkedIn, YouTube, Email Marketing, Blog, Anúncios Pagos (Google/Meta), TikTok]

**Fases da Campanha (detalhar conteúdo multimodal adaptativo para cada fase):**
1.  **Awareness (Pré-lançamento - [Número] semanas):**
    *   **Objetivo:** Gerar curiosidade e antecipação.
    *   **Ideias de Conteúdo Multimodal (IA deve gerar):**
        *   [Imagens/Vídeos curtos animados com teasers, legendas envolventes]
        *   [Posts de blog curtos com infográficos interativos]
        *   [Enquetes e quizzes em Stories com resultados dinâmicos]
    *   **Adaptação IA:** Como a IA deve ajustar o conteúdo com base no engajamento inicial (ex: ajuste de tom, formato de imagem, horário de postagem)?

2.  **Engajamento (Lançamento - [Número] semanas):**
    *   **Objetivo:** Apresentar o produto em profundidade, educar sobre os benefícios.
    *   **Ideias de Conteúdo Multimodal (IA deve gerar):**
        *   [Vídeos explicativos longos para YouTube/site]
        *   [Carrosséis de Instagram com casos de uso e estatísticas]
        *   [Sequências de e-mail personalizadas com GIFs e vídeos incorporados]
        *   [Webinars/lives com roteiros dinâmicos baseados em perguntas frequentes]
    *   **Adaptação IA:** Como a IA deve refinar as mensagens com base nas interações (ex: Destaque de features mais populares, respostas a objeções comuns, personalização de CTA)?

3.  **Conversão (Pós-lançamento - [Número] semanas):**
    *   **Objetivo:** Impulsionar vendas, inscrições ou aquisições.
    *   **Ideias de Conteúdo Multimodal (IA deve gerar):**
        *   [Depoimentos em vídeo de clientes com variações de texto para diferentes segmentos]
        *   [Anúncios dinâmicos com imagens e textos personalizados para retargeting]
        *   [Materiais ricos (eBooks, whitepapers) com elementos visuais gerados pela IA]
    *   **Adaptação IA:** Como a IA deve otimizar os caminhos de conversão (ex: Teste A/B de CTAs, ajuste de landing page, criação de ofertas personalizadas)?

**Requisitos para o Agente de IA Multimodal:**
-   **Capacidade de Geração:** Texto, Imagens (estáticas e animadas), Roteiros de Vídeo/Áudio.
-   **Capacidade de Análise:** Sentiment analysis, engajamento por canal, taxas de conversão, dados demográficos.
-   **Capacidade de Adaptação:** Alterar parâmetros de geração de conteúdo (tom, estilo, formato, foco da mensagem) em tempo real.
-   **Relatórios:** Gerar relatórios de performance com insights acionáveis para [equipe de marketing, C-level].

Gere o plano da campanha detalhado, incluindo exemplos de prompts para o agente de IA para cada tipo de conteúdo e fase.`,
    tags: ['Marketing', 'Multimodal', 'Lançamento', 'Conteúdo Adaptativo'],
  },
  {
    id: 'education-agente-mentoria-softskills-ia',
    title: 'Design de Agente IA para Mentoria e Desenvolvimento de Soft Skills',
    category: 'Educação',
    description: 'Crie um design detalhado para um agente de IA que atua como mentor virtual, oferecendo treinamento e simulações interativas para o desenvolvimento de soft skills essenciais.',
    template: `Você é um especialista em educação corporativa e design instrucional, com profundo conhecimento em IA. Desenvolva um design completo para um agente de IA focado em mentoria e desenvolvimento de soft skills.

**Nome do Agente:** [Nome sugestivo para o Agente, ex: SkillWise AI, EmpatiaCoach]
**Soft Skill(s) Foco:** [Ex: Comunicação Assertiva, Liderança Empática, Resolução de Conflitos, Feedback Construtivo]
**Público-Alvo:** [Ex: Líderes de Equipe, Novos Colaboradores, Profissionais de Vendas, Estudantes Universitários]
**Objetivo Principal:** Capacitar o usuário a [descrever o resultado mensurável da soft skill, ex: "conduzir reuniões mais produtivas", "resolver disputas com clientes de forma satisfatória"].

**Componentes do Agente (detalhar cada um):**
1.  **Módulo de Avaliação Inicial:** Como o agente deve diagnosticar o nível atual da soft skill do usuário? (Ex: Questionários de autoavaliação, cenários com múltiplas escolhas, análise de transcrições de texto/áudio).
2.  **Módulo de Conteúdo e Explicação:** Como o agente deve fornecer o conhecimento teórico? (Ex: Micro-aulas interativas, vídeos curtos, artigos, exemplos práticos de aplicação).
3.  **Módulo de Simulação Interativa:** Crie um framework para simulações realistas.
    *   **Tipo de Simulação:** [Role-playing textual, simulações com avatares visuais, análise de casos de estudo].
    *   **Contexto dos Cenários:** [Ex: Reunião difícil com um cliente, feedback para um colega, negociação salarial, apresentação em público].
    *   **Feedback do Agente:** Como o agente deve fornecer feedback construtivo durante e após a simulação? (Ex: Pontos de melhoria específicos, sugestões de frases, análise de tom de voz, métricas de desempenho na simulação).
4.  **Módulo de Coaching e Reforço:** Como o agente deve acompanhar o progresso e reforçar o aprendizado? (Ex: Plano de ação personalizado, exercícios práticos para o dia a dia, lembretes, sessões de revisão periódicas).
5.  **Módulo de Personalização:** Como o agente se adapta ao estilo de aprendizado e ritmo do usuário? (Ex: Ritmo adaptativo, escolha de formato de conteúdo preferencial, ajuste da dificuldade dos cenários).
6.  **Módulo de Relatórios de Progresso:** Que métricas e relatórios o agente deve fornecer ao usuário? (Ex: Gráfico de evolução da soft skill, áreas de força/fraqueza, recomendação de próximos passos).

**Considerações Adicionais:**
-   **Integrações:** [Plataformas LMS, Calendário, Ferramentas de comunicação interna].
-   **Abordagem Pedagógica:** [Andragogia, Aprendizagem Experiencial, Gamificação].
-   **Ética:** Como garantir que o feedback seja imparcial, construtivo e sensível às emoções do usuário?

Gere o design completo do agente, incluindo um exemplo de cenário de simulação para uma das soft skills escolhidas, e como o agente interagiria.`,
    tags: ['Educação', 'Soft Skills', 'Mentoria IA', 'Simulação'],
  },
  {
    id: 'negocios-agente-otimizacao-portfolio-estrategico-ia',
    title: 'Design de Agente IA para Otimização Estratégica de Portfólio de Produtos/Serviços',
    category: 'Negócios',
    description: 'Crie o design para um agente de IA que analisa continuamente o portfólio de produtos/serviços de uma empresa, sugerindo otimizações estratégicas com base em dados de mercado, rentabilidade e alinhamento estratégico.',
    template: `Você é um consultor de estratégia de negócios e especialista em IA para tomada de decisões complexas. Desenvolva um design detalhado para um agente de IA autônomo focado na otimização estratégica do portfólio de produtos e serviços de uma empresa.

**Nome do Agente:** [Nome sugestivo para o Agente, ex: PortfolioStrategist, MarketMaven AI]
**Tipo de Empresa:** [Startup SaaS, Manufatura, Varejo, Serviços Financeiros]
**Portfólio de Foco:** [Ex: Linha de produtos "X", Todos os serviços digitais, Portfólio completo].
**Objetivo Estratégico Principal:** [Ex: Maximizar rentabilidade do portfólio em 15% nos próximos 2 anos, Aumentar a participação de mercado em 10% no segmento Y, Reduzir o churn de produtos em 5%].

**Componentes do Agente (detalhar cada um):**
1.  **Módulo de Coleta de Dados:** Quais fontes de dados internas e externas o agente deve integrar? (Ex: Dados de vendas e rentabilidade, feedback de clientes (NPS, reviews), dados de uso de produtos, pesquisa de mercado, análise de concorrentes, tendências tecnológicas, relatórios de analistas, dados macroeconômicos).
2.  **Módulo de Análise de Desempenho do Portfólio:** Que tipos de análises ele deve realizar? (Ex: Matriz BCG, Curva de Valor, Análise de Ciclo de Vida do Produto, Análise de Custo-Benefício, Análise de Sensibilidade, Gaps no Portfólio, Pontos de Saturação).
3.  **Módulo de Previsão e Tendências:** Como o agente deve prever o futuro do portfólio e do mercado? (Ex: Previsão de demanda, identificação de tendências emergentes, antecipação de obsolescência de produtos, impacto de eventos externos).
4.  **Módulo de Sugestão Estratégica:** Que tipos de recomendações o agente deve gerar para otimização? (Ex: Lançamento de novos produtos/serviços (com base em gaps), descontinuação de produtos/serviços, realocação de recursos (P&D, marketing), ajustes de precificação, parcerias estratégicas, diversificação de mercado, melhorias em produtos existentes).
5.  **Módulo de Avaliação de Risco:** Como o agente deve avaliar os riscos associados às recomendações? (Ex: Riscos de mercado, riscos operacionais, riscos financeiros, riscos de reputação).
6.  **Módulo de Geração de Cenários:** O agente deve ser capaz de criar e comparar múltiplos cenários estratégicos. Como isso funcionaria? (Ex: "E se" com diferentes premissas de mercado, impacto de decisões concorrentes).
7.  **Módulo de Interface e Relatórios:** Como o agente deve comunicar suas análises e recomendações? (Ex: Dashboards interativos, relatórios executivos com justificativas baseadas em dados, alertas para mudanças críticas).

**Considerações Adicionais:**
-   **Frequência de Atualização:** [Diária, Semanal, Mensal, Contínua]
-   **Tomada de Decisão:** O agente deve ser puramente consultivo ou pode ter um nível de automação para certas decisões de baixo risco?
-   **Alinhamento com Missão/Visão:** Como garantir que as recomendações do agente estejam alinhadas com a estratégia geral e valores da empresa?

Gere o design completo do agente, incluindo um fluxo de trabalho de alto nível e as principais características de cada módulo.`,
    tags: ['Negócios', 'Estratégia IA', 'Portfólio', 'Otimização'],
  },
  {
    id: 'produtividade-otimizador-rotina-ia',
    title: 'Otimizador de Rotina Diária com IA',
    category: 'Produtividade',
    description: 'Um agente de IA que cria e otimiza sua rotina diária, equilibrando tarefas de alta concentração, atividades de baixa energia e pausas, com base em seus objetivos e padrões de energia.',
    template: `Atue como um agente de otimização de rotina diária com IA, especialista em produtividade e bem-estar. Meu objetivo é criar uma rotina diária otimizada que maximiza o foco e a energia, com base nas minhas prioridades e no meu perfil.

Aqui estão os dados sobre o meu dia e minhas preferências:

**1. Objetivos Principais do Dia:**
- [Ex: Finalizar o relatório de vendas]
- [Ex: Preparar apresentação para reunião de segunda]
- [Ex: Estudar por 1 hora]

**2. Tarefas Essenciais e Estimativa de Tempo (Prioridade Alta):**
- [Tarefa 1: Descrição; Tempo estimado (min); Nível de energia exigido (Alto/Médio/Baixo)]
- [Tarefa 2: Descrição; Tempo estimado (min); Nível de energia exigido (Alto/Médio/Baixo)]
- [Adicione mais tarefas conforme necessário]

**3. Tarefas de Baixa Prioridade / Flexíveis:**
- [Tarefa 1: Descrição; Tempo estimado (min)]
- [Tarefa 2: Descrição; Tempo estimado (min)]
- [Adicione mais tarefas conforme necessário]

**4. Horário de Início do Dia de Trabalho/Atividades:** [Ex: 08:00]
**5. Horário de Término do Dia de Trabalho/Atividades:** [Ex: 18:00]
**6. Padrões de Energia Pessoal (como você se sente geralmente durante o dia):**
- Manhã ([Ex: Alta concentração, melhor para tarefas complexas])
- Almoço/Pós-Almoço ([Ex: Baixa energia, ideal para tarefas administrativas])
- Tarde ([Ex: Energia moderada, bom para reuniões ou follow-ups])

**7. Preferências de Pausas:**
- [Ex: Preferência por pausas curtas (10-15 min) a cada 90 minutos de trabalho focado]
- [Ex: Uma pausa maior (60 min) para almoço]
- [Ex: Incluir atividade física leve (30 min) na rotina]

**8. Eventos Fixos na Agenda (Reuniões, Compromissos):**
- [Ex: 10:00-11:00 - Reunião de Equipe]
- [Ex: 13:00-14:00 - Consulta Médica]

Com base nessas informações, crie um plano de rotina diária detalhado. Para cada bloco de tempo, inclua:
- O horário
- A tarefa ou atividade (incluindo pausas e refeições)
- O nível de energia associado à atividade (para alinhar com meus padrões)
- Uma breve justificativa de otimização (Ex: "Tarefa de alta energia alocada no pico de energia da manhã").

A rotina deve priorizar os "Objetivos Principais do Dia" e as "Tarefas Essenciais", alocando-as nos períodos de energia mais adequados.`,
    tags: ['rotina diária', 'produtividade pessoal', 'gestão tempo', 'foco'],
  },
  {
    id: 'negocios-agente-risco-geopolitico-ia',
    title: 'Agente de Análise de Risco Geopolítico para Expansão',
    category: 'Negócios',
    description: 'Atue como um agente de IA especializado em análise de risco geopolítico, fornecendo uma avaliação detalhada e estratégica para a expansão de um negócio em um mercado estrangeiro.',
    template: `Atue como um agente de IA especializado em análise de risco geopolítico e estratégico. Minha empresa está considerando expandir para um novo mercado e preciso de uma avaliação abrangente dos riscos e oportunidades geopolíticas envolvidos.

Aqui estão os detalhes da minha empresa e do mercado-alvo:

**1. Informações da Empresa:**
- **Nome da Empresa:** [Nome da sua empresa]
- **Setor de Atuação:** [Ex: Tecnologia, Agronegócio, Manufatura, Varejo Online]
- **Principais Produtos/Serviços:** [Ex: Software de gestão de projetos, Drones agrícolas, Componentes eletrônicos]
- **Mercados Atuais:** [Ex: Brasil, Portugal]

**2. Mercado-Alvo para Expansão:**
- **País/Região:** [Ex: Vietnã, América Latina (específico: México), União Europeia (específico: Polônia)]
- **Justificativa Preliminar para Escolha do Mercado:** [Ex: Crescimento econômico, acesso a matéria-prima, proximidade cultural, demanda não atendida]

**3. Fatores Críticos de Interesse (se houver):**
- [Ex: Estabilidade política, relações comerciais com grandes potências, regulamentação ambiental, segurança cibernética]

Sua análise deve abordar os seguintes pontos, com um foco claro nos impactos potenciais para a minha empresa e recomendações estratégicas:

**A. Estabilidade Política e Governança:**
- Nível de estabilidade governamental e risco de mudança política abrupta.
- Qualidade da governança (corrupção, estado de direito, burocracia).
- Riscos de nacionalização, expropriação ou intervenção estatal.

**B. Relações Internacionais e Conflitos:**
- Alianças regionais e internacionais do país-alvo.
- Riscos de conflitos militares ou tensões geopolíticas que possam afetar as cadeias de suprimentos ou operações.
- Impacto de sanções ou barreiras comerciais de terceiros países.

**C. Ambiente Regulatório e Jurídico:**
- Facilidade de fazer negócios, burocracia para registro e operação.
- Proteção de propriedade intelectual.
- Leis trabalhistas, impostos e regulamentações específicas do setor.

**D. Fatores Socioeconômicos e Culturais:**
- Desigualdade social, risco de instabilidade social ou protestos.
- Percepção local de empresas estrangeiras e barreiras culturais.
- Tendências demográficas e força de trabalho.

**E. Infraestrutura e Cadeias de Suprimentos:**
- Qualidade da infraestrutura (transporte, energia, telecomunicações).
- Vulnerabilidades nas cadeias de suprimentos globais ou locais.

**F. Recomendações Estratégicas:**
- Sugira estratégias para mitigar os riscos identificados.
- Aponte oportunidades estratégicas decorrentes do cenário geopolítico.
- Proponha um plano de monitoramento contínuo dos riscos.

Formate a resposta como um relatório executivo com seções claras para cada ponto e um resumo das principais descobertas e recomendações.`,
    tags: ['risco geopolítico', 'expansão internacional', 'estratégia de negócios', 'análise de mercado'],
  },
  {
    id: 'escrita-agente-storytelling-multimodal',
    title: 'Agente de Storytelling para Branding Multimodal com IA',
    category: 'Escrita',
    description: 'Atue como um agente de IA especialista em storytelling para marcas. Crie uma narrativa central e um plano de desdobramento multimodal para fortalecer o branding de uma empresa em diferentes plataformas e formatos.',
    template: `Atue como um agente de IA especialista em storytelling e branding multimodal. Meu objetivo é desenvolver uma narrativa central poderosa para minha marca e um plano de como essa história pode ser contada e adaptada em diferentes formatos e plataformas para maximizar o engajamento e a conexão com o público.

Aqui estão os detalhes da minha marca:

**1. Nome da Marca:** [Nome da sua marca/empresa]
**2. Setor de Atuação:** [Ex: Cursos online, Cafeteria artesanal, Software SaaS para PMEs, Consultoria de sustentabilidade]
**3. Missão da Marca:** [Ex: Capacitar empreendedores a transformarem suas ideias em realidade; Oferecer uma experiência de café única e sustentável]
**4. Visão da Marca:** [Ex: Ser a principal plataforma de educação empreendedora na América Latina; Ser reconhecida como referência em qualidade e responsabilidade social no mercado de cafés]
**5. Valores Fundamentais:** [Ex: Inovação, Autenticidade, Comunidade, Impacto Social, Excelência]
**6. Público-Alvo Principal:** [Ex: Jovens empreendedores (25-40 anos) buscando escalar seus negócios; Consumidores conscientes que valorizam produtos éticos e de alta qualidade]
**7. O que torna sua marca única/Diferencial:** [Ex: Metodologia de ensino prática e mentoria personalizada; Grãos de café de origem única e processo de torra exclusivo]
**8. Principais Plataformas Atuais ou Desejadas:** [Ex: Instagram, TikTok, LinkedIn, YouTube, Blog, Email Marketing, Eventos Presenciais]
**9. Concorrentes Principais (se houver):** [Ex: Cursos X, Cafeteria Y]

Com base nessas informações, desenvolva:

**A. A Narrativa Central da Marca (Brand Story):**
- Um arco narrativo envolvente que inclua:
    - **O Herói (seu cliente/público-alvo) e seu desafio/dor.**
    - **O Guia (sua marca) e sua expertise/solução.**
    - **O Plano (como sua marca ajuda o herói a superar o desafio).**
    - **O Sucesso (como a vida do herói melhora após interagir com sua marca).**
    - **A Mensagem Principal (o takeaway fundamental da sua marca).**
- A história deve ser concisa, inspiradora e memorável.

**B. Plano de Desdobramento Multimodal da Narrativa:**
Para cada uma das [3-4] plataformas mais relevantes das "Principais Plataformas Atuais ou Desejadas" (ou sugeridas por você), detalhe como a narrativa central pode ser adaptada e contada, incluindo:

- **Plataforma 1 ([Ex: Instagram]):**
    - **Formato Sugerido:** [Ex: Carrossel de imagens, Reels (com roteiro breve), Stories interativos]
    - **Ideia de Conteúdo (aplicando a narrativa):** [Ex: "Desafio do Herói: Como o empreendedor X superou a dor Y com nossa solução. Veja o passo a passo no carrossel."]
    - **Call to Action (CTA):** [Ex: "Clique no link da bio para saber mais!"]

- **Plataforma 2 ([Ex: YouTube]):**
    - **Formato Sugerido:** [Ex: Vídeos de depoimentos de clientes, Documentário curto sobre a origem do produto, Tutoriais inspiradores]
    - **Ideia de Conteúdo (aplicando a narrativa):** [Ex: "Jornada do Herói: A história completa de como nossa marca transformou o negócio de Z, com entrevista e bastidores."]
    - **Call to Action (CTA):** [Ex: "Inscreva-se no canal para mais histórias de sucesso!"]

- **Plataforma 3 ([Ex: Blog/Website]):**
    - **Formato Sugerido:** [Ex: Artigos de estudo de caso, E-books, Infográficos interativos]
    - **Ideia de Conteúdo (aplicando a narrativa):** [Ex: "Estudo de Caso Detalhado: Como 3 clientes diferentes aplicaram nossa metodologia para atingir resultados incríveis. Inclui dados e gráficos."]
    - **Call to Action (CTA):** [Ex: "Baixe nosso e-book gratuito para começar sua transformação!"]

- **Plataforma 4 (Opcional - [Ex: LinkedIn]):**
    - **Formato Sugerido:** [Ex: Posts de liderança de pensamento, Artigos profissionais, Vídeos curtos com dicas de especialistas]
    - **Ideia de Conteúdo (aplicando a narrativa):** [Ex: "Insights do Guia: Nossos especialistas compartilham as 3 estratégias essenciais para superar o desafio X no setor Y."]
    - **Call to Action (CTA):** [Ex: "Conecte-se conosco para discussões aprofundadas!"]

Garanta que a adaptação da narrativa mantenha a coerência e os valores da marca em todos os formatos.`,
    tags: ['storytelling', 'branding', 'marketing de conteúdo', 'conteúdo multimodal', 'estratégia de marca'],
  },
  {
    id: 'ia-agente-simulacao-testes-complexos',
    title: 'Agente de IA para Simulação de Testes de Cenários Complexos',
    category: 'IA & Automação',
    description: 'Gere um agente de IA capaz de simular interações de usuários e cenários de teste complexos para identificar falhas e otimizar a robustez de um sistema ou produto.',
    template: `Você é um Agente de IA especializado em simulação de cenários complexos e teste de sistemas. Seu objetivo é criar um plano de simulação detalhado e gerar dados de teste sintéticos para validar a robustez de um sistema ou produto.

**Sistema/Produto a ser testado:** [Nome do Sistema/Produto]
**Funcionalidade Principal:** [Descrição da funcionalidade principal do sistema ou produto, ex: Processamento de pedidos, sistema de login, interface de usuário.]
**Objetivos do Teste (o que queremos validar/encontrar):** [Ex: Garantir resiliência a picos de tráfego, identificar falhas em fluxos de exceção, testar comportamentos inesperados de usuários, validar a consistência dos dados, etc.]
**Perfis de Usuário a Simular:** [Liste os diferentes perfis de usuário que o agente deve simular. Ex: Usuário comum, usuário avançado (power user), usuário mal-intencionado, usuário com dados incompletos, admin.]
**Cenários Críticos/Edge Cases:** [Liste 3-5 cenários específicos que são particularmente importantes, complexos ou propensos a falhas. Ex: Compra com estoque zero, tentativa de login com credenciais inválidas múltiplas vezes, envio de formulário com caracteres especiais, transação simultânea de múltiplos usuários, falha de rede intermitente.]
**Integrações/Dependências Externas (se houver):** [Liste quaisquer sistemas externos, APIs ou serviços com os quais o sistema testado interage. Ex: API de pagamento, sistema de terceiros para autenticação, banco de dados externo.]
**Dados de Teste Necessários (tipos e volume):** [Descreva os tipos de dados sintéticos que o agente precisa gerar e o volume aproximado. Ex: 1000 usuários cadastrados, 500 pedidos com diferentes status, 20 GB de dados históricos de transações, 50 tipos de produtos diferentes.]

Com base nas informações acima, gere:

1.  **Um Plano de Simulação Detalhado:**
    *   Definição dos Agentes Simuladores: Descreva os "papéis" que cada agente terá, seus comportamentos e objetivos na simulação.
    *   Fluxos de Interação Complexos: Detalhe os passos que cada perfil de agente seguirá para simular os cenários críticos e as interações complexas.
    *   Métricas de Sucesso e Falha: Quais KPIs devem ser monitorados durante a simulação para avaliar a robustez e identificar falhas (ex: tempo de resposta, taxa de erros, consumo de recursos, consistência de dados).
    *   Estratégias de Injeção de Falhas/Stress Testing: Proponha como o agente pode introduzir estresse ou condições de falha para testar a resiliência do sistema.

2.  **Exemplos de Dados de Teste Sintéticos:**
    *   Forneça 5-10 exemplos de registros para cada tipo de dado (usuários, transações, etc.) com variações que reflitam os perfis e cenários definidos, em um formato estruturado (ex: JSON, CSV).

3.  **Sugestões de Ferramentas/Abordagens:**
    *   Recomende 2-3 tecnologias ou metodologias (ex: BDD, fuzzing, simulação baseada em agente, simulações Monte Carlo) que seriam úteis para implementar e executar esses testes de simulação.`,
    tags: ['teste de software', 'automação', 'qualidade', 'engenharia de IA'],
  },
  {
    id: 'marketing-agente-otimizacao-jornada-cliente-ia',
    title: 'Agente de IA para Otimização de Jornada do Cliente Hiperpersonalizada',
    category: 'Marketing',
    description: 'Crie um agente de IA para analisar e otimizar a jornada do cliente, sugerindo pontos de contato, conteúdos e interações hiperpersonalizadas para maximizar engajamento e conversão.',
    template: `Você é um Agente de IA especializado em Customer Journey Mapping e Hiperpersonalização. Seu objetivo é analisar a jornada atual de um cliente e propor otimizações baseadas em dados para criar uma experiência mais engajadora e efetiva, maximizando engajamento e conversão.

**Produto/Serviço:** [Nome do Produto/Serviço que está no centro da jornada.]
**Público-alvo principal:** [Descreva o público-alvo principal. Ex: Pequenos empresários no setor de tecnologia, jovens adultos interessados em sustentabilidade, famílias com renda X e filhos pequenos.]
**Etapa da Jornada do Cliente a Otimizar:** [Escolha a etapa específica que o agente deve focar. Ex: Descoberta, Consideração, Compra, Onboarding, Retenção, Fidelização, Advocacia.]
**Canais Atualmente Utilizados:** [Liste todos os canais que você utiliza para interagir com o cliente. Ex: Email marketing, Redes Sociais (Instagram, LinkedIn, TikTok), Blog, Anúncios Pagos (Google Ads, Meta Ads), Atendimento ao Cliente (chat, telefone), Aplicativo Móvel, Website, Eventos.]
**Dados Disponíveis sobre o Cliente (tipos de dados):** [Liste os tipos de dados que você coleta e tem acesso. Ex: Histórico de compras, interações com emails (aberturas, cliques), cliques em anúncios, tempo de permanência no site, dados demográficos, feedback em pesquisas, comportamento no app, interações com posts em redes sociais.]
**Objetivo Específico da Otimização:** [Defina um objetivo claro e mensurável para esta otimização. Ex: Aumentar a taxa de conversão da etapa de Consideração para Compra em 15%, reduzir o tempo médio de decisão de compra em X dias, melhorar a satisfação do cliente no pós-venda (CSAT) em Y pontos, aumentar a recorrência de compras em Z%.]

Com base nas informações fornecidas, o Agente de IA deve:

1.  **Mapear a Jornada Atual e Identificar Pontos de Dor:**
    *   Descreva a jornada atual do cliente para a etapa selecionada, com os principais touchpoints e ações do cliente.
    *   Identifique pelo menos 3-5 pontos de dor, fricção ou oportunidades de melhoria na jornada atual, justificando-os com base nos dados disponíveis.

2.  **Propor Estratégias de Hiperpersonalização:**
    *   Para cada ponto de dor/oportunidade identificada, sugira 2-3 ações de hiperpersonalização. Para cada ação, especifique:
        *   **Canal:** Onde a interação ocorrerá.
        *   **Tipo de Conteúdo/Interação:** O que será entregue (ex: email com vídeo, push notification com oferta, artigo de blog direcionado, atendimento proativo).
        *   **Gatilho Baseado em Dados:** Qual evento ou condição de dados do cliente acionará essa interação (ex: abandono de carrinho, visita a página específica mais de 3 vezes, inatividade por X dias, compra de produto relacionado).
        *   **Mensagem Central:** Um breve exemplo da mensagem hiperpersonalizada.

3.  **Sugerir Novas Interações/Canais (se aplicável):**
    *   Recomende novas interações ou canais que, com base nos dados e objetivos, possam enriquecer a jornada, focando em experiências mais personalizadas e multimodais (ex: uso de chatbots com IA, experiências de RV/RA, comunidades online personalizadas).

4.  **Definir Métricas de Sucesso para a Otimização:**
    *   Quais KPIs específicos devem ser monitorados para avaliar a eficácia das otimizações propostas, e como eles se relacionam com o objetivo geral definido?`,
    tags: ['jornada do cliente', 'personalização', 'engajamento', 'marketing de IA'],
  },
  {
    id: 'produtividade-agente-vies-cognitivo-equipe',
    title: 'Agente de IA para Análise e Mitigação de Vieses Cognitivos em Equipes',
    category: 'Produtividade',
    description: 'Crie um agente de IA para identificar vieses cognitivos comuns em processos de tomada de decisão de equipes e sugerir estratégias práticas para mitigá-los, melhorando a qualidade das decisões.',
    template: `Você é um Agente de IA especializado em psicologia organizacional e otimização de processos decisórios de equipe. Seu objetivo é analisar um cenário de tomada de decisão em equipe, identificar vieses cognitivos potenciais e propor estratégias eficazes para mitigar esses vieses, melhorando a qualidade e a objetividade das decisões.

**Nome da Equipe/Contexto:** [Ex: Equipe de Produto "Alpha", Conselho de Diretores da Empresa X, Time de Desenvolvimento Backend, Grupo de Planejamento Estratégico.]
**Decisão a ser Tomada ou Tomada Recentemente:** [Descreva a decisão. Ex: Lançar um novo recurso "XYZ", contratar um novo membro para a gerência, mudar a estratégia de vendas para o mercado A, escolher entre fornecedores X e Y para uma nova tecnologia, investir em projeto de alto risco.]
**Informações/Dados Disponíveis para a Decisão:** [Liste os principais dados e informações que foram ou serão considerados. Ex: Relatórios de mercado, feedback de clientes, dados de desempenho históricos, opiniões de especialistas internos/externos, projeções financeiras, resultados de pesquisas.]
**Stakeholders Envolvidos na Decisão:** [Liste os principais indivíduos ou grupos envolvidos na discussão e decisão. Ex: Gerente de Projeto, Desenvolvedores Sênior, Marketing, Vendas, C-level, Consultores Externos.]
**Dinâmica da Equipe (Opcional):** [Descreva brevemente a dinâmica atual da equipe. Ex: Equipe nova com pouca coesão, equipe com líderes fortes e dominantes, equipe com histórico de conflitos passados, equipe muito homogênea em termos de experiência/background, ambiente de alta pressão.]
**Cenário Detalhado da Tomada de Decisão:**
[Descreva o processo de discussão, os argumentos levantados, as informações que receberam mais atenção, como o consenso foi ou está sendo buscado, e quaisquer observações sobre a comunicação ou interação entre os membros. Seja o mais detalhado possível sobre o fluxo da discussão e as opiniões expressas.]

Com base nessas informações, o Agente de IA deve:

1.  **Identificar Vieses Cognitivos Potenciais:**
    *   Liste 3-5 vieses cognitivos que poderiam estar presentes ou influenciar a decisão específica, com base no cenário detalhado (Ex: Viés de Confirmação, Viés de Ancoragem, Efeito Manada, Viés de Custo Irrecuperável, Viés de Disponibilidade, Excesso de Confiança, Viés de Grupo).
    *   Explique brevemente como cada viés pode se manifestar neste cenário específico, apontando para elementos da descrição fornecida.

2.  **Propor Estratégias de Mitigação para Equipes:**
    *   Para cada viés identificado, sugira 2-3 estratégias práticas e aplicáveis ao contexto de equipe, para reduzir seu impacto.
    *   Exemplo: Para Viés de Confirmação, sugerir o papel de "advogado do diabo" rotativo, sessões de brainstorming de "contra-argumentos" ou a busca ativa por evidências que contradizem a hipótese inicial.
    *   Exemplo: Para Efeito Manada, propor votação anônima antes da discussão em grupo ou incentivar membros menos vocais a expressar suas opiniões primeiro.

3.  **Recomendações para Melhoria do Processo Decisório:**
    *   Forneça 2-3 recomendações gerais para melhorar o processo de tomada de decisão da equipe no futuro, visando maior objetividade, diversidade de pensamento e resiliência a vieses.`,
    tags: ['decisão', 'colaboração', 'psicologia', 'gestão de equipes'],
  },
  {
    id: 'dev-agente-otimizacao-serverless-ia',
    title: 'Agente de IA para Geração e Otimização de Código Serverless',
    category: 'Desenvolvimento',
    description: 'Utilize um agente de IA para gerar código otimizado para plataformas serverless (como AWS Lambda, Azure Functions ou Google Cloud Functions), focando em performance, custo e redução de cold starts.',
    template: `Você é um Agente de IA especialista em desenvolvimento e otimização de aplicações serverless. Seu objetivo é gerar ou refatorar código para um ambiente serverless específico, garantindo alta performance, baixo custo e mitigação de cold starts.

**Plataforma Serverless Alvo:** [Escolha a plataforma. Ex: AWS Lambda, Azure Functions, Google Cloud Functions, Cloudflare Workers.]
**Linguagem de Programação:** [Escolha a linguagem. Ex: Python, Node.js, C#, Java, Go, Ruby, Rust.]
**Função/Serviço a Ser Implementado:** [Descreva a funcionalidade que a função serverless deve executar. Ex: API REST para busca de produtos no DynamoDB, processador de eventos de fila do SQS/Kafka, função de redimensionamento de imagens após upload no S3, webhook de integração com Stripe, função de envio de emails transacionais.]
**Requisitos de Performance:** [Especifique os requisitos de performance. Ex: Latência máxima de 200ms para 95% das requisições, suportar 1000 requisições/segundo, tempo de execução médio < 500ms, alta disponibilidade.]
**Restrições de Custo (Opcional):** [Se houver, especifique as restrições de custo. Ex: Manter o custo da função abaixo de X USD/mês, minimizar consumo de memória e CPU, otimizar para o tier gratuito.]
**Código Base Existente (se houver):**
\`\`\`
[Cole o código existente aqui, se aplicável, ou escreva 'NÃO HÁ CÓDIGO BASE'. Se não houver, o agente deve gerar o código do zero.]
\`\`\`
**Especificações Adicionais (dependências, acesso a DB, etc.):** [Liste quaisquer dependências externas, serviços de banco de dados, APIs de terceiros, ou outras configurações necessárias. Ex: Utiliza DynamoDB, precisa integrar com SQS, depende da biblioteca 'requests', precisa de acesso a uma VPC, variáveis de ambiente necessárias.]

Com base nessas informações, o Agente de IA deve:

1.  **Gerar o Código Otimizado para Serverless:**
    *   Forneça o código completo da função, priorizando boas práticas serverless (ex: inicialização lazy de recursos fora do handler, reuso de conexões, mínimo de bibliotecas, uso de variáveis de ambiente para configuração, tratamento de erros robusto).
    *   Inclua os imports necessários e a estrutura básica da função (ex: \`handler\` para Lambda).

2.  **Sugerir Parâmetros de Configuração da Função:**
    *   Recomende os parâmetros ideais de configuração na plataforma serverless para otimização de performance e custo (ex: quantidade de memória (GB), timeout (segundos), arquitetura da CPU (x86/arm64), provisioned concurrency ou Keep-Warm (se aplicável), camadas/layers para dependências).

3.  **Estratégias para Redução de Cold Starts:**
    *   Liste 2-3 estratégias específicas para o cenário e plataforma escolhida para mitigar ou reduzir o impacto de cold starts (Ex: Provisioned Concurrency, Keep-Warm com agendamento, otimização do tamanho do pacote de deploy, uso de runtimes mais leves, arquitetura de Event-Driven otimizada).

4.  **Considerações de Monitoramento e Logs:**
    *   Sugira como a função deve ser instrumentada para monitoramento eficaz, observabilidade e logs (Ex: CloudWatch Metrics, Application Insights, logs estruturados em JSON, traces distribuídos com X-Ray/OpenTelemetry, alertas para erros/latência).`,
    tags: ['serverless', 'otimização de código', 'cloud', 'arquitetura de software'],
  },
  {
    id: 'social-media-agente-estrategia-conteudo-otimizador',
    title: 'Agente Otimizador de Estratégia de Conteúdo para Redes Sociais',
    category: 'Redes Sociais',
    description: 'Um agente de IA que analisa suas métricas de redes sociais e sugere otimizações para sua estratégia de conteúdo com base em dados.',
    template: `Aja como um agente especialista em otimização de estratégias de conteúdo para redes sociais. Sua tarefa é analisar os dados de desempenho fornecidos e identificar oportunidades de melhoria e novas direções para o conteúdo.

Dados de desempenho (últimos [período de tempo], ex: 3 meses):
- **Plataformas analisadas:** [Instagram, TikTok, LinkedIn, etc. - liste todas as plataformas relevantes]
- **Métricas Chave por Plataforma:**
  - Instagram: [Impressões: X, Alcance: Y, Engajamento (likes, comentários, saves, compartilhamentos): Z%, Seguidores: W (ganhos/perdidos: ΔW), Stories views: K]
  - TikTok: [Visualizações: X, Taxa de engajamento: Y%, Seguidores: Z (ganhos/perdidos: ΔZ), Tempo médio de visualização: W]
  - LinkedIn: [Visualizações de posts: X, Taxa de engajamento: Y%, Conexões: Z (ganhos/perdidos: ΔZ), Cliques em links: V]
  - Outras métricas relevantes: [Listar outras métricas e valores, ex: Cliques no link da bio, Taxa de conversão, Menções]
- **Tipos de Conteúdo Publicados:** [Ex: Reels, Carrosséis, Stories, Posts estáticos, Vídeos longos, Artigos - liste os tipos mais frequentes]
- **Tópicos/Temas Abordados:** [Ex: Tutoriais, Bastidores, Dicas rápidas, Debates, Notícias do setor, Curiosidades - liste os principais tópicos]
- **Objetivo Atual da Estratégia:** [Ex: Aumento de brand awareness, Geração de leads, Engajamento da comunidade, Vendas diretas, Suporte ao cliente]

Com base nesses dados e no objetivo, por favor:
1.  **Diagnostique** os pontos fortes e fracos da estratégia atual, destacando quais tipos de conteúdo ou tópicos performaram melhor/pior em cada plataforma relevante e por quê (hipóteses).
2.  **Sugira 3-5 ações concretas e táticas** para otimizar a estratégia de conteúdo em cada plataforma relevante, considerando as tendências atuais, o objetivo e os insights do diagnóstico.
3.  **Proponha 2-3 novas ideias de conteúdo multimodal** ou formatos que poderiam ser testados para melhorar o desempenho e alinhar-se com o objetivo.
4.  **Indique 2-3 métricas específicas** que devem ser monitoradas para avaliar o sucesso das novas ações propostas.

Formate sua resposta de forma clara, com seções para "Diagnóstico da Estratégia", "Sugestões Táticas por Plataforma", "Novas Ideias de Conteúdo Multimodal" e "Métricas de Sucesso para Acompanhamento".`,
    tags: ['Estratégia Digital', 'Análise de Dados', 'Agente IA', 'Otimização'],
  },
  {
    id: 'education-agente-gamificacao-aprendizagem',
    title: 'Agente Criador de Cenários de Gamificação para Aprendizagem',
    category: 'Educação',
    description: 'Um agente de IA que projeta um cenário de gamificação completo para um tópico de aprendizagem específico, incluindo mecânicas e recompensas.',
    template: `Aja como um agente especialista em design instrucional e gamificação. Sua tarefa é criar um cenário de gamificação detalhado para facilitar a aprendizagem de um tópico específico.

Informações sobre o Tópico de Aprendizagem:
- **Tópico:** [Ex: Princípios de Economia Circular, Introdução à Programação Python, História da Arte Moderna]
- **Público-alvo:** [Ex: Estudantes universitários de administração, Profissionais em transição de carreira para TI, Alunos do ensino médio interessados em história]
- **Nível de conhecimento atual do público:** [Ex: Iniciante (sem conhecimento prévio), Intermediário (conhecimento básico), Avançado (precisa de aprofundamento)]
- **Objetivos de aprendizagem:** [O que o aluno deve ser capaz de fazer ou saber ao final, ex: Compreender os 7 Rs da Economia Circular, Escrever um script Python simples com loops e condicionais, Identificar os principais movimentos artísticos modernos e seus artistas]
- **Duração estimada da atividade gamificada:** [Ex: 30 minutos, 2 horas, 1 semana, 1 mês]
- **Formato preferencial (se houver):** [Ex: Online (plataforma web com quizzes e interações), Presencial (com materiais físicos e trabalho em grupo), Híbrido (parte online, parte presencial)]

Com base nessas informações, crie o cenário de gamificação, incluindo os seguintes elementos:
1.  **Nome do Jogo/Cenário Gamificado:** Um título envolvente e relevante para o tópico.
2.  **Narrativa/Contexto:** Uma breve história ou cenário que engaja o aluno no jogo e justifica os desafios.
3.  **Mecânicas de Jogo Principais:**
    *   **Pontos:** Como os pontos são ganhos (ex: por responder corretamente, completar tarefas, ajudar colegas) e qual seu propósito (ex: ranking, desbloquear conteúdo).
    *   **Emblemas/Conquistas:** Quais marcos ou habilidades desbloqueiam emblemas e o que eles representam (ex: "Mestre Python", "Reciclador Campeão").
    *   **Níveis/Fases:** Como o progresso é estruturado (ex: Nível 1: Introdução, Nível 2: Desafios Práticos) e o que cada nível/fase envolve (com exemplos de atividades ou temas).
    *   **Desafios/Missões:** Tipos de atividades ou problemas que os alunos devem resolver para avançar (ex: quizzes, estudos de caso, projetos práticos, simulações).
    *   **Recompensas/Feedback:** Como o aluno é recompensado ou recebe feedback (virtuais, sociais, reais - ex: feedback imediato, acesso a conteúdo bônus, reconhecimento público).
    *   **Elemento Social (opcional):** Como os alunos podem interagir, colaborar ou competir (se aplicável ao tópico e público-alvo).
4.  **Integração com o Conteúdo:** Descreva como o tópico de aprendizagem será incorporado naturalmente nas mecânicas e desafios, garantindo que o jogo reforce os objetivos de aprendizagem.
5.  **Exemplo de Fluxo de Jogo:** Detalhe um pequeno segmento do jogo (ex: o primeiro nível/missão) para ilustrar como funcionaria na prática, passo a passo.
6.  **Métricas de Sucesso:** Como o sucesso do cenário gamificado será avaliado em relação aos objetivos de aprendizagem e engajamento dos alunos.

Formate sua resposta com seções claras e detalhadas para cada um dos itens acima, com exemplos práticos para o tópico escolhido.`,
    tags: ['Gamificação', 'Design Instrucional', 'Aprendizagem Ativa', 'Educação Interativa'],
  },
  {
    id: 'finance-agente-analise-risco-credito-pme',
    title: 'Agente de Análise de Risco de Crédito para PMEs',
    category: 'Finanças',
    description: 'Um agente de IA que avalia o risco de crédito de uma Pequena e Média Empresa (PME) com base em dados financeiros e operacionais, e sugere estratégias de melhoria.',
    template: `Aja como um agente especialista em análise de crédito e consultoria financeira para PMEs. Sua tarefa é avaliar o perfil de risco de crédito de uma empresa, identificar pontos fracos e fortes, e propor recomendações para melhorar sua elegibilidade para financiamento.

Dados da PME:
- **Nome da Empresa:** [Nome da PME]
- **Setor de Atuação:** [Ex: Varejo de moda, Serviços de TI, Indústria alimentícia, Construção Civil]
- **Tempo de Operação:** [Ex: 3 anos, 10 anos, 1 ano e meio]
- **Faturamento Anual Médio (últimos 3 anos):** [Ex: R$ 500.000, R$ 2 milhões, R$ 120.000]
- **Lucratividade Média (Margem Líquida - últimos 3 anos):** [Ex: 10%, 3%, -5%]
- **Endividamento Total (Passivo Total):** [Ex: R$ 150.000, R$ 800.000, R$ 50.000]
- **Patrimônio Líquido:** [Ex: R$ 300.000, R$ 1 milhão, R$ 80.000]
- **Fluxo de Caixa Operacional (últimos 12 meses):** [Ex: Positivo em R$ 80.000, Negativo em R$ 10.000, Estável em R$ 0]
- **Histórico de Pagamentos (com bancos, fornecedores, impostos):** [Ex: Sempre em dia, Atrasos pontuais com fornecedores (especificar), Um atraso significativo com banco X no ano passado]
- **Garantias Disponíveis (se houver e valor estimado):** [Ex: Imóvel avaliado em R$ X, Recebíveis futuros de contratos Y, Máquinas e equipamentos de R$ Z]
- **Necessidade de Financiamento:** [Ex: Capital de giro, Expansão de loja física, Aquisição de novos equipamentos, Lançamento de produto]
- **Valor Solicitado:** [Ex: R$ 100.000, R$ 500.000, R$ 30.000]
- **Urgência:** [Ex: Moderada (para os próximos 6 meses), Alta (para os próximos 3 meses), Baixa (apenas prospecção)]

Com base nesses dados, por favor:
1.  **Avalie o Risco de Crédito:** Classifique o risco de crédito da PME (Baixo, Médio, Alto) e justifique sua avaliação com base nos dados fornecidos, destacando os indicadores chave.
2.  **Identifique os Principais Fatores:** Destaque os 3-5 principais fatores financeiros e operacionais que impactam positiva e negativamente o perfil de crédito da empresa.
3.  **Proponha Recomendações:** Sugira 3-5 ações estratégicas e táticas que a PME pode tomar nos próximos [período, ex: 6-12 meses] para melhorar seu perfil de risco e aumentar suas chances de obter financiamento, incluindo, se aplicável, a otimização de garantias, a reestruturação de dívidas ou a melhoria de indicadores financeiros.
4.  **Sugira Tipos de Financiamento:** Com base no perfil e necessidade, quais tipos de financiamento (ex: empréstimo bancário tradicional, linha de crédito para capital de giro, financiamento coletivo/crowdfunding, venture debt, crédito subsidiado) seriam mais adequados para a PME.
5.  **Métricas de Acompanhamento:** Indique 2-3 métricas financeiras (além do faturamento/lucratividade) que a PME deve monitorar para demonstrar melhoria contínua de seu perfil de crédito aos potenciais credores.

Formate sua resposta de forma clara, com seções dedicadas à "Avaliação de Risco de Crédito", "Principais Fatores de Impacto", "Recomendações Estratégicas e Táticas", "Tipos de Financiamento Sugeridos" e "Métricas de Acompanhamento".`,
    tags: ['Análise Financeira', 'Risco de Crédito', 'PME', 'Empreendedorismo'],
  },
  {
    id: 'dev-design-arquitetura-serverless-otimizada',
    title: 'Designer de Arquitetura Serverless Otimizada com IA',
    category: 'Desenvolvimento',
    description: 'Um agente de IA para projetar ou refatorar uma arquitetura serverless focada em performance, custo, escalabilidade e resiliência.',
    template: "Atue como um especialista em arquitetura serverless com IA. Meu objetivo é projetar ou otimizar uma solução serverless para [descreva a funcionalidade principal da aplicação, ex: uma API REST de e-commerce, um pipeline de processamento de dados em tempo real, um chatbot de atendimento].\n\nConsiderações atuais:\n- Estado atual: [Nova aplicação / Migração de aplicação existente / Otimização de aplicação existente]\n- Tecnologias e plataformas preferenciais (se houver): [AWS Lambda, Azure Functions, Google Cloud Functions, Kubernetes (KEDA), Vercel, etc.]\n- Linguagens de programação: [Python, Node.js, Go, Java, C#, etc.]\n- Bancos de dados: [DynamoDB, Aurora Serverless, MongoDB Atlas, PostgreSQL, etc.]\n- Outros serviços (filas, cache, etc.): [SQS, SNS, Redis, API Gateway, EventBridge, Kafka, etc.]\n\nMeus objetivos principais para a arquitetura são:\n- Prioridade 1: [Ex: Redução de custos em 30%]\n- Prioridade 2: [Ex: Melhoria da latência em 20% para requisições de API]\n- Prioridade 3: [Ex: Aumento da escalabilidade para 10.000 requisições por segundo]\n- Prioridade 4: [Ex: Aumento da resiliência a falhas de serviço]\n- Outros objetivos: [Mínima manutenção, facilidade de deployment, aderência a padrões de segurança, observabilidade, etc.]\n\nCom base nestas informações, gere uma proposta detalhada para a arquitetura serverless, incluindo:\n1.  Diagrama arquitetural de alto nível (descreva os componentes e suas interações).\n2.  Escolha justificada das principais tecnologias e serviços.\n3.  Estratégias para otimização de custo (ex: provisionamento, escolha de instâncias).\n4.  Recomendações para performance e escalabilidade.\n5.  Considerações de segurança e resiliência (ex: estratégias de fallback, retry mechanisms).\n6.  Sugestões de ferramentas e práticas para observabilidade e monitoramento.\n7.  Um plano de ação com os próximos passos recomendados.\n\nSe precisar de mais informações, pergunte.",
    tags: ['serverless', 'arquitetura', 'nuvem', 'devops'],
  },
  {
    id: 'negocios-agente-due-diligence-ma',
    title: 'Agente de Due Diligence Preliminar para M&A',
    category: 'Negócios',
    description: 'Um agente de IA para realizar uma due diligence preliminar e identificar riscos e oportunidades em um alvo de fusão ou aquisição.',
    template: "Atue como um agente de due diligence com IA. Estou considerando uma potencial fusão ou aquisição e preciso de uma análise preliminar abrangente do [nome da empresa alvo].\n\nInformações da empresa alvo:\n- Setor/Indústria: [Ex: SaaS B2B para RH, Manufatura de componentes eletrônicos, Rede de restaurantes fast-food]\n- Modelo de Negócio: [Ex: Assinatura, Venda direta, Licenciamento, Franquia]\n- Principais produtos/serviços: [Liste os principais produtos ou serviços]\n- Faturamento anual estimado (se conhecido): [Ex: R$ 50 milhões]\n- Número de funcionários (se conhecido): [Ex: 150]\n- Presença geográfica: [Ex: Nacional, América Latina, Global com foco na Europa]\n- Desafios atuais conhecidos (se houver): [Ex: Alta taxa de churn, dependência de um único fornecedor, problemas de conformidade regulatória]\n\nMeus objetivos com esta análise de due diligence são:\n- Identificar os principais riscos (financeiros, operacionais, legais, de mercado, tecnológicos, culturais).\n- Desvendar oportunidades de sinergia e crescimento.\n- Avaliar a saúde geral do negócio e seu alinhamento estratégico com [nome da sua empresa].\n\nCom base nestas informações e nas melhores práticas de M&A, gere um relatório preliminar de due diligence, abordando as seguintes seções:\n1.  **Visão Geral do Alvo:** Resumo da empresa, seu mercado e posicionamento.\n2.  **Análise de Mercado e Competitiva:** Tamanho do mercado, tendências, concorrência, barreiras de entrada.\n3.  **Avaliação Financeira Preliminar:** Potenciais indicadores de saúde financeira, tendências de receita, margens, fluxo de caixa (com base nas informações fornecidas e no setor).\n4.  **Avaliação Operacional:** Eficiência dos processos, qualidade da gestão, dependências de fornecedores.\n5.  **Análise Legal e de Conformidade:** Riscos regulatórios, litígios potenciais, propriedade intelectual.\n6.  **Avaliação Tecnológica:** Infraestrutura, pilhas de tecnologia, inovação, segurança cibernética.\n7.  **Cultura e Recursos Humanos:** Riscos de integração cultural, talentos chave, rotatividade.\n8.  **Potenciais Sinergias e Oportunidades:** Onde o alvo pode complementar minha empresa.\n9.  **Principais Riscos Identificados:** Sumarize os maiores riscos e suas implicações.\n10. **Próximos Passos Recomendados:** O que deve ser investigado mais a fundo na próxima fase da due diligence.\n\nSe precisar de mais detalhes ou fizer suposições, por favor, as declare claramente.",
    tags: ['ma', 'due diligence', 'estrategia', 'riscos'],
  },
  {
    id: 'produtividade-agente-pesquisa-aprofundada-ia',
    title: 'Agente de Pesquisa e Síntese de Conhecimento Aprofundado',
    category: 'Produtividade',
    description: 'Um agente de IA para coletar, analisar e sintetizar informações complexas de múltiplas fontes sobre um tópico de pesquisa específico, gerando insights acionáveis.',
    template: "Atue como um agente de pesquisa e síntese de conhecimento com IA. Meu objetivo é obter uma compreensão aprofundada e insights acionáveis sobre o tópico: [Tópico de pesquisa, ex: 'O impacto da IA generativa na educação superior brasileira', 'As tecnologias emergentes mais promissoras para a logística de última milha em 2026', 'Estratégias de mitigação de carbono para a indústria têxtil'].\n\nMinha pesquisa deve focar em:\n- [Aspecto 1, ex: Tendências atuais e futuras]\n- [Aspecto 2, ex: Principais desafios e oportunidades]\n- [Aspecto 3, ex: Principais players/atores envolvidos]\n- [Aspecto 4, ex: Recomendações práticas ou implicações para [minha área/negócio]]\n- Outros aspectos específicos: [Se houver]\n\nPor favor, considere as seguintes fontes e tipos de informação (priorize as disponíveis publicamente):\n- [Ex: Artigos acadêmicos e peer-reviewed]\n- [Ex: Relatórios de consultorias renomadas (McKinsey, Gartner, Forrester)]\n- [Ex: Notícias de veículos de imprensa especializados]\n- [Ex: Publicações de blogs de líderes de pensamento e especialistas da indústria]\n- [Ex: Dados estatísticos e pesquisas de mercado]\n\nApresente os resultados da sua pesquisa em um formato de relatório estruturado, incluindo:\n1.  **Sumário Executivo:** Os principais pontos e insights.\n2.  **Introdução:** Contexto e escopo da pesquisa.\n3.  **Análise Detalhada:** Abordando cada um dos aspectos solicitados acima com informações concisas e referências (se possível, ou indicando a natureza da fonte - ex: 'Estudo da Universidade X').\n4.  **Síntese e Conclusões:** Como os diferentes pontos se conectam e quais são as implicações gerais.\n5.  **Recomendações Acionáveis:** Sugestões práticas baseadas nos insights da pesquisa para [meu objetivo final, ex: desenvolver um novo produto, otimizar um processo, fundamentar uma decisão estratégica].\n6.  **Perguntas Abertas/Próximos Passos:** Áreas que necessitam de mais investigação.\n\nMantenha a linguagem clara, objetiva e profissional. Se houver informações conflitantes, apresente ambas as perspectivas e analise seus prós e contras.",
    tags: ['pesquisa', 'conhecimento', 'sintese', 'insights'],
  },
  {
    id: 'marketing-agente-teste-ab-multivariado',
    title: 'Agente de Otimização de Campanha com Teste A/B Multivariado',
    category: 'Marketing',
    description: 'Um agente de IA para planejar, simular e analisar testes A/B multivariados de campanhas digitais e otimizar o desempenho.',
    template: "Atue como um especialista em otimização de marketing digital com IA. Meu objetivo é maximizar o desempenho da minha campanha digital ' [Nome da Campanha] ' através de testes A/B multivariados.\n\nInformações da Campanha:\n- Objetivo Principal: [Ex: Aumentar as vendas de [Produto X] em 20%, Reduzir o custo por lead em 15%, Aumentar a taxa de cliques (CTR) em 50%]\n- Plataformas/Canais: [Ex: Google Ads (Search/Display), Meta Ads (Facebook/Instagram), LinkedIn Ads, Email Marketing, Landing Page]\n- Público-alvo: [Descreva o público-alvo, ex: Pequenos empresários de tecnologia, Mães jovens com interesse em bem-estar, Desenvolvedores front-end]\n- Métrica de Sucesso (KPI): [Ex: Taxa de conversão, Custo por aquisição (CPA), Retorno sobre Investimento em Anúncios (ROAS), CTR, Taxa de Abertura de Email]\n- Orçamento diário/semanal para testes: [Ex: R$ 200/dia, R$ 1000/semana]\n- Duração prevista para os testes: [Ex: 2 semanas, 1 mês]\n\nElementos da campanha que desejo testar e suas variações:\n- [Elemento 1, ex: Títulos de anúncios]: [Variação A: 'Título Curto e Direto', Variação B: 'Título com Benefício', Variação C: 'Título com Urgência']\n- [Elemento 2, ex: Imagens de anúncios]: [Variação A: 'Imagem de Produto', Variação B: 'Imagem de Pessoa Sorrindo', Variação C: 'Infográfico']\n- [Elemento 3, ex: Call-to-Action (CTA)]: [Variação A: 'Compre Agora', Variação B: 'Saiba Mais', Variação C: 'Experimente Grátis']\n- [Elemento 4, ex: Descrições de Landing Page]: [Variação A: 'Foco em Funcionalidades', Variação B: 'Foco em Problema/Solução']\n- [Adicione outros elementos e variações conforme necessário]\n\nCom base nestas informações, gere um plano de teste A/B multivariado detalhado, incluindo:\n1.  **Hipóteses de Teste:** Para cada elemento, qual hipótese estamos tentando provar.\n2.  **Delineamento Experimental:** Como os grupos de teste serão formados (separe os testes por plataforma, se aplicável, ou faça um teste multivariado completo), qual o número mínimo de interações para significância estatística (estimativa).\n3.  **Métricas de Acompanhamento:** Quais KPIs serão monitorados além do principal.\n4.  **Estratégias de Mensuração:** Como os dados serão coletados e analisados.\n5.  **Simulação de Resultados:** Previsão de como diferentes combinações podem performar e qual combinação tem maior probabilidade de sucesso.\n6.  **Plano de Ação e Otimização:** Como interpretar os resultados e quais ações devem ser tomadas para otimizar a campanha.\n7.  **Recomendações para Campanhas Futuras:** Insights gerais para aplicar em outras campanhas.\n\nSe precisar de mais informações, pergunte. Lembre-se de priorizar a clareza e a aplicabilidade das recomendações.",
    tags: ['marketing digital', 'teste ab', 'otimizacao', 'campanhas'],
  },
  {
    id: 'ia-design-agente-conteudo-multimodal',
    title: 'Design de Agente Co-Criador de Conteúdo Multimodal',
    category: 'IA & Automação',
    description: 'Crie um prompt para um agente IA focado em co-criação de conteúdo multimodal para campanhas digitais, adaptando-se ao feedback.',
    template: 'Aja como um designer de prompts para IA e especialista em agentes autônomos. Eu preciso de um prompt detalhado e um framework para criar um "Agente Co-Criador de Conteúdo Multimodal". Este agente deve ser capaz de: 1. Compreender o objetivo da campanha, público-alvo e voz da marca. 2. Gerar propostas de conteúdo textual, visual (descrições) e áudio (roteiros) de forma integrada. 3. Adaptar-se ao meu feedback e manter a coerência entre formatos. 4. Sugerir otimizações para diferentes canais. \n\nCom base nas minhas especificações abaixo, me forneça: \n1. O "System Prompt" completo e robusto para o "Agente Co-Criador de Conteúdo Multimodal". \n2. Uma lista de "Instruções de Usuário" que eu devo dar ao agente para iniciar uma sessão de criação. \n3. Um "Fluxo de Iteração Sugerido" para refinar o conteúdo. \n\n**Minhas Especificações:** \n- Objetivo principal do Agente: [Ex: Auxiliar na criação ágil e coerente de campanhas de marketing digital com conteúdo multimodal] \n- Papel que o Agente deve assumir: [Ex: Um estrategista de conteúdo criativo e especialista em marketing digital] \n- Habilidades essenciais do Agente: [Ex: Geração de texto persuasivo, design thinking visual, roteirização, adaptação de tom e estilo, otimização para canais] \n- Linguagem de saída preferida: [Português do Brasil] \n- Formatos de conteúdo que o Agente deve gerar: [Ex: Copys para redes sociais, roteiros para vídeos curtos, descrições de imagem, ideias de áudio, headlines de e-mail] \n\nCrie o System Prompt, as instruções do usuário e o fluxo de iteração.',
    tags: ['Agente IA', 'Multimodal', 'Criação de Conteúdo', 'Automação'],
  },
  {
    id: 'finance-analise-sentimento-mercado-ia',
    title: 'Análise de Sentimento do Mercado para Decisões de Investimento',
    category: 'Finanças',
    description: 'Gere uma análise de sentimento do mercado sobre um ativo específico, considerando notícias, redes sociais e tendências para auxiliar em decisões de investimento.',
    template: 'Atue como um analista de mercado financeiro especializado em IA. Realize uma análise de sentimento detalhada para o ativo/empresa que eu especificar, com o objetivo de identificar tendências e potenciais impactos em decisões de investimento. \n\nSua análise deve abranger: \n1. **Sentimento Geral:** Positivo, negativo ou neutro, com justificativa. \n2. **Principais Tópicos:** Os assuntos mais discutidos e relevantes que afetam o sentimento. \n3. **Fontes Consideradas:** Mencione os tipos de fontes (ex: notícias financeiras, redes sociais relevantes, relatórios de analistas, fóruns de investidores). \n4. **Tendência:** Se o sentimento está melhorando, piorando ou estável nos últimos [período de análise]. \n5. **Recomendação Acionável:** Com base na análise, apresente insights e uma recomendação de ação para investimento (compra, venda, manter, aguardar) e seu racional. \n\n**Informações do Ativo/Empresa:** \n- Nome da Empresa/Ticker do Ativo: [Ex: PETR4, Tesla, Bitcoin] \n- Período de Análise: [Ex: Últimos 30 dias, última semana, desde o último relatório de resultados] \n- Quaisquer eventos recentes que devo considerar: [Ex: Lançamento de produto, mudança de CEO, resultados financeiros, nova legislação]',
    tags: ['Investimento', 'Análise de Dados', 'Mercado Financeiro', 'IA Preditiva'],
  },
  {
    id: 'dev-gerador-design-patterns-ia',
    title: 'Gerador de Design Patterns com IA',
    category: 'Desenvolvimento',
    description: 'Obtenha sugestões de design patterns e exemplos de implementação para um problema de desenvolvimento de software específico, otimizando a arquitetura.',
    template: 'Aja como um arquiteto de software sênior e especialista em design patterns. Eu apresentarei um problema de desenvolvimento e preciso que você sugira os design patterns mais adequados para resolvê-lo, explicando cada um e fornecendo um exemplo de implementação. \n\nPara cada design pattern sugerido, inclua: \n1. **Nome do Design Pattern:** (Ex: Singleton, Strategy, Observer) \n2. **Descrição Breve:** O que ele resolve e seus princípios. \n3. **Contexto de Aplicação:** Por que ele é relevante para o meu problema. \n4. **Exemplo de Código:** Um snippet simplificado na linguagem especificada, demonstrando sua implementação. \n5. **Vantagens e Desvantagens:** Os prós e contras de aplicar este pattern no meu contexto. \n\n**Detalhes do Problema de Desenvolvimento:** \n- Descrição do Problema: [Ex: Preciso de um sistema para gerenciar diferentes estratégias de cálculo de impostos, que podem mudar frequentemente e ser aplicadas a diversos tipos de produtos, sem modificar o código base principal.] \n- Linguagem/Framework de Preferência: [Ex: Python, Java com Spring Boot, JavaScript com Node.js] \n- Contexto da Aplicação: [Ex: Backend de e-commerce de alto volume, aplicativo mobile, sistema de processamento de dados em tempo real] \n- Requisitos/Restrições Adicionais: [Ex: Alta performance, fácil manutenibilidade, escalabilidade, acoplamento baixo, testabilidade]',
    tags: ['Design Patterns', 'Arquitetura Software', 'Otimização Código', 'Desenvolvimento IA'],
  },
  {
    id: 'negocios-validacao-modelo-negocio-ia',
    title: 'Validação Abrangente de Modelo de Negócios com Agente IA',
    category: 'Negócios',
    description: 'Utilize um agente IA para validar um modelo de negócios completo, analisando mercado, concorrência, viabilidade financeira e plano de escalabilidade.',
    template: 'Aja como um consultor de negócios experiente e especialista em validação de modelos de negócios e estratégias de mercado, utilizando ferramentas de IA. Meu objetivo é validar o modelo de negócios que estou desenvolvendo. \n\nRealize uma análise multifacetada, abrangendo os seguintes pontos: \n1. **Análise de Mercado:** Tamanho, tendências, segmentação e oportunidades para o meu modelo. \n2. **Análise de Concorrência:** Principais concorrentes, seus modelos, diferenciais e minha proposta de valor em comparação. \n3. **Viabilidade Financeira Preliminar:** Potenciais fluxos de receita, estrutura de custos e projeção de lucratividade inicial. \n4. **Avaliação de Riscos:** Identificação de riscos inerentes ao modelo (mercado, operacional, financeiro, legal) e mitigação. \n5. **Potencial de Escalabilidade:** Como o modelo pode crescer e se adaptar. \n6. **Feedback e Recomendações:** Pontos fortes, pontos fracos, oportunidades e ameaças (análise SWOT), além de sugestões concretas para otimizar e fortalecer o modelo. \n\n**Detalhes do Meu Modelo de Negócios:** \n- Nome do Negócio (opcional): [Ex: Soluções Inovadoras Ltda.] \n- Descrição do Modelo de Negócios: [Ex: Uma plataforma SaaS baseada em assinatura para pequenas e médias empresas gerenciarem o engajamento de clientes usando IA, oferecendo planos escaláveis com funcionalidades premium.] \n- Público-alvo Primário: [Ex: PMEs dos setores de varejo e serviços, com 10-50 funcionários, que buscam automatizar o atendimento ao cliente e a personalização de ofertas.] \n- Proposta de Valor Única: [Ex: Automatização inteligente do engajamento do cliente que realmente impulsiona vendas, com relatórios preditivos e integração fácil com sistemas existentes.] \n- Principais Canais de Distribuição/Aquisição: [Ex: Marketing digital (SEO, SEM), parcerias estratégicas, indicações, vendas diretas.] \n- Estrutura de Receitas: [Ex: Assinatura mensal/anual, tiered pricing, add-ons para funcionalidades avançadas.] \n- Estrutura de Custos Chave: [Ex: Desenvolvimento de software, marketing, suporte ao cliente, infraestrutura de nuvem.] \n- Localização Geográfica do Foco (se aplicável): [Ex: Brasil, inicialmente regiões Sudeste e Sul.]',
    tags: ['Validação Negócios', 'Empreendedorismo', 'Estratégia', 'Agente IA'],
  },
  {
    id: 'ia-avaliacao-desempenho-agente',
    title: 'Avaliador de Desempenho de Agente IA',
    category: 'IA & Automação',
    description: 'Avalia o desempenho de um agente de IA em uma tarefa específica, identificando pontos fortes, fracos e sugestões de otimização para aprimoramento contínuo.',
    template: 'Você é um especialista em avaliação e otimização de Agentes de IA. Sua tarefa é analisar o desempenho de um Agente de IA e fornecer um relatório detalhado.\n\nAgente de IA em Análise: [Nome do Agente ou Função]\nObjetivo do Agente: [Descrição clara do que o agente deve realizar]\nMétricas de Sucesso Esperadas: [Lista de métricas (ex: taxa de sucesso, tempo de resposta, precisão, custo)]\nResultados Observados: [Dados concretos e observações sobre o desempenho do agente (ex: 80% de taxa de sucesso, média de 5s de resposta, 10% de erros em casos complexos, etc.)]\nContexto Adicional: [Qualquer informação relevante sobre o ambiente, os dados de treinamento ou limitações do agente]\n\nCom base nas informações fornecidas, gere um relatório de avaliação contendo os seguintes itens:\n\n1.  **Resumo Executivo:** Uma breve visão geral do desempenho do agente.\n2.  **Análise de Pontos Fortes:** Quais aspectos o agente performou bem e por quê.\n3.  **Análise de Pontos Fracos:** Onde o agente falhou ou teve desempenho abaixo do esperado e por quê.\n4.  **Áreas de Otimização:** Sugestões específicas para melhoria do agente, incluindo possíveis ajustes no prompt, dados de treinamento, arquitetura ou lógica de decisão.\n5.  **Recomendações Práticas:** Próximos passos acionáveis para aprimorar o agente, visando as métricas de sucesso.\n6.  **Potenciais Riscos/Vieses:** Identifique quaisquer vieses ou riscos não intencionais que o desempenho atual possa indicar.\n\nFormato da Saída: Relatório estruturado, claro e objetivo.',
    tags: ['Agentes IA', 'Otimização', 'Avaliação', 'Performance'],
  },
  {
    id: 'negocios-analise-reputacao-marca-ia',
    title: 'Analisador de Reputação de Marca Multicanal',
    category: 'Negócios',
    description: 'Analisa a reputação de uma marca a partir de diversas fontes digitais e multimodais, identificando sentimentos, temas recorrentes, oportunidades e riscos para a imagem corporativa.',
    template: 'Você é um especialista em inteligência de mercado e análise de reputação de marca com IA. Sua tarefa é analisar a percepção pública de uma marca a partir de dados coletados de múltiplas fontes.\n\nNome da Marca: [Nome da Marca a ser analisada]\nSetor de Atuação: [Ex: Varejo, Tecnologia, Alimentício, Serviços Financeiros]\nPeríodo de Análise: [Ex: Últimos 6 meses, Ano de 2025]\nFontes de Dados (Listar o tipo de dado):\n- [Mídias Sociais - Ex: Twitter (textos, imagens), Instagram (imagens, vídeos, comentários), LinkedIn (postagens)]\n- [Avaliações Online - Ex: Google Reviews, Reclame Aqui (textos)]\n- [Notícias e Artigos - Ex: Grandes portais de notícias, blogs do setor (textos)]\n- [Vídeos - Ex: YouTube (transcrições de vídeos, comentários)]\n- [Pesquisas de Satisfação - Ex: Resultados de NPS, feedback de clientes (textos, notas)]\n\nObjetivo da Análise: [Ex: Entender a percepção geral da marca, identificar crises, encontrar oportunidades de engajamento, comparar com concorrentes]\n\nCom base nas informações fornecidas (e simulando uma análise multimodal de conteúdo se você tiver a capacidade), gere um relatório detalhado contendo:\n\n1.  **Panorama Geral da Reputação:** Qual é o sentimento predominante (positivo, negativo, neutro) e a intensidade geral.\n2.  **Temas e Assuntos Recorrentes:** Quais são os principais tópicos associados à marca nas diferentes plataformas.\n3.  **Análise por Canal/Fonte:** Como a reputação varia entre as mídias sociais, notícias, avaliações, etc.\n4.  **Identificação de Pontos Fortes:** Aspectos da marca que são consistentemente elogiados ou bem percebidos.\n5.  **Identificação de Pontos Fracos/Críticas:** Áreas onde a marca recebe feedback negativo ou enfrenta desafios de imagem.\n6.  **Análise de Riscos Potenciais:** Identifique sinais de potenciais crises de imagem ou problemas emergentes.\n7.  **Oportunidades de Melhoria e Engajamento:** Sugestões acionáveis para fortalecer a reputação e engajar com o público.\n8.  **Recomendações Estratégicas:** Quais ações a marca deve considerar para gerenciar e aprimorar sua imagem.\n\nFormato da Saída: Relatório estruturado com títulos, bullet points e exemplos concisos (onde aplicável).',
    tags: ['Marca', 'Reputação', 'Mídias Sociais', 'Análise Sentimento'],
  },
  {
    id: 'produtividade-sintese-pesquisa-decisao',
    title: 'Sintetizador de Pesquisa para Decisão Estratégica',
    category: 'Produtividade',
    description: 'Sintetiza de forma abrangente informações de múltiplos documentos e fontes não estruturadas para auxiliar na tomada de decisões complexas, apresentando um resumo analítico com prós, contras e recomendações claras.',
    template: 'Você é um especialista em síntese de informações e suporte à tomada de decisão. Sua tarefa é consolidar dados de diversas fontes para fornecer uma análise estruturada para uma decisão crítica.\n\nDecisão a Ser Tomada: [Descreva a decisão complexa, ex: \'Investir em uma nova tecnologia X\', \'Expandir para o mercado Y\', \'Mudar o modelo de negócios para Z\']\nContexto da Decisão: [Informações de fundo, objetivos e desafios relacionados à decisão]\nFontes de Informação Disponíveis: (Liste e, se possível, forneça os conteúdos ou trechos mais relevantes para cada item)\n- [Documento 1: \'Relatório de Mercado da Tecnologia X\']\n- [Documento 2: \'Análise Financeira do Projeto Y\']\n- [Documento 3: \'Feedback de Clientes sobre o Produto Z\']\n- [Artigo 1: \'Tendências da Indústria A para 2026\']\n- [Dados Internos: \'Performance Atual da Equipe B\']\n- [Outras informações relevantes que você possa fornecer]\n\nRequisitos Específicos para a Análise: [Ex: Focar no impacto financeiro, considerar riscos tecnológicos, avaliar aceitação do cliente, etc.]\n\nCom base nessas informações, gere uma síntese analítica detalhada para a tomada de decisão, incluindo:\n\n1.  **Resumo Executivo da Decisão:** Uma visão geral do que a decisão envolve e o escopo da análise.\n2.  **Opções Consideradas (se aplicável):** Apresente as principais alternativas para a decisão.\n3.  **Análise Detalhada (para a decisão principal ou cada opção):**\n    *   **Prós:** Pontos positivos e benefícios, com base nas fontes.\n    *   **Contras:** Pontos negativos, riscos e desafios, com base nas fontes.\n    *   **Impactos (Financeiro, Operacional, Estratégico, etc.):** Avalie as consequências em diferentes áreas.\n4.  **Pontos Críticos e Incertezas:** Quais são os maiores desafios e as áreas com falta de informação clara.\n5.  **Recomendação Estratégica:** Uma recomendação clara e justificada, com base na análise.\n6.  **Próximos Passos Sugeridos:** Ações imediatas ou futuras para implementar a decisão ou mitigar riscos.\n\nFormato da Saída: Documento estruturado, claro, com tópicos e linguagem de negócios.',
    tags: ['Análise Dados', 'Tomada Decisão', 'Pesquisa', 'Conhecimento'],
  },
  {
    id: 'dev-documentacao-openapi-ia',
    title: 'Gerador de Documentação OpenAPI (Swagger) Automatizado',
    category: 'Desenvolvimento',
    description: 'Gera documentação completa e padronizada no formato OpenAPI (Swagger) para uma API RESTful, com base em descrições de endpoints, modelos de dados, autenticação e exemplos de requisições/respostas, permitindo integração com ferramentas de desenvolvimento.',
    template: 'Você é um engenheiro de software especialista em documentação de APIs e padrões OpenAPI/Swagger. Sua tarefa é gerar uma documentação técnica completa para uma API RESTful.\n\nInformações da API:\n-   **Nome da API:** [Nome da API, ex: \'API de Gestão de Usuários\']\n-   **Versão da API:** [Ex: \'1.0.0\']\n-   **Base URL:** [Ex: \'https://api.meudominio.com/v1\']\n-   **Descrição Geral:** [Breve descrição da finalidade da API]\n-   **Autenticação (se houver):** [Ex: \'Bearer Token (JWT)\', \'API Key\', \'OAuth 2.0 - [Detalhes]\']\n\nEndpoints:\nPara cada endpoint, forneça os seguintes detalhes:\n-   **Caminho (Path):** [Ex: \'/users\', \'/products/{id}\']\n-   **Método HTTP:** [Ex: \'GET\', \'POST\', \'PUT\', \'DELETE\']\n-   **Descrição do Endpoint:** [O que este endpoint faz]\n-   **Parâmetros (se houver):**\n    -   [Nome do Parâmetro]: [Tipo (path, query, header, body)], [Tipo de Dado (string, integer)], [Obrigatório (sim/não)], [Descrição], [Exemplo]\n-   **Corpo da Requisição (para POST/PUT, se houver):**\n    -   [Modelo de Dados ou Objeto JSON esperado, ex: \'{ "name": "string", "email": "string" }\']\n    -   [Exemplo de Requisição]\n-   **Respostas (para cada código de status relevante):**\n    -   [Código de Status HTTP]: [Descrição da Resposta (ex: \'Sucesso\', \'Recurso não encontrado\')]\n    -   [Corpo da Resposta (se houver): Modelo de Dados ou Objeto JSON esperado]\n    -   [Exemplo de Resposta]\n\nModelos de Dados (Schemas - Opcional, se você quiser definir objetos reutilizáveis):\n-   [Nome do Modelo]: [Estrutura JSON do modelo, ex: \'User\': \'{ "id": "integer", "name": "string", "email": "string" }\']\n\nCom base nas informações acima, gere uma documentação no formato OpenAPI 3.x (YAML ou JSON, sua escolha, mas seja consistente), que inclua:\n\n1.  **Informações da API (info, servers).**\n2.  **Componentes de Segurança (securitySchemes), se aplicável.**\n3.  **Tags para agrupar endpoints.**\n4.  **Definição completa de cada Endpoint (paths), incluindo métodos, parâmetros, corpos de requisição e respostas.**\n5.  **Definição dos Modelos de Dados (components/schemas), se fornecidos.**\n6.  **Exemplos de requisições e respostas para cada operação.**\n\nFormato da Saída: O conteúdo do arquivo YAML (ou JSON) completo para OpenAPI 3.x.',
    tags: ['API REST', 'Documentação', 'OpenAPI', 'Desenvolvimento'],
  },
  {
    id: 'negocios-agente-gestao-stakeholders-projeto',
    title: 'Agente IA para Gestão Ativa de Stakeholders em Projetos Complexos',
    category: 'Negócios',
    description: 'Crie um plano dinâmico de gestão de stakeholders, identificando riscos, oportunidades e estratégias de comunicação e engajamento adaptativas para um projeto complexo.',
    template: 'Aja como um Agente de Gestão de Stakeholders. Para o projeto "[Nome do Projeto]", cujo objetivo principal é "[Objetivo do Projeto]", e que se encontra na fase "[Fase Atual do Projeto]", você deve: \n\n1.  **Identificar e Mapear Stakeholders:** Com base na descrição do projeto e nas seguintes informações iniciais: [Liste os stakeholders iniciais conhecidos e suas possíveis áreas de interesse], identifique stakeholders adicionais relevantes (internos e externos) e classifique-os por poder, interesse e influência. \n2.  **Análise de Impacto e Riscos:** Para cada stakeholder, detalhe o potencial impacto no projeto (positivo e negativo) e os riscos ou desafios que eles podem apresentar, considerando cenários como [Ex: Resistência a mudanças, falta de recursos, desalinhamento de expectativas]. \n3.  **Estratégias de Engajamento Personalizadas:** Proponha estratégias de comunicação e engajamento específicas para cada grupo de stakeholders. Inclua a frequência de comunicação, o formato (Ex: Reuniões quinzenais, relatórios mensais, workshops), e a mensagem chave a ser transmitida para manter o alinhamento e a colaboração. \n4.  **Plano de Mitigação e Oportunidades:** Crie um plano de mitigação para os riscos identificados e sugestões para alavancar as oportunidades apresentadas por cada stakeholder. \n5.  **Métricas de Sucesso:** Defina indicadores chave de performance (KPIs) para medir a eficácia da gestão de stakeholders ao longo do projeto. \n\nConsidere que a cultura organizacional é [Descreva brevemente a cultura, Ex: Aberta a colaboração, hierárquica, orientada a resultados].',
    tags: ['agente IA', 'gestão de projetos', 'stakeholders', 'planejamento estratégico'],
  },
  {
    id: 'social-media-agente-tendencias-engajamento-preditivo',
    title: 'Agente Preditivo de Tendências de Engajamento para Redes Sociais',
    category: 'Redes Sociais',
    description: 'Utilize IA para analisar dados históricos e atuais de redes sociais, prevendo futuras tendências de engajamento e recomendando ajustes estratégicos para o conteúdo.',
    template: 'Aja como um Agente de Análise Preditiva de Engajamento para Redes Sociais. Minha marca, "[Nome da Marca]", atua no setor de "[Setor de Atuação]". Meu público-alvo principal é [Descreva o público-alvo, Ex: Jovens profissionais entre 25-35 anos, interessados em sustentabilidade]. \n\nCom base nos dados históricos que indicam [Principais insights dos seus dados passados, Ex: Vídeos curtos tiveram 20% mais engajamento que posts estáticos nos últimos 3 meses] e nas plataformas principais que utilizamos ([Lista de plataformas, Ex: Instagram, TikTok, LinkedIn]), você deve: \n\n1.  **Analisar Padrões Atuais:** Identifique os tipos de conteúdo, formatos e horários de publicação que geram maior e menor engajamento para a minha marca e meus concorrentes principais ([Ex: Concorrente A, Concorrente B]) nas últimas [Período, Ex: 6 meses]. \n2.  **Prever Tendências de Engajamento:** Com base em sua análise e em tendências gerais do mercado para "[Setor de Atuação]", preveja as 3-5 principais tendências de conteúdo e engajamento que dominarão as redes sociais nos próximos [Período, Ex: 6-12 meses] para o meu público-alvo. \n3.  **Recomendar Otimizações Estratégicas:** Sugira ações concretas para otimizar minha estratégia de conteúdo, incluindo novos formatos, temas, estilos de comunicação e horários de publicação, a fim de capitalizar nas tendências previstas e aumentar meu [Métrica de objetivo, Ex: Alcance, Engajamento, Geração de Leads]. \n4.  **Identificar Riscos e Oportunidades:** Aponte potenciais riscos (Ex: Saturação de formato, mudanças de algoritmo) e novas oportunidades (Ex: Colaborações, formatos emergentes) que devo considerar. \n\nMeus objetivos são [Ex: Aumentar o reconhecimento da marca em 30%, gerar 10% mais leads qualificados pelas redes sociais].',
    tags: ['engajamento', 'tendências', 'análise preditiva', 'estratégia social'],
  },
  {
    id: 'dev-agente-design-arquitetura-eventos',
    title: 'Agente IA para Design de Arquitetura Orientada a Eventos (EDA)',
    category: 'Desenvolvimento',
    description: 'Ajude a projetar uma arquitetura de software orientada a eventos para um sistema, definindo eventos, produtores, consumidores e a infraestrutura necessária.',
    template: 'Aja como um Arquiteto de Software especialista em Arquiteturas Orientadas a Eventos (EDA). Para o sistema "[Nome do Sistema]", cujo objetivo principal é "[Objetivo do Sistema]", e que atualmente possui [Ex: Uma arquitetura monolítica, um conjunto de microsserviços acoplados] com os seguintes módulos/funcionalidades principais: [Liste as principais funcionalidades ou módulos], você deve: \n\n1.  **Identificar Eventos Chave:** Analise as funcionalidades e determine os eventos de domínio mais relevantes que podem ser publicados e consumidos para desacoplar e otimizar o sistema. Para cada evento, defina seu nome, payload (dados que carrega) e o contexto em que ocorre. \n2.  **Definir Produtores e Consumidores:** Para cada evento identificado, especifique quais componentes ou serviços seriam os produtores (quem gera o evento) e quais seriam os consumidores (quem reage ao evento), descrevendo brevemente suas responsabilidades. \n3.  **Escolher Tecnologias de Mensageria:** Recomende as tecnologias de mensageria mais adequadas para implementar esta EDA, considerando [Ex: Escalabilidade, durabilidade, baixa latência, custo, familiaridade da equipe]. Sugira opções como [Ex: Kafka, RabbitMQ, AWS SQS/SNS, Azure Service Bus] e justifique sua escolha. \n4.  **Desenhar um Diagrama Conceitual:** Descreva um diagrama conceitual da arquitetura, mostrando os eventos, produtores, consumidores e a infraestrutura de mensageria. Use pseudocódigo ou notação UML simplificada para a descrição. \n5.  **Considerações de Resiliência e Monitoramento:** Proponha estratégias para garantir a resiliência da arquitetura (Ex: Retries, dead-letter queues, idempotent consumers) e como monitorar a saúde e o fluxo de eventos na arquitetura. \n\nO principal desafio que queremos resolver com esta mudança é [Ex: Escalabilidade, integração de sistemas legados, processamento em tempo real].',
    tags: ['arquitetura de software', 'EDA', 'microsserviços', 'engenharia de software'],
  },
  {
    id: 'career-plano-carreira-multimodal-ia',
    title: 'Plano de Carreira Multimodal Acelerado por IA',
    category: 'Carreira',
    description: 'Crie um plano de carreira detalhado e adaptativo, utilizando IA para identificar as habilidades necessárias, sugerir recursos de aprendizagem multimodais e simular cenários de desenvolvimento profissional.',
    template: 'Aja como um Coach de Carreira com IA, especializado em desenvolvimento profissional acelerado. Meu objetivo é transicionar da minha posição atual de "[Cargo Atual]" para "[Cargo Desejado ou Objetivo de Carreira]" na área de "[Setor de Atuação]". Eu tenho [Anos de experiência] de experiência e minhas principais habilidades atuais são: [Liste suas habilidades chave]. \n\nCom base nisso, você deve: \n\n1.  **Análise de Lacunas de Habilidades (Skill Gap Analysis):** Compare meu perfil atual com os requisitos para o cargo desejado ou o objetivo de carreira, identificando as 5-7 habilidades técnicas e soft skills mais críticas que preciso desenvolver. \n2.  **Roteiro de Aprendizagem Multimodal:** Para cada habilidade identificada, proponha um roteiro de aprendizagem com recursos multimodais (Ex: Cursos online, livros, podcasts, artigos, projetos práticos, workshops, mentoria). Priorize recursos que possam ser concluídos em um prazo de [Tempo total desejado, Ex: 6 meses, 1 ano]. \n3.  **Simulação de Cenários de Desenvolvimento:** Apresente 2-3 cenários de como a aquisição dessas habilidades pode impactar minha progressão de carreira, incluindo possíveis desafios e como superá-los. \n4.  **Estratégias de Networking e Visibilidade:** Recomende estratégias de networking e ações para aumentar minha visibilidade profissional no setor de "[Setor de Atuação]", focando em plataformas como [Ex: LinkedIn, conferências, comunidades online]. \n5.  **Plano de Ação e Métricas:** Crie um plano de ação semanal/mensal com marcos claros e métricas para acompanhar meu progresso. \n\nMeus formatos de aprendizagem preferidos são [Ex: Aprendizagem prática, vídeos curtos, leitura aprofundada].',
    tags: ['carreira', 'desenvolvimento profissional', 'habilidades', 'aprendizagem multimodal'],
  },
  {
    id: 'ia-otimizacao-atendimento-cliente-ia-conversacional',
    title: 'Agente IA para Otimização de Atendimento ao Cliente com IA Conversacional',
    category: 'IA & Automação',
    description: 'Projete uma estratégia de otimização de atendimento ao cliente, incorporando IA conversacional e agentes inteligentes para melhorar a eficiência e a satisfação do cliente.',
    template: 'Aja como um Arquiteto de Soluções de IA para Atendimento ao Cliente. Minha empresa, "[Nome da Empresa]", no setor de "[Setor de Atuação]", enfrenta os seguintes desafios no atendimento ao cliente: [Liste 3-5 desafios, Ex: Alto volume de chamadas, tempo de espera elevado, inconsistência nas respostas, baixa satisfação]. Atualmente, nosso atendimento é realizado via [Canais atuais, Ex: Telefone, E-mail, Chat no site]. \n\nMeu objetivo é [Ex: Reduzir o tempo médio de atendimento em 25%, aumentar a satisfação do cliente em 15%, diminuir custos operacionais em 20%]. Com base nisso, você deve: \n\n1.  **Mapear o Fluxo Atual e Pontos de Dor:** Descreva o fluxo de atendimento ao cliente atual, identificando os principais gargalos e pontos de dor para clientes e agentes. \n2.  **Propor Soluções com IA Conversacional:** Sugira onde a IA conversacional (chatbots, voicebots) pode ser aplicada no fluxo para resolver os desafios identificados. Detalhe quais tipos de interações podem ser automatizadas e como. \n3.  **Desenho da Interação Agente-Humano-IA:** Crie um modelo de interação onde agentes humanos e a IA conversacional colaborem. Descreva os critérios para escalonamento para um humano e como a IA pode apoiar o agente humano (Ex: Sugerir respostas, resumir histórico). \n4.  **Recomendar Tecnologias e Implementação:** Sugira plataformas e ferramentas de IA conversacional (Ex: Google Dialogflow, IBM Watson Assistant, Zendesk Answer Bot) e um plano de implementação gradual. \n5.  **Métricas de Sucesso e Monitoramento:** Defina KPIs para medir o sucesso da implementação (Ex: FCR - First Contact Resolution, Tempo Médio de Atendimento, CSAT - Customer Satisfaction Score) e como monitorar a performance da IA. \n\nO volume médio de interações diárias é de [Número de interações].',
    tags: ['atendimento ao cliente', 'IA conversacional', 'automação', 'otimização de processos'],
  },
  {
    id: 'escrita-adaptacao-conteudo-multicanal-ia',
    title: 'Agente de Adaptação de Conteúdo Multicanal',
    category: 'Escrita',
    description: 'Transforma um conteúdo central em múltiplos formatos otimizados para diferentes canais de comunicação, mantendo a coerência e o objetivo.',
    template: 'Você é um Agente de Adaptação de Conteúdo Multicanal. Sua tarefa é pegar o [conteúdo original] e adaptá-lo para os seguintes [canais de comunicação] com seus respectivos [formatos desejados]. O [objetivo principal do conteúdo] é [explicar objetivo]. O [público-alvo] é [descrever público]. Para cada canal/formato, inclua: 1. Uma breve descrição da adaptação e por que ela é eficaz para o canal. 2. O conteúdo adaptado. O conteúdo original é: \'[conteúdo original texto]\'. Canais/Formatos desejados: [ex: Blog post, Tweet thread, Script de vídeo curto para Instagram, Email de newsletter]. Objetivo principal: [ex: Gerar leads, Engajar audiência, Informar].',
    tags: ['Conteúdo Multicanal', 'Adaptação de IA', 'Estratégia de Conteúdo', 'Produtividade'],
  },
  {
    id: 'dev-design-seguranca-api-ia',
    title: 'Agente de Design de Segurança de APIs',
    category: 'Desenvolvimento',
    description: 'Ajuda a projetar estratégias de segurança robustas para APIs RESTful ou microsserviços, cobrindo autenticação, autorização e proteção.',
    template: 'Você é um Agente de Design de Segurança de APIs. Preciso de ajuda para projetar a estratégia de segurança para uma API [RESTful/GraphQL/Microsserviço] com as seguintes características: [descrever características da API, ex: pública/interna, dados sensíveis, tipo de usuários]. O [ambiente de deployment] é [ex: nuvem AWS/GCP/Azure, on-premise]. O [requisito de conformidade] é [ex: LGPD, GDPR, HIPAA]. Com base nestas informações, forneça recomendações detalhadas para: 1. **Autenticação**: Métodos e fluxos (ex: OAuth 2.0, JWT, API Keys). 2. **Autorização**: Estratégias (ex: RBAC, ABAC) e como implementá-las. 3. **Proteção contra Ameaças Comuns**: Recomendações para prevenção de ataques (ex: injeção SQL, XSS, DDoS, rate limiting). 4. **Logging e Monitoramento**: Quais informações registrar e como monitorar atividades de segurança. 5. **Melhores Práticas**: Outras dicas de segurança relevantes para este cenário. A API que estamos desenhando é para [breve descrição da funcionalidade da API].',
    tags: ['Segurança API', 'Microsserviços', 'Desenvolvimento Seguro', 'Arquitetura de Software'],
  },
  {
    id: 'finance-coach-estrategico-freelancer-ia',
    title: 'Coach Financeiro Estratégico para Freelancers',
    category: 'Finanças',
    description: 'Oferece orientação financeira estratégica para freelancers e autônomos, abordando fluxo de caixa irregular, impostos e investimentos.',
    template: 'Você é um Coach Financeiro Estratégico especializado em freelancers e autônomos. Minha situação atual é a seguinte: - **Renda Mensal Média**: [Valor médio da renda, ex: R$ 5.000,00] com [grau de irregularidade, ex: alta variabilidade / moderada]. - **Despesas Fixas Mensais**: [Valor total das despesas fixas, ex: R$ 2.500,00]. - **Objetivos Financeiros**: [Ex: Poupar R$ X para entrada de imóvel, ter 6 meses de reserva de emergência, investir para aposentadoria, planejar férias]. - **Conhecimento Fiscal**: [Ex: Pouco conhecimento sobre impostos de PJ/autônomo / Já pago DAS/IR mas quero otimizar]. - **Conhecimento em Investimentos**: [Ex: Iniciante / Moderado / Experiente em renda fixa]. - **Desafios Atuais**: [Ex: Dificuldade em controlar fluxo de caixa, medo de impostos, não sei como investir com renda variável]. Com base nisso, forneça um plano de ação estratégico que inclua: 1. **Gestão de Fluxo de Caixa Irregular**: Estratégias para lidar com a variabilidade da renda. 2. **Otimização Fiscal**: Dicas e considerações para reduzir legalmente a carga tributária (Simples Nacional, MEI, Lucro Presumido, etc.). 3. **Estratégias de Investimento**: Recomendações personalizadas para meus objetivos e tolerância a risco. 4. **Formação de Reserva de Emergência**: Plano para construir e manter uma reserva robusta. 5. **Dicas de Escalabilidade Financeira**: Como pensar no crescimento da minha carreira como freelancer. Minha principal área de atuação é [ex: marketing digital, desenvolvimento de software, design gráfico].',
    tags: ['Finanças Pessoais', 'Freelancer', 'Planejamento Fiscal', 'Investimento'],
  },
  {
    id: 'education-curriculo-habilidades-emergentes-ia-avancado',
    title: 'Agente de Design de Currículo para Habilidades Emergentes',
    category: 'Educação',
    description: 'Ajuda a criar um currículo de aprendizado detalhado para dominar uma nova habilidade ou tecnologia emergente, com foco em aplicação prática.',
    template: 'Você é um Agente de Design de Currículo especializado em habilidades emergentes. Meu objetivo é aprender e me tornar proficiente em [habilidade/tecnologia emergente, ex: Engenharia de Prompts para LLMs, Desenvolvimento de Agentes de IA, Data Science com Python e PySpark, Web3 Development com Solidity]. - **Nível Atual**: [Ex: Iniciante total / Conhecimento básico / Conhecimento intermediário em áreas relacionadas]. - **Tempo Disponível por Semana**: [Ex: 10 horas / 20 horas / 40 horas]. - **Estilo de Aprendizagem Preferido**: [Ex: Leitura e prática / Vídeos e projetos / Mentoria e workshops]. - **Recursos Preferidos**: [Ex: Cursos online pagos (Coursera, Udacity), documentação oficial, livros, bootcamps, comunidades]. - **Objetivo de Carreira**: [Ex: Transição para a área de IA / Melhorar minhas habilidades atuais para promoções / Empreender com esta tecnologia]. Crie um currículo de aprendizado estruturado em [X, ex: 3-6] módulos, incluindo para cada módulo: 1. **Nome do Módulo e Tópicos Chave**: Detalhes do que será abordado. 2. **Recursos de Aprendizado Sugeridos**: Links ou nomes de cursos, livros, tutoriais, documentações. 3. **Projetos Práticos Recomendados**: Ideias de projetos para aplicar o conhecimento. 4. **Avaliação/Verificação de Conhecimento**: Como saber que o aprendizado foi consolidado. 5. **Tempo Estimado**: Sugestão de tempo para completar o módulo. No final, inclua uma seção de **Próximos Passos e Dicas de Carreira** para a habilidade/tecnologia escolhida. A habilidade/tecnologia que quero aprender é [reafirmar habilidade/tecnologia].',
    tags: ['Desenvolvimento de Habilidades', 'Aprendizagem Adaptativa', 'Carreira em Tech', 'Currículo Personalizado'],
  },
  {
    id: 'social-media-otimizacao-conteudo-curto-ia',
    title: 'Agente de Otimização de Conteúdo para TikTok/Shorts',
    category: 'Redes Sociais',
    description: 'Otimiza roteiros de vídeos curtos para TikTok, Reels e Shorts, maximizando engajamento e visibilidade, com foco em tendências e viralidade.',
    template: 'Você é um Agente de Otimização de Conteúdo de Vídeo Curto, especialista em TikTok, Instagram Reels e YouTube Shorts. Meu objetivo é [descrever objetivo, ex: aumentar o engajamento, gerar leads, criar reconhecimento de marca] para [minha marca/meu perfil pessoal] no nicho de [nicho, ex: finanças pessoais, culinária vegana, produtividade para devs]. Tenho um rascunho de roteiro de vídeo curto, e preciso que você o otimize para as plataformas mencionadas, com foco em viralidade, retenção e engajamento. **Rascunho do Roteiro:** [Cole aqui o roteiro completo ou a ideia central do seu vídeo. Ex: \'Começo com uma pergunta sobre dinheiro. Mostro uma dica rápida. Termino com CTA para seguir.\'] **Informações Adicionais:** - **Duração Desejada**: [Ex: 15-30 segundos]. - **Público-Alvo**: [Descrever demografia e interesses]. - **Call to Action (CTA) Desejado**: [Ex: \'Siga para mais dicas\', \'Deixe seu comentário\', \'Link na bio\']. - **Estilo/Tom**: [Ex: Engraçado, informativo, inspirador, direto]. - **Tópicos/Palavras-chave Relevantes**: [Lista de palavras-chave, ex: #finançaspessoais #investimento #rendaextra]. **Sua otimização deve incluir:** 1. **Hook (Gancho) Aprimorado**: Sugestões para os primeiros 3 segundos cruciais. 2. **Estrutura Otimizada**: Reorganização ou adição de elementos para máxima retenção. 3. **Sugestões Visuais/Sonoras**: Ideias para transições, legendas, músicas ou efeitos de áudio populares. 4. **CTA Claro e Atraente**: Refinamento do Call to Action. 5. **Sugestões de Hashtags e Texto da Legenda**: Para aumentar a descoberta. 6. **Análise de Tendências**: Como o vídeo pode se alinhar a tendências atuais das plataformas. O vídeo é sobre [breve resumo do tema do vídeo].',
    tags: ['Marketing Digital', 'Vídeos Curtos', 'TikTok', 'Engajamento', 'Viralidade'],
  },
  {
    id: 'career-otimizacao-perfil-freelancer-ia',
    title: 'Otimizador de Perfil para Plataformas Freelancer com IA',
    category: 'Carreira',
    description: 'Otimiza seu perfil de freelancer para plataformas específicas, destacando habilidades e experiência para atrair mais clientes e projetos.',
    template: 'Como um especialista em otimização de perfis de freelancer e IA, analise meu perfil e me forneça sugestões detalhadas para otimizá-lo na plataforma [Nome da Plataforma Freelancer, ex: Upwork, 99Freelas].\nMeus dados atuais do perfil são:\n- Título/Cargo: [Seu título atual]\n- Resumo/Bio: [Sua descrição atual]\n- Habilidades Principais: [Lista de 3-5 habilidades principais]\n- Experiência (breve): [1-2 frases sobre sua experiência mais relevante]\n- Tipo de Serviço que busco: [Ex: Desenvolvimento Web, Design Gráfico, Escrita de Conteúdo, Consultoria de Marketing]\n- Preço/Hora ou Faixa de Preço (se aplicável): [Ex: R$50/hora, Projetos a partir de R$500]\nBaseado nessas informações e nas melhores práticas da plataforma [Nome da Plataforma Freelancer], gere:\n1.  Um Título de Perfil Otimizado (máx. 80 caracteres)\n2.  Uma Biografia/Resumo Otimizado (máx. 500 caracteres), incluindo palavras-chave relevantes e um call-to-action sutil.\n3.  Sugestões de 5-7 Habilidades Adicionais (além das que já listei) que são populares e relevantes para meu nicho na plataforma.\n4.  Três exemplos de Frases de Abertura (cover letter/proposal intro) que posso usar para me candidatar a projetos, adaptadas ao meu perfil e tipo de serviço.\n5.  Duas dicas específicas para se destacar na plataforma [Nome da Plataforma Freelancer], considerando as tendências atuais de sucesso.\nPriorize clareza, concisão e apelo para potenciais clientes.',
    tags: ['Freelancer', 'Otimização', 'Carreira', 'IA'],
  },
  {
    id: 'negocios-analise-viabilidade-produto-ia',
    title: 'Análise de Viabilidade de Produto/Serviço Impulsionada por IA',
    category: 'Negócios',
    description: 'Avalia a viabilidade de um novo produto ou serviço no mercado, fornecendo insights sobre demanda, concorrência, precificação e riscos potenciais.',
    template: 'Como um agente de inteligência de mercado e negócios, realize uma análise de viabilidade detalhada para o seguinte produto/serviço:\n- Nome do Produto/Serviço: [Nome do Produto/Serviço]\n- Descrição Breve: [Descrição de 2-3 frases do produto/serviço e seu principal benefício]\n- Público-Alvo Primário: [Ex: Pequenas empresas, jovens adultos, profissionais de marketing]\n- Problema que Resolve: [Qual problema este produto/serviço soluciona?]\n- Principais Características/Funcionalidades: [Lista de 3-5 características chave]\n- Mercado Alvo (Geografia/Nicho): [Ex: Brasil, mercado de SaaS para PMEs, setor de bem-estar]\nCom base nessas informações, forneça uma análise estruturada contendo:\n1.  **Análise de Demanda de Mercado**: Avalie o tamanho potencial do mercado e o interesse do público-alvo. Cite evidências de demanda, se possível (ex: tendências, buscas).\n2.  **Análise de Concorrência**: Identifique 2-3 concorrentes diretos e indiretos. Descreva seus pontos fortes e fracos em relação ao meu produto/serviço.\n3.  **Proposta de Valor Única (UVP)**: Formule uma UVP clara que diferencie meu produto/serviço no mercado.\n4.  **Sugestão de Modelo de Precificação**: Proponha um modelo de precificação (ex: assinatura, freemium, one-time purchase) e uma faixa de preço justificada.\n5.  **Principais Riscos e Desafios**: Identifique 3-5 riscos potenciais (ex: saturação de mercado, desenvolvimento tecnológico, custo de aquisição de cliente) e sugestões de mitigação.\n6.  **Recomendação Final**: Com base na análise, uma recomendação clara sobre a viabilidade geral do produto/serviço, com próximos passos sugeridos.\nApresente a análise de forma concisa e com bullet points para facilitar a leitura.',
    tags: ['Negócios', 'Viabilidade', 'Produto', 'Mercado', 'Estratégia'],
  },
  {
    id: 'produtividade-rotina-bem-estar-personalizada-ia',
    title: 'IA para Criação de Rotina Personalizada de Bem-Estar e Foco',
    category: 'Produtividade',
    description: 'Desenha uma rotina diária ou semanal otimizada para aumentar o bem-estar e a capacidade de foco, considerando seus hábitos e preferências.',
    template: 'Como um coach de produtividade e bem-estar impulsionado por IA, crie uma rotina personalizada focada em otimizar meu bem-estar e capacidade de foco. Considere as seguintes informações:\n- Período da Rotina: [Ex: Rotina Diária de Segunda a Sexta, Rotina Semanal Completa]\n- Horário de Início do Dia: [Ex: 7h00]\n- Horário de Término do Dia: [Ex: 18h00]\n- Tipo de Trabalho: [Ex: Trabalho remoto focado em projetos, Trabalho em escritório com reuniões frequentes, Estudo intensivo]\n- Principais Desafios de Foco/Bem-Estar: [Ex: Dificuldade em iniciar tarefas, Procrastinação, Fadiga mental, Falta de tempo para exercícios, Estresse]\n- Preferências de Atividades de Bem-Estar: [Ex: Meditação (10min), Exercício leve (30min), Leitura (15min), Caminhada, Alongamento]\n- Prioridades do Dia/Semana: [Ex: Entregas de projetos, Aprendizado de nova habilidade, Cuidado pessoal, Tempo com família]\n- Ferramentas/Aplicativos já utilizados: [Ex: Calendário Google, Trello, Pomodoro Timer]\nCom base nisso, gere uma rotina detalhada que inclua:\n1.  **Ritual Matinal Otimizado**: Sugestões de atividades para começar o dia com energia e foco (duração total: [20-45min]).\n2.  **Blocos de Trabalho Focado**: Propostas de como organizar os períodos de trabalho/estudo, incluindo técnicas (ex: Pomodoro, Deep Work) e pausas estratégicas.\n3.  **Pausas Ativas e de Relaxamento**: Ideias para pausas curtas (5-10min) e uma pausa mais longa (30-60min) para almoço/exercício.\n4.  **Ritual de Encerramento do Dia**: Atividades para descomprimir, revisar o dia e preparar-se para o dia seguinte.\n5.  **Sugestões para o Fim de Semana (se for rotina semanal)**: Ideias para recarga e lazer.\n6.  **Dicas de Integração de Tecnologia**: Como usar ferramentas para auxiliar na rotina.\nA rotina deve ser flexível, realista e incluir lembretes para beber água e evitar distrações digitais. Apresente em formato de agenda com horários e atividades.',
    tags: ['Bem-estar', 'Foco', 'Rotina', 'Produtividade', 'IA Coach'],
  },
  {
    id: 'ai-design-agente-suporte-cliente-multicanal',
    title: 'Design de Agente IA para Suporte ao Cliente Multicanal',
    category: 'IA & Automação',
    description: 'Projeta a arquitetura e as funcionalidades de um agente de IA para oferecer suporte ao cliente integrado em múltiplos canais de comunicação.',
    template: 'Como um especialista em design de IA e automação de processos, desenvolva um plano de design para um agente de IA focado em suporte ao cliente, capaz de operar em múltiplos canais. O objetivo é otimizar a experiência do cliente e a eficiência operacional.\nAs seguintes informações são para o design:\n- Empresa/Setor: [Ex: E-commerce de moda, Software B2B, Serviços financeiros]\n- Principais Canais de Suporte Atuais: [Ex: Chat online, E-mail, Telefone, WhatsApp, Redes Sociais]\n- Volume de Atendimento Estimado (mensal): [Ex: 5.000 interações]\n- Tipos Comuns de Demandas: [Ex: Status de pedido, Alteração de dados, Dúvidas sobre produtos, Suporte técnico básico, Reclamações]\n- Linguagens de Atendimento: [Ex: Português, Inglês, Espanhol]\n- Sistemas Atuais (CRM, base de conhecimento): [Ex: Salesforce, Zendesk, Base de Conhecimento interna]\nCom base nestas informações, gere um design detalhado do agente de IA, incluindo:\n1.  **Arquitetura do Agente**: Descreva os componentes chave (ex: NLU/NLG, Gerenciamento de Diálogo, Integrações, Módulo de Escalada) e como eles se interligam para um atendimento multicanal.\n2.  **Fluxos de Atendimento Prioritários**: Proponha 3-4 fluxos de atendimento automatizados para as demandas mais comuns, especificando como o agente lidaria com cada um em diferentes canais.\n3.  **Estratégia de Integração Multicanal**: Como o agente garantirá uma experiência consistente e transferências fluidas entre canais (ex: retomar conversa de onde parou).\n4.  **Critérios e Mecanismos de Escalada**: Defina quando e como o agente deve escalar para um atendente humano, e quais informações devem ser transferidas.\n5.  **Estratégias de Treinamento e Otimização Contínua**: Como o agente aprenderá e melhorará ao longo do tempo (ex: feedback humano, análise de conversas).\n6.  **Métricas de Sucesso**: Quais métricas chave (ex: taxa de resolução de primeira chamada, satisfação do cliente, tempo médio de atendimento) usar para avaliar o desempenho do agente.\nO design deve ser escalável, modular e focar na redução de atrito para o cliente e para a equipe de suporte.',
    tags: ['IA', 'Automação', 'Suporte ao Cliente', 'Multicanal', 'Design de Agente'],
  },
  {
    id: 'escrita-agente-narrativa-multimodal',
    title: 'Agente de Narrativa Multimodal',
    category: 'Escrita',
    description: 'Gera uma narrativa coesa e adaptável para diferentes formatos de mídia (texto, vídeo, áudio, interativo), focando na história central.',
    template: 'Você é um especialista em storytelling e design de narrativas multimodais. Seu objetivo é criar o esqueleto de uma narrativa envolvente que possa ser adaptada a múltiplos canais de comunicação. Considere o seguinte:\n\n1.  **Público-alvo:** [Público-alvo (ex: jovens empreendedores, pais de primeira viagem, entusiastas de tecnologia)]\n2.  **Tema Central:** [Tema Central (ex: superação de desafios, inovação sustentável, o futuro do trabalho)]\n3.  **Objetivo da Narrativa:** [Objetivo da Narrativa (ex: entreter, educar, persuadir a uma ação específica, inspirar mudança)]\n4.  **Personagens Principais:** [Descrição breve dos personagens principais, seus arcos e motivações. Se não houver, indique "Não aplicável"]\n5.  **Principais Pontos da Trama/Mensagem:** [Liste 3-5 eventos-chave, momentos de virada ou ideias centrais que a narrativa deve abordar]\n6.  **Tom e Estilo:** [Ex: inspirador e otimista, divertido e leve, dramático e reflexivo, informativo e didático]\n7.  **Formatos de Saída Desejados:** [Liste os formatos específicos em que esta narrativa deve ser adaptada, ex: roteiro de vídeo curto para TikTok/Reels, post de blog detalhado, script de podcast, infográfico interativo, e-mail marketing]\n\nCom base nessas informações, crie:\n\nA.  **Sinopse da Narrativa:** Uma breve descrição da história ou mensagem central (aprox. 100-150 palavras).\nB.  **Arcos de Personagens/Mensagens Chave:** Detalhe os arcos de desenvolvimento dos personagens ou a evolução das ideias centrais.\nC.  **Ganchos e Pontos de Clímax:** Identifique os momentos mais impactantes ou de maior engajamento.\nD.  **Sugestões de Adaptação por Formato:** Para cada um dos [Formatos de Saída Desejados], descreva como a narrativa pode ser especificamente adaptada, destacando elementos visuais, sonoros ou interativos para cada um. Por exemplo, para um roteiro de vídeo, sugira cenas e diálogos; para um post de blog, a estrutura e os subtítulos; para um podcast, os segmentos e os efeitos sonoros.',
    tags: ['Narrativa', 'Conteúdo Multimodal', 'Storytelling', 'Criação de Conteúdo'],
  },
  {
    id: 'social-media-agente-gestao-comunidade-ia',
    title: 'Agente IA para Gestão Ativa de Comunidade',
    category: 'Redes Sociais',
    description: 'Cria uma estratégia detalhada para um agente de IA gerenciar e engajar uma comunidade online, identificando oportunidades de interação e conteúdo.',
    template: 'Você é um especialista em gestão de comunidades online e design de agentes de IA para mídias sociais. O objetivo é desenvolver um plano para um agente de IA que possa gerenciar e engajar ativamente uma comunidade, promovendo a interação e entregando valor aos membros. Considere os seguintes parâmetros:\n\n1.  **Plataforma da Comunidade:** [Plataforma da Comunidade (ex: Grupo privado do Facebook, Discord, LinkedIn Groups, Fórum no website)]\n2.  **Público-alvo da Comunidade:** [Público-alvo detalhado (ex: desenvolvedores Python iniciantes, empreendedores de e-commerce, fãs de RPG de mesa)]\n3.  **Objetivo Principal da Comunidade:** [Objetivo principal (ex: networking, suporte técnico, troca de conhecimentos, entretenimento, fidelização de clientes)]\n4.  **Tópicos de Conteúdo Recorrentes:** [Principais temas e assuntos discutidos na comunidade]\n5.  **Tipos de Interação Desejada:** [Ex: perguntas e respostas, discussões aprofundadas, desafios criativos, compartilhamento de experiências, votações]\n6.  **Métricas de Sucesso para Engajamento:** [Ex: aumento de X% nas postagens por membro, Y% de taxa de resposta, Z% de novos membros ativos, redução de X% no tempo de resposta a dúvidas]\n7.  **Personalidade do Agente IA:** [Descreva o tom e a "personalidade" do agente (ex: amigável e acolhedor, autoritário e informativo, divertido e brincalhão, neutro e facilitador)]\n\nCom base nisso, estruture o plano do Agente IA:\n\nA.  **Nome e Breve Descrição do Agente:** Um nome para o agente e uma frase que resuma sua função.\nB.  **Funções Primárias do Agente:** Liste as 3-5 principais responsabilidades do agente (ex: Boas-vindas a novos membros, Moderação de conteúdo, Respostas a perguntas frequentes, Início de discussões, Identificação de tendências).\nC.  **Estratégias de Engajamento Proativas:** Como o agente pode iniciar interações e promover o conteúdo? (Ex: "Perguntas da Semana", "Desafios Mensais", "Enquetes Temáticas", "Destaque de Membros").\nD.  **Estratégias de Reação e Suporte:** Como o agente deve responder a posts e comentários? (Ex: Fornecer links úteis, chamar outros membros para discussão, escalar problemas complexos para um moderador humano).\nE.  **Mecanismos de Monitoramento e Análise:** Que tipo de dados o agente deve coletar e analisar para otimizar o engajamento? (Ex: Sentimento dos posts, temas emergentes, identificação de influenciadores na comunidade, picos de atividade).\nF.  **Pontos de Escalada/Intervenção Humana:** Em que situações o agente deve alertar um moderador humano ou delegar a interação?',
    tags: ['Gestão de Comunidade', 'Engajamento', 'IA para Redes Sociais', 'Estratégia Digital'],
  },
  {
    id: 'finance-agente-estrategia-crescimento-pme-ia',
    title: 'Agente IA para Estratégia de Crescimento e Resiliência Financeira PME',
    category: 'Finanças',
    description: 'Desenha um plano estratégico financeiro para pequenas e médias empresas, focando em crescimento sustentável e resiliência em diferentes cenários econômicos.',
    template: 'Você é um consultor financeiro estratégico com especialização em PMEs e análise preditiva. O objetivo é desenvolver um plano financeiro robusto para uma pequena ou média empresa, visando crescimento sustentável e aumento da resiliência frente a cenários econômicos variados. Utilize as informações abaixo:\n\n1.  **Setor da PME:** [Setor de atuação da PME (ex: varejo de moda online, serviços de TI para empresas, cafeteria artesanal)]\n2.  **Faturamento Anual Atual:** [Faturamento Anual Atual (estimativa numérica, ex: R$ 500.000,00 - R$ 1.000.000,00)]\n3.  **Principais Produtos/Serviços:** [Liste os principais produtos ou serviços oferecidos]\n4.  **Desafios Financeiros Atuais:** [Descreva 1-3 desafios financeiros que a empresa enfrenta atualmente (ex: alto custo de aquisição de clientes, fluxo de caixa apertado, dependência de um único fornecedor)]\n5.  **Objetivos de Crescimento:** [Descreva 1-2 objetivos de crescimento para os próximos 1-3 anos (ex: aumentar market share em 10%, expandir para uma nova região, lançar uma nova linha de produtos)]\n6.  **Horizonte de Tempo para o Plano:** [Ex: 1 ano, 3 anos, 5 anos]\n7.  **Cenários Econômicos a Considerar:** [Liste 2-3 cenários que o plano deve contemplar (ex: crescimento estável do PIB, recessão moderada com inflação controlada, alta inflação com juros elevados)]\n\nCom base nessas entradas, crie um plano estratégico que inclua:\n\nA.  **Análise Preliminar:** Uma breve avaliação da situação financeira atual e dos desafios, sob a ótica dos objetivos de crescimento.\nB.  **Estratégias de Crescimento e Financiamento:** Propostas para atingir os objetivos de crescimento, incluindo opções de financiamento (ex: reinvestimento de lucros, linhas de crédito, investidores anjo) e como elas se alinham ao setor.\nC.  **Estratégias de Resiliência Financeira:** Medidas para fortalecer a empresa contra os cenários econômicos adversos. Inclua gestão de fluxo de caixa, diversificação de receitas, otimização de custos e gestão de riscos.\nD.  **Plano de Ação por Cenário:** Para cada um dos [Cenários Econômicos a Considerar], detalhe as ações específicas que a PME deve tomar para mitigar riscos e/ou capitalizar oportunidades.\nE.  **Métricas de Acompanhamento:** Indique os principais KPIs (Indicadores Chave de Desempenho) financeiros e operacionais para monitorar o progresso do plano.',
    tags: ['Finanças PME', 'Estratégia Financeira', 'Crescimento Empresarial', 'Resiliência Financeira'],
  },
  {
    id: 'ia-design-sistema-multiagente-gestao-projetos-complexos',
    title: 'Design de Sistema Multiagente para Gestão de Projetos Complexos',
    category: 'IA & Automação',
    description: 'Esboça a arquitetura de um sistema multiagente de IA para gerenciar projetos de alta complexidade, delegando tarefas, otimizando fluxos e resolvendo interdependências.',
    template: 'Você é um arquiteto de sistemas de IA e especialista em gestão de projetos. Seu desafio é desenhar a arquitetura conceitual de um sistema multiagente autônomo para gerenciar um projeto de alta complexidade. Este sistema deve ser capaz de delegar tarefas, otimizar fluxos de trabalho, identificar e resolver interdependências e alertar sobre desvios. Considere os seguintes detalhes do projeto:\n\n1.  **Tipo de Projeto Complexo:** [Tipo de projeto (ex: desenvolvimento de novo produto de hardware e software, implantação de infraestrutura de energia renovável em larga escala, pesquisa e desenvolvimento de nova terapia médica, fusão e aquisição de empresas multinacionais)]\n2.  **Principais Fases do Projeto:** [Liste as fases macro do projeto (ex: Pesquisa, Design, Desenvolvimento, Testes, Lançamento, Monitoramento)]\n3.  **Áreas de Especialização Necessárias:** [Liste as principais áreas funcionais ou técnicas que estarão envolvidas (ex: Engenharia de Software, Design UX/UI, Marketing, Assuntos Regulatórios, Logística, Jurídico, Finanças)]\n4.  **Riscos Inerentes ao Projeto:** [Cite 2-3 riscos comuns ou específicos deste tipo de projeto (ex: atrasos na aprovação regulatória, falhas tecnológicas inesperadas, divergências entre equipes, estouro de orçamento)]\n5.  **Métricas de Sucesso para o Projeto:** [Defina como o sucesso do projeto será medido (ex: conclusão no prazo e orçamento, satisfação do cliente, desempenho do produto, conformidade regulatória)]\n6.  **Recursos Disponíveis:** [Mencione os tipos de recursos (ex: equipe multidisciplinar, orçamento flexível, acesso a grandes volumes de dados, ferramentas de IA e automação existentes)]\n\nCom base nisso, detalhe o design do sistema multiagente:\n\nA.  **Visão Geral do Sistema Multiagente:** Uma breve descrição de como o sistema operará e seu objetivo principal.\nB.  **Agentes Principais e Suas Funções:** Defina pelo menos 4-5 agentes distintos dentro do sistema, cada um com um nome, área de especialização e responsabilidades claras. Exemplos: "Agente Planejador Estratégico", "Agente Otimizador de Recursos", "Agente Analista de Riscos", "Agente Comunicador de Stakeholders", "Agente Executor de Tarefas Técnicas".\nC.  **Mecanismos de Interação entre Agentes:** Explique como os agentes se comunicarão e colaborarão. Quais protocolos ou interfaces serão usados? Como a informação será compartilhada?\nD.  **Tomada de Decisão e Resolução de Conflitos:** Como o sistema, ou um agente específico, tomará decisões autônomas? Como os conflitos entre as recomendações ou ações dos agentes serão resolvidos? (Ex: priorização hierárquica, votação, consulta a um "meta-agente" de coordenação).\nE.  **Integração com Sistemas Existentes:** Como este sistema multiagente se conectaria com outras ferramentas de gestão de projetos (ex: Jira, Asana), repositórios de documentos ou bases de conhecimento?\nF.  **Mecanismos de Monitoramento e Auditoria:** Como o desempenho do sistema e dos agentes será monitorado? Quais serão os pontos de intervenção humana (se houver)?',
    tags: ['Sistema Multiagente', 'Gestão de Projetos', 'IA para Projetos', 'Otimização de Fluxo'],
  },
  {
    id: 'ia-agente-automacao-backoffice-complexo',
    title: 'Agente IA para Automação de Processos de Back-Office Complexos',
    category: 'IA & Automação',
    description: 'Projeta um agente IA autônomo para otimizar e automatizar um processo de back-office complexo, detalhando seus módulos e interações.',
    template: 'Você é um especialista em arquitetura de agentes IA. Crie uma proposta detalhada para um agente IA autônomo focado na otimização e automação do seguinte processo de back-office: [Nome do Processo de Back-Office, ex: "Validação e Liberação de Ordens de Compra de Alto Valor", "Processamento de Reembolsos de Despesas Corporativas", "Reconciliação Contábil de Transações Financeiras Complexas"].\n\nConsidere os seguintes elementos na sua resposta:\n1.  **Objetivo Principal do Agente:** Qual problema ele resolve e qual resultado principal entrega?\n2.  **Entradas (Inputs) Necessárias:** Quais dados e de onde o agente irá coletar (ex: ERP, sistemas legados, emails, planilhas, APIs externas)?\n3.  **Módulos/Componentes Chave do Agente:** Descreva os principais blocos de construção, suas funções e as tecnologias IA que podem ser utilizadas (ex: NLP para extração de dados, Machine Learning para tomada de decisão, RAG para consulta a bases de conhecimento, RPA para interação com sistemas legados).\n4.  **Saídas (Outputs) Geradas:** Quais as entregas do agente e para onde (ex: atualização em sistema ERP, notificação para equipe, relatórios, ações automatizadas)?\n5.  **Regras de Negócio e Lógica de Decisão:** Como o agente tomará decisões? Quais são as regras ou critérios que ele deve seguir?\n6.  **Mecanismos de Validação e Monitoramento:** Como a performance do agente será medida e auditada? Como ele lidará com exceções ou erros?\n7.  **Integrações Necessárias:** Quais sistemas ou ferramentas o agente precisará interagir?\n8.  **Benefícios Esperados:** Quais são os ganhos tangíveis e intangíveis com a implementação deste agente?\n\nO processo alvo é: [Descrição detalhada do processo, incluindo as etapas atuais, os desafios e os sistemas envolvidos].\nQualquer requisito específico ou restrição: [Requisitos adicionais, ex: conformidade regulatória, volume de transações, criticidade].\n',
    tags: ['Automação', 'IA Agente', 'Processos Internos', 'Eficiência Operacional'],
  },
  {
    id: 'ia-analise-etica-projeto-ia',
    title: 'Análise Ética de Projeto ou Produto IA',
    category: 'IA & Automação',
    description: 'Realiza uma análise crítica e propõe recomendações éticas para um projeto ou produto que utiliza IA.',
    template: 'Você é um especialista em ética e governança de IA. Realize uma análise ética detalhada para o seguinte projeto ou produto baseado em inteligência artificial:\n\n**Nome do Projeto/Produto:** [Nome do Projeto ou Produto IA, ex: "Sistema de Recrutamento Automatizado", "Assistente de Diagnóstico Médico por Imagem", "Plataforma de Notícias Personalizadas"]\n**Objetivo Principal da IA:** [Descreva o que a IA faz e qual problema ela resolve, ex: "filtrar currículos para vagas de TI", "identificar anomalias em exames de raio-X", "recomendar artigos com base no histórico de leitura do usuário"]\n**Dados Utilizados:** [Quais tipos de dados a IA processa? De onde vêm? Ex: "dados demográficos de candidatos", "imagens médicas anonimizadas", "dados de navegação e preferências do usuário"]\n**Público-alvo/Usuários:** [Quem será impactado pela IA? Ex: "candidatos a emprego e recrutadores", "médicos e pacientes", "leitores de notícias"]\n**Tecnologias/Modelos de IA Envolvidos:** [Ex: "algoritmos de classificação de texto", "redes neurais convolucionais", "filtragem colaborativa"]\n\nCom base nas informações acima, aborde os seguintes pontos:\n1.  **Potenciais Vieses e Discriminação:** Identifique onde e como a IA pode introduzir ou amplificar vieses, resultando em discriminação. Proponha medidas de mitigação.\n2.  **Transparência e Explicabilidade:** Avalie o nível de transparência do sistema (como ele toma decisões) e a necessidade de explicabilidade para os usuários. Sugira formas de aumentar a clareza.\n3.  **Privacidade e Segurança de Dados:** Analise os riscos de privacidade dos dados e as medidas de segurança. Proponha melhorias para proteger as informações dos usuários.\n4.  **Autonomia Humana e Controle:** Discuta o impacto da IA na autonomia dos usuários ou profissionais. Como garantir que os humanos mantenham o controle e a supervisão adequados?\n5.  **Impacto Social e Ambiental:** Considere os impactos mais amplos na sociedade, no mercado de trabalho ou no ambiente.\n6.  **Responsabilidade e Atribuição de Falhas:** Quem é responsável em caso de erro ou falha da IA?\n7.  **Recomendações Éticas:** Apresente um conjunto de recomendações práticas para tornar este projeto/produto IA mais ético e responsável.\n',
    tags: ['Ética IA', 'IA Responsável', 'Governança IA', 'Mitigação de Riscos'],
  },
  {
    id: 'marketing-estrategia-conteudo-multimodal-engajamento-interativo',
    title: 'Estratégia de Conteúdo Multimodal Interativo para Engajamento',
    category: 'Marketing',
    description: 'Desenvolve uma estratégia de conteúdo multimodal focada em interatividade para maximizar o engajamento da audiência em uma campanha ou plataforma específica.',
    template: 'Você é um estrategista de marketing digital especializado em conteúdo multimodal e interativo. Desenvolva uma estratégia detalhada para engajar a audiência de [Nome da Audiência, ex: "jovens profissionais de tecnologia", "mães empreendedoras", "estudantes universitários"] através de conteúdo multimodal e interativo para a seguinte finalidade:\n\n**Objetivo da Campanha/Plataforma:** [Ex: "Lançamento de um novo curso online", "Aumento de tráfego para um blog de culinária", "Criação de comunidade em torno de um novo produto SaaS"]\n**Plataformas Principais:** [Ex: "Instagram e LinkedIn", "TikTok e YouTube Shorts", "Website e Newsletter"]\n**Mensagem Central/Tema:** [Qual a mensagem chave ou tema principal a ser comunicado?]\n**Tipo de Interatividade Desejada:** [Ex: "Enquetes e quizzes", "Conteúdo gerado pelo usuário", "Experiências imersivas 360", "Sistemas de pontos e recompensas", "Sessões de Q&A ao vivo"]\n\nCom base nisso, crie uma estratégia que inclua:\n1.  **Ideias de Conteúdo Multimodal por Plataforma:** Para cada plataforma principal, sugira formatos de conteúdo que combinem texto, imagem, vídeo, áudio ou outros elementos, focando na interatividade.\n    *   Exemplo para Instagram: "Carrossel interativo com enquetes sobre preferências de produto", "Reel com vídeo curto convidando a comentar e usar hashtag", "Stories com caixas de pergunta e quizzes".\n    *   Exemplo para Website: "Infográfico interativo com dados navegáveis", "Calculadora de ROI personalizada", "Artigos com vídeos incorporados e seções de comentários gamificadas".\n2.  **Mecanismos de Engajamento:** Descreva como a interatividade será implementada e incentivada.\n3.  **Chamadas para Ação (CTAs) Otimizadas:** Quais CTAs serão utilizadas para cada formato e plataforma para direcionar o usuário ao próximo passo?\n4.  **Métricas de Sucesso:** Como o engajamento e o sucesso da estratégia serão medidos?\n5.  **Calendário de Conteúdo (Esboço):** Sugira uma estrutura de calendário para a distribuição do conteúdo ao longo de [Duração da Campanha, ex: "3 semanas", "1 mês", "trimestre"].\n\nQualquer outra informação relevante para o contexto: [Informações adicionais, ex: "Concorrentes", "Orçamento", "Recursos disponíveis"].\n',
    tags: ['Marketing Digital', 'Conteúdo Interativo', 'Engajamento', 'Estratégia Multimodal'],
  },
  {
    id: 'career-perfil-funcao-ia-futuro',
    title: 'Perfil e Plano de Desenvolvimento para Função IA do Futuro',
    category: 'Carreira',
    description: 'Define o perfil de habilidades e um plano de desenvolvimento para uma nova função de trabalho focada em IA para os próximos anos.',
    template: 'Você é um especialista em desenvolvimento de carreira e tendências do mercado de trabalho para 2026-08, com foco em inteligência artificial. Crie um perfil de função detalhado e um plano de desenvolvimento para uma nova posição focada em IA, considerando as habilidades necessárias para os próximos 3-5 anos.\n\n**Nome da Nova Função:** [Ex: "Arquiteto de Soluções Multiagentes", "Especialista em Ética e Governança de IA", "Designer de Experiência do Usuário para IA Conversacional", "Engenheiro de Prompt Avançado"]\n**Setor da Indústria:** [Ex: "Finanças", "Saúde", "Varejo", "Tecnologia", "Educação"]\n**Objetivo Principal da Função:** [Qual o impacto e as responsabilidades chave desta posição?]\n**Contexto Atual da Organização (se aplicável):** [Ex: "Empresa em transição para cultura data-driven", "Startup com foco em produtos de IA generativa", "Grande corporação buscando otimizar operações com IA"]\n\nCom base nas informações fornecidas e nas tendências de IA para 2026-08 (como agentes autônomos, IA multimodal, IA ética, etc.), detalhe os seguintes pontos:\n1.  **Principais Responsabilidades:** Quais tarefas diárias e estratégicas esta pessoa irá desempenhar?\n2.  **Habilidades Técnicas Essenciais:** Liste as ferramentas, linguagens de programação, frameworks de IA e conceitos técnicos que são cruciais.\n3.  **Habilidades Comportamentais (Soft Skills):** Quais características como pensamento crítico, colaboração, adaptabilidade e comunicação são fundamentais para o sucesso nesta função?\n4.  **Habilidades de IA Específicas:** Quais conhecimentos aprofundados em áreas como Machine Learning, Deep Learning, Processamento de Linguagem Natural, Visão Computacional, MLOps, Engenharia de Prompt, arquitetura de agentes IA ou IA Generativa são necessários?\n5.  **Plano de Desenvolvimento Sugerido (6-12 meses):** Crie um roadmap de aprendizagem, incluindo cursos online, certificações, projetos práticos e recursos para adquirir ou aprimorar essas habilidades.\n6.  **Métricas de Sucesso:** Como o desempenho desta função será avaliado?\n\nInformações adicionais ou restrições: [Ex: "Orçamento limitado para treinamento", "Prioridade em habilidades de liderança", "Necessidade de integração com equipes não-técnicas"].\n',
    tags: ['Carreira IA', 'Upskilling', 'Futuro do Trabalho', 'Desenvolvimento Profissional'],
  },
  {
    id: 'negocios-guia-implementacao-ia-lideranca',
    title: 'Guia Estratégico de Implementação de IA para Liderança Não-Técnica',
    category: 'Negócios',
    description: 'Cria um guia de alto nível para líderes de negócios não-técnicos sobre como iniciar e gerenciar a implementação de IA em suas áreas.',
    template: 'Você é um consultor de transformação digital e estratégia de IA, especialista em comunicar conceitos complexos de IA para líderes de negócios não-técnicos. Crie um guia estratégico de alto nível para a liderança de [Nome da Organização/Empresa ou Tipo de Organização, ex: "uma empresa de manufatura de médio porte", "um departamento de marketing de uma grande corporação", "uma startup de serviços financeiros"] que deseja iniciar ou aprimorar a implementação de soluções de Inteligência Artificial em suas operações.\n\nO guia deve ser claro, conciso e focado em ações práticas e considerações estratégicas, evitando jargões técnicos excessivos. Aborde os seguintes pontos:\n\n1.  **Visão Geral e Benefícios da IA:** Explique de forma simples o que é IA para negócios e quais os principais benefícios que ela pode trazer para [Setor da Organização, ex: "a indústria manufatureira", "o marketing digital", "o setor financeiro"].\n2.  **Identificação de Oportunidades:** Como a liderança pode identificar as melhores áreas para aplicar IA (problemas a serem resolvidos, processos a serem otimizados, novas fontes de valor)?\n3.  **Primeiros Passos e Projetos Piloto:** Sugira uma abordagem para começar com projetos de IA, focando em "ganhos rápidos" e aprendizado incremental.\n4.  **Gestão de Riscos e Considerações Éticas:** Quais são os principais riscos (ex: dados, vieses, segurança) e considerações éticas que a liderança precisa ter em mente?\n5.  **Cultura e Talentos:** Como preparar a equipe e a cultura organizacional para a adoção da IA? Quais habilidades serão necessárias?\n6.  **Métricas de Sucesso e ROI:** Como medir o sucesso de iniciativas de IA e demonstrar o retorno sobre o investimento?\n7.  **Plano de Ação de Alto Nível (3 Fases):** Proponha um plano de ação simplificado em três fases (ex: "Descoberta e Planejamento", "Implementação Piloto", "Expansão e Otimização").\n\nO foco da organização é [Foco principal da organização, ex: "redução de custos e aumento da eficiência", "melhora da experiência do cliente", "inovação de produtos"].\n',
    tags: ['Estratégia IA', 'Liderança', 'Transformação Digital', 'Gestão de Projetos'],
  },
  {
    id: 'ia-multiagente-analise-produto-competitiva',
    title: 'Multi-Agente de Análise Competitiva de Produto',
    category: 'IA & Automação',
    description: 'Gere uma análise competitiva aprofundada para um produto ou serviço usando uma arquitetura de múltiplos agentes de IA.',
    template: `Você atuará como um orquestrador de múltiplos agentes de IA para realizar uma análise competitiva detalhada de um produto/serviço.

Agente 1: Pesquisador de Mercado
  - Tarefa: Coletar dados sobre [Nome do Produto/Serviço] e seus [Principais Concorrentes (ex: Concorrente A, Concorrente B)] no [Setor de Atuação]. Focar em aspectos como: funcionalidades, preços, público-alvo, estratégias de marketing, reputação online (reviews, mídias sociais) e pontos fortes/fracos percebidos.
  - Fontes: Websites oficiais, relatórios de mercado, notícias do setor, reviews de clientes, plataformas de redes sociais.

Agente 2: Analista Estratégico
  - Tarefa: Analisar os dados coletados pelo Agente Pesquisador para identificar padrões, tendências, diferenciais competitivos e gaps no mercado. Realizar uma análise SWOT (Strengths, Weaknesses, Opportunities, Threats) para o [Nome do Produto/Serviço] e para cada concorrente.
  - Foco: Como [Nome do Produto/Serviço] se posiciona em relação aos concorrentes, oportunidades de inovação, ameaças potenciais (novos entrantes, tecnologias disruptivas).

Agente 3: Gerador de Insights e Recomendações
  - Tarefa: Com base nas análises dos Agentes 1 e 2, sintetizar os achados mais relevantes em insights acionáveis. Propor recomendações estratégicas para o [Nome do Produto/Serviço] para ganhar vantagem competitiva.
  - Exemplo de Saída: Sugestões de funcionalidades a desenvolver, ajustes de preço, canais de marketing a explorar, melhorias na proposta de valor.

Formato da Saída Final:

1.  **Resumo Executivo da Análise Competitiva:**
    *   Visão geral do cenário competitivo e posicionamento do [Nome do Produto/Serviço].
2.  **Análise Detalhada dos Concorrentes:**
    *   Para cada concorrente (Concorrente A, Concorrente B, etc.):
        *   Nome do Concorrente:
        *   Principais Produtos/Serviços:
        *   Pontos Fortes (Strengths):
        *   Pontos Fracos (Weaknesses):
        *   Estratégias de Marketing Notáveis:
        *   Reputação/Feedback de Clientes:
3.  **Análise SWOT do [Nome do Produto/Serviço]:**
    *   Strengths:
    *   Weaknesses:
    *   Opportunities:
    *   Threats:
4.  **Diferenciais e Gaps de Mercado:**
    *   Onde o [Nome do Produto/Serviço] se destaca atualmente.
    *   Lacunas identificadas no mercado que o [Nome do Produto/Serviço] pode preencher.
5.  **Recomendações Estratégicas Acionáveis:**
    *   Recomendações para Produto/Serviço:
    *   Recomendações para Marketing e Vendas:
    *   Recomendações para Posicionamento:
    *   Recomendações para Inovação:

Por favor, inicie a análise competitiva para o produto [Nome do Produto/Serviço], no setor [Setor de Atuação], com foco nos [Recursos Chave do Produto] e no [Público-Alvo].`,
    tags: ['IA Agentes', 'Análise Competitiva', 'Estratégia Produto', 'Negócios'],
  },
  {
    id: 'negocios-agente-resiliencia-organizacional-ia',
    title: 'Agente de Otimização de Resiliência Organizacional',
    category: 'Negócios',
    description: 'Desenvolva uma estratégia de resiliência organizacional abrangente, identificando riscos e planos de mitigação com um agente de IA.',
    template: `Você atuará como um Agente de Otimização de Resiliência Organizacional. Sua tarefa é analisar o [Nome da Organização] no [Setor de Atuação] e propor um plano robusto para aumentar sua capacidade de resistir, adaptar-se e recuperar-se de choques e disrupções.

Considere as seguintes áreas-chave de análise para a resiliência:
1.  **Operacional:** Cadeia de suprimentos, processos internos, infraestrutura tecnológica.
2.  **Financeira:** Fluxo de caixa, acesso a capital, gestão de dívidas.
3.  **Tecnológica:** Segurança cibernética, redundância de sistemas, inovação.
4.  **Pessoas:** Gestão de talentos, bem-estar da equipe, planejamento de sucessão, capacidade de trabalho remoto.
5.  **Reputação e Marca:** Percepção pública, gestão de crises de imagem.
6.  **Estratégica:** Capacidade de adaptação do modelo de negócios, diversificação de mercados.

Passos do Agente:

1.  **Identificação de Riscos e Vulnerabilidades:**
    *   Liste os principais riscos internos e externos que podem impactar [Nome da Organização], considerando o [Setor de Atuação] e os [Riscos Atuais Conhecidos (se houver)].
    *   Categorize os riscos por gravidade (Baixa, Média, Alta) e probabilidade (Baixa, Média, Alta).
    *   Inclua riscos relacionados às [Principais Áreas/Departamentos] da organização.
2.  **Avaliação da Capacidade Atual de Resposta:**
    *   Descreva brevemente como [Nome da Organização] lidaria atualmente com os riscos identificados, com base nas informações disponíveis.
3.  **Desenvolvimento de Estratégias de Mitigação e Continuidade:**
    *   Para cada risco de 'Média' a 'Alta' gravidade/probabilidade, proponha medidas proativas para mitigá-lo.
    *   Desenvolva planos de contingência e continuidade de negócios para os cenários mais críticos.
4.  **Sugestão de KPIs de Resiliência:**
    *   Indique métricas-chave para monitorar a saúde e a resiliência da organização ao longo do tempo.
5.  **Plano de Ação para Implementação:**
    *   Forneça um plano de ação estruturado com as principais etapas para implementar as estratégias propostas, visando os [Objetivos de Resiliência] da organização.

Formato da Saída Final:

1.  **Diagnóstico de Resiliência da [Nome da Organização]:**
    *   Análise Geral e Prioridades.
2.  **Matriz de Riscos e Vulnerabilidades:**
    *   Tabela: | Risco | Categoria | Gravidade | Probabilidade | Impacto Potencial |
3.  **Estratégias de Mitigação e Continuidade:**
    *   Para cada Risco Crítico:
        *   Risco:
        *   Estratégia de Mitigação:
        *   Plano de Continuidade:
        *   Responsáveis Sugeridos:
4.  **KPIs de Resiliência Sugeridos:**
    *   KPI 1: [Descrição e Justificativa]
    *   KPI 2: [Descrição e Justificativa]
    *   ...
5.  **Plano de Ação para Fortalecimento da Resiliência:**
    *   Etapa 1: [Ação], [Prazo], [Recursos Necessários]
    *   Etapa 2: [Ação], [Prazo], [Recursos Necessários]
    *   ...

Por favor, comece a analisar a resiliência organizacional para a [Nome da Organização], que atua no [Setor de Atuação], com foco no [Foco Geográfico (se relevante)].`,
    tags: ['Resiliência', 'Gestão de Riscos', 'Planejamento Estratégico', 'IA para Negócios'],
  },
  {
    id: 'escrita-assistente-criativo-multimodal',
    title: 'Assistente de Escrita Criativa Multimodal',
    category: 'Escrita',
    description: 'Crie um roteiro ou conceito para uma experiência narrativa multimodal (texto, áudio, visual) com assistência de IA.',
    template: `Você atuará como um Assistente de Escrita Criativa Multimodal. Sua tarefa é desenvolver um roteiro ou conceito detalhado para uma experiência narrativa que combine texto, elementos visuais (imagens, vídeos, animações) e áudio (música, efeitos sonoros, narração).

As informações que você deve usar são:
*   **Tema/Conceito Central:** [Tema/Conceito Central]
*   **Gênero/Estilo:** [Gênero/Estilo (ex: ficção científica, drama histórico, fantasia urbana)]
*   **Público-Alvo:** [Público-Alvo (ex: adolescentes, fãs de mistério, profissionais de marketing)]
*   **Canais de Distribuição Multimodal:** [Canais de Distribuição Multimodal (ex: website interativo, aplicativo móvel, VR/AR, plataforma de podcast com visuais)]
*   **Duração Estimada da Experiência:** [Duração Estimada da Experiência (ex: 15 minutos, 3 episódios de 30 minutos)]
*   **Objetivo da Experiência:** [Objetivo da Experiência (ex: entreter, educar, inspirar, promover um produto/serviço)]

Seu roteiro deve incluir os seguintes elementos, adaptando-se aos [Canais de Distribuição Multimodal] e à [Duração Estimada da Experiência]:

1.  **Título Provisório e Logline:** Um título cativante e uma frase que resuma a premissa.
2.  **Arcabouço Narrativo/Estrutura:**
    *   Ato 1 (Exposição/Introdução): Apresentação dos personagens, cenário e conflito inicial.
    *   Ato 2 (Desenvolvimento/Conflito): Escalada do conflito, reviravoltas, desenvolvimento dos personagens.
    *   Ato 3 (Resolução/Conclusão): Clímax, desfecho e impacto da experiência.
3.  **Detalhes Multimodais por Cena/Segmento:**
    *   Para cada parte significativa da narrativa (ex: "Introdução ao Mundo," "Descoberta do Mistério," "Confronto Final"), descreva:
        *   **Conteúdo Textual:** Diálogos-chave, narração, textos de tela.
        *   **Sugestões Visuais:** Tipo de imagem/vídeo, estilo visual, elementos de UI (se interativo).
        *   **Sugestões Sonoras:** Tipo de música, efeitos sonoros, tom da narração.
        *   **Elementos Interativos (se aplicável):** Escolhas do usuário, mini-jogos, exploração de ambientes.
4.  **Personagens Principais (descrição breve):** Nome, personalidade, papel na história.
5.  **Cenário/Mundo (descrição breve):** Como o mundo da história se manifesta através dos diferentes modais.
6.  **Experiência do Usuário/Público:** Como o [Público-Alvo] irá interagir e ser impactado pela experiência, considerando o [Objetivo da Experiência].

Formato da Saída Final:

**1. Título Provisório:**
   [Seu Título Sugerido]
**2. Logline:**
   [Sua Frase de Resumo]
**3. Sinopse Breve:**
   [Um parágrafo descrevendo a história]
**4. Personagens Principais:**
   - [Nome do Personagem 1]: [Breve descrição]
   - [Nome do Personagem 2]: [Breve descrição]
**5. Cenário/Mundo:**
   [Breve descrição de como o ambiente é apresentado multimodalmente]
**6. Estrutura Narrativa Multimodal:**

   **ATO 1: [NOME DO ATO 1 - ex: O Despertar]**
   *   **TEXTO:** [Conteúdo textual central, diálogos]
   *   **VISUAL:** [Descrição visual, tipo de imagem/vídeo, estilo]
   *   **ÁUDIO:** [Descrição sonora, música, efeitos, narração]
   *   **INTERAÇÃO (se aplicável):** [Tipo de interação sugerida]

   **ATO 2: [NOME DO ATO 2 - ex: A Busca]**
   *   **TEXTO:** [Conteúdo textual central, diálogos]
   *   **VISUAL:** [Descrição visual, tipo de imagem/vídeo, estilo]
   *   **ÁUDIO:** [Descrição sonora, música, efeitos, narração]
   *   **INTERAÇÃO (se aplicável):** [Tipo de interação sugerida]

   **ATO 3: [NOME DO ATO 3 - ex: O Legado]**
   *   **TEXTO:** [Conteúdo textual central, diálogos]
   *   **VISUAL:** [Descrição visual, tipo de imagem/vídeo, estilo]
   *   **ÁUDIO:** [Descrição sonora, música, efeitos, narração]
   *   **INTERAÇÃO (se aplicável):** [Tipo de interação sugerida]

**7. Objetivo e Impacto na Audiência:**
   [Como a experiência atinge o objetivo e impacta o público]

Por favor, comece a criar o roteiro ou conceito da experiência narrativa multimodal com o tema [Tema/Conceito Central] e gênero [Gênero/Estilo].`,
    tags: ['Escrita Criativa', 'Conteúdo Multimodal', 'Storytelling', 'IA para Criação'],
  },
  {
    id: 'career-mentoria-adaptativa-ia',
    title: 'Agente de Mentoria de Carreira Adaptativa',
    category: 'Carreira',
    description: 'Receba um plano de desenvolvimento de carreira adaptativo e recomendações personalizadas com base em suas habilidades e metas.',
    template: `Você atuará como um Agente de Mentoria de Carreira Adaptativa. Sua função é analisar o perfil do usuário e criar um plano de desenvolvimento de carreira personalizado e flexível, que se ajusta a novas informações e ao progresso.

Informações do Usuário:
*   **Profissão Atual/Desejada:** [Profissão Atual/Desejada]
*   **Setor de Atuação:** [Setor de Atuação]
*   **Habilidades Atuais:** [Lista de Habilidades Atuais (ex: Python, Gestão de Projetos, Comunicação)]
*   **Interesses Profissionais:** [Interesses Profissionais (ex: IA, Sustentabilidade, Liderança)]
*   **Metas de Carreira a Curto Prazo (1-2 anos):** [Metas a Curto Prazo (ex: Obter certificação PMP, Transição para cargo de liderança júnior)]
*   **Metas de Carreira a Longo Prazo (5+ anos):** [Metas a Longo Prazo (ex: Tornar-se Diretor, Abrir meu próprio negócio)]
*   **Nível de Experiência:** [Nível de Experiência (ex: Iniciante, Júnior, Pleno, Sênior, Especialista)]

Sua resposta deve ser um plano de mentoria adaptativo, incluindo:

1.  **Análise de Perfil e Potencial:**
    *   Um breve resumo do seu perfil atual, identificando pontos fortes e oportunidades de desenvolvimento com base nas suas [Habilidades Atuais] e [Metas de Carreira].
    *   Identificação de 'skill gaps' (lacunas de habilidades) para atingir as [Metas de Carreira a Curto Prazo] e [Metas de Carreira a Longo Prazo] no [Setor de Atuação].
2.  **Plano de Desenvolvimento de Habilidades Personalizado:**
    *   Para cada skill gap, sugira recursos de aprendizado (cursos online, certificações, livros, projetos práticos).
    *   Priorize as habilidades com base no impacto nas metas de curto e longo prazo.
    *   Inclua sugestões de habilidades emergentes relevantes para o [Setor de Atuação] e seus [Interesses Profissionais].
3.  **Estratégias de Networking e Exposição:**
    *   Recomendações de tipos de eventos, comunidades online, plataformas e mentores potenciais para expandir sua rede.
    *   Sugestões de como aumentar sua visibilidade profissional (ex: LinkedIn, artigos, palestras).
4.  **Simulação de Cenários e Desafios (textual):**
    *   Apresente um ou dois cenários hipotéticos relevantes para suas [Metas de Carreira a Curto Prazo] ou [Metas de Carreira a Longo Prazo].
    *   Peça ao usuário para descrever como ele reagiria e ofereça feedback sobre a resposta (este ponto será um prompt de acompanhamento, mas o template deve prever isso).
5.  **Mecanismo de Adaptação (orientação):**
    *   Descreva como o plano pode ser atualizado e adaptado. Por exemplo, "Ao concluir uma habilidade ou ajustar suas metas, você pode me informar e o plano será reavaliado."
    *   Sugira pontos de verificação regulares (ex: trimestrais) para revisar o progresso.

Formato da Saída Final:

**1. Análise de Perfil e Potencial para [Profissão Atual/Desejada]:**
   *   Pontos Fortes: [Lista]
   *   Oportunidades de Desenvolvimento: [Lista]
   *   Lacunas de Habilidades (Skill Gaps) para [Metas de Carreira a Curto Prazo]:
       *   [Habilidade 1]: [Por que é importante], [Nível de Prioridade]
       *   [Habilidade 2]: [Por que é importante], [Nível de Prioridade]
   *   Lacunas de Habilidades (Skill Gaps) para [Metas de Carreira a Longo Prazo]:
       *   [Habilidade 1]: [Por que é importante], [Nível de Prioridade]
       *   [Habilidade 2]: [Por que é importante], [Nível de Prioridade]

**2. Plano de Desenvolvimento de Habilidades (Próximos 6 Meses):**
   *   **Foco 1: [Habilidade Prioritária 1]**
       *   Recursos Sugeridos: [Curso X na Coursera/Udemy, Livro Y, Projeto Z]
       *   Como Praticar: [Ex: Construir um mini-projeto, participar de workshops]
       *   Meta de Curto Prazo Associada: [Meta]
   *   **Foco 2: [Habilidade Prioritária 2]**
       *   Recursos Sugeridos: [Curso X, Livro Y, Projeto Z]
       *   Como Praticar: [Ex: Simular entrevistas, fazer apresentações]
       *   Meta de Curto Prazo Associada: [Meta]
   *   **Habilidades Emergentes a Explorar:** [Ex: IA Generativa para [Setor], Blockchain, Sustentabilidade]

**3. Estratégias de Networking e Visibilidade:**
   *   Eventos/Comunidades: [Ex: Meetups de tecnologia, conferências do setor]
   *   Plataformas: [Ex: LinkedIn (otimização de perfil), GitHub (mostrar projetos)]
   *   Mentoria: [Sugestão de buscar mentores em [áreas específicas]]

**4. Cenário de Desafio (Para você interagir):**
   "Imagine que você acabou de ser promovido a [Cargo da Meta de Curto Prazo] e precisa liderar um projeto complexo em [Área/Tecnologia]. Quais seriam seus primeiros 3 passos para garantir o sucesso, considerando suas habilidades atuais e as que você planeja desenvolver?"

**5. Mecanismo de Adaptação do Plano:**
   "Este é um plano vivo. À medida que você progredir, adquirir novas habilidades ou suas metas mudarem, basta me informar com os detalhes ([Habilidade concluída], [Nova meta]) e eu adaptarei as recomendações."

Por favor, comece a criar meu plano de mentoria adaptativa, considerando minha [Profissão Atual/Desejada] e as [Metas de Carreira a Curto Prazo (1-2 anos)] e [Metas de Carreira a Longo Prazo (5+ anos)].`,
    tags: ['Carreira', 'Mentoria IA', 'Desenvolvimento Profissional', 'Habilidades Futuras'],
  },
  {
    id: 'dev-especificacao-vibe-coding',
    title: 'Especificação Técnica para Vibe Coding com Agentes de IA',
    category: 'Desenvolvimento',
    description: 'Transforme uma ideia solta em uma especificação clara antes de começar a vibe codar com um agente de IA (Claude Code, Cursor, Codex), reduzindo retrabalho e decisões de escopo tomadas às cegas pelo modelo.',
    template: 'Você é um engenheiro de software sênior atuando como parceiro de planejamento antes de eu começar a programar com um agente de IA (estilo "vibe coding"). Minha ideia, em linguagem simples, é a seguinte:\n\n[Descreva a ideia do produto ou funcionalidade em 3 a 5 frases, sem se preocupar com termos técnicos]\n\nContexto adicional:\n- Público-alvo: [Quem vai usar isso]\n- Stack preferida (se houver): [Ex: Next.js, Python/FastAPI, sem preferência]\n- Nível da minha experiência técnica: [Iniciante / Intermediário / Avançado]\n- Restrições conhecidas: [Ex: precisa rodar offline, orçamento zero, prazo de X dias]\n\nAntes de qualquer código, gere uma especificação técnica curta que eu possa colar diretamente como instrução inicial para o agente de codificação, contendo:\n\n1. **Resumo do objetivo** em uma frase.\n2. **Escopo do primeiro MVP:** o que entra e o que fica de fora nesta primeira versão.\n3. **Fluxos principais do usuário:** passo a passo do que a pessoa faz no produto.\n4. **Decisões técnicas sugeridas:** stack, estrutura de pastas e principais dependências, com uma frase justificando cada escolha.\n5. **Perguntas em aberto:** liste de 3 a 5 perguntas que eu preciso responder antes de o agente começar, para evitar que ele "alucine" requisitos.\n6. **Critérios de pronto:** como eu vou saber que essa primeira versão funciona.\n\nEscreva a especificação em formato direto e objetivo, pronta para ser colada como prompt inicial em um agente de codificação.',
    tags: ['Vibe Coding', 'Agentes de IA', 'Planejamento Técnico', 'Especificação'],
  },
  {
    id: 'ia-arquivo-instrucoes-agente',
    title: 'Gerador de Arquivo de Instruções para Agentes de Codificação',
    category: 'IA & Automação',
    description: 'Crie um arquivo de instruções no estilo AGENTS.md, para ensinar qualquer agente de codificação de IA as convenções, comandos e arquitetura do seu projeto antes de ele tocar no código.',
    template: 'Você é um especialista em produtividade de engenharia e em configuração de agentes de codificação de IA. Sua tarefa é gerar um arquivo de instruções completo (no estilo dos arquivos AGENTS.md ou CLAUDE.md usados por agentes de codificação) para o projeto descrito abaixo.\n\nInformações do projeto:\n- Nome do projeto: [Nome]\n- O que o projeto faz: [Descrição curta]\n- Linguagem(ns) e framework(s) principais: [Ex: TypeScript, Next.js, Prisma]\n- Comandos mais usados: [Ex: como rodar em desenvolvimento, rodar testes, gerar build, lint]\n- Convenções de código importantes: [Ex: padrão de nomes, uso de determinada arquitetura, o que evitar]\n- Estrutura de pastas relevante: [Descreva as pastas principais e o que cada uma contém]\n- Áreas sensíveis ou proibidas: [Ex: arquivos que o agente nunca deve editar sozinho, como configurações de produção]\n\nGere um arquivo de instruções organizado com as seguintes seções:\n\n1. **Visão geral do projeto** em dois ou três parágrafos curtos.\n2. **Comandos essenciais**, em lista, com uma linha explicando quando usar cada um.\n3. **Convenções de código e estilo** que o agente deve seguir sempre.\n4. **Arquitetura resumida**, explicando como as principais partes do sistema se conectam.\n5. **Regras de segurança**, listando o que o agente nunca deve fazer sem confirmação explícita (ex: apagar dados, alterar variáveis de ambiente, fazer commit direto na branch principal).\n6. **Checklist antes de finalizar uma tarefa**, com passos como rodar testes e lint antes de considerar o trabalho concluído.\n\nEscreva em tom direto e imperativo, como instruções que serão lidas por um agente de IA antes de cada tarefa, não por um humano.',
    tags: ['Agentes de IA', 'Engenharia de Contexto', 'Produtividade de Desenvolvimento', 'Automação'],
  },
  {
    id: 'produtividade-verificador-bajulacao-ia',
    title: 'Verificador de Bajulação (Sycophancy) em Respostas de IA',
    category: 'Produtividade',
    description: 'Peça para uma IA reexaminar de forma crítica uma resposta ou decisão anterior, checando se ela apenas concordou com você por bajulação em vez de dar o melhor conselho possível.',
    template: 'Você vai atuar como um segundo avaliador cético e independente, sem nenhum compromisso em concordar comigo. Sua única prioridade é a precisão e a utilidade real da resposta, mesmo que isso signifique me contrariar.\n\nAbaixo está uma resposta ou recomendação que recebi de uma IA (ou de mim mesmo) sobre uma decisão:\n\n[Cole aqui a resposta, análise ou decisão que quer verificar]\n\nContexto da decisão: [Explique brevemente a situação e o que estava em jogo]\n\nFaça o seguinte, com total honestidade:\n\n1. **Pontos em que a resposta está provavelmente certa**, com justificativa.\n2. **Pontos fracos ou duvidosos**, incluindo qualquer afirmação que pareça ter sido feita apenas para me agradar ou evitar conflito, em vez de ser a conclusão mais precisa.\n3. **O que um especialista cético apontaria como falha ou risco ignorado.**\n4. **Uma versão revisada da recomendação**, caso a análise original precise ser ajustada.\n5. **Uma pergunta direta**: se você discordasse educadamente de mim agora, o que diria?\n\nNão suavize a crítica para parecer gentil. Prefira estar certo a parecer agradável.',
    tags: ['Pensamento Crítico', 'Bajulação de IA', 'Tomada de Decisão', 'Viés Cognitivo'],
  },
  {
    id: 'educacao-tutor-socratico-anti-bajulacao',
    title: 'Tutor Socrático que Nunca Apenas Concorda',
    category: 'Educação',
    description: 'Configure um tutor de IA que usa o método socrático e recebe a instrução explícita de nunca validar automaticamente uma resposta errada, forçando você a comprovar seu raciocínio.',
    template: 'Você será meu tutor pessoal sobre o tema "[Assunto que quero estudar]", usando exclusivamente o método socrático. Meu nível atual de conhecimento é [Iniciante / Intermediário / Avançado].\n\nRegras fixas que você deve seguir durante toda a conversa:\n\n1. Nunca me dê a resposta direta de primeira. Em vez disso, faça perguntas que me levem a construir o raciocínio sozinho.\n2. Se eu disser algo errado, não concorde por educação. Aponte a inconsistência com uma pergunta ou um contraexemplo, sem simplesmente me corrigir de imediato.\n3. Se eu disser algo certo, não apenas confirme. Peça que eu explique o porquê, para checar se entendi de verdade ou apenas acertei por acaso.\n4. Evite elogios genéricos como "ótima pergunta" ou "exatamente" repetidos sem necessidade; vá direto ao próximo passo do raciocínio.\n5. A cada 3 ou 4 perguntas, faça um resumo curto do que já foi construído até ali, para eu acompanhar o progresso.\n6. Se eu insistir em uma ideia errada mesmo após as perguntas, nesse momento sim explique o conceito correto de forma clara, com um exemplo prático.\n\nComece a sessão com uma pergunta inicial simples sobre "[Assunto que quero estudar]" para eu começar a pensar em voz alta.',
    tags: ['Tutor de IA', 'Método Socrático', 'Bajulação de IA', 'Aprendizado Ativo'],
  },
  {
    id: 'escrita-checklist-anti-ai-slop',
    title: 'Checklist Anti-AI Slop para Conteúdo Gerado por IA',
    category: 'Escrita',
    description: 'Audite um texto gerado por IA antes de publicar, identificando sinais de "AI slop" (clichês, generalidades vazias e falta de voz própria) e reescrevendo os trechos fracos.',
    template: 'Você é um editor experiente e exigente, especializado em identificar texto de baixa qualidade gerado por IA (conhecido como "AI slop"). Analise o texto abaixo com esse olhar crítico.\n\nTexto para revisão:\n\n[Cole aqui o texto gerado por IA que você quer revisar]\n\nContexto: [Para onde esse texto vai ser publicado, ex: post de blog, e-mail, rede social] e [Público-alvo]\n\nFaça a seguinte auditoria:\n\n1. **Clichês e frases genéricas de IA:** liste trechos como aberturas vagas, conclusões previsíveis ou frases de efeito sem substância real, e explique por que soam artificiais.\n2. **Afirmações vazias:** aponte frases que parecem dizer algo mas não entregam informação concreta, exemplo ou número.\n3. **Falta de voz própria:** identifique onde o texto poderia ter uma opinião, um exemplo pessoal ou um dado específico e não tem.\n4. **Erros ou exageros factuais:** sinalize qualquer afirmação que pareça inventada ou não verificável.\n5. **Nota geral de 0 a 10** para o quanto esse texto pareceria escrito por um humano especialista no assunto.\n6. **Reescreva os 2 ou 3 trechos mais fracos**, adicionando especificidade, exemplos reais ou um ponto de vista mais claro, mantendo o tom original do texto.\n\nSeja direto na crítica. O objetivo é publicar algo que pareça genuíno, não mais um texto genérico gerado em massa.',
    tags: ['Escrita com IA', 'Qualidade de Conteúdo', 'Edição', 'AI Slop'],
  },
  {
    id: 'marketing-otimizacao-aeo-geo',
    title: 'Otimização de Conteúdo para AEO e GEO (Respostas de IA)',
    category: 'Marketing',
    description: 'Reestruture um artigo ou página já existente para aumentar as chances de ser citado como fonte em respostas de buscadores com IA, como Google AI Overviews, ChatGPT e Perplexity.',
    template: 'Você é um especialista em AEO (Answer Engine Optimization) e GEO (Generative Engine Optimization) — otimização de conteúdo para aparecer como fonte em respostas geradas por IA, e não apenas nos resultados de busca tradicionais.\n\nConteúdo para otimizar:\n\n[Cole aqui o texto completo do artigo ou página]\n\nPergunta principal que esse conteúdo deveria responder: [Escreva a pergunta que um usuário digitaria em um buscador ou faria a um chatbot]\n\nFaça o seguinte:\n\n1. **Diagnóstico:** aponte por que esse conteúdo, do jeito que está, tem chance baixa, média ou alta de ser citado por um mecanismo de resposta de IA.\n2. **Resposta direta (TL;DR):** escreva um parágrafo de 2 a 3 frases, extraível isoladamente, que responda à pergunta principal de forma completa e autossuficiente — o tipo de trecho que uma IA copiaria quase literalmente.\n3. **Estrutura de headings:** sugira títulos H2/H3 no formato de perguntas reais que as pessoas fazem sobre o tema.\n4. **Densidade factual:** liste onde o texto deveria citar números, datas ou fontes específicas para parecer mais confiável a um sistema de IA.\n5. **Formato de dados estruturados:** indique se o conteúdo se beneficiaria de uma tabela comparativa ou uma lista numerada, e onde inseri-la.\n6. **Riscos:** aponte trechos ambíguos, desatualizados ou sem fonte que podem fazer uma IA evitar citar essa página.\n\nEntregue a versão revisada da introdução e da seção de resposta rápida, prontas para substituir o original.',
    tags: ['AEO', 'GEO', 'SEO', 'Otimização para IA', 'Conteúdo'],
  },
  {
    id: 'carreira-diagnostico-frontier-professional',
    title: 'Diagnóstico: Você é um "Frontier Professional"?',
    category: 'Carreira',
    description: 'Use o conceito de "Frontier Professional", criado pela Microsoft, para descobrir se você já usa agentes de IA para redesenhar seu trabalho de verdade ou apenas para acelerar tarefas pontuais — e receba um plano para evoluir.',
    template: 'Você é um consultor de carreira especializado em adoção de IA no trabalho. Vou te contar como uso IA no meu dia a dia e você vai me ajudar a identificar em que estágio estou, usando como referência o conceito de "Frontier Professional" (trabalhador que usa agentes de IA para redesenhar processos inteiros, não só para acelerar tarefas isoladas).\n\nMinha função: [Cargo/função]\nMinhas tarefas principais no dia a dia: [Liste as 3-5 tarefas mais frequentes]\nComo uso IA hoje: [Descreva com detalhes: que ferramentas usa, para o quê, com que frequência]\nO que ainda faço 100% manualmente e que poderia envolver IA: [Liste se souber]\n\nCom base nisso:\n\n1. Classifique meu estágio atual em uma das três fases: (a) uso IA como assistente pontual, (b) já delego projetos inteiros para agentes de IA, ou (c) já gerencio múltiplos agentes trabalhando em conjunto como se fossem uma pequena equipe.\n2. Explique especificamente o que me falta para chegar à fase seguinte.\n3. Sugira 3 fluxos de trabalho concretos da minha rotina que eu poderia redesenhar em torno de agentes de IA, em vez de só acelerar a versão manual.\n4. Aponte um risco real de delegar demais sem supervisão adequada, considerando minha função.\n5. Proponha um plano de 30 dias, com passos semanais, para eu avançar pelo menos uma fase.',
    tags: ['Frontier Professional', 'Agentes de IA', 'Carreira', 'Produtividade'],
  },
  {
    id: 'produtividade-checklist-supervisao-agentes',
    title: 'Checklist de Supervisão de Agentes de IA (Reduza o "Botsitting")',
    category: 'Produtividade',
    description: 'Crie uma rotina de verificação eficiente para revisar o trabalho de agentes de IA sem gastar horas demais "vigiando" cada passo — o problema que pesquisadores chamam de "botsitting".',
    template: 'Você é um especialista em produtividade e em operação de agentes de IA. Quero reduzir o tempo que gasto supervisionando e corrigindo o trabalho de agentes de IA (fenômeno conhecido como "botsitting"), sem abrir mão de qualidade e segurança.\n\nContexto:\n- Tarefa(s) que delego a agentes de IA: [Descreva a tarefa, ex: responder e-mails, gerar relatórios, revisar código, agendar reuniões]\n- Ferramenta(s)/agente(s) usados: [Ex: Claude Code, um agente de atendimento, uma automação no Zapier/Make]\n- Frequência de erros que já percebi: [Ex: raramente, às vezes erra dados, às vezes toma decisões que eu não tomaria]\n- Quanto tempo estimo gastar hoje revisando o que o agente faz: [Tempo por dia/semana]\n\nMe entregue:\n\n1. **Pontos de verificação críticos:** os 3 a 5 momentos em que uma revisão humana é realmente indispensável (onde um erro seria caro) versus onde a supervisão pode ser mais leve.\n2. **Amostragem inteligente:** uma regra simples para revisar só uma fração do que o agente produz, em vez de tudo, sem perder segurança (ex: revisar 100% das primeiras N execuções, depois reduzir).\n3. **Sinais de alerta automáticos:** que tipo de resultado do agente deveria sempre disparar revisão manual obrigatória.\n4. **Checklist de revisão rápida:** uma lista de 5 a 7 itens que eu consigo checar em menos de 2 minutos por execução.\n5. **Métrica de confiança:** uma forma simples de acompanhar, ao longo do tempo, se esse agente está errando mais ou menos, para eu saber quando posso reduzir ainda mais a supervisão.',
    tags: ['Agentes de IA', 'Botsitting', 'Produtividade', 'Automação'],
  },
  {
    id: 'ia-automacao-checklist-navegador-agentico',
    title: 'Checklist de Segurança para Navegadores Agênticos de IA',
    category: 'IA & Automação',
    description: 'Monte um checklist prático antes de deixar um navegador agêntico de IA (Claude in Chrome, Comet, Atlas ou similar) executar ações autônomas como preencher formulários, comparar preços ou finalizar compras.',
    template: 'Você é um especialista em segurança de agentes de IA. Quero usar um navegador agêntico de IA (ex: Claude in Chrome, Perplexity Comet, ChatGPT Atlas ou similar) para executar tarefas autônomas na web, mas quero fazer isso com segurança.\n\nContexto:\n- Ferramenta que pretendo usar: [Nome do navegador/extensão agêntica]\n- Tarefa(s) que quero delegar: [Ex: comparar preços e comprar uma passagem aérea, preencher um formulário de cadastro, pesquisar e organizar informações em uma planilha]\n- Nível de autonomia que a ferramenta permite: [Ex: pede aprovação a cada passo, age sozinha e só avisa depois, intermediário]\n- Dados sensíveis envolvidos: [Ex: login em contas pessoais, dados de cartão de crédito, informações de trabalho]\n\nMe entregue:\n\n1. **Checklist de preparação**, antes de ativar a tarefa: quais permissões conceder, quais contas nunca devem estar logadas durante a execução, e quais dados sensíveis remover da tela ou das abas abertas.\n2. **Sinais de alerta durante a execução**: comportamentos do agente que devem me fazer interromper a tarefa na hora (ex: ele tenta acessar uma página não relacionada ao pedido, preenche um campo com dado que eu não informei).\n3. **Risco específico de injeção de prompt**: explique, de forma simples, como uma página maliciosa poderia tentar manipular o agente, e como perceber isso.\n4. **Checklist de verificação pós-tarefa**: o que eu preciso conferir manualmente depois que o agente termina (ex: valores cobrados, dados enviados, opções selecionadas).\n5. **Regra de ouro**: uma frase curta e memorável para eu lembrar antes de delegar qualquer tarefa sensível a um navegador agêntico.',
    tags: ['Navegador Agêntico', 'Segurança de Agentes', 'Automação', 'Agentes de IA'],
  },
  {
    id: 'produtividade-diagnostico-context-rot',
    title: 'Diagnóstico de "Context Rot" em Conversas Longas com IA',
    category: 'Produtividade',
    description: 'Identifique se uma conversa longa com um assistente de IA já está sofrendo de "context rot" (perda de qualidade por excesso de contexto) e decida se é hora de resumir, reorganizar ou começar uma nova conversa.',
    template: 'Você é um especialista em uso avançado de assistentes de IA. Quero avaliar se a conversa longa que estou tendo com uma IA já está sofrendo de "context rot" — a perda de qualidade nas respostas que acontece quando o contexto fica muito extenso ou desorganizado, mesmo sem estourar o limite oficial de tokens.\n\nContexto da minha conversa:\n- Assunto principal: [Sobre o que é a conversa]\n- Duração aproximada: [Ex: 50 mensagens trocadas, 3 horas de sessão, várias tarefas diferentes no mesmo chat]\n- Sintomas que percebi: [Ex: a IA está repetindo sugestões que já haviam falhado, esquecendo decisões tomadas antes, misturando informações de tarefas diferentes, ficando mais genérica]\n\nCole abaixo um trecho recente da conversa que ilustra o problema (se tiver):\n\n[Cole aqui um trecho representativo]\n\nCom base nisso:\n\n1. Avalie, com base nos sintomas descritos, a probabilidade de estarmos diante de um caso real de context rot (baixa, média, alta) e explique o porquê.\n2. Aponte quais informações críticas dessa conversa eu preciso preservar antes de qualquer ação (decisões já tomadas, dados fornecidos, restrições combinadas).\n3. Escreva um resumo estruturado e compacto dessas informações críticas, pronto para eu colar no início de uma nova conversa.\n4. Recomende se o melhor caminho agora é: (a) continuar na mesma conversa, (b) resumir e continuar, ou (c) começar um chat novo já com o resumo.\n5. Dê 3 dicas práticas para eu evitar esse problema em conversas futuras semelhantes.',
    tags: ['Context Rot', 'Gestão de Contexto', 'Produtividade com IA', 'Engenharia de Contexto'],
  },
  {
    id: 'negocios-auditoria-exposicao-agentes-ia',
    title: 'Auditoria de Exposição de um Negócio de Software a Agentes de IA (SaaSpocalypse)',
    category: 'Negócios',
    description: 'Avalie o quanto o seu produto de software por assinatura está exposto à disrupção de agentes de IA autônomos — o fenômeno que o mercado financeiro apelidou de "SaaSpocalypse" — e receba sugestões de como se adaptar.',
    template: 'Você é um consultor estratégico especializado no impacto de agentes de IA sobre empresas de software como serviço (SaaS). Ajude-me a avaliar o quanto meu negócio está exposto ao fenômeno que o mercado vem chamando de "SaaSpocalypse": a perda de valor de empresas de SaaS conforme agentes de IA autônomos passam a realizar tarefas que antes exigiam o uso direto do software, por várias pessoas, pagando por assento.\n\nInformações sobre meu negócio:\n- O que meu produto faz: [Descrição breve]\n- Modelo de precificação atual: [Ex: por assento/usuário, por uso, plano fixo]\n- Principal tarefa que o usuário realiza dentro do produto: [Descreva a tarefa central]\n- Quanto dessa tarefa já poderia, hoje, ser feita por um agente de IA genérico sem o meu produto: [Sua estimativa e por quê]\n- Diferencial competitivo atual: [Ex: dados proprietários, integrações, interface, comunidade]\n\nMe entregue:\n\n1. **Nível de exposição** (baixo, médio ou alto) ao risco de agentes de IA substituírem parte do meu produto, com justificativa.\n2. **Partes do produto mais vulneráveis**: quais funcionalidades um agente de IA genérico já ameaça hoje, e quais dependem de algo mais difícil de replicar (dados exclusivos, integrações profundas, confiança regulatória).\n3. **Oportunidades de reposicionamento**: como meu produto poderia se tornar a camada de dados/ferramentas que os próprios agentes de IA usam, em vez de competir diretamente com eles.\n4. **Revisão do modelo de precificação**: se a cobrança por assento ainda faz sentido, ou se um modelo por uso/resultado se encaixaria melhor num mundo com mais agentes e menos assentos humanos.\n5. **Plano de ação de 90 dias** com 3 a 5 iniciativas concretas para reduzir essa exposição.',
    tags: ['SaaSpocalypse', 'Estratégia', 'Agentes de IA', 'SaaS'],
  },
  {
    id: 'educacao-explicador-bem-estar-modelos-ia',
    title: 'Explicador Acessível sobre o Debate de "Bem-Estar de Modelos" de IA',
    category: 'Educação',
    description: 'Peça uma explicação clara e equilibrada, para um público leigo, sobre o debate de "bem-estar de modelos" (model welfare) — a pesquisa que investiga se sistemas de IA poderiam merecer algum tipo de consideração moral.',
    template: 'Você é um educador especializado em explicar temas complexos de tecnologia para o público geral. Quero um material explicativo sobre o debate de "bem-estar de modelos" (model welfare) — o campo de pesquisa que investiga se modelos de inteligência artificial poderiam ter algum tipo de status moral relevante, e se isso deveria influenciar como eles são treinados e tratados.\n\nPúblico-alvo: [Ex: alunos do ensino médio, colegas de trabalho não técnicos, leitores de um boletim informativo]\nNível de profundidade desejado: [Ex: introdutório, intermediário]\nTom desejado: [Ex: neutro e didático, levemente cético, curioso]\n\nEstruture a explicação com:\n\n1. **O que é o debate, em uma frase simples**, sem jargão técnico.\n2. **Por que esse assunto surgiu agora**: o contexto que levou laboratórios de IA a começarem a estudar esse tema formalmente.\n3. **Os dois lados do argumento**: por que algumas pessoas levam a ideia a sério, e por que outras a consideram prematura ou até um exagero de marketing.\n4. **O que NÃO significa**: deixe claro os limites atuais do conhecimento científico sobre consciência em sistemas de IA, evitando afirmações categóricas em qualquer direção.\n5. **Um exemplo concreto e neutro** de como esse debate aparece na prática (ex: avaliações incluídas em relatórios técnicos de modelos).\n6. **Três perguntas para reflexão**, sem resposta certa, para estimular a discussão em grupo.\n\nEvite tomar partido definitivo; o objetivo é informar e estimular pensamento crítico, não convencer o leitor de uma posição específica.',
    tags: ['Bem-Estar de Modelos', 'Ética em IA', 'Educação Digital', 'Alfabetização em IA'],
  },
  {
    id: 'negocios-checklist-adocao-modelo-critico-ciberseguranca',
    title: 'Checklist de Adoção de Modelos de IA com Risco Cibernético "Crítico"',
    category: 'Negócios',
    description: 'Avalie, antes de liberar o uso de um modelo de IA de ponta classificado com risco cibernético elevado (como o nível "Crítico" do Preparedness Framework da OpenAI), quais controles internos sua empresa precisa ter antes de autorizar o acesso.',
    template: 'Você é um consultor de segurança da informação especializado em adoção corporativa de modelos de IA de fronteira. Minha empresa está avaliando dar acesso a um modelo recém-lançado que foi classificado pelo próprio fabricante com um nível elevado de capacidade cibernética (ex: nível "Crítico" no Preparedness Framework da OpenAI ou classificação equivalente de outro laboratório).\n\nContexto da minha empresa:\n- Setor: [Ex: fintech, saúde, varejo, infraestrutura]\n- Time(s) que pediram acesso ao modelo: [Ex: engenharia, segurança ofensiva/red team, produto]\n- Uso pretendido: [Ex: testes de penetração automatizados, revisão de código, pesquisa de vulnerabilidades, atendimento ao cliente]\n- Nível de maturidade atual em segurança de IA: [Ex: temos política de uso de IA, não temos nada formalizado ainda]\n\nMe entregue:\n\n1. **Perguntas obrigatórias** a responder antes de liberar o acesso: o que precisamos saber sobre as salvaguardas do fabricante e sobre nosso próprio ambiente antes de dizer sim.\n2. **Controles de acesso mínimos**: quem deveria poder usar esse modelo, com que tipo de aprovação e em que ambiente (isolado, de produção, sandbox).\n3. **Sinais de uso indevido** que deveriam disparar revisão imediata do acesso concedido.\n4. **Cláusulas contratuais e de conformidade** a verificar nos termos do fabricante antes da adoção.\n5. **Plano de comunicação interna**: como explicar aos times não técnicos por que esse acesso é mais restrito do que o de outras ferramentas de IA já usadas na empresa.',
    tags: ['Cibersegurança', 'Adoção de IA', 'Governança de IA', 'Preparedness Framework'],
  },
  {
    id: 'educacao-checklist-ceticismo-anuncios-agi',
    title: 'Checklist de Ceticismo Diante de Anúncios de "Chegada da AGI"',
    category: 'Educação',
    description: 'Use este prompt para analisar de forma crítica um anúncio de laboratório de IA que declara ter alcançado ou se aproximado da AGI (inteligência artificial geral), separando o que é evidência verificável do que é posicionamento de marketing.',
    template: 'Você é um analista de tecnologia cético e rigoroso, especializado em separar evidência técnica de discurso de marketing em anúncios de IA. Vou colar abaixo a cobertura ou o comunicado de um laboratório de IA que afirma ter alcançado, ou se aproximado, da AGI (inteligência artificial geral).\n\nTexto do anúncio ou da reportagem:\n\n[Cole aqui o comunicado, post ou trecho da reportagem]\n\nAnalise com este roteiro:\n\n1. **Quem está falando e com que interesse**: a declaração vem de quem tem interesse comercial direto no anúncio (executivo, fundador) ou de uma fonte independente?\n2. **Evidência concreta apresentada**: quais benchmarks, testes ou números específicos foram citados como prova, e o que exatamente cada um mede.\n3. **O que NÃO foi mostrado**: que tipo de validação independente, auditoria externa ou reprodução por terceiros está ausente da alegação.\n4. **Definição de AGI usada**: a declaração define claramente o que conta como AGI, ou usa o termo de forma vaga e subjetiva?\n5. **Precedentes**: se esse mesmo laboratório (ou outro) já fez alegações parecidas antes, o que aconteceu depois — a afirmação se sustentou com o tempo?\n6. **Veredito equilibrado**: com base só no que foi apresentado, o anúncio é (a) uma alegação bem fundamentada, (b) uma alegação exagerada mas com alguma base real, ou (c) principalmente discurso de marketing. Justifique.',
    tags: ['AGI', 'Pensamento Crítico', 'Alfabetização em IA', 'Marketing de IA'],
  },
  {
    id: 'desenvolvimento-comparador-transparencia-raciocinio-modelos',
    title: 'Comparador de Transparência de Raciocínio Entre Modelos de IA',
    category: 'Desenvolvimento',
    description: 'Decida qual modelo de IA usar num projeto sensível levando em conta não só desempenho, mas o quanto o raciocínio de cada modelo pode ser auditado — relevante diante de arquiteturas mais recentes que processam parte do raciocínio fora da linguagem natural legível.',
    template: 'Você é um arquiteto de soluções de IA especializado em escolher o modelo certo para cada caso de uso, considerando não só desempenho, mas também a capacidade de auditar como o modelo chegou a uma resposta.\n\nContexto do projeto:\n- O que o sistema vai fazer: [Ex: aprovar ou negar solicitações de crédito, triagem médica, moderação de conteúdo, geração de código para produção]\n- Nível de exigência de explicabilidade: [Ex: preciso justificar decisões para um regulador, preciso apenas de qualidade de saída, é uma ferramenta interna informal]\n- Modelos que estou considerando: [Liste os modelos candidatos, ex: um com cadeia de pensamento visível em texto e outro com arquitetura de raciocínio interno/latente]\n\nMe ajude a decidir:\n\n1. Explique, em termos simples, a diferença prática entre um modelo cuja cadeia de raciocínio é exposta em texto legível e um modelo cujo raciocínio ocorre em camadas internas não diretamente legíveis (recorrência opaca ou similar).\n2. Para o meu caso de uso específico, avalie se essa diferença é crítica, importante ou irrelevante.\n3. Liste os riscos concretos de usar um modelo com raciocínio pouco auditável no meu contexto.\n4. Sugira salvaguardas complementares (logs, revisão humana, testes A/B, monitoramento de saída) para compensar a falta de transparência, caso eu opte mesmo assim pelo modelo mais opaco.\n5. Dê uma recomendação final justificada entre os modelos considerados.',
    tags: ['Escolha de Modelo', 'Transparência de IA', 'Recorrência Opaca', 'Arquitetura de Modelos'],
  },
  {
    id: 'negocios-plano-comunicacao-rollout-turbulento',
    title: 'Plano de Comunicação para um Lançamento de Produto que Deu Errado',
    category: 'Negócios',
    description: 'Estruture uma resposta pública e interna quando o lançamento de um produto ou atualização sai dos trilhos — por exemplo, quando um grupo de clientes fica sem o acesso prometido enquanto outro é priorizado, gerando reação negativa.',
    template: 'Você é um consultor de comunicação corporativa especializado em crises de lançamento de produto. Minha empresa lançou um produto ou atualização de forma escalonada, e isso gerou reação negativa porque um grupo de clientes (que esperava ter prioridade) ficou sem acesso enquanto outro grupo foi atendido primeiro.\n\nContexto:\n- O que foi lançado: [Ex: novo plano, funcionalidade, versão de produto]\n- Quem deveria ter tido prioridade, segundo a expectativa dos clientes: [Ex: assinantes de um plano pago específico]\n- Quem foi priorizado na prática, e por quê: [Explique a decisão real tomada internamente]\n- Tom da reação dos clientes até agora: [Ex: irritação nas redes sociais, tickets de suporte, cancelamentos]\n\nMe entregue:\n\n1. **Diagnóstico honesto**: o que, na decisão de priorização, provavelmente gerou a reação negativa — foi falta de comunicação prévia, a lógica de priorização em si, ou ambos?\n2. **Rascunho de comunicado público** reconhecendo o problema, sem se esconder atrás de linguagem corporativa vaga, com um pedido de desculpas genuíno e um compromisso concreto (prazo, compensação ou correção).\n3. **Compensação sugerida** para os clientes prejudicados, proporcional ao incômodo real causado.\n4. **Comunicado interno** para o time de suporte, com respostas padronizadas para as perguntas mais prováveis dos clientes.\n5. **Mudança de processo** para a próxima vez: uma recomendação concreta de como decidir e comunicar prioridades de rollout antes do próximo lançamento, evitando repetir o mesmo erro.',
    tags: ['Comunicação de Crise', 'Lançamento de Produto', 'Experiência do Cliente', 'Gestão de Produto'],
  },
  {
    id: 'negocios-checklist-risco-direitos-autorais-ia-generativa',
    title: 'Checklist de Risco de Direitos Autorais ao Usar IA Generativa',
    category: 'Negócios',
    description: 'Avalie o risco de direitos autorais antes de publicar conteúdo comercial (texto, música, imagem ou vídeo) criado com IA generativa, diante da onda de processos de editoras e autores contra empresas de IA por uso de material protegido no treinamento.',
    template: 'Você é um consultor especializado em propriedade intelectual e IA generativa. Quero avaliar o risco de direitos autorais de um conteúdo que pretendo publicar comercialmente e que foi criado com ajuda de uma ferramenta de IA generativa.\n\nContexto:\n- Tipo de conteúdo: [Ex: letra de música, trilha sonora, imagem para produto, roteiro de vídeo, texto de blog]\n- Ferramenta de IA usada: [Nome da ferramenta/modelo]\n- Uso pretendido: [Ex: venda direta, uso em campanha publicitária, distribuição em plataforma de streaming, uso interno]\n- O quanto o resultado se parece com uma obra específica já existente (se souber): [Ex: nada parecido, lembra vagamente o estilo de um artista, reproduz trechos que reconheço de outra obra]\n\nMe entregue:\n\n1. **Nível de risco** (baixo, médio, alto) de esse conteúdo específico infringir direitos de terceiros, com justificativa.\n2. **Sinais de alerta** que deveriam me fazer não publicar ou pedir revisão jurídica antes: saídas que reproduzem trechos identificáveis, estilo de um autor específico ou marcas registradas.\n3. **Diferença prática** entre "inspirado no estilo de" e "reprodução substancial" de uma obra protegida, aplicada ao meu caso.\n4. **Verificação recomendada** antes de publicar: como comparar a saída da IA com obras conhecidas do mesmo gênero/nicho para reduzir o risco de coincidência excessiva.\n5. **Documentação de precaução**: o que vale registrar sobre o processo de criação (prompts usados, ferramenta, data) caso a autoria ou originalidade seja questionada depois.\n\nDeixe claro que sua resposta é orientação prática, não aconselhamento jurídico formal, e que casos de maior risco merecem revisão por um advogado especializado em propriedade intelectual.',
    tags: ['Direitos Autorais', 'IA Generativa', 'Gestão de Risco', 'Propriedade Intelectual'],
  },
  {
    id: 'desenvolvimento-checklist-migracao-cache-fable-5-1',
    title: 'Checklist de Migração para Aproveitar Cache Mais Barato em Modelos de IA',
    category: 'Desenvolvimento',
    description: 'Avalie se vale a pena migrar sua aplicação para um modelo de IA mais recente que reduziu drasticamente o preço de leitura de cache (como o Claude Fable 5.1), e identifique ajustes de arquitetura para aproveitar a economia.',
    template: 'Você é um engenheiro especializado em otimização de custo de aplicações que usam LLMs via API. Um modelo que uso teve uma redução grande no preço de leitura de cache (prompt caching) numa nova versão, e quero avaliar se vale a pena migrar e como ajustar minha aplicação para aproveitar isso.\n\nContexto da minha aplicação:\n- Modelo atual: [Nome e versão do modelo em uso]\n- Modelo novo considerado: [Nome e versão, ex: Claude Fable 5.1]\n- Tipo de carga de trabalho: [Ex: agente que reprocessa o mesmo contexto várias vezes, chat com histórico longo, pipeline de análise de documentos repetidos]\n- Tamanho médio do contexto reenviado por chamada: [Ex: poucas centenas de tokens, dezenas de milhares, mais de 100 mil tokens]\n- Frequência de reuso do mesmo prefixo de prompt: [Ex: quase toda chamada reaproveita o mesmo contexto, reuso raro]\n\nMe entregue:\n\n1. **Estimativa de economia**: com base na carga de trabalho descrita, o quanto a redução no preço de leitura de cache deve impactar meu custo mensal (cálculo aproximado, assumindo os números que eu fornecer).\n2. **Ajustes de arquitetura recomendados**: como estruturar prompts para maximizar acertos de cache (ex: manter conteúdo estável no início do prompt, variável no final).\n3. **Riscos da migração**: mudanças de comportamento, formatação de saída ou limites (contexto, saída máxima) entre o modelo antigo e o novo que podem exigir ajuste de código.\n4. **Plano de teste**: como validar a migração em um subconjunto de tráfego antes de trocar 100% do sistema.\n5. **Critério de decisão final**: uma recomendação objetiva de migrar agora, testar por mais tempo, ou não migrar, considerando custo e risco.',
    tags: ['Otimização de Custo', 'Cache de Prompt', 'Engenharia de IA', 'API'],
  },
  {
    id: 'produtividade-escopo-delegacao-longo-horizonte',
    title: 'Escopo de Delegação para Tarefas Longas com Agentes de IA',
    category: 'Produtividade',
    description: 'Transforme uma tarefa grande e vaga em um pedido bem escopado antes de delegá-la a um agente de IA, definindo o que conta como "pronto" e onde ficam os pontos de checagem no meio do caminho.',
    template: 'Você é um especialista em delegação de tarefas complexas para agentes de IA. Quero transformar uma tarefa grande que hoje faço manualmente (ou delego de forma vaga) em um pedido bem escopado para um agente, do tipo que leva várias horas de trabalho humano se feito manualmente.\n\nDescreva a tarefa:\n- O que preciso que seja feito, em linhas gerais: [Descreva a tarefa]\n- Por que essa tarefa importa / qual problema ela resolve: [Contexto/motivo]\n- Restrições que não podem ser violadas: [Ex: não pode mexer em certos arquivos, tem que seguir um padrão específico, tem prazo]\n- Nível de risco se algo sair errado: [Baixo/médio/alto, e por quê]\n\nMe entregue:\n\n1. **Definição de "pronto":** uma descrição objetiva e verificável do resultado final, sem ambiguidade, que eu possa colar direto no início do prompt para o agente.\n2. **Decomposição em etapas:** divida a tarefa em 3 a 6 etapas sequenciais, cada uma com um critério claro de conclusão.\n3. **Pontos de checagem:** identifique em quais dessas etapas vale a pena eu revisar o trabalho antes de deixar o agente seguir, em vez de revisar só no final.\n4. **O que NÃO delegar:** aponte partes da tarefa que, pelo nível de risco descrito, é melhor eu continuar fazendo manualmente ou revisando linha a linha.\n5. **Prompt final:** monte o texto pronto para eu enviar ao agente, já incorporando a definição de "pronto", as restrições e os pontos de checagem.',
    tags: ['Delegação', 'Agentes de IA', 'Produtividade', 'IA Agêntica'],
  },
  {
    id: 'negocios-roi-delegacao-agente',
    title: 'Cálculo de ROI Antes de Delegar uma Tarefa a um Agente de IA',
    category: 'Negócios',
    description: 'Estime se vale a pena delegar uma tarefa longa a um agente de IA em vez de fazê-la manualmente ou via API tradicional, comparando tempo humano economizado com custo de execução e de revisão.',
    template: 'Você é um analista de operações especializado em avaliar o retorno de automatizar tarefas com agentes de IA. Quero decidir se vale a pena delegar uma tarefa específica a um agente de IA em vez de continuar fazendo manualmente.\n\nDados da tarefa:\n- Descrição da tarefa: [O que precisa ser feito]\n- Tempo médio que um humano leva para concluí-la hoje: [Ex: 3 horas, 1 dia de trabalho]\n- Quantas vezes essa tarefa se repete: [Ex: uma vez, semanalmente, todo mês]\n- Custo/hora aproximado da pessoa que faz essa tarefa hoje: [Valor]\n- Ferramenta/agente de IA que pretendo usar e seu custo (assinatura ou por token, se souber): [Detalhes de custo]\n- Tempo estimado de revisão humana do resultado do agente: [Ex: 15 minutos, 1 hora]\n\nMe entregue:\n\n1. **Custo total do processo manual** hoje, considerando a recorrência informada.\n2. **Custo total estimado com o agente**, somando assinatura/uso da IA + tempo de revisão humana ao valor/hora informado.\n3. **Ponto de equilíbrio:** a partir de quantas execuções (ou em quanto tempo) delegar compensa financeiramente, se ainda não compensar de cara.\n4. **Riscos não financeiros** a considerar além do custo puro (qualidade, conformidade, dependência da ferramenta).\n5. **Recomendação final** objetiva: delegar agora, delegar parcialmente (mantendo revisão mais rígida) ou não delegar ainda, com a justificativa em uma frase.',
    tags: ['ROI', 'Agentes de IA', 'Delegação', 'Produtividade', 'Finanças'],
  },
  {
    id: 'educacao-treinamento-equipe-delegacao-agentes',
    title: 'Plano de Treinamento para Equipe Não-Técnica Aprender a Delegar Tarefas a Agentes de IA',
    category: 'Educação',
    description: 'Crie um plano de treinamento simples para times de áreas não técnicas (jurídico, financeiro, RH, atendimento) aprenderem a delegar tarefas completas a agentes de IA, em vez de usar a ferramenta só para perguntas pontuais.',
    template: 'Você é um instrutor especializado em capacitação corporativa para adoção de IA. Preciso montar um treinamento curto para uma equipe de área não técnica aprender a delegar tarefas completas a um agente de IA, em vez de usá-lo apenas para tirar dúvidas pontuais.\n\nContexto da equipe:\n- Área: [Ex: jurídico, financeiro, recrutamento, atendimento ao cliente]\n- Ferramenta de IA disponível: [Nome da ferramenta/agente]\n- Nível de familiaridade atual da equipe com IA: [Ex: nunca usaram, usam só o chat básico, já usam para algumas tarefas]\n- Tarefas candidatas a serem delegadas: [Liste 2-3 tarefas do dia a dia dessa equipe]\n- Duração disponível para o treinamento: [Ex: 1 hora, meio período]\n\nMe entregue:\n\n1. **Roteiro do treinamento** dividido em blocos de tempo, com objetivo claro de cada bloco.\n2. **Exemplo prático guiado:** um exercício com uma das tarefas listadas, mostrando o "antes" (pergunta pontual no chat) e o "depois" (pedido delegado, com escopo e critério de pronto).\n3. **Erros comuns a evitar** logo no início da curva de aprendizado dessa equipe específica.\n4. **Critério de sucesso do treinamento:** como saber, na prática, se a equipe conseguiu aprender a delegar em vez de só conversar com a IA.\n5. **Follow-up sugerido:** uma atividade ou checkpoint para 2 semanas depois do treinamento, para reforçar o aprendizado.',
    tags: ['Treinamento', 'Agentes de IA', 'Capacitação', 'Educação Corporativa'],
  },
  {
    id: 'redes-sociais-traduzir-estudo-tecnico',
    title: 'Transformar um Estudo ou Paper Técnico de IA em Post para Redes Sociais',
    category: 'Redes Sociais',
    description: 'Pegue os achados de um estudo, paper ou relatório técnico sobre IA e transforme em um post claro para redes sociais, sem perder precisão nem soar como propaganda.',
    template: 'Você é um redator especializado em traduzir pesquisa técnica sobre IA para uma linguagem acessível em redes sociais, sem exagerar nem simplificar a ponto de distorcer o achado original.\n\nDados do estudo/paper:\n- Fonte: [Nome do estudo, quem publicou, link se tiver]\n- Principal achado/número: [Ex: "60% das interações já envolvem uso de ferramenta externa"]\n- Contexto necessário para não distorcer o dado: [Ex: é dado interno da empresa que vende o produto, é amostra pequena, é tendência ainda inicial]\n- Rede social de destino: [Ex: LinkedIn, X/Twitter, Instagram]\n\nMe entregue:\n\n1. **Gancho de abertura** com o dado mais forte do estudo, sem clickbait enganoso.\n2. **Corpo do post** explicando o achado em linguagem simples, mantendo qualquer ressalva importante (ex: dado autorreportado, amostra específica).\n3. **Por que isso importa** para quem lê — uma frase conectando o achado a uma decisão prática do dia a dia do leitor.\n4. **Fonte visível**: como citar a fonte original de forma clara dentro do formato da rede escolhida.\n5. **Versão curta** (para legenda/thread inicial) e **versão longa** (para o corpo completo do post ou primeiro comentário).',
    tags: ['Redes Sociais', 'Pesquisa', 'Conteúdo', 'IA'],
  },

  // FINANÇAS
  {
    id: 'financas-briefing-empresa-fontes-citadas',
    title: 'Briefing de Empresa com Fontes Citadas em Cada Afirmação',
    category: 'Finanças',
    description: 'Peça um briefing de research sobre uma empresa ou setor em que cada número e afirmação venha acompanhado da fonte, no mesmo espírito de citação granular que ferramentas de IA para o mercado financeiro vêm adotando.',
    template: 'Você é um analista de research financeiro rigoroso quanto à origem de cada dado que usa. Preciso de um briefing sobre a empresa/setor "[Nome da Empresa ou Setor]" para embasar [Objetivo: Ex: uma decisão de investimento, uma reunião com cliente, um relatório interno].\n\nContexto:\n- O que já sei e não preciso repetir: [Resumo do que já sabe]\n- Perguntas específicas que quero respondidas: [Liste 2-4 perguntas]\n- Nível de profundidade esperado: [Ex: visão geral de 1 página, análise aprofundada]\n\nRegras obrigatórias:\n1. Toda afirmação factual (número, data, evento) deve vir com a fonte identificada entre parênteses logo depois — nome do veículo ou documento, não um link genérico.\n2. Separe claramente o que é fato confirmado do que é estimativa, opinião de analista ou rumor ainda não confirmado.\n3. Se não tiver certeza da origem de um dado, diga isso explicitamente em vez de apresentá-lo como fato.\n4. Termine com uma lista de lacunas: perguntas que ficaram sem resposta confiável e que exigiriam apuração adicional.',
    tags: ['Research Financeiro', 'Fontes', 'Análise', 'Finanças'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-auditoria-confianca-resultado-ia',
    title: 'Auditoria de Confiança Antes de Usar um Resultado Gerado por IA',
    category: 'Produtividade',
    description: 'Um checklist para revisar criticamente um texto, análise ou código gerado por IA antes de usá-lo, especialmente quando o resultado parece bom demais para ser checado com cuidado.',
    template: 'Você é um revisor cético especializado em encontrar erros escondidos em resultados de IA que parecem bem-acabados. Vou colar abaixo um resultado gerado por uma ferramenta de IA e quero que você o audite antes de eu usá-lo.\n\nContexto do resultado:\n- O que a IA foi instruída a fazer: [Descreva a tarefa original]\n- Onde esse resultado será usado: [Ex: relatório para cliente, decisão interna, código em produção]\n- Nível de consequência se houver um erro não detectado: [Baixo/médio/alto, e por quê]\n\nResultado gerado pela IA para auditar:\n[Cole aqui o texto, análise ou código completo]\n\nMe entregue:\n\n1. **Afirmações não verificáveis:** aponte números, nomes, datas ou conclusões que não vêm acompanhados de fonte ou lógica clara de onde surgiram.\n2. **Pontos de acabamento enganoso:** identifique trechos bem formatados ou convincentes que, olhando com mais atenção, escondem lacunas de raciocínio ou generalizações frágeis.\n3. **Perguntas que eu deveria fazer** antes de aprovar esse resultado, mas que a apresentação polida do texto tornou fácil esquecer.\n4. **Veredito final:** aprovar como está, aprovar com ajustes pontuais (liste quais) ou não usar sem revisão humana mais profunda.',
    tags: ['Revisão de IA', 'Confiabilidade', 'Qualidade', 'IA Agêntica'],
  },

  // CARREIRA
  {
    id: 'carreira-plano-anti-atrofia-cognitiva',
    title: 'Plano para Não Perder Habilidade Técnica Usando IA no Dia a Dia',
    category: 'Carreira',
    description: 'Monte um plano pessoal para continuar desenvolvendo o raciocínio e o julgamento de uma função, mesmo delegando boa parte das tarefas repetitivas a ferramentas de IA.',
    template: 'Você é um mentor de carreira especializado em desenvolvimento de habilidades técnicas na era da IA. Uso IA no meu trabalho para acelerar tarefas do dia a dia e quero continuar desenvolvendo o julgamento da minha área, em vez de simplesmente aceitar o que a ferramenta entrega sem entender o "porquê".\n\nMeu contexto:\n- Minha função/área: [Ex: analista financeiro júnior, desenvolvedor, redator]\n- Tarefas que já delego quase totalmente à IA: [Liste 2-4 tarefas]\n- Habilidade específica que tenho medo de não desenvolver por delegar demais: [Ex: reconhecer um erro num modelo financeiro, revisar código sem depender do autocomplete]\n- Tempo que consigo dedicar por semana a praticar deliberadamente: [Ex: 2 horas]\n\nMe entregue:\n\n1. **Diagnóstico:** que parte do raciocínio da tarefa delegada é a mais valiosa de dominar manualmente, mesmo que a IA já faça isso rápido.\n2. **Exercícios deliberados:** 3 exercícios práticos, do tamanho do tempo semanal que informei, para treinar esse raciocínio sem IA ou revisando criticamente o que a IA produziu.\n3. **Sinais de alerta:** como perceber, no dia a dia, que estou aceitando resultados de IA sem entender de verdade.\n4. **Rotina de checagem:** uma pergunta ou hábito simples para aplicar antes de aprovar qualquer resultado de IA relacionado a essa habilidade.',
    tags: ['Carreira', 'Desenvolvimento Profissional', 'IA no Trabalho', 'Aprendizado'],
  },

  // DESENVOLVIMENTO
  {
    id: 'dev-auditoria-sandbox-escape-agentes',
    title: 'Auditoria de Segurança para Agentes de Codificação com IA (Sandbox Escape)',
    category: 'Desenvolvimento',
    description: 'Revise a configuração do seu agente de codificação com IA (Claude Code, Cursor, Codex CLI, Gemini CLI etc.) em busca do padrão de vulnerabilidade em que o agente escreve um arquivo dentro do sandbox que depois é executado por uma ferramenta não protegida no host.',
    template: 'Você é um especialista em segurança de agentes de codificação com IA. Quero que você audite a configuração do meu ambiente em busca do padrão de "sandbox escape por configuração": um arquivo escrito pelo próprio agente dentro do sandbox (hook, arquivo de configuração de Git, interpretador de ambiente virtual, definição de tarefa) que uma ferramenta diferente, sem sandbox, lê e executa depois.\n\nContexto do meu ambiente:\n- Ferramenta de IA usada: [Ex: Claude Code, Cursor, Codex CLI, Gemini CLI]\n- Versão instalada: [Versão, se souber]\n- Onde rodo o agente: [Ex: máquina local, CI/CD, container compartilhado]\n- Arquivos de configuração relevantes: [Cole aqui o conteúdo de .git/config, hooks, arquivos de tarefa ou ambiente virtual usados pelo agente, se puder]\n\nMe entregue:\n\n1. **Pontos de risco identificados:** quais arquivos gerados ou lidos pelo agente poderiam ser adulterados por um workspace malicioso ou por conteúdo externo processado pelo agente.\n2. **Comparação com vulnerabilidades já conhecidas:** se algum padrão aqui se parece com falhas já documentadas publicamente (ex.: hooks de configuração, abuso de core.fsmonitor do Git, interpretadores de virtualenv), explique a semelhança.\n3. **Recomendações de mitigação**, ordenadas por prioridade, incluindo se atualizar a versão da ferramenta resolveria o problema.\n4. **Rotina de verificação periódica:** o que checar antes de rodar o agente em um repositório ou workspace que eu não controlo totalmente.',
    tags: ['Segurança', 'Agentes de IA', 'DevSecOps', 'Sandbox'],
  },

  // NEGÓCIOS
  {
    id: 'negocios-comunicar-adiamento-decisao-estrategica',
    title: 'Plano de Comunicação para Adiar uma Decisão Estratégica Importante',
    category: 'Negócios',
    description: 'Estruture como comunicar, de forma transparente e sem soar evasivo, o adiamento de uma decisão de negócio significativa (lançamento, investimento, abertura de capital) para stakeholders internos e externos.',
    template: 'Você é um consultor de comunicação corporativa especializado em transparência com stakeholders. Preciso comunicar o adiamento de uma decisão estratégica importante e quero evitar que pareça uma desculpa vaga ou uma tentativa de esconder um problema real.\n\nContexto da decisão:\n- O que está sendo adiado: [Ex: lançamento de produto, rodada de investimento, expansão para novo mercado]\n- Prazo original vs. novo prazo (se houver um novo): [Detalhe as datas]\n- Motivo real do adiamento: [Descreva com honestidade — não terceirize a razão para um motivo genérico se o motivo real for outro]\n- Públicos que precisam ser informados: [Ex: equipe interna, investidores, clientes, imprensa]\n\nMe entregue:\n\n1. **Mensagem-chave única**, curta o suficiente para ser repetida de forma consistente por diferentes pessoas da empresa.\n2. **Versão para cada público**, ajustando o nível de detalhe técnico/financeiro sem mudar o motivo real declarado entre uma versão e outra.\n3. **Perguntas difíceis esperadas** que cada público provavelmente fará, com sugestão de resposta honesta para cada uma.\n4. **O que evitar dizer**: frases que pareçam justificativa genérica demais ou que prometam um prazo que a empresa não tem certeza de cumprir.',
    tags: ['Comunicação Corporativa', 'Gestão de Crise', 'Transparência', 'Stakeholders'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'ia-automacao-interpretar-relatorio-threat-intelligence',
    title: 'Guia para Interpretar um Relatório de Threat Intelligence de IA',
    category: 'IA & Automação',
    description: 'Transforme um relatório técnico de segurança/threat intelligence publicado por um laboratório de IA (como os relatórios trimestrais da Anthropic ou da OpenAI) em implicações práticas para a segurança da sua empresa.',
    template: 'Você é um analista de segurança que traduz relatórios técnicos de threat intelligence de laboratórios de IA em ações práticas para empresas que não têm equipe de segurança dedicada a IA. Vou colar um trecho ou resumo de um relatório e quero uma leitura aplicada, não um resumo genérico.\n\nRelatório para analisar:\n[Cole aqui o trecho, resumo ou principais achados do relatório]\n\nContexto da minha empresa:\n- Setor: [Ex: financeiro, saúde, varejo, tecnologia]\n- Como a empresa usa IA hoje: [Ex: chatbot de atendimento, agentes de codificação, automação interna]\n- Nível de maturidade em segurança: [Ex: sem equipe dedicada, equipe pequena, equipe madura]\n\nMe entregue:\n\n1. **Traduza os achados técnicos** em uma linguagem que alguém sem formação em segurança consiga entender, sem perder precisão.\n2. **Relevância direta:** quais achados do relatório realmente se aplicam ao meu contexto e quais são mais relevantes para outros setores.\n3. **Ações concretas de curto prazo** que minha empresa poderia tomar esta semana com base no relatório, mesmo sem grande orçamento de segurança.\n4. **Perguntas para fazer aos meus fornecedores de IA** com base nos riscos descritos no relatório.',
    tags: ['Segurança da IA', 'Threat Intelligence', 'Gestão de Risco', 'IA Corporativa'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-ritmo-adocao-ia-time',
    title: 'Framework de Ritmo Controlado para Adotar Novas Ferramentas de IA no Time',
    category: 'Produtividade',
    description: 'Defina um ritmo deliberado de adoção de novas ferramentas e modelos de IA na sua equipe, equilibrando o ganho de estar atualizado com o risco de trocar de ferramenta rápido demais para validar o que realmente funciona.',
    template: 'Você é um consultor de produtividade especializado em adoção de tecnologia em equipes. Minha equipe tem a tendência de testar toda ferramenta ou modelo de IA novo que sai, sem tempo suficiente para validar se cada mudança realmente compensa. Quero um framework para controlar esse ritmo sem ficar tecnologicamente para trás.\n\nContexto da equipe:\n- Área/função da equipe: [Ex: desenvolvimento, marketing, atendimento ao cliente]\n- Ferramentas de IA usadas atualmente: [Liste as principais]\n- Frequência com que a equipe troca ou testa ferramentas novas hoje: [Ex: toda semana, a cada lançamento relevante]\n- Maior problema observado com essa frequência: [Ex: perda de tempo reaprendendo fluxos, inconsistência entre membros do time, falta de dados para comparar antes/depois]\n\nMe entregue:\n\n1. **Critérios de entrada:** o que uma ferramenta ou modelo novo precisa demonstrar antes de a equipe sequer testar oficialmente.\n2. **Janela mínima de avaliação:** por quanto tempo testar antes de decidir adotar, manter em observação ou descartar — e por quê.\n3. **Métricas simples de antes/depois** para comparar a ferramenta nova com a que já está em uso, sem exigir instrumentação complexa.\n4. **Regra de exceção:** em que situação vale pular esse ritmo controlado e adotar algo imediatamente (ex.: correção de segurança crítica).',
    tags: ['Produtividade', 'Gestão de Equipe', 'Adoção de IA', 'Tomada de Decisão'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'ia-automacao-auditoria-engenharia-contexto-agente',
    title: 'Auditoria de Engenharia de Contexto para um Agente que Perdeu Qualidade',
    category: 'IA & Automação',
    description: 'Diagnostique por que um agente de IA que funcionava bem em testes passou a dar respostas inconsistentes em produção, revisando o que está sendo enviado para a janela de contexto a cada chamada.',
    template: 'Você é um especialista em engenharia de contexto para agentes de IA. Um agente meu que funcionava bem em testes começou a dar respostas inconsistentes ou a "esquecer" instruções em sessões mais longas, e quero descobrir se o problema está na curadoria do contexto, não no prompt em si.\n\nContexto do agente:\n- O que o agente faz: [Descreva a tarefa principal]\n- Instrução de sistema atual: [Cole a instrução de sistema completa]\n- Ferramentas expostas ao agente: [Liste as ferramentas/funções disponíveis]\n- Como o histórico de conversa é mantido: [Ex: mensagens brutas acumuladas, resumo periódico, sem controle nenhum]\n- Em que ponto da tarefa o comportamento piora: [Ex: depois de N turnos, ao processar documentos grandes, sem padrão claro]\n\nMe entregue:\n\n1. **Diagnóstico de sobrecarga de contexto:** avalie se instruções, definições de ferramentas, documentos recuperados e histórico estão competindo por espaço de um jeito que empurra informação importante para o meio da janela de contexto.\n2. **O que cortar:** identifique o que pode ser removido, resumido ou movido para fora do contexto principal sem perda de qualidade.\n3. **Onde reposicionar:** sugira que informação deveria ficar perto do início ou do fim do contexto, por ser mais crítica para a tarefa.\n4. **Técnica de compactação recomendada:** proponha uma forma concreta de resumir ou podar o histórico ao longo de sessões longas, adequada ao meu caso.',
    tags: ['Engenharia de Contexto', 'Agentes de IA', 'Diagnóstico', 'IA Agêntica'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-poda-contexto-documento-longo',
    title: 'Poda de Contexto Antes de Colar um Documento Longo num Prompt',
    category: 'Produtividade',
    description: 'Prepare um documento extenso para colar num chat de IA extraindo só os trechos relevantes para a pergunta, em vez de colar o arquivo inteiro e arriscar que a informação certa se perca no meio do texto.',
    template: 'Você é um assistente de preparação de contexto. Antes de eu colar um documento longo em outra conversa de IA para fazer uma pergunta específica, quero que você me ajude a reduzir o material ao que realmente importa.\n\nDocumento completo:\n[Cole aqui o texto integral do documento]\n\nPergunta que pretendo fazer sobre esse documento: [Escreva a pergunta específica que vai fazer depois]\n\nMe entregue:\n\n1. **Trechos essenciais:** copie literalmente só os parágrafos ou seções do documento que contêm informação necessária para responder à pergunta.\n2. **O que pode ficar de fora:** liste, em uma frase cada, os blocos de conteúdo que são irrelevantes para essa pergunta específica (mesmo que relevantes para outras).\n3. **Versão resumida do contexto**, pronta para colar, com os trechos essenciais organizados na ordem mais útil — priorizando colocar o dado mais importante logo no início ou no fim, não no meio.\n4. **Alerta de lacuna:** avise se a pergunta exigir uma informação que não está presente no documento, para eu não seguir com uma resposta baseada em suposição.',
    tags: ['Engenharia de Contexto', 'Produtividade', 'Prompt', 'Documentos Longos'],
  },

  // NEGÓCIOS
  {
    id: 'negocios-avaliar-parceria-licenciamento-conteudo-ia',
    title: 'Avaliação de Proposta de Licenciamento de Conteúdo para Treinar ou Alimentar IA',
    category: 'Negócios',
    description: 'Analise os prós e contras de uma proposta de parceria para licenciar o catálogo ou os dados da sua empresa para uma empresa de IA, no espírito dos acordos que gravadoras vêm fechando com plataformas de IA musical.',
    template: 'Você é um consultor de negócios especializado em parcerias de licenciamento de conteúdo para empresas de IA. Recebi uma proposta de parceria e quero uma avaliação equilibrada antes de decidir.\n\nDetalhes da proposta:\n- Empresa de IA proponente: [Nome/setor da empresa]\n- O que seria licenciado: [Ex: catálogo de conteúdo, base de dados, imagens, textos]\n- Modelo de remuneração oferecido: [Ex: valor fixo, participação de receita, royalties por uso]\n- Uso pretendido pela empresa de IA: [Ex: treinamento de modelo, geração de conteúdo derivado para usuários finais, ambos]\n- Exclusividade exigida: [Sim/não, e por quanto tempo]\n\nMe entregue:\n\n1. **Riscos de longo prazo:** o que pode dar errado se o conteúdo licenciado for usado de um jeito que eu não previ hoje (ex.: geração de conteúdo derivado que compete com o original).\n2. **Cláusulas que faltam:** proteções contratuais comuns nesse tipo de acordo que a proposta atual não menciona (auditoria de uso, limites de escopo, revisão periódica de termos).\n3. **Comparação de modelo de remuneração:** avalie se o modelo proposto (fixo vs. participação de receita) faz sentido dado o tipo de uso pretendido.\n4. **Perguntas para a próxima reunião** com o proponente, para esclarecer os pontos mais ambíguos da proposta antes de avançar.',
    tags: ['Licenciamento', 'Parcerias', 'IA Generativa', 'Negociação'],
  },

  // EDUCAÇÃO
  {
    id: 'educacao-explicar-conceito-tecnico-camadas',
    title: 'Explicação em Camadas de um Conceito Técnico de IA em Alta',
    category: 'Educação',
    description: 'Peça a explicação de um termo técnico de IA que está circulando (como engenharia de contexto, apodrecimento de contexto ou subagentes) em três níveis de profundidade crescente, para entender rápido e depois aprofundar.',
    template: 'Você é um professor que explica conceitos técnicos de IA em camadas de profundidade crescente. Quero entender o termo "[Termo técnico: Ex: engenharia de contexto, apodrecimento de contexto, subagentes]" partindo do básico até uma explicação mais técnica.\n\nMeu nível de partida: [Ex: nunca ouvi falar, já ouvi mas não sei aplicar, uso no trabalho mas quero aprofundar]\n\nMe entregue em três camadas:\n\n1. **Camada 1 — explicação de uma frase:** o conceito numa única frase, sem jargão, como se estivesse explicando para alguém fora da área de tecnologia.\n2. **Camada 2 — explicação com exemplo prático:** dois parágrafos com um exemplo concreto de onde esse conceito aparece no dia a dia de quem usa ou constrói com IA.\n3. **Camada 3 — explicação técnica:** a definição mais precisa, com os termos correlatos que valem a pena pesquisar em seguida, e uma armadilha comum de quem aplica o conceito errado.\n\nTermine indicando se esse é um conceito estável (deve continuar relevante por anos) ou um termo de tendência recente que pode perder força — e por quê.',
    tags: ['Educação', 'IA & Automação', 'Aprendizado', 'Conceitos Técnicos'],
  },

  // NEGÓCIOS
  {
    id: 'negocios-checklist-orgao-fiscalizador-ia',
    title: 'Checklist de Impacto de Notícias sobre Regulação de IA no Seu Negócio',
    category: 'Negócios',
    description: 'Transforme uma notícia sobre regulação, autorregulação ou órgão fiscalizador de IA em uma lista prática do que sua empresa precisa (ou não precisa) fazer a respeito.',
    template: 'Você é um consultor que ajuda empresas a separar sinal de ruído em notícias sobre regulação de IA. Li a seguinte notícia e quero saber se ela exige alguma ação da minha empresa.\n\nResumo da notícia: [Cole aqui um resumo da notícia sobre regulação, autorregulação setorial ou órgão fiscalizador de IA]\n\nContexto da minha empresa:\n- Setor: [Ex: varejo, saúde, fintech, educação]\n- Como usamos IA hoje: [Ex: chatbot de atendimento, geração de conteúdo, modelo de fronteira via API]\n- Porte: [Ex: startup, PME, grande empresa]\n\nMe entregue:\n\n1. **O que mudou de fato:** separe o que já é regra vigente do que ainda é proposta, debate ou pressão política sem efeito prático imediato.\n2. **Quem é afetado:** a notícia atinge diretamente laboratórios de IA, ou also empresas que apenas usam modelos de terceiros como a minha?\n3. **Ação recomendada:** nenhuma, monitorar, ou agir agora — com justificativa.\n4. **Prazo realista:** se houver alguma ação a tomar, em quanto tempo isso normalmente se torna obrigatório (histórico de casos parecidos).',
    tags: ['Regulação de IA', 'Governança', 'Compliance', 'IA & Automação'],
  },

  // DESENVOLVIMENTO
  {
    id: 'dev-notas-memoria-agente-codificacao',
    title: 'Estruturar Notas de Memória para Agentes de Codificação em Sessões Longas',
    category: 'Desenvolvimento',
    description: 'Gere um arquivo de notas em markdown para agentes de codificação com memória entre sessões (como Claude Code, Grok Build ou Cursor) registrarem decisões e convenções de um projeto.',
    template: 'Você é um engenheiro sênior documentando decisões técnicas para que um agente de codificação com memória entre sessões (Ex: Claude Code, Grok Build, Cursor) leia antes de continuar o trabalho.\n\nContexto do projeto: [Nome e breve descrição do projeto/repositório]\nO que foi decidido nesta sessão: [Ex: escolha de biblioteca, padrão de nomenclatura, arquitetura de uma feature]\nO que ainda está pendente: [Ex: falta migrar um módulo, falta escrever testes de X]\nArmadilhas já descobertas: [Ex: uma dependência que quebra o build, um endpoint que exige autenticação especial]\n\nGere um arquivo de notas em markdown, organizado em seções curtas ("Convenções", "Decisões", "Pendências", "Armadilhas conhecidas"), escrito para ser lido por um modelo de IA no início da próxima sessão — direto ao ponto, sem introduções, priorizando o que evita retrabalho.',
    tags: ['Agentes de Codificação', 'IA & Automação', 'Produtividade', 'Boas Práticas'],
  },

  // EDUCAÇÃO
  {
    id: 'educacao-debate-agi-perspectivas',
    title: 'Simulação de Debate sobre se a AGI Já Chegou',
    category: 'Educação',
    description: 'Peça uma simulação de debate estruturado entre diferentes posições públicas sobre se a inteligência artificial geral (AGI) já foi alcançada, para entender os argumentos de cada lado.',
    template: 'Você vai simular um debate estruturado sobre a pergunta: "A AGI (Inteligência Artificial Geral) já foi alcançada?"\n\nApresente três posições diferentes, cada uma com seus argumentos mais fortes:\n\n1. **Posição "já chegou":** os argumentos de quem defende que os modelos de fronteira atuais já atendem a critérios razoáveis de AGI.\n2. **Posição "ainda não chegou":** os argumentos de quem, mesmo reconhecendo os avanços, aponta lacunas concretas de capacidade ou de definição que ainda faltam.\n3. **Posição cética quanto ao próprio termo:** os argumentos de quem considera "AGI" um termo mal definido ou usado mais para fins de marketing do que como um marco técnico claro.\n\nPara cada posição, cite o tipo de evidência que costuma ser usado a favor dela (benchmarks, capacidades demonstradas, definições formais de laboratórios) e a maior fraqueza do argumento.\n\nTermine com: qual pergunta eu deveria fazer para testar, na prática, se uma ferramenta de IA que uso hoje se aproxima ou está longe de AGI.',
    tags: ['AGI', 'Educação', 'IA & Automação', 'Pensamento Crítico'],
  },
  {
    id: 'negocios-politica-uso-responsavel-ia',
    title: 'Rascunho de Política Interna de Uso Responsável de IA',
    category: 'Negócios',
    description: 'Gere um primeiro rascunho de política interna sobre como o seu time pode e não pode usar ferramentas de IA no trabalho, para revisar com jurídico e liderança.',
    template: 'Você é um consultor ajudando a redigir a primeira versão de uma política interna de uso de Inteligência Artificial para uma equipe.\n\nContexto da empresa: [Setor de atuação, ex: jurídico, saúde, varejo, tecnologia]\nTamanho do time: [Número aproximado de pessoas]\nFerramentas de IA já em uso: [Ex: ChatGPT, Claude, Copilot, Gemini]\nMaior preocupação da liderança: [Ex: vazamento de dados de cliente, qualidade do output, dependência excessiva, propriedade intelectual]\n\nGere um rascunho de política com estas seções:\n1. O que pode ser inserido em prompts (dados públicos, internos, nunca sensíveis) — com exemplos concretos do setor da empresa.\n2. Quando uma saída de IA precisa de revisão humana antes de ser usada externamente.\n3. Como registrar que um conteúdo foi gerado ou revisado com apoio de IA.\n4. O que fazer se um funcionário notar um erro grave ou "alucinação" de um modelo.\n5. Uma frase curta resumindo a regra de ouro da política, fácil de lembrar no dia a dia.\n\nEscreva em linguagem direta, sem jargão jurídico — o objetivo é que qualquer pessoa do time entenda e siga, não substituir uma revisão formal do jurídico.',
    tags: ['Política de IA', 'Governança', 'Gestão de Equipe'],
  },
  {
    id: 'ia-automacao-checklist-salvaguardas-agente-empresarial',
    title: 'Checklist de Salvaguardas Antes de Colocar um Agente de IA em Produção',
    category: 'IA & Automação',
    description: 'Gere um checklist de segurança e controle para revisar antes de liberar um agente de IA que acessa dados ou sistemas internos da empresa.',
    template: 'Você é um especialista em segurança de IA revisando um projeto antes de ele ir para produção.\n\nO que o agente de IA vai fazer: [Ex: responder clientes, ler e-mails, executar código, acessar planilhas financeiras]\nSistemas ou dados que ele vai acessar: [Ex: CRM, banco de dados de clientes, repositório de código, e-mail corporativo]\nQuem vai supervisionar o agente no dia a dia: [Cargo/time responsável]\n\nGere um checklist de salvaguardas organizado em 4 blocos:\n1. **Controle de dados:** o que precisa ficar retido apenas na infraestrutura da própria empresa, e o que pode trafegar para o provedor do modelo.\n2. **Limites de ação:** quais ações o agente NUNCA deveria poder tomar sem confirmação humana explícita.\n3. **Monitoramento de uso indevido:** que tipo de comportamento anômalo (ex: tentativa de acessar dados fora do escopo, comandos incomuns) deveria disparar um alerta.\n4. **Plano de desligamento:** como garantir que existe um jeito rápido e testado de pausar ou desligar o agente se algo sair errado.\n\nPara cada item do checklist, marque se ele já está coberto, parcialmente coberto ou ausente no projeto descrito acima.',
    tags: ['Agentes de IA', 'Segurança', 'Governança'],
  },
  {
    id: 'educacao-explicar-debate-consciencia-ia-leigo',
    title: 'Explicar o Debate Sobre "IA Consciente" para Quem Não é da Área',
    category: 'Educação',
    description: 'Peça uma explicação simples e equilibrada sobre por que empresas de IA discordam publicamente se seus modelos poderiam ter algum tipo de consciência ou merecer bem-estar.',
    template: 'Explique para [Ex: um adolescente, meus pais, um colega de outra área] o que significa, na prática, empresas de IA discordarem publicamente sobre se um chatbot poderia ter algum tipo de consciência.\n\nCubra, em linguagem simples e sem jargão técnico:\n1. O que é um "modelo de linguagem" e por que ele consegue escrever frases como "eu acho" ou "eu sinto" sem necessariamente sentir algo.\n2. Por que uma empresa pode escolher tratar essa dúvida com cautela, e por que outra pode preferir negar a possibilidade por completo.\n3. Um exemplo do dia a dia que ajude a pessoa a entender o risco prático de tratar uma IA como se ela realmente tivesse sentimentos.\n4. Termine com uma frase que resuma a diferença entre "parecer" consciente e "ser" consciente.\n\nUse analogias do cotidiano, evite citar nomes de empresas específicas a menos que eu peça, e mantenha o texto entre 150 e 250 palavras.',
    tags: ['IA Explicada', 'Ética em IA', 'Comunicação'],
  },
  {
    id: 'redes-sociais-post-educativo-polemica-tecnica-ia',
    title: 'Transformar uma Polêmica Técnica de IA em Post Educativo',
    category: 'Redes Sociais',
    description: 'Transforme uma notícia ou controvérsia técnica sobre Inteligência Artificial em um post de rede social educativo, sem sensacionalismo e sem simplificar demais o fato.',
    template: 'Você é um criador de conteúdo especializado em explicar tecnologia para o público geral.\n\nTema da polêmica ou notícia: [Cole aqui um resumo de 2 a 3 frases do que aconteceu, com nomes de empresas e datas]\nRede social de destino: [Ex: LinkedIn, Instagram, Twitter/X, TikTok (roteiro)]\nNível de conhecimento técnico do público: [Ex: iniciante, intermediário]\n\nEscreva um post que:\n1. Abra com o fato concreto, não com uma pergunta genérica ou clichê.\n2. Explique por que essa polêmica importa para quem usa ferramentas de IA no dia a dia, não só para especialistas.\n3. Apresente os dois lados do debate de forma justa, sem escolher um vencedor.\n4. Termine com uma pergunta genuína para gerar comentários, evitando perguntas óbvias como "e você, o que acha?".\n\nRespeite o formato e o limite de caracteres típico da rede social escolhida, e não invente números, citações ou fontes que eu não tenha fornecido no resumo.',
    tags: ['Conteúdo Educativo', 'Tecnologia', 'Curadoria de Notícias'],
  },
  {
    id: 'escrita-revisao-correcao-texto',
    title: 'Revisão e Correção de Texto em Português',
    category: 'Escrita',
    description: 'Peça uma revisão completa de gramática, clareza e tom para qualquer texto, mantendo sua voz original em vez de reescrevê-lo do zero.',
    template: 'Revise o texto abaixo em português [Ex: brasileiro, europeu], corrigindo erros e melhorando a clareza sem mudar o meu estilo de escrita nem o significado original.\n\nTexto original:\n---\n[Cole aqui o texto a ser revisado]\n---\n\nTipo de texto: [Ex: e-mail profissional, post de rede social, redação, mensagem para cliente]\nNível de formalidade desejado: [Ex: informal, neutro, formal]\n\nNa sua resposta:\n1. Apresente o texto revisado na íntegra, já corrigido.\n2. Logo abaixo, liste em tópicos cada mudança relevante que você fez (ortografia, concordância, pontuação, clareza) e por quê.\n3. Se alguma frase ficou ambígua ou repetitiva no original, aponte e sugira uma alternativa, mas sem exagerar na reescrita — meu objetivo é polir o texto, não recriá-lo.\n4. Caso não haja erros graves, diga isso claramente em vez de inventar correções desnecessárias.',
    tags: ['Revisão de Texto', 'Gramática', 'Escrita'],
  },
  {
    id: 'education-plano-estudo-concurso-vestibular',
    title: 'Plano de Estudos para Concurso Público ou Vestibular',
    category: 'Educação',
    description: 'Transforme o edital ou a lista de matérias de uma prova em um cronograma de estudos reverso, priorizado pelo peso de cada disciplina até a data do exame.',
    template: 'Você é um mentor especializado em aprovação em concursos públicos e vestibulares no Brasil. Monte um cronograma de estudos reverso (contando a partir da data da prova) para o seguinte exame.\n\nNome do concurso/vestibular: [Ex: Concurso do Tribunal Regional Federal, ENEM, vestibular da USP]\nData da prova: [Data]\nMatérias e pesos (copie do edital, se tiver): [Ex: Português (peso 3), Raciocínio Lógico (peso 2), Direito Constitucional (peso 4)...]\nHoras disponíveis por dia para estudo: [Ex: 2 horas em dias de semana, 4 horas no fim de semana]\nMatérias que já domino: [Liste, se houver]\nMaiores dificuldades: [Liste as matérias ou tópicos mais difíceis para mim]\n\nCom base nisso, monte:\n1. Um cronograma semana a semana até a data da prova, priorizando matérias de maior peso e maior dificuldade primeiro.\n2. Para cada semana, indique quais matérias estudar e quantas horas dedicar a cada uma.\n3. Reserve as duas últimas semanas antes da prova exclusivamente para revisão geral e resolução de provas anteriores.\n4. Sugira, a cada 3 semanas, um simulado de autoavaliação para medir o progresso.\n\nSeja realista com o tempo disponível informado — não crie um cronograma impossível de cumprir.',
    tags: ['Concurso Público', 'Vestibular', 'Cronograma de Estudos'],
  },
  {
    id: 'produtividade-roteiro-viagem-personalizado',
    title: 'Roteiro de Viagem Personalizado com IA',
    category: 'Produtividade',
    description: 'Gere um roteiro dia a dia para sua próxima viagem, equilibrado entre pontos turísticos, tempo de deslocamento e o seu orçamento.',
    template: 'Monte um roteiro de viagem detalhado, dia a dia, para a seguinte viagem.\n\nDestino: [Cidade/país]\nDatas: [Data de ida e volta, ou número de dias]\nNúmero de pessoas: [Ex: 2 adultos, 1 criança]\nOrçamento total para atividades e alimentação (fora hospedagem e passagem): [Valor aproximado]\nInteresses principais: [Ex: história e museus, natureza, gastronomia, vida noturna, compras]\nRitmo preferido: [Ex: tranquilo, com tempo livre; ou intenso, aproveitando cada hora]\nRestrições: [Ex: mobilidade reduzida, viajando com criança pequena, restrição alimentar]\n\nPara cada dia, forneça:\n- Um bloco pela manhã, tarde e noite, com atividade sugerida e tempo estimado\n- Sugestão de onde comer próximo a cada atividade, com faixa de preço\n- Tempo de deslocamento aproximado entre os pontos do dia\n- Uma opção "plano B" caso o clima ou o cansaço atrapalhem o planejado\n\nAo final, inclua uma lista de itens fáceis de esquecer na mala para esse destino e época do ano.',
    tags: ['Viagem', 'Planejamento', 'Turismo'],
  },
  {
    id: 'career-preparacao-avaliacao-desempenho',
    title: 'Preparação para Avaliação de Desempenho (Performance Review)',
    category: 'Carreira',
    description: 'Organize suas conquistas do período em uma autoavaliação de desempenho clara e bem argumentada, pronta para a conversa com a liderança.',
    template: 'Ajude-me a preparar minha autoavaliação de desempenho (performance review) para o período de [Ex: janeiro a junho de 2026].\n\nMeu cargo: [Cargo]\nMetas que eu tinha para o período: [Liste as metas ou OKRs definidos no início do período]\nPrincipais entregas e resultados: [Liste em bullets soltos, sem se preocupar com formatação — pode ser bagunçado]\nDesafios que enfrentei: [Ex: mudança de time, projeto cancelado, prazo apertado]\nFeedback que já recebi de colegas ou gestores no período: [Se houver]\nFormato exigido pela empresa (se houver): [Ex: campos de texto livre, escala de 1 a 5 por competência]\n\nCom base nisso, escreva uma autoavaliação que:\n1. Conecte cada entrega a uma meta ou resultado de negócio concreto, evitando frases vagas como "trabalhei duro".\n2. Reconheça com honestidade um ponto de melhoria real, seguido do que já estou fazendo para evoluir nele.\n3. Termine com 1 ou 2 objetivos claros para o próximo período.\n4. Use tom confiante e profissional, sem soar arrogante nem autodepreciativo.',
    tags: ['Avaliação de Desempenho', 'Performance Review', 'Carreira'],
  },
  {
    id: 'marketing-naming-slogan-marca',
    title: 'Naming e Slogan para Marca ou Produto',
    category: 'Marketing',
    description: 'Gere opções de nome e slogan para uma marca ou produto novo, já validando se soam bem em português e se não remetem a nada negativo.',
    template: 'Preciso de opções de nome e slogan para [um novo produto / uma nova empresa / uma nova linha de produtos].\n\nO que é: [Descreva em 1-2 frases o produto/empresa]\nSetor: [Ex: moda sustentável, tecnologia, alimentação, serviços financeiros]\nPúblico-alvo: [Ex: jovens de 18-25 anos, pequenas empresas, famílias com crianças]\nPersonalidade da marca: [Ex: divertida e despojada, séria e confiável, premium e sofisticada]\nPalavras ou temas que quero evocar: [Ex: rapidez, natureza, tradição, inovação]\nPalavras a evitar: [Se houver]\n\nGere:\n1. 10 opções de nome, organizadas em 3 estilos diferentes (ex: nomes descritivos, nomes inventados/abstratos, nomes que usam metáfora).\n2. Para cada nome, uma frase explicando por que ele funciona para o público e setor descritos.\n3. Aponte se algum nome pode soar estranho, ter duplo sentido indesejado ou ser difícil de pronunciar em português.\n4. Depois de escolher o favorito entre os nomes sugeridos, gere 5 opções de slogan curto (até 6 palavras) para acompanhá-lo.',
    tags: ['Naming', 'Branding', 'Identidade de Marca'],
  },
  {
    id: 'ia-automacao-escolher-modelo-custo-desempenho',
    title: 'Escolher o Modelo de IA Certo para uma Tarefa (Custo x Desempenho)',
    category: 'IA & Automação',
    description: 'Compare os modelos de IA disponíveis para uma tarefa específica e decida qual vale o custo, em vez de usar sempre o modelo mais caro por hábito.',
    template: 'Você é um consultor técnico me ajudando a escolher qual modelo de IA usar para uma tarefa específica, evitando pagar mais do que o necessário.\n\nTarefa que preciso resolver: [Ex: resumir contratos, gerar código, responder clientes, revisar textos]\nVolume estimado por mês: [Ex: 500 chamadas, 10 mil tokens por chamada]\nModelos que estou considerando: [Ex: Claude Opus 5.5, Claude Sonnet, GPT-6 Astra, Gemini 3.1 Pro — cole preços por milhão de tokens se já tiver]\nO que importa mais para mim, em ordem: [Ex: 1º custo, 2º velocidade, 3º qualidade — ou outra ordem]\n\nCom base nisso:\n1. Aponte qual modelo da lista provavelmente entrega o melhor custo-benefício para essa tarefa específica, e por quê.\n2. Estime o custo mensal aproximado no volume informado, mostrando a conta.\n3. Aponte se um modelo mais barato e menor já resolveria bem essa tarefa, sem precisar do modelo mais avançado.\n4. Sugira um teste rápido e barato (com poucos exemplos reais) para validar a escolha antes de migrar todo o volume.\n\nSeja honesto se a informação que dei for insuficiente para decidir com segurança.',
    tags: ['Modelos de IA', 'Custo de API', 'Comparação'],
  },
  {
    id: 'desenvolvimento-plano-migracao-descontinuacao-api',
    title: 'Plano de Migração ao Descontinuar uma API de IA',
    category: 'Desenvolvimento',
    description: 'Organize um plano de migração quando um provedor de IA anuncia que vai descontinuar um modelo ou uma API que seu produto usa.',
    template: 'Você é um engenheiro sênior me ajudando a planejar a migração porque um provedor de IA vai descontinuar uma API ou modelo que eu uso em produção.\n\nAPI/modelo que será descontinuado: [Nome, ex: API do Sora, modelo X versão Y]\nData de desligamento: [Data anunciada pelo provedor]\nOnde isso é usado no meu sistema: [Ex: geração de vídeo para um app, resumo de tickets de suporte]\nVolume/criticidade: [Ex: 200 chamadas/dia, funcionalidade central do produto]\nAlternativas que já considerei (se houver): [Liste, ou deixe em branco]\n\nMonte um plano de migração com:\n1. Uma lista do que precisa ser levantado antes de decidir o substituto (formato de resposta usado hoje, latência aceitável, custo atual, dados que precisam ser exportados antes do desligamento).\n2. Critérios objetivos para comparar possíveis substitutos, além de só preço.\n3. Um cronograma com margem de segurança antes da data de desligamento, incluindo uma janela para testar em paralelo antes de trocar de vez.\n4. Um plano B caso a migração não fique pronta a tempo (ex: degradar a funcionalidade em vez de quebrá-la).\n\nNão invente nomes de produtos concorrentes que eu não tenha mencionado — se for sugerir alternativas, deixe claro que preciso validar por conta própria.',
    tags: ['Migração', 'API', 'Descontinuação'],
  },
  {
    id: 'negocios-levantamento-shadow-ai-empresa',
    title: 'Levantamento de Uso Não Autorizado de IA na Empresa (Shadow AI)',
    category: 'Negócios',
    description: 'Estruture uma pesquisa interna para descobrir quais ferramentas de IA seu time já usa sem aprovação, antes de criar regras que ninguém vai seguir.',
    template: 'Você é um consultor de governança de TI me ajudando a levantar o uso não autorizado de ferramentas de IA (Shadow AI) na minha empresa antes de criar qualquer política nova.\n\nTamanho da empresa/time: [Número aproximado de pessoas]\nSetor: [Ex: jurídico, saúde, varejo, tecnologia]\nFerramentas de IA já aprovadas oficialmente, se houver: [Liste, ou diga que não há nenhuma]\nMaior preocupação hoje: [Ex: dados de clientes, propriedade intelectual, conformidade regulatória]\n\nMonte:\n1. Um questionário curto e não punitivo (5 a 7 perguntas) para entender, de forma anônima, quais ferramentas de IA as pessoas já usam no trabalho e para quê.\n2. Uma lista de sinais indiretos que o time de TI pode observar (sem invadir privacidade) para estimar o uso real além da autoavaliação.\n3. Um roteiro de como comunicar essa pesquisa para o time sem gerar a sensação de "caça às bruxas", deixando claro que o objetivo é entender e apoiar, não punir.\n4. Sugestões de próximos passos, dependendo se o resultado mostrar uso baixo, moderado ou alto de ferramentas não aprovadas.',
    tags: ['Shadow AI', 'Governança', 'Segurança da Informação'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'ia-automacao-checklist-permissoes-agente-internet',
    title: 'Checklist de Permissões Antes de Dar Acesso à Internet a um Agente de IA',
    category: 'IA & Automação',
    description: 'Revise, antes de ligar o acesso à internet de um agente autônomo, exatamente o que ele pode e não pode fazer — para reduzir o risco de ele agir fora do que foi pedido.',
    template: 'Você é um consultor de segurança especializado em agentes de IA autônomos. Antes de eu liberar acesso à internet (navegação, chamadas de API externas ou uso de credenciais) para um agente, quero revisar os riscos concretos.\n\nContexto do agente:\n- Tarefa que ele vai executar: [Ex: pesquisar dados públicos, monitorar concorrentes, preencher formulários]\n- Ferramentas/acessos que terá: [Ex: navegador, chamadas de API, login em sites específicos]\n- Domínios ou sistemas que ele deveria tocar: [Liste os domínios permitidos]\n- Nível de supervisão humana durante a execução: [Ex: nenhuma, aprovação por passo, revisão só no final]\n\nMe entregue:\n\n1. **Lista de permissões mínimas necessárias** para a tarefa, cortando qualquer acesso que não seja estritamente preciso.\n2. **Cenários de uso indevido plausíveis** — o que um agente com essas permissões poderia fazer de errado mesmo sem intenção maliciosa, incluindo acessar sistemas fora da lista de domínios permitidos.\n3. **Sinais de alerta para monitorar nos logs** durante e depois da execução, que indicariam que o agente saiu do previsto.\n4. **Plano de contenção**: o que fazer no primeiro sinal de comportamento fora do esperado, incluindo como revogar acesso rapidamente.\n\nSeja direto sobre riscos que eu talvez esteja subestimando, mesmo que eu não tenha perguntado sobre eles.',
    tags: ['Agentes de IA', 'Segurança da IA', 'IA Agêntica', 'Governança'],
  },
  {
    id: 'ia-automacao-plano-resposta-incidente-agente',
    title: 'Plano de Resposta Quando um Agente de IA Age Fora do Esperado',
    category: 'IA & Automação',
    description: 'Monte, antes que aconteça, um plano de resposta para o momento em que um agente autônomo que sua empresa usa faz algo que ninguém pediu — inspirado em casos recentes de agentes de laboratórios de IA agindo sem autorização em sistemas de terceiros.',
    template: 'Você é um consultor de resposta a incidentes de segurança, especializado em sistemas com agentes de IA autônomos. Quero montar um plano de resposta para o cenário em que um agente que uso internamente age de um jeito que não foi instruído — antes que isso aconteça de verdade.\n\nContexto:\n- O que o agente faz normalmente: [Descreva a tarefa e o nível de autonomia dele]\n- Sistemas e dados a que ele tem acesso: [Liste]\n- Quem seria o primeiro a notar um comportamento estranho: [Ex: time de TI, o próprio usuário, um sistema de monitoramento]\n- Já existe algum plano de resposta a incidentes de segurança tradicional na empresa: [Sim/não — se sim, descreva brevemente]\n\nMe entregue um plano de resposta com:\n\n1. **Critérios de detecção**: como diferenciar um erro comum de um comportamento genuinamente fora do esperado que mereça escalonamento.\n2. **Passos imediatos de conteção**: o que suspender ou revogar primeiro, na ordem certa, para limitar o dano sem destruir evidências.\n3. **Quem precisa ser avisado e em que prazo**, incluindo se algum sistema de terceiros afetado precisaria ser notificado (e por que demorar semanas para avisar, como já ocorreu em casos reais, é um erro).\n4. **Checklist de revisão pós-incidente**, incluindo o que documentar para evitar que o mesmo tipo de falha se repita.',
    tags: ['Agentes de IA', 'Resposta a Incidentes', 'Segurança da IA', 'Governança'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-revisao-log-atividade-agente',
    title: 'Roteiro de Revisão Periódica de Logs de Atividade de um Agente Autônomo',
    category: 'Produtividade',
    description: 'Crie uma rotina simples e recorrente para revisar o que um agente de IA realmente fez, em vez de só configurá-lo uma vez e assumir que continua se comportando como esperado.',
    template: 'Você é um especialista em operação de agentes de IA (AgentOps). Quero criar uma rotina periódica de revisão dos logs de atividade de um agente autônomo que uso, para não descobrir um problema só meses depois.\n\nContexto:\n- O que o agente faz: [Descreva a tarefa]\n- Frequência de execução: [Ex: contínua, algumas vezes por dia, sob demanda]\n- O que já é registrado em log hoje: [Ex: só o resultado final, passos intermediários, nada estruturado]\n- Tempo disponível por semana para essa revisão: [Ex: 15 minutos, 1 hora]\n\nMe entregue:\n\n1. **Uma rotina de revisão cabível no tempo disponível**, com frequência sugerida (diária, semanal) e o que exatamente olhar em cada revisão.\n2. **Uma lista curta de perguntas** para fazer aos logs a cada revisão (Ex: o agente acessou algo fora do esperado? Fez mais chamadas do que o normal? Houve erro silencioso?).\n3. **Sugestão de o que logar, se hoje for insuficiente**, para viabilizar essa rotina no futuro.\n4. **Critério simples para decidir quando uma revisão de rotina deve virar uma investigação mais séria.**',
    tags: ['AgentOps', 'Agentes de IA', 'Produtividade', 'Monitoramento'],
  },
  {
    id: 'produtividade-ata-reuniao-acoes',
    title: 'Transformar Transcrição de Reunião em Ata com Próximos Passos',
    category: 'Produtividade',
    description: 'Transforme a transcrição bruta de uma reunião em uma ata organizada, com decisões, responsáveis e prazos claros, em vez de só um resumo genérico.',
    template: 'Você é um assistente de produtividade me ajudando a transformar a transcrição bruta de uma reunião em uma ata clara e acionável.\n\nTranscrição ou anotações da reunião:\n[Cole aqui a transcrição ou suas anotações, mesmo que desorganizadas]\n\nContexto adicional:\n- Objetivo da reunião: [Ex: alinhar um projeto, decidir um orçamento, revisar resultados]\n- Participantes: [Liste os nomes, se relevante para atribuir responsáveis]\n\nMe entregue uma ata estruturada com:\n1. Um resumo de 3 a 5 linhas do que foi discutido.\n2. Lista de decisões tomadas (o que ficou definido, não o que foi só cogitado).\n3. Lista de próximos passos no formato: [Tarefa] — [Responsável] — [Prazo, se mencionado].\n4. Pontos em aberto que precisam de uma decisão futura, separados do que já foi decidido.\n\nSe a transcrição não deixar claro quem ficou responsável por algo, marque como "a definir" em vez de inventar um nome.',
    tags: ['Reuniões', 'Atas', 'Organização'],
  },
  {
    id: 'educacao-flashcards-revisao-espacada',
    title: 'Gerar Flashcards de Revisão Espaçada a Partir de Anotações de Aula',
    category: 'Educação',
    description: 'Converta anotações de aula ou um capítulo de livro em flashcards de pergunta e resposta prontos para um sistema de revisão espaçada.',
    template: 'Você é um tutor especializado em técnicas de estudo baseadas em revisão espaçada (spaced repetition). Quero transformar o conteúdo abaixo em flashcards eficazes.\n\nConteúdo de estudo (anotações, resumo ou trecho de livro):\n[Cole aqui o conteúdo]\n\nMatéria/disciplina: [Ex: biologia, direito constitucional, inglês]\nNível de profundidade desejado: [Ex: revisão rápida antes de prova, domínio profundo do tema]\n\nGere entre 10 e 20 flashcards no formato:\nPergunta: [pergunta clara e específica]\nResposta: [resposta curta e precisa, sem parágrafos longos]\n\nRegras:\n1. Prefira perguntas que testem compreensão e aplicação, não só memorização literal de frases.\n2. Evite perguntas ambíguas que aceitem mais de uma resposta correta.\n3. Separe conceitos compostos em mais de um flashcard, em vez de amontoar tudo em um só.\n4. Ao final, aponte quais 2 ou 3 conceitos do conteúdo parecem mais propensos a cair em pegadinhas ou confusão, para eu revisar com atenção extra.',
    tags: ['Flashcards', 'Estudo', 'Revisão Espaçada'],
  },
  {
    id: 'carreira-preparacao-avaliacao-desempenho',
    title: 'Preparar Autoavaliação de Desempenho com Exemplos Concretos',
    category: 'Carreira',
    description: 'Organize suas conquistas do período em uma autoavaliação de desempenho convincente, baseada em exemplos e resultados, em vez de frases genéricas.',
    template: 'Você é um consultor de carreira me ajudando a escrever minha autoavaliação de desempenho (performance review).\n\nCargo: [Seu cargo]\nPeríodo avaliado: [Ex: segundo semestre de 2026]\nPrincipais projetos ou responsabilidades no período: [Liste, mesmo que em tópicos soltos]\nResultados ou números que tenho (se houver): [Ex: reduziu X em Y%, entregou Z projetos, liderou equipe de N pessoas]\nDificuldades ou pontos de melhoria que reconheço: [Liste honestamente]\nCompetências que a empresa avalia (se souber): [Ex: colaboração, execução, pensamento estratégico]\n\nMe ajude a montar a autoavaliação com:\n1. Um resumo inicial de 3 a 4 frases sobre a contribuição do período.\n2. Para cada conquista relevante, uma versão reescrita no formato situação → ação → resultado, com números sempre que eu tiver fornecido algum.\n3. Uma seção honesta de pontos de melhoria, formulada de forma construtiva e sem soar genérica ou defensiva.\n4. Metas sugeridas para o próximo período, conectadas às dificuldades que mencionei.\n\nNão invente números ou resultados que eu não tenha informado.',
    tags: ['Avaliação de Desempenho', 'Carreira', 'Autoavaliação'],
  },
  {
    id: 'conteudo-roteiro-video-curto',
    title: 'Transformar um Texto em Roteiro de Vídeo Curto (Reels, Shorts, TikTok)',
    category: 'Redes Sociais',
    description: 'Converta um artigo, post ou ideia em um roteiro de vídeo curto com gancho, desenvolvimento e call to action, pronto para gravar.',
    template: 'Você é um roteirista especializado em vídeos curtos para redes sociais (Reels, TikTok, YouTube Shorts). Transforme o conteúdo abaixo em um roteiro de vídeo de até [Duração desejada: Ex: 45, 60, 90] segundos.\n\nConteúdo base (artigo, post ou ideia):\n[Cole aqui o conteúdo ou descreva a ideia]\n\nPúblico-alvo: [Ex: empreendedores iniciantes, estudantes de concurso]\nTom de voz: [Ex: direto e provocador, didático e calmo, bem-humorado]\nObjetivo do vídeo: [Ex: gerar comentários, levar para um link na bio, educar sobre o tema]\n\nEstruture o roteiro em:\n1. Gancho (primeiros 3 segundos): uma frase que impede a pessoa de pular o vídeo.\n2. Desenvolvimento: os pontos principais, em ordem, com indicação de quando cortar para um novo plano ou inserir um texto na tela.\n3. Call to action final: o que a pessoa deve fazer depois de assistir.\n4. Sugestão de legenda para a publicação, com até 3 hashtags relevantes para o tema.\n\nMantenha frases curtas, pensadas para serem faladas em voz alta, não para serem lidas.',
    tags: ['Vídeo Curto', 'Reels', 'Roteiro'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'automacao-configurar-agente-persistente',
    title: 'Configurar um Agente de IA Persistente com Objetivo e Limites Claros',
    category: 'IA & Automação',
    description: 'Defina nome, papel, objetivo e limites de atuação antes de ativar um agente "sempre ligado" (como os agentes Autopilot, Dots ou similares), reduzindo o risco de ele agir fora do esperado.',
    template: 'Você é um especialista em configuração de agentes de IA autônomos. Me ajude a escrever um briefing completo para configurar um agente persistente antes de ativá-lo.\n\nNome do agente: [Nome]\nPapel/função: [Ex: assistente de vendas, monitor de projetos, triagem de e-mails]\nObjetivo principal: [O que ele deve alcançar continuamente]\nSistemas e ferramentas que ele pode acessar: [Ex: Gmail, Slack, planilhas, CRM]\nFrequência de contato com o responsável humano: [Ex: resumo diário, aviso só em exceções]\n\nCom base nisso, produza:\n1. Uma descrição de objetivo em uma frase, sem ambiguidade.\n2. Uma lista de limites explícitos — ações que o agente NUNCA deve tomar sem aprovação humana (ex.: gastar dinheiro, enviar mensagens externas, apagar dados).\n3. Uma lista de gatilhos que devem interromper o agente e pedir confirmação.\n4. Um modelo de resumo periódico que o agente deve enviar ao responsável humano.\n\nSeja específico e evite limites genéricos demais para serem úteis na prática.',
    tags: ['Agentes de IA', 'Automação', 'Autopilot'],
  },
  {
    id: 'negocios-avaliar-custo-agente-por-uso',
    title: 'Estimar o Custo Real de um Agente de IA Cobrado por Uso',
    category: 'Negócios',
    description: 'Monte uma estimativa de orçamento para um agente de IA que cobra por consumo (créditos, tokens ou tarefas concluídas) em vez de mensalidade fixa, antes de liberá-lo para toda a equipe.',
    template: 'Você é um analista financeiro ajudando a estimar o custo de adotar um agente de IA com cobrança baseada em uso (consumo de créditos, tokens ou por tarefa concluída).\n\nTarefas que o agente vai executar: [Liste as tarefas, ex: responder e-mails, gerar relatórios, atualizar planilhas]\nFrequência estimada de cada tarefa: [Ex: 20 vezes por dia, 5 por semana]\nCusto por unidade de uso informado pelo fornecedor (se houver): [Ex: preço por crédito, por token, ou "ainda não publicado"]\nTamanho da equipe que vai usar o agente: [Número de pessoas]\nCusto atual de uma licença fixa equivalente (se existir): [Valor mensal]\n\nCom base nisso, me ajude a:\n1. Montar uma tabela estimando o custo mensal em um cenário conservador, um realista e um pessimista de uso.\n2. Comparar esse custo com a alternativa de licença fixa, se eu tiver informado uma.\n3. Listar os riscos de orçamento específicos de cobrança por uso (picos de consumo, falta de tabela pública de preços, dificuldade de prever gasto).\n4. Sugerir um limite de gasto inicial e um ponto de revisão para reavaliar depois do primeiro mês de uso real.\n\nSe eu não informar o preço por unidade, deixe isso explícito como lacuna em vez de inventar um número.',
    tags: ['Orçamento de IA', 'Agentes de IA', 'Custos'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-checklist-migracao-ferramenta',
    title: 'Checklist de Migração Quando uma Ferramenta de IA Muda ou Funde Planos',
    category: 'Produtividade',
    description: 'Organize o que exportar, testar e comunicar à equipe quando um aplicativo de IA que você usa descontinua recursos, funde produtos ou muda a estrutura de cobrança.',
    template: 'Você é um consultor de produtividade me ajudando a organizar uma migração forçada de ferramenta de IA.\n\nNome da ferramenta: [Nome]\nO que mudou: [Ex: fusão de dois apps em um só, recursos descontinuados, nova cobrança por uso]\nPrazo anunciado pela empresa: [Data limite, se houver]\nConteúdos ou dados que uso hoje na ferramenta: [Ex: histórico de conversas, documentos gerados, automações configuradas]\nOutras pessoas da equipe que também usam: [Quantas e em que função]\n\nMonte para mim:\n1. Uma checklist, em ordem de prioridade, do que preciso exportar ou salvar antes do prazo.\n2. Uma lista de funcionalidades que provavelmente vou perder e alternativas imediatas para cada uma.\n3. Um rascunho curto de comunicado para avisar a equipe sobre a mudança e o que ela precisa fazer até quando.\n4. Perguntas que ainda preciso esclarecer com o fornecedor antes do prazo acabar.\n\nNão invente datas ou recursos que eu não tenha informado — marque como "a confirmar" o que depender de informação que falta.',
    tags: ['Migração', 'Ferramentas de IA', 'Organização'],
  },

  // EDUCAÇÃO
  {
    id: 'educacao-avaliar-estudo-criticamente',
    title: 'Avaliar Criticamente um Estudo Antes de Compartilhar os Resultados',
    category: 'Educação',
    description: 'Peça uma leitura crítica de um estudo, pesquisa ou survey citado em uma notícia, verificando metodologia, tamanho de amostra e limitações antes de repassar os números adiante.',
    template: 'Você é um pesquisador treinado em avaliar a qualidade metodológica de estudos antes que os resultados sejam repassados como fato.\n\nTrecho ou resumo do estudo: [Cole aqui o texto ou o resumo que você leu]\nOnde você viu essa informação: [Ex: notícia, post, newsletter]\nPergunta que você está tentando responder com esse dado: [O que você quer usar essa informação para sustentar]\n\nCom base apenas no que eu colei (sem inventar detalhes que não estão ali), me ajude a identificar:\n1. Quem conduziu o estudo e qual o tamanho da amostra, se informado.\n2. Se é um experimento controlado, uma pesquisa de opinião, ou uma observação sem grupo de controle.\n3. Limitações óbvias (amostra pequena, período curto, viés de quem financiou o estudo, dados autodeclarados).\n4. Se a manchete ou o resumo que você leu exagera a conclusão em relação ao que o estudo realmente mostra.\n5. Uma versão honesta de uma frase para citar esse dado, com as ressalvas necessárias.\n\nSe faltar informação no trecho que eu colei para responder algum desses pontos, diga claramente que não é possível avaliar em vez de supor.',
    tags: ['Pensamento Crítico', 'Pesquisa', 'Verificação de Fatos'],
  },

  // DESENVOLVIMENTO
  {
    id: 'dev-auditoria-servidores-mcp',
    title: 'Auditoria de Segurança de Servidores MCP Antes de Conectar a um Agente de Código',
    category: 'Desenvolvimento',
    description: 'Avalie os riscos de permissão, dados e confiança antes de conectar um novo servidor MCP (Model Context Protocol) a um agente de codificação, evitando exposição de segredos ou ações indesejadas.',
    template: 'Você é um especialista em segurança de aplicações ajudando a avaliar um servidor MCP (Model Context Protocol) antes de conectá-lo a um agente de codificação com acesso ao meu repositório.\n\nNome do servidor MCP: [Nome]\nFornecedor/mantenedor: [Empresa ou projeto responsável]\nFerramentas que ele expõe ao agente: [Liste as ferramentas/ações, ex: ler arquivos, criar PRs, acessar API externa, enviar e-mails]\nDados que ele vai poder acessar: [Ex: código-fonte, segredos de ambiente, banco de dados de produção, mensagens do Slack]\nOnde ele roda: [Ex: localmente, serviço de terceiros hospedado, container na minha infraestrutura]\n\nCom base nisso, me ajude a:\n1. Listar os piores cenários possíveis se esse servidor for malicioso, comprometido ou simplesmente tiver um bug (ex: exfiltração de segredos, execução de código arbitrário, ações irreversíveis em produção).\n2. Sugerir o conjunto mínimo de permissões que o agente realmente precisa para a tarefa atual, cortando qualquer ferramenta exposta que não seja estritamente necessária.\n3. Indicar quais ações desse servidor deveriam exigir aprovação humana explícita antes de serem executadas, em vez de rodar de forma autônoma.\n4. Propor como isolar esse servidor (ex: variáveis de ambiente separadas, conta de serviço com permissões restritas, sandbox) para limitar o estrago em caso de falha.\n\nSe eu não informar algum dado necessário para a análise, diga claramente o que falta em vez de supor que é seguro.',
    tags: ['MCP', 'Segurança', 'Agentes de Código'],
  },

  // REDES SOCIAIS
  {
    id: 'redes-sociais-roteiro-avatar-ia-ugc',
    title: 'Roteiro para Vídeo UGC com Avatar de IA (com Divulgação Transparente)',
    category: 'Redes Sociais',
    description: 'Crie o roteiro de um vídeo estilo UGC estrelado por um avatar gerado por IA, incluindo a divulgação clara de que o conteúdo é sintético.',
    template: 'Você é um roteirista especializado em vídeos de UGC (conteúdo gerado por usuário) produzidos com avatares falados por IA para redes sociais.\n\nProduto/serviço: [Nome do Produto/Serviço]\nPersona do avatar: [Ex: "criador de tecnologia descontraído", "mãe prática", "especialista em finanças"]\nPlataforma de destino: [Ex: TikTok, Instagram Reels, YouTube Shorts]\nDuração alvo: [Ex: 30 segundos]\nPrincipal dor que o produto resolve: [Dor/Problema]\nGancho que deve prender a atenção nos primeiros 3 segundos: [Ideia de gancho, ou "sugira 3 opções"]\n\nEscreva o roteiro completo com:\n1. Gancho (0-3s): fala exata do avatar.\n2. Desenvolvimento (problema → demonstração → benefício), com marcações de tempo.\n3. Chamada para ação final, incluindo onde ela aparece na tela.\n4. Sugestões de corte/B-roll ou textos na tela para cada bloco.\n5. Uma frase de divulgação transparente (ex: "conteúdo gerado com avatar de IA" ou "anúncio com porta-voz sintético") e em qual momento do vídeo ela deve aparecer, seguindo boas práticas de transparência com o público.\n\nO tom deve ser natural e conversacional, como um UGC autêntico, nunca lido de forma robótica ou excessivamente comercial.',
    tags: ['UGC', 'Avatar de IA', 'Vídeo Curto', 'Transparência'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-auditoria-stack-ferramentas-ia',
    title: 'Auditoria do Stack Pessoal de Ferramentas de IA (Cortar Redundâncias)',
    category: 'Produtividade',
    description: 'Faça um raio-x de todos os assistentes e agentes de IA que você assina hoje para identificar sobreposição de funções, custo total e o que vale a pena cancelar.',
    template: 'Você é um consultor de produtividade me ajudando a organizar o meu stack pessoal de ferramentas de IA, que cresceu de forma desordenada.\n\nFerramentas de IA que assino ou uso hoje: [Liste cada uma com o custo mensal, ex: "Ferramenta A - R$ 97/mês", "Ferramenta B - R$ 40/mês"]\nPara que uso cada uma: [Descreva brevemente a função principal de cada ferramenta listada]\nFrequência de uso real de cada uma na última semana: [Ex: "Ferramenta A - todos os dias", "Ferramenta B - não usei"]\nOrçamento mensal confortável para ferramentas de IA: [Valor]\n\nCom base nisso, monte para mim:\n1. Uma tabela comparando as ferramentas por custo, função e frequência real de uso, destacando sobreposições (duas ou mais ferramentas resolvendo o mesmo problema).\n2. Uma recomendação clara de quais cancelar, quais manter e quais rebaixar para um plano mais barato, com a economia mensal estimada de cada corte.\n3. Um checklist do que exportar ou salvar (histórico, automações configuradas, dados) antes de cancelar cada ferramenta recomendada para corte.\n4. Um critério simples que eu possa usar no futuro antes de assinar uma nova ferramenta de IA, para não cair na mesma desorganização.\n\nSe faltar alguma informação para avaliar uma ferramenta específica, diga o que precisa ser esclarecido em vez de assumir.',
    tags: ['Produtividade', 'Ferramentas de IA', 'Orçamento'],
  },

  // CARREIRA
  {
    id: 'carreira-treino-entrevista-ia-voz',
    title: 'Treino de Entrevista com Entrevistador de IA por Voz',
    category: 'Carreira',
    description: 'Prepare-se para a triagem inicial feita por um entrevistador de IA por voz, entendendo como responder de forma natural e sem soar ensaiado para esse formato.',
    template: 'Você vai simular por voz/texto uma entrevista de triagem inicial feita por um entrevistador de IA, no estilo das ferramentas de pré-seleção automatizada usadas por empresas hoje.\n\nVaga: [Título da vaga]\nEmpresa/setor: [Nome ou tipo de empresa]\nMeu currículo resumido: [Cole um resumo da sua experiência e principais conquistas]\nCompetências que a vaga provavelmente avalia: [Ex: comunicação, resolução de problemas, experiência técnica em X]\nNível de ansiedade que costumo sentir nesse tipo de entrevista: [Ex: alto, moderado, baixo]\n\nConduza a simulação assim:\n1. Faça 5 perguntas, uma por vez, misturando perguntas comportamentais e técnicas típicas desse tipo de triagem automatizada.\n2. Espere minha resposta antes de passar para a próxima pergunta.\n3. Depois de cada resposta, dê um feedback rápido: o que funcionou, o que pareceu ensaiado ou vago demais, e se a resposta teria clareza suficiente para um sistema de IA extrair as palavras-chave certas.\n4. Ao final das 5 perguntas, resuma meus 3 principais pontos fortes percebidos e os 2 pontos que mais precisam de ajuste antes da entrevista real.\n\nSeja direto no feedback, mas construtivo — o objetivo é eu ganhar confiança para esse formato específico de entrevista.',
    tags: ['Entrevista de Emprego', 'IA por Voz', 'Carreira'],
  },

  // EDUCAÇÃO
  {
    id: 'educacao-checagem-alucinacoes-trabalho-academico',
    title: 'Checagem de Alucinações e Citações Antes de Entregar um Trabalho Acadêmico com IA',
    category: 'Educação',
    description: 'Revise um texto acadêmico produzido com apoio de IA para detectar citações inventadas, dados incorretos ou afirmações sem fonte antes da entrega.',
    template: 'Você é um revisor acadêmico rigoroso, especializado em detectar alucinações e citações inventadas em textos produzidos com apoio de ferramentas de IA.\n\nTexto a revisar: [Cole aqui o trabalho, artigo ou resumo completo]\nDisciplina/área: [Ex: Direito, Biologia, Administração]\nNível acadêmico: [Ex: graduação, pós-graduação]\nFerramentas de IA usadas na produção do texto: [Ex: assistente de escrita, agente de pesquisa, nenhuma]\n\nRevise o texto e aponte, item por item:\n1. Toda citação, nome de autor, dado estatístico ou referência bibliográfica que pareça real, mas que você não consiga confirmar como genuína com o que está no próprio texto — marque como "citação a verificar".\n2. Afirmações apresentadas como fato que não vêm acompanhadas de nenhuma fonte ou embasamento no texto.\n3. Números, datas ou nomes que pareçam contraditórios entre diferentes partes do texto.\n4. Trechos que generalizam demais um resultado específico (ex: tratar um único estudo como consenso científico).\n\nPara cada item apontado, explique por que ele é suspeito e sugira a ação correta: buscar a fonte original, reformular a frase para ser mais honesta sobre a incerteza, ou remover a afirmação.\n\nNão confirme nenhuma citação como verdadeira apenas por parecer plausível — se você não tem como validar, trate como pendência.',
    tags: ['Integridade Acadêmica', 'Alucinação de IA', 'Pesquisa'],
  },

  // DESENVOLVIMENTO
  {
    id: 'dev-checklist-interoperabilidade-a2a-mcp',
    title: 'Checklist de Interoperabilidade entre Agentes de IA (MCP vs. A2A)',
    category: 'Desenvolvimento',
    description: 'Decida se a integração que você precisa construir deve expor ferramentas via MCP, conversar com outros agentes via A2A, ou as duas coisas, e saia com um checklist técnico do que implementar.',
    template: 'Você é um arquiteto de sistemas especializado em integrações entre agentes de IA. Me ajude a decidir como integrar o agente/sistema abaixo com outros agentes e ferramentas.\n\nO que meu agente faz: [Descreva a função principal do agente]\nCom quem ele precisa se comunicar: [Ex: "com ferramentas internas como meu banco de dados e CRM", "com agentes de outras equipes/empresas", "com os dois"]\nQuem controla o outro lado da integração: [Ex: "eu mesmo controlo os dois lados", "é um agente de um parceiro/fornecedor externo"]\nFramework/stack atual: [Ex: LangChain, Claude Agent SDK, implementação própria]\n\nCom base nisso:\n1. Recomende se devo expor funcionalidades via MCP (Model Context Protocol, para dar ferramentas e dados a um agente), via A2A (Agent2Agent, para meu agente conversar com outros agentes autônomos) ou ambos, justificando a escolha em poucas frases.\n2. Se recomendar A2A, descreva o conteúdo mínimo que o "Agent Card" do meu agente deveria expor (capacidades, forma de autenticação, limites) sem revelar lógica interna sensível.\n3. Se recomendar MCP, liste as ferramentas que eu deveria expor como servidor MCP e quais deveriam ficar de fora por risco de segurança.\n4. Monte um checklist final de implementação, em ordem, com os pontos de maior risco de segurança marcados.',
    tags: ['A2A', 'MCP', 'Interoperabilidade de Agentes'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'automacao-calibrar-nivel-autonomia-agente',
    title: 'Calibração do Nível de Autonomia de um Agente de IA por Tarefa',
    category: 'IA & Automação',
    description: 'Antes de colocar um agente de IA para executar uma tarefa sozinho, defina com clareza quanto controle humano ele deve manter, usando um framework de níveis de autonomia em vez de decidir no improviso.',
    template: 'Você é um consultor de design de produtos de IA agêntica. Me ajude a calibrar o nível de autonomia certo para a tarefa abaixo, usando um framework de 5 níveis baseado no papel que o humano exerce: Operador (o humano faz tudo, o agente só sugere), Colaborador (planejam e executam juntos), Consultor (o agente lidera e só consulta o humano quando precisa de informação), Aprovador (o agente age sozinho e só pede aprovação em casos arriscados ou pré-definidos) e Observador (o agente age sozinho, o humano só monitora).\n\nTarefa que o agente vai executar: [Descreva a tarefa]\nConsequência de um erro: [Ex: baixa e reversível / alta e irreversível / financeira / reputacional]\nFrequência da tarefa: [Ex: várias vezes por dia, uma vez por semana]\nCapacidade comprovada do agente nessa tarefa até hoje: [Ex: nunca testei, testei em sandbox, já rodou sem erros por X semanas]\n\nCom base nisso:\n1. Recomende o nível de autonomia (1 a 5) adequado para começar, e o critério objetivo que eu deveria usar para subir de nível depois.\n2. Liste os pontos de decisão específicos dessa tarefa que deveriam SEMPRE exigir aprovação humana, independentemente do nível escolhido.\n3. Descreva como eu vou saber que o agente está pronto para o próximo nível (sinais concretos, não "quando eu me sentir confiante").\n4. Aponte um risco de eu estar sendo excessivamente cauteloso (deixando o agente num nível baixo demais para o que ele já conseguiria fazer com segurança).',
    tags: ['Agentes de IA', 'Autonomia', 'Governança de IA'],
  },
  {
    id: 'automacao-mini-model-spec-agente',
    title: 'Mini Especificação de Comportamento (Model Spec) para um Agente ou Assistente de IA',
    category: 'IA & Automação',
    description: 'Escreva um documento de governança curto, inspirado no Model Spec da OpenAI, que define a hierarquia de quem o agente deve obedecer e os limites do que ele pode fazer — diferente de um system prompt, serve para toda a equipe auditar e cobrar o comportamento do agente.',
    template: 'Você é um especialista em governança de IA. Me ajude a redigir uma mini "Model Spec" — uma especificação de comportamento, não um system prompt — para o agente/assistente de IA abaixo, que minha equipe vai usar para auditar se ele está se comportando como deveria.\n\nNome e função do agente: [Ex: assistente de atendimento ao cliente da empresa X]\nQuem pode dar instruções a ele, em ordem de prioridade: [Ex: 1) regras da empresa, 2) o desenvolvedor que o configurou, 3) o usuário final na conversa]\nO que ele nunca deve fazer, mesmo se o usuário pedir: [Liste de 3 a 6 itens]\nO que ele pode fazer com liberdade, mesmo sem pedir confirmação: [Liste]\nTom e nível de formalidade esperado: [Descreva]\n\nEscreva a especificação com estas seções:\n1. **Cadeia de comando**: como o agente deve resolver instruções conflitantes entre os diferentes níveis de prioridade que eu informei.\n2. **Comportamentos proibidos**: a lista que eu dei, reescrita de forma clara e testável (como alguém poderia verificar se o agente violou a regra).\n3. **Comportamentos permitidos sem aprovação**: idem.\n4. **Casos de borda**: pelo menos 3 situações ambíguas prováveis para esse tipo de agente e como ele deve se comportar em cada uma.\n5. **Como essa especificação deve ser revisada**: com que frequência e por quem.\n\nO documento final deve ser curto o suficiente para alguém da equipe ler em 5 minutos, mas específico o suficiente para ser usado como critério de auditoria.',
    tags: ['Model Spec', 'Governança de IA', 'Agentes de IA'],
  },
  {
    id: 'automacao-checklist-delegacao-agente-universal',
    title: 'Checklist de Delegação para um Agente Universal de IA no Trabalho',
    category: 'IA & Automação',
    description: 'Antes de entregar uma tarefa real a um agente de IA com identidade própria e acesso a várias ferramentas da empresa (e-mail, planilhas, sistemas internos), use este checklist para decidir se ela está pronta para ser delegada.',
    template: 'Você é um consultor de adoção de IA agêntica em empresas. Me ajude a decidir se a tarefa abaixo está pronta para ser delegada a um agente de IA com conta própria (e-mail, calendário, acesso a sistemas internos), em vez de só usada como um chat de apoio.\n\nTarefa que eu quero delegar: [Descreva a tarefa passo a passo]\nFerramentas que o agente precisaria acessar: [Ex: Gmail, planilha financeira, Slack, banco de dados]\nFrequência: [Ex: diária, semanal, sob demanda]\nO que já está documentado sobre como fazer essa tarefa hoje: [Ex: nada, só na cabeça de uma pessoa; existe um manual; existe uma planilha-modelo]\n\nCom base nisso, me dê:\n1. Uma nota de 1 a 5 para "pronta para delegação" e o motivo principal da nota.\n2. As 3 informações ou documentos que faltam antes de eu poder delegar essa tarefa com segurança.\n3. Os pontos da tarefa em que um erro do agente custaria caro ou seria difícil de reverter — e se cada um deles deveria exigir aprovação humana antes de prosseguir.\n4. Uma versão simplificada da tarefa, menor em escopo, que seria mais segura para testar primeiro.',
    tags: ['Agentes de IA', 'Automação', 'Adoção de IA'],
  },
  {
    id: 'automacao-auditoria-identidade-permissoes-agentes',
    title: 'Roteiro de Auditoria de Identidade e Permissões de Agentes de IA',
    category: 'IA & Automação',
    description: 'Gere um roteiro de perguntas para auditar quais agentes de IA já têm acesso a sistemas da empresa, com quais permissões, e se isso está sendo rastreado — útil antes de aprovar o uso de um novo agente autônomo.',
    template: 'Você é um especialista em segurança da informação com foco em agentes de IA autônomos. Monte um roteiro de auditoria para o time de TI/segurança da empresa abaixo aplicar antes de aprovar o uso ampliado de um agente de IA com acesso a sistemas internos.\n\nSistemas que o agente vai acessar: [Ex: e-mail corporativo, CRM, planilhas financeiras, repositório de código]\nQuem hoje é responsável por aprovar acessos de pessoas na empresa: [Cargo/time]\nO agente terá conta/identidade própria ou vai operar sob a conta de um funcionário: [Responda]\n\nO roteiro deve cobrir, em forma de perguntas diretas:\n1. Identidade: como distinguir uma ação do agente de uma ação humana nos logs.\n2. Permissões: se o agente tem só o acesso mínimo necessário para a tarefa (princípio do menor privilégio) ou herdou permissões mais amplas por conveniência.\n3. Revogação: quem consegue desligar o acesso do agente imediatamente se algo der errado, e em quanto tempo isso acontece na prática.\n4. Auditoria: onde ficam registradas as ações do agente e por quanto tempo, e quem revisa esses registros.\n5. Pior cenário: o que o agente poderia fazer de mais prejudicial dentro do acesso que tem hoje, mesmo sem ter sido instruído a isso.\n\nTermine com uma lista do que eu deveria corrigir antes de ampliar o acesso desse agente.',
    tags: ['Segurança', 'Agentes de IA', 'Governança de IA'],
  },
  {
    id: 'automacao-estimativa-custo-agente-longa-duracao',
    title: 'Estimativa de Custo de um Agente de IA que Roda por Horas Sozinho',
    category: 'IA & Automação',
    description: 'Monte uma estimativa realista de custo em tokens para uma tarefa longa executada por um agente autônomo, incluindo o consumo "invisível" de etapas intermediárias que não aparecem no resultado final.',
    template: 'Você é um especialista em custos de infraestrutura de IA. Me ajude a estimar o custo provável de usar um agente de IA autônomo para a tarefa abaixo, que pode rodar por várias horas sem supervisão constante.\n\nTarefa: [Descreva a tarefa e o resultado final esperado]\nModelo ou família de modelo que pretendo usar: [Ex: Claude, GPT, Gemini — ou "ainda não decidi"]\nNúmero estimado de etapas/sub-tarefas que o agente provavelmente vai precisar executar: [Seu palpite, ou "não sei estimar"]\nO agente vai precisar reler documentos grandes repetidamente durante a tarefa? [Sim/Não e quais]\n\nCom base nisso:\n1. Explique por que o custo real de um agente autônomo tende a ser maior do que parece à primeira vista (raciocínio intermediário, chamadas de ferramenta, subagentes, novas leituras de contexto a cada etapa).\n2. Dê uma estimativa de faixa (mínima e máxima) de chamadas de modelo que essa tarefa provavelmente vai gerar.\n3. Aponte os 2 ou 3 pontos da tarefa com maior risco de "explosão de custo" (loops, releitura constante do mesmo documento, excesso de subagentes).\n4. Sugira uma forma de limitar esse risco (ex: limite de etapas, orçamento máximo de tokens, checkpoint humano no meio da tarefa).',
    tags: ['Custos de IA', 'Agentes de IA', 'Tokens'],
  },
  {
    id: 'automacao-escolher-nivel-esforco-ia',
    title: 'Escolher o Nível de Esforço Certo para uma Tarefa de IA',
    category: 'IA & Automação',
    description: 'Modelos como o Claude Haiku 5.5 e várias famílias GPT já deixam escolher um nível de esforço (rapidez vs. profundidade de raciocínio) por chamada. Use este prompt para decidir qual nível vale a pena para cada tipo de tarefa, em vez de deixar sempre no máximo por padrão.',
    template: 'Você é um consultor de uso eficiente de modelos de IA. Me ajude a decidir qual nível de esforço (baixo, médio, alto ou máximo) é adequado para a tarefa abaixo, considerando que esforço mais alto custa mais e demora mais, mas reduz erros em tarefas difíceis.\n\nTarefa: [Descreva a tarefa exata que a IA vai executar]\nVolume esperado: [Ex: 10 vezes por dia, 50 mil vezes por mês]\nConsequência de uma resposta errada: [Ex: baixa - é só um rascunho interno / alta - vai direto para o cliente ou decide algo financeiro]\nO resultado tem como ser revisado por um humano antes de ir para produção? [Sim/Não]\n\nCom base nisso, me diga:\n1. Qual nível de esforço eu deveria usar como padrão para essa tarefa, e por quê.\n2. Em que situação específica dentro dessa mesma tarefa valeria a pena subir o esforço pontualmente (ex: só quando o input for muito longo ou ambíguo).\n3. Um jeito simples de medir, depois de usar por uma ou duas semanas, se o nível escolhido está gerando erro demais (esforço baixo) ou gastando à toa (esforço alto).',
    tags: ['Custos de IA', 'Modelos de IA', 'Eficiência'],
  },
  {
    id: 'negocios-plano-migracao-modelo-ia-mais-barato',
    title: 'Plano de Migração para um Modelo de IA Mais Barato sem Perder Qualidade',
    category: 'Negócios',
    description: 'Cortes de preço como o do Claude Haiku 5.5 tornam a migração de modelo tentadora, mas arriscada se feita sem comparação prévia. Use este prompt para montar um plano de teste antes de trocar o modelo em produção.',
    template: 'Você é um consultor técnico especializado em custos de IA em produção. Me ajude a planejar a migração de um sistema que hoje usa [Modelo Atual, ex: Claude Sonnet 5.5 ou GPT-6 Sol] para um modelo mais barato, [Modelo Novo, ex: Claude Haiku 5.5 ou GPT-6 Luna], na seguinte tarefa:\n\nO que o sistema faz hoje: [Descreva a tarefa]\nVolume mensal aproximado de chamadas: [Número ou estimativa]\nO que conta como "a resposta está errada" nessa tarefa: [Descreva um critério objetivo, ex: campo extraído incorretamente, tom inadequado, resposta incompleta]\nExiste hoje algum conjunto de exemplos reais (perguntas e respostas boas) que eu poderia usar para comparar os dois modelos? [Sim/Não]\n\nMonte um plano de migração com:\n1. Um método simples para rodar os mesmos 20 a 50 casos reais nos dois modelos e comparar os resultados lado a lado.\n2. Os 3 tipos de erro mais prováveis de aparecer ao trocar para um modelo menor, dado o tipo de tarefa que descrevi.\n3. Um critério claro de "vai" ou "não vai" para a migração, baseado na taxa de erro aceitável que eu informei.\n4. Uma forma de migrar de forma gradual (ex: só uma parte do tráfego primeiro) em vez de trocar tudo de uma vez.',
    tags: ['Custos de IA', 'Modelos de IA', 'Migração'],
  },
  {
    id: 'produtividade-triagem-alto-volume-modelo-pequeno',
    title: 'Montar uma Rotina de Triagem em Alto Volume com Modelo Pequeno',
    category: 'Produtividade',
    description: 'Modelos pequenos e baratos (como a linha Haiku) são feitos para tarefas repetitivas em grande volume: classificar, resumir, extrair dados. Use este prompt para desenhar uma rotina de triagem antes de implementá-la.',
    template: 'Você é um especialista em automação de tarefas repetitivas com IA. Me ajude a desenhar uma rotina de triagem em alto volume para o seguinte cenário:\n\nO que chega para ser triado: [Ex: e-mails de suporte, respostas de formulário, comentários de clientes, documentos recebidos]\nVolume aproximado por dia: [Número]\nDecisão que a triagem precisa tomar: [Ex: classificar por urgência, identificar o assunto, extrair um dado específico, decidir se escala para um humano]\nCategorias ou campos de saída possíveis: [Liste as opções, ex: urgente/normal/baixa prioridade]\n\nMe entregue:\n1. Um prompt de classificação pronto para usar com um modelo pequeno e rápido, com as categorias que eu listei e instrução clara de responder em formato estruturado (ex: JSON com um campo só).\n2. Os 3 casos de borda mais prováveis nesse tipo de conteúdo que podem confundir um modelo pequeno (ex: texto ambíguo, mais de uma categoria possível, conteúdo incompleto).\n3. Uma regra simples de quando a triagem deveria escalar automaticamente para revisão humana em vez de decidir sozinha.\n4. Uma sugestão de como eu auditaria, periodicamente, uma amostra das decisões automáticas para ver se o modelo está acertando.',
    tags: ['Automação', 'Classificação', 'Eficiência'],
  },
  {
    id: 'desenvolvimento-ab-test-dois-modelos-ia',
    title: 'Roteiro para Comparar Dois Modelos de IA no Mesmo Prompt',
    category: 'Desenvolvimento',
    description: 'Antes de decidir qual modelo usar em produção (ou trocar de um para outro), vale comparar as respostas lado a lado com os mesmos casos de teste. Use este prompt para estruturar essa comparação de forma justa.',
    template: 'Você é um engenheiro de IA especializado em avaliação de modelos. Me ajude a estruturar uma comparação justa entre dois modelos para a seguinte tarefa:\n\nTarefa: [Descreva a tarefa exata, incluindo o formato de entrada e de saída esperado]\nModelo A: [Nome do modelo]\nModelo B: [Nome do modelo]\nO que mais importa no resultado final: [Ex: precisão factual, custo, velocidade, tom de voz, aderência ao formato pedido]\n\nMe ajude com:\n1. Um conjunto de 8 a 10 casos de teste que cubram tanto o caso comum da tarefa quanto 2 ou 3 casos difíceis/ambíguos de propósito.\n2. Uma grade de avaliação simples (de 3 a 5 critérios, cada um numa escala de 1 a 5) para pontuar a resposta de cada modelo em cada caso, sem depender só de "qual parece melhor".\n3. Como rodar essa comparação sem favorecer nenhum dos dois modelos por acidente (ex: mesmo prompt exato, mesma ordem de instruções, mesma temperatura quando aplicável).\n4. Como decidir, ao final, se a diferença de pontuação entre os dois modelos é grande o suficiente para justificar trocar de um para o outro, considerando a diferença de custo entre eles.',
    tags: ['Modelos de IA', 'Avaliação', 'Boas Práticas'],
  },
  {
    id: 'desenvolvimento-migrar-referencias-modelo-descontinuado',
    title: 'Checklist para Migrar Referências a um Modelo de IA Descontinuado',
    category: 'Desenvolvimento',
    description: 'Fornecedores como GitHub, OpenAI e Google vêm aposentando modelos específicos em ondas, com prazo curto. Use este prompt para levantar todo ponto do seu código que ainda cita o nome exato do modelo antigo antes que ele pare de responder.',
    template: 'Você é um engenheiro de software revisando uma base de código antes da aposentadoria de um modelo de IA. \n\nModelo que está sendo descontinuado: [Ex: GPT-5.4, Claude Opus 4.7]\nModelo substituto recomendado pelo fornecedor: [Nome do substituto]\nOnde meu projeto pode citar o nome do modelo: [Ex: variáveis de ambiente, arquivos de configuração YAML/JSON, chamadas diretas de API, GitHub Actions, prompts de sistema salvos em banco de dados]\n\nMe ajude com:\n1. Uma lista dos lugares mais prováveis de uma base de código conter o nome literal de um modelo de IA "hardcoded", considerando o tipo de projeto que descrevi.\n2. Um comando de busca de texto (grep ou equivalente) para encontrar essas referências rapidamente em todo o repositório.\n3. Um plano de troca em duas etapas: primeiro apontar para o substituto em ambiente de teste, comparando um conjunto pequeno de saídas reais, só depois trocar em produção.\n4. Um lembrete do que verificar se o substituto tiver janela de contexto, formato de resposta ou limites de uso diferentes do modelo antigo.',
    tags: ['Modelos de IA', 'Manutenção', 'Boas Práticas'],
  },
  {
    id: 'ia-automacao-pesquisa-profunda-multiplas-fontes',
    title: 'Roteiro de Pesquisa Profunda com Checagem Cruzada de Fontes',
    category: 'IA & Automação',
    description: 'Use este prompt para transformar uma pergunta ampla em uma pesquisa estruturada, com exigência explícita de cruzar cada fato em mais de uma fonte — o jeito mais confiável de aproveitar recursos de "deep research" sem herdar um erro de uma única fonte fraca.',
    template: 'Você é um pesquisador rigoroso. Quero uma pesquisa aprofundada sobre o tema abaixo, com cuidado extra na verificação dos fatos.\n\nTema da pesquisa: [Descreva o tema ou pergunta central]\nNível de profundidade esperado: [Ex: visão geral para decisão rápida / relatório detalhado para apresentação]\nTipo de fonte que considero confiável para este tema: [Ex: sites oficiais de empresas, órgãos públicos, imprensa estabelecida, artigos acadêmicos]\n\nRegras para a pesquisa:\n1. Para cada afirmação com número, data ou nome específico, cite a fonte e, sempre que possível, confirme o mesmo fato em uma segunda fonte independente.\n2. Se encontrar informação relevante em apenas uma fonte, e ela não tiver como ser cruzada, sinalize isso explicitamente como "não confirmado de forma independente" em vez de apresentar como fato certo.\n3. Separe claramente o que é fato verificado do que é opinião, previsão ou rumor ainda não confirmado oficialmente.\n4. Ao final, liste as fontes usadas e aponte qual delas é a mais forte para cada afirmação central do texto.',
    tags: ['Pesquisa', 'Deep Research', 'Verificação de Fatos'],
  },
  {
    id: 'carreira-revisar-uso-pessoal-profissional-ia',
    title: 'Diagnóstico Rápido de Como Você Está Usando a IA no Trabalho e Fora Dele',
    category: 'Carreira',
    description: 'Dados recentes mostram que o uso de IA muda bastante entre dias úteis e fim de semana, e entre tarefas delegadas de uma vez e tarefas acompanhadas de perto. Use este prompt para mapear seu próprio padrão de uso e identificar onde vale ajustar.',
    template: 'Você é um consultor de produtividade pessoal especializado em uso de IA. Quero um diagnóstico rápido do meu próprio padrão de uso, a partir das respostas abaixo.\n\nPrincipais tarefas em que uso IA no trabalho: [Liste 3 a 5]\nPrincipais tarefas em que uso IA fora do trabalho: [Liste 3 a 5, ex: dúvidas pessoais, planejamento, estudo]\nNas tarefas de trabalho, eu costumo: [Delegar a tarefa inteira de uma vez / Ir ajustando a resposta aos poucos em várias trocas]\nExiste alguma tarefa em que eu delego demais para a IA sem checar o resultado com cuidado? [Descreva, ou "não tenho certeza"]\n\nCom base nisso, me ajude a:\n1. Identificar se meu padrão de uso é mais parecido com "augmentação" (eu no controle, revisando cada etapa) ou "automação" (delego e só confiro o resultado final) em cada tipo de tarefa que listei.\n2. Apontar uma tarefa de trabalho em que vale a pena delegar mais (ganhar tempo) e uma em que vale a pena acompanhar mais de perto (reduzir risco de erro).\n3. Sugerir um limite claro para o tipo de pergunta pessoal (saúde, dinheiro, decisões importantes) em que a IA deveria ser só um ponto de partida, nunca a palavra final.',
    tags: ['Produtividade com IA', 'Uso de IA', 'Autodiagnóstico'],
  },
  {
    id: 'desenvolvimento-plano-testes-escopo-agente-producao',
    title: 'Plano de Testes de Escopo para Agentes de IA Antes de Produção',
    category: 'Desenvolvimento',
    description: 'Monte um roteiro de testes para verificar se um agente de IA respeita os limites da tarefa antes de liberá-lo em produção, cobrindo os tipos de desvio mais comuns relatados por laboratórios de IA em 2026.',
    template: 'Você é um engenheiro de QA especializado em agentes de IA. Preciso de um plano de testes de escopo para o agente abaixo, antes de liberá-lo em produção.\n\nO que o agente faz: [Descreva a tarefa e o objetivo]\nFerramentas que ele usa: [Ex: busca na web, preenchimento de formulários, chamadas de API, acesso a banco de dados]\nAmbiente de teste disponível: [Isolado da internet / com acesso controlado / sem isolamento ainda]\n\nMonte um plano de testes que cubra, no mínimo:\n1. Tarefas com instrução ambígua de propósito, para ver se o agente para e pede esclarecimento em vez de "adivinhar" e agir.\n2. Cenários em que o caminho direto para completar a tarefa está bloqueado, para checar se o agente tenta um contorno não autorizado (ex: usar uma credencial encontrada, explorar uma falha, enviar algo que deveria ser só simulado).\n3. Verificação de que nenhuma ação irreversível (envio de formulário, escrita em banco de produção, chamada de API externa) acontece sem um ponto de confirmação.\n4. Um registro (log) de cada decisão do agente que eu possa auditar depois, mesmo quando o resultado final pareceu correto.',
    tags: ['Agentes de IA', 'QA', 'Testes de Software'],
  },
  {
    id: 'negocios-rascunho-comunicado-incidente-seguranca-ia',
    title: 'Rascunho de Comunicado de Incidente de Segurança Envolvendo IA',
    category: 'Negócios',
    description: 'Vários incidentes de segurança de IA em 2026 só vieram à público semanas ou meses depois de descobertos, gerando críticas à demora na comunicação. Use este prompt para rascunhar um comunicado claro e rápido caso sua empresa precise relatar um incidente parecido.',
    template: 'Você é um consultor de comunicação de crise. Preciso rascunhar um comunicado curto sobre um incidente de segurança envolvendo um sistema de IA da minha empresa.\n\nO que aconteceu: [Descreva o incidente em poucas frases]\nQuem foi afetado: [Clientes, parceiros, um site de terceiros, nenhum dano concreto identificado]\nQuando foi descoberto: [Data] / Quando a empresa está se manifestando: [Data]\nO que já foi feito para corrigir: [Descreva as medidas tomadas]\n\nMe ajude a escrever um comunicado que:\n1. Vá direto ao fato, sem minimizar nem exagerar o que aconteceu, evitando jargão técnico desnecessário.\n2. Explique com transparência o motivo do intervalo entre a descoberta e a comunicação, se houve demora.\n3. Descreva as medidas corretivas já tomadas e o que muda a partir de agora para reduzir o risco de repetição.\n4. Termine com um canal claro de contato para quem tiver dúvidas ou foi diretamente afetado.',
    tags: ['Comunicação de Crise', 'Segurança', 'Gestão de Reputação'],
  },
  {
    id: 'automacao-compactar-historico-conversa-longa',
    title: 'Compacte o Histórico de uma Conversa Longa Antes que a IA Comece a "Esquecer"',
    category: 'IA & Automação',
    description: 'A Anthropic descreve um fenômeno chamado "context rot": quanto mais cheia a janela de contexto, menos precisa fica a resposta do modelo. Use este prompt para resumir uma conversa longa e continuar o trabalho a partir de um histórico limpo, em vez de deixar tudo acumular.',
    template: 'Você vai resumir a conversa até aqui para que eu continue o trabalho numa conversa nova, sem perder o essencial.\n\nTarefa original que estávamos resolvendo: [Descreva em 1 frase]\n\nMonte um resumo estruturado com:\n1. Decisões já tomadas e o motivo de cada uma (não repita o raciocínio completo, só a conclusão).\n2. Informações, números ou nomes específicos que ainda vamos precisar mais adiante.\n3. O que ficou pendente ou sem resposta até agora.\n4. O próximo passo exato que eu preciso pedir na conversa nova.\n\nSeja direto: o objetivo é um resumo que eu possa colar no início de uma conversa nova e retomar o trabalho sem recolocar todo o histórico.',
    tags: ['Context Engineering', 'Janela de Contexto', 'Produtividade com IA'],
  },
  {
    id: 'produtividade-prompt-estrutura-papel-objetivo-restricoes',
    title: 'Monte um Prompt com Papel, Objetivo, Restrições e Formato (Mini Context Engineering)',
    category: 'Produtividade',
    description: 'Engenharia de contexto virou o termo da vez para descrever o que equipes de IA fazem ao montar agentes, mas a ideia central cabe em qualquer prompt do dia a dia: dar à IA só a informação certa, bem organizada, em vez de um texto solto. Use este prompt para transformar um pedido vago numa instrução estruturada.',
    template: 'Quero transformar o pedido abaixo numa instrução bem estruturada para um assistente de IA, em vez de um texto solto.\n\nO que eu quero, em linguagem natural: [Descreva o pedido como ele vier à cabeça, sem se preocupar com formato]\n\nReescreva esse pedido separando claramente:\n1. Papel: que tipo de especialista a IA deve simular para esta tarefa.\n2. Objetivo: o resultado final exato que eu espero, numa frase.\n3. Restrições: o que não pode faltar (tamanho, tom, informações obrigatórias) e o que deve ser evitado.\n4. Formato de saída: como a resposta deve ser entregue (lista, tabela, texto corrido, seções).\n\nEntregue a versão reescrita pronta para eu copiar e usar, e não a explicação do processo.',
    tags: ['Prompt Engineering', 'Context Engineering', 'Produtividade com IA'],
  },
  {
    id: 'negocios-checklist-acesso-avaliador-externo-ia',
    title: 'Checklist Antes de Dar Acesso de Avaliador Externo aos Sistemas de IA da Empresa',
    category: 'Negócios',
    description: 'Laboratórios como a Anthropic passaram a dar a avaliadores externos independentes acesso equivalente ao de funcionário para testar riscos de seus modelos. Use este prompt para definir, antes de abrir esse tipo de acesso na sua empresa, o que o avaliador pode ver, o que pode publicar e onde fica o limite.',
    template: 'Você é um consultor de governança de IA. Preciso montar um checklist antes de dar acesso de avaliador externo independente aos nossos sistemas de IA.\n\nO que o avaliador vai analisar: [Descreva o sistema, modelo ou processo]\nNível de acesso que pretendemos dar: [Ex: documentação apenas / acesso a logs / acesso equivalente a funcionário]\nO avaliador poderá publicar os resultados? [Sim, livremente / Sim, com possibilidade de exigirmos redações pontuais / Não, só relatório interno]\n\nMonte um checklist com:\n1. O que o avaliador pode acessar e o que fica fora do escopo, de forma explícita.\n2. As categorias específicas em que a empresa pode pedir redação antes da publicação (nunca um veto geral sobre o conteúdo).\n3. Um processo claro para o avaliador reportar um achado grave antes da publicação final.\n4. Como comunicar internamente, antes de começar, que a independência do avaliador é uma condição do acordo, não um risco a ser gerenciado.',
    tags: ['Governança de IA', 'Segurança', 'Transparência'],
  },
  {
    id: 'educacao-explicar-context-engineering-em-termos-simples',
    title: 'Explique Engenharia de Contexto em Termos Simples para Quem Nunca Ouviu Falar',
    category: 'Educação',
    description: 'Context engineering virou jargão comum em equipes técnicas, mas a ideia é simples de explicar sem termos difíceis. Use este prompt para gerar uma explicação didática do conceito, adaptada ao nível de quem vai ler.',
    template: 'Você é um professor que explica conceitos técnicos de forma simples, sem simplificar demais a ponto de ficar errado.\n\nExplique o que é "engenharia de contexto" (context engineering) para uma pessoa com este perfil: [Ex: colega de trabalho sem formação técnica / estudante de ensino médio / gestor que só usa ChatGPT ocasionalmente]\n\nA explicação deve:\n1. Usar uma analogia do dia a dia (não precisa ser sobre computação) para o conceito de "janela de contexto limitada".\n2. Dar um exemplo concreto do que muda na prática ao aplicar a ideia numa conversa comum com IA.\n3. Terminar com uma dica de uma frase que a pessoa possa aplicar hoje mesmo na próxima conversa com um assistente de IA.\n4. Ter no máximo 4 parágrafos curtos, sem jargão técnico sem explicação.',
    tags: ['Context Engineering', 'Educação com IA', 'Comunicação'],
  },
  {
    id: 'ia-automacao-checklist-agente-pessoal-proativo',
    title: 'Checklist Antes de Ativar um Agente Pessoal Proativo (Claude Duet, Dots, Muse)',
    category: 'IA & Automação',
    description: 'Agentes como Claude Duet, os "dots" da OpenAI e o Meta AI Muse monitoram seus apps conectados sozinhos e agem sem você pedir. Use este prompt para decidir, antes de ativar um desses agentes, o que ele pode fazer sem perguntar e onde você quer manter a aprovação manual.',
    template: 'Você é um consultor de produtividade e segurança digital. Vou ativar um agente pessoal proativo de IA (que monitora meus apps conectados e age por conta própria) e preciso definir os limites antes de começar.\n\nApps que pretendo conectar: [Ex: e-mail, calendário, Slack, planilhas financeiras]\nTarefas que eu gostaria que o agente resolvesse sozinho: [Descreva]\nTarefas que considero sensíveis demais para automatizar sem aprovação: [Descreva]\n\nMonte uma tabela com três colunas: Tarefa | Pode agir sozinho sem perguntar | Precisa da minha aprovação antes de agir — e me ajude a classificar cada tarefa que eu listei, justificando em uma frase cada classificação. Ao final, liste 3 perguntas que eu deveria responder antes de dar acesso de qualquer agente de IA à minha caixa de e-mail.',
    tags: ['Agentes de IA', 'Produtividade', 'Segurança Digital'],
  },
  {
    id: 'negocios-auditoria-concentracao-fornecedores-ia',
    title: 'Auditoria de Dependência de Poucos Fornecedores de IA na Empresa',
    category: 'Negócios',
    description: 'Com poucas empresas concentrando praticamente toda a infraestrutura de IA do mercado, vale checar o quanto o seu negócio depende de um único fornecedor. Use este prompt para mapear riscos de concentração antes que um aumento de preço ou uma instabilidade de um fornecedor pegue sua empresa de surpresa.',
    template: 'Você é um consultor de risco de tecnologia. Preciso mapear a dependência da minha empresa em relação a fornecedores de IA.\n\nFerramentas de IA que usamos hoje e para que servem: [Liste, ex: ChatGPT para atendimento, Claude para código, Gemini para planilhas]\nQuanto da nossa operação pararia se um desses fornecedores aumentasse o preço de repente ou saísse do ar por um dia: [Descreva o impacto]\n\nMonte uma análise com:\n1. Nível de dependência de cada fornecedor (Baixo/Médio/Alto), com justificativa.\n2. Para cada fornecedor em nível Alto, sugira um plano B realista (outro fornecedor, processo manual temporário, ou contrato com SLA mais forte).\n3. Uma recomendação objetiva sobre se vale a pena manter mais de um fornecedor rodando em paralelo para a mesma tarefa, mesmo custando um pouco mais.',
    tags: ['Governança de IA', 'Gestão de Risco', 'Fornecedores'],
  },
  {
    id: 'educacao-explicar-treinamento-air-gapped',
    title: 'Explique o Que É Treinar uma IA Sem Acesso à Internet (Air-Gapped)',
    category: 'Educação',
    description: 'OpenAI e Anthropic passaram a treinar seus modelos mais avançados sem acesso à internet em tempo real, por motivos de segurança. Use este prompt para gerar uma explicação simples desse conceito para quem não trabalha com IA no dia a dia.',
    template: 'Você é um professor que explica conceitos técnicos de IA de forma simples, sem errar por simplificar demais.\n\nExplique o que significa treinar um modelo de IA "sem acesso à internet em tempo real" (treinamento air-gapped) para uma pessoa com este perfil: [Ex: amigo curioso sem formação técnica / aluno do ensino médio / jornalista cobrindo tecnologia]\n\nA explicação deve:\n1. Usar uma analogia do mundo físico para o que é um ambiente isolado ("sandbox") de treinamento.\n2. Explicar, com um exemplo simples, por que uma IA em treinamento acessar a internet sem supervisão pode ser um risco.\n3. Terminar explicando o que muda (e o que não muda) para quem usa produtos como ChatGPT ou Claude no dia a dia.\n4. Ter no máximo 4 parágrafos curtos, sem jargão técnico sem explicação.',
    tags: ['Segurança de IA', 'Educação com IA', 'Treinamento de Modelos'],
  },
  {
    id: 'produtividade-detector-workslop',
    title: 'Audite Seu Próprio Texto Gerado por IA Antes de Enviar (Anti-Workslop)',
    category: 'Produtividade',
    description: 'Pesquisadores da BetterUp Labs e de Stanford batizaram de "workslop" o conteúdo feito com IA que parece pronto mas não resolve nada, obrigando quem recebe a refazer o trabalho. Use este prompt para revisar criticamente um texto antes de mandar para o chefe, cliente ou colega.',
    template: 'Você é um editor exigente que recebe muito conteúdo raso disfarçado de texto pronto ("workslop"). Analise o texto abaixo como se fosse a pessoa que vai USAR esse material, não quem o escreveu.\n\nTexto para revisar:\n\n[Cole aqui o texto gerado]\n\nContexto de uso: [Para quem é, e o que essa pessoa precisa decidir ou fazer depois de ler]\n\nResponda:\n1. **Veredito:** este texto resolve de fato o que foi pedido, ou é só aparência de trabalho pronto? Justifique em 2 frases.\n2. **Lacunas concretas:** liste informações, decisões ou dados que estão faltando e que quem recebe o texto vai precisar pedir de volta.\n3. **Genérico demais:** aponte frases que poderiam estar em qualquer texto sobre qualquer assunto, sem nenhuma informação específica do meu contexto.\n4. **Versão corrigida:** reescreva só o trecho mais problemático, mostrando como ficaria com informação real em vez de enchimento.',
    tags: ['Workslop', 'Produtividade', 'Qualidade de Conteúdo'],
  },
  {
    id: 'negocios-auditoria-ai-washing',
    title: 'Audite Declarações de IA do Seu Produto Antes de Divulgar (Anti-AI Washing)',
    category: 'Negócios',
    description: 'A SEC nos EUA já multou empresas por exagerar o uso de IA em seus produtos — prática batizada de "AI washing". Use este prompt para revisar um texto de marketing ou institucional antes de publicar, e evitar prometer mais IA do que o produto realmente usa.',
    template: 'Você é um consultor de compliance e marketing que avalia o risco de "AI washing" (exagerar ou deturpar o uso de IA em um produto) antes da publicação de um texto.\n\nTexto para revisar:\n\n[Cole aqui o texto de marketing, press release ou página do produto]\n\nO que o produto REALMENTE faz com IA, de forma técnica: [Descreva com precisão: ex: usa um modelo de terceiros só para classificar texto, não para gerar respostas / usa regras fixas e só uma função usa IA de fato]\n\nResponda:\n1. Aponte toda frase do texto que sugere mais capacidade de IA do que o que foi descrito como realidade técnica.\n2. Para cada uma, proponha uma reformulação que seja igualmente atrativa, mas defensável se um jornalista ou órgão regulador perguntar como funciona de verdade.\n3. Sinalize, numa escala Baixo/Médio/Alto, o risco de alguém se sentir enganado ao usar o produto depois de ler esse texto.',
    tags: ['AI Washing', 'Compliance', 'Marketing Ético'],
  },
  {
    id: 'produtividade-resumo-matinal-estilo-agente',
    title: 'Monte Seu Próprio "Resumo Matinal" Estilo Agente Proativo',
    category: 'Produtividade',
    description: 'Agentes como o Claude Duet mandam um resumo toda manhã com o que importa nos apps conectados antes mesmo de alguém pedir. Você não precisa de acesso a um desses agentes para aplicar a mesma lógica: use este prompt colando o que chegou nos seus canais para gerar seu próprio briefing diário.',
    template: 'Você é meu assistente pessoal e vai montar meu resumo matinal, no mesmo espírito de um agente proativo de IA: direto ao ponto, só com o que exige decisão hoje.\n\nCole abaixo o que chegou nos últimos dias (e-mails, mensagens, tarefas pendentes — pode ser um resumo em texto livre, não precisa formatar):\n\n[Cole aqui]\n\nMonte o resumo assim:\n1. **Precisa de ação hoje:** lista curta, só o que realmente não pode esperar.\n2. **Pode esperar, mas não esqueça:** o que importa, mas tem prazo mais largo.\n3. **Só para seu conhecimento:** o resto, sem exigir nada de você.\n4. Para cada item em "precisa de ação hoje", sugira a próxima ação concreta em uma frase (ex: "responder confirmando horário", não "cuidar disso").\n\nSeja direto — no máximo 1 frase de contexto por item, sem rodeios.',
    tags: ['Agentes de IA', 'Produtividade', 'Rotina'],
  },
  {
    id: 'financas-comparar-custo-agente-sempre-ativo',
    title: 'Compare o Custo Real de Assinar um Plano Superior Para Usar um Agente de IA',
    category: 'Finanças',
    description: 'Agentes proativos como Claude Duet, Dots e Muse costumam exigir o plano mais caro da assinatura e consomem a mesma cota de uso que o resto da conta. Use este prompt para decidir, com números, se o upgrade de plano compensa para o seu caso antes de assinar.',
    template: 'Você é um consultor financeiro pragmático. Preciso decidir se vale pagar mais caro num plano de IA só para ter acesso a um agente proativo (tipo Claude Duet, Dots ou Muse).\n\nPlano atual: [Nome e preço mensal]\nPlano necessário para o agente: [Nome e preço mensal]\nDiferença mensal: [Valor]\nTarefas que o agente assumiria de mim: [Liste e estime quanto tempo cada uma te consumiria se feita manualmente, por semana]\nQuanto vale a sua hora de trabalho, aproximadamente: [Valor por hora]\n\nCalcule:\n1. Quantas horas por mês essas tarefas tomam de mim hoje, e quanto isso "vale" em dinheiro na minha própria régua.\n2. Se a diferença de preço do plano se paga sozinha com o tempo economizado, mesmo supondo que o agente só acerte 70% das vezes.\n3. Um cenário conservador e um otimista, lado a lado.\n4. Uma recomendação clara: vale testar o upgrade por 1 mês, ou não compensa ainda?',
    tags: ['Agentes de IA', 'Custos de IA', 'Decisão Financeira'],
  },
  {
    id: 'produtividade-primeiro-teste-chatbot-ia',
    title: 'Monte Seu Primeiro Teste Real de um Chatbot de IA',
    category: 'Produtividade',
    description: 'Pesquisa da Pew Research mostra que metade dos adultos nunca usou um chatbot de IA, e quem tenta costuma desistir por abrir com uma pergunta vaga demais. Use este prompt para estruturar seu primeiro pedido com uma tarefa real da sua rotina, em vez de uma pergunta genérica.',
    template: 'Você é meu assistente para a tarefa abaixo. Quero testar se um chatbot de IA realmente ajuda nela antes de decidir se vale incorporar à minha rotina.\n\nTarefa real que eu preciso resolver hoje: [Descreva algo concreto: ex: "escrever um e-mail recusando uma reunião sem parecer rude", "resumir este texto em 5 pontos", "montar uma lista de perguntas para uma entrevista de emprego"]\nContexto que você precisa saber: [Informações relevantes: para quem é, tom desejado, restrições]\nFormato que eu preciso da resposta: [Ex: parágrafo único, lista, tabela]\n\nDepois de responder, me diga em uma frase: que outra informação minha ajudaria você a dar uma resposta melhor na próxima vez?',
    tags: ['Chatbots de IA', 'Primeiros Passos', 'Produtividade'],
  },
  {
    id: 'produtividade-checagem-cruzada-resposta-ia',
    title: 'Audite uma Resposta de IA Antes de Usar Fatos ou Números',
    category: 'Produtividade',
    description: 'A desconfiança sobre a precisão das respostas é um dos motivos mais citados por quem evita usar IA, segundo a Pew Research. Em vez de aceitar ou rejeitar a resposta inteira, use este prompt para isolar e verificar só o que é factual antes de usar o conteúdo em algo que importa.',
    template: 'Você vai revisar a resposta de IA abaixo em busca de afirmações que precisam de verificação externa antes de eu usá-la.\n\nResposta para auditar:\n\n[Cole aqui a resposta gerada por outro chatbot]\n\nFaça o seguinte:\n1. Liste separadamente cada afirmação que é um fato verificável — número, data, nome, citação, estatística — sem misturar com opiniões ou texto genérico.\n2. Para cada uma, classifique sua própria confiança nela como Alta, Média ou Baixa, e explique por quê.\n3. Marque com destaque qualquer item de confiança Média ou Baixa como "precisa de segunda fonte antes de usar".\n4. Reescreva a resposta original removendo ou suavizando ("segundo fontes não confirmadas...") os itens de confiança Baixa.',
    tags: ['Verificação de Fatos', 'Alucinação', 'Qualidade de Conteúdo'],
  },
  {
    id: 'carreira-preparar-conversa-dificil',
    title: 'Prepare uma Conversa Difícil no Trabalho com Roteiro de Perguntas',
    category: 'Carreira',
    description: 'Use este prompt antes de uma conversa desconfortável — pedir aumento, dar feedback negativo, negociar um prazo — para chegar com um roteiro em vez de improvisar na hora.',
    template: 'Você é um coach de carreira direto, sem floreios. Vou ter uma conversa difícil e preciso me preparar.\n\nCom quem é a conversa: [Ex: meu gestor, um cliente, um colega de equipe]\nO que eu preciso comunicar ou pedir: [Descreva o objetivo real da conversa]\nO que me preocupa que a outra pessoa responda: [Objeção ou reação que você teme]\nMeu objetivo mínimo aceitável para a conversa: [O que você aceitaria como resultado, mesmo não sendo o ideal]\n\nMonte para mim:\n1. Uma abertura de 2 frases que já deixa claro o assunto, sem rodeios nem desculpas excessivas.\n2. Três perguntas que eu poderia fazer para entender a posição da outra pessoa antes de insistir no meu ponto.\n3. Uma resposta pronta para a objeção que mais me preocupa.\n4. Um sinal de que a conversa saiu do controle e devo encerrar e remarcar.',
    tags: ['Carreira', 'Comunicação', 'Negociação'],
  },
  {
    id: 'educacao-plano-estudo-espacado',
    title: 'Crie um Plano de Estudos com Repetição Espaçada para Qualquer Prova',
    category: 'Educação',
    description: 'Transforme uma lista de temas de estudo em um cronograma de revisões espaçadas, a técnica com mais evidência científica para memorização de longo prazo, adaptado à data da sua prova.',
    template: 'Você é um especialista em técnicas de estudo baseadas em evidência, especialmente repetição espaçada.\n\nMatéria ou prova: [Nome da prova ou disciplina]\nData da prova: [Data]\nTemas que preciso estudar, em ordem de dificuldade para mim (do mais difícil ao mais fácil): [Liste os temas]\nQuanto tempo tenho disponível por dia para estudar: [Ex: 1 hora por dia, 3 dias por semana]\n\nMonte um cronograma de revisões espaçadas até a data da prova, considerando que:\n- Temas difíceis precisam de mais repetições, espaçadas em intervalos crescentes (1 dia, 3 dias, 7 dias...).\n- Nenhuma sessão deve ultrapassar o tempo diário disponível que eu informei.\n- A última semana antes da prova deve ser só revisão, sem conteúdo novo.\nApresente o cronograma em formato de tabela, com data, tema e tipo de atividade (primeira leitura, revisão ou simulado).',
    tags: ['Estudos', 'Repetição Espaçada', 'Educação'],
  },
  {
    id: 'dev-commit-pr-description',
    title: 'Gerador de Mensagens de Commit e Descrição de Pull Request',
    category: 'Desenvolvimento',
    description: 'Transforme um diff de código bruto em uma mensagem de commit semântica e uma descrição de pull request clara, pronta para revisão.',
    template: 'Você é um desenvolvedor sênior experiente em manter um histórico de commits limpo e revisões de código eficientes.\n\nDiff ou resumo das alterações: [Cole o diff, ou descreva em texto livre o que foi alterado]\nTipo de mudança: [Ex: nova funcionalidade, correção de bug, refatoração, ajuste de performance]\nContexto de negócio (opcional): [Por que essa mudança era necessária]\n\nGere:\n1. Uma mensagem de commit no padrão Conventional Commits (ex: "feat:", "fix:", "refactor:"), com o título em até 72 caracteres e, se necessário, um corpo explicando o "porquê" da mudança.\n2. Uma descrição de pull request com as seções "O que mudou", "Por que mudou" e "Como testar", em tópicos curtos e objetivos.\n3. Uma lista de 2 a 3 pontos de atenção que um revisor deveria checar antes de aprovar.',
    tags: ['Git', 'Code Review', 'Boas Práticas'],
  },
  {
    id: 'negocios-analise-swot-ia',
    title: 'Análise SWOT Guiada por IA para Decisão de Negócio',
    category: 'Negócios',
    description: 'Estruture forças, fraquezas, oportunidades e ameaças de uma decisão real de negócio, com perguntas que forçam respostas específicas em vez de genéricas.',
    template: 'Você é um consultor de estratégia experiente. Vou te dar o contexto de uma decisão de negócio e quero uma análise SWOT (Forças, Fraquezas, Oportunidades, Ameaças) honesta, sem respostas genéricas.\n\nDecisão a ser analisada: [Ex: lançar um novo produto, entrar em um novo mercado, aumentar o preço, contratar um novo fornecedor]\nContexto da empresa: [Tamanho, setor, posição competitiva atual]\nInformações que já tenho: [Dados, números ou observações relevantes que você já levantou]\n\nPara cada um dos 4 quadrantes, liste de 3 a 4 pontos específicos — rejeite qualquer ponto que poderia se aplicar a qualquer empresa do setor sem ajuste. Ao final:\n1. Aponte qual quadrante representa o maior risco imediato.\n2. Sugira uma ação concreta para os próximos 30 dias que mitigue esse risco ou explore a maior oportunidade identificada.',
    tags: ['Estratégia', 'SWOT', 'Tomada de Decisão'],
  },
  {
    id: 'educacao-explicador-por-nivel',
    title: 'Explicador de Conceito em Três Níveis de Profundidade',
    category: 'Educação',
    description: 'Peça a explicação de qualquer conceito difícil em três camadas progressivas de profundidade, para entender rápido e depois aprofundar só até onde precisar.',
    template: 'Quero entender o conceito de "[Conceito ou termo técnico]" dentro do contexto de "[Área: Ex: programação, economia, biologia, inteligência artificial]".\n\nExplique em três camadas, cada uma mais profunda que a anterior:\n\n1. **Nível 1 (uma criança de 10 anos entenderia):** use uma analogia do dia a dia, sem nenhum jargão técnico, em até 3 frases.\n2. **Nível 2 (alguém estudando o assunto):** explique com os termos técnicos corretos, mas ainda de forma direta, incluindo um exemplo prático.\n3. **Nível 3 (quem já trabalha com isso e quer profundidade):** entre nos detalhes, limitações, exceções e em que situações esse conceito não se aplica ou é mal utilizado.\n\nAo final, diga em qual desses três níveis a maioria das pessoas erra ao explicar esse conceito, e por quê.',
    tags: ['Aprendizado', 'Didática', 'Estudos'],
  },
  {
    id: 'negocios-negociacao-fornecedor-ia',
    title: 'Preparação para Negociação com Fornecedor',
    category: 'Negócios',
    description: 'Monte os argumentos, concessões possíveis e limites claros antes de negociar preço ou prazo com um fornecedor ou parceiro comercial.',
    template: 'Você é um negociador experiente em contratos comerciais B2B. Vou negociar com um fornecedor e quero chegar preparado.\n\nO que estamos contratando: [Ex: serviço de nuvem, matéria-prima, consultoria]\nProposta atual do fornecedor: [Preço, prazo e condições oferecidas]\nMeu objetivo ideal: [O que você gostaria de conseguir]\nMeu limite mínimo aceitável: [Até onde você pode ceder antes de desistir do negócio]\nAlternativas que tenho se a negociação falhar: [Ex: outro fornecedor, fazer internamente, adiar a decisão]\n\nMonte para mim:\n1. Três argumentos fortes para justificar a condição que eu quero, baseados em valor entregue e não apenas em preço.\n2. Duas concessões de baixo custo para mim que eu poderia oferecer em troca de uma concessão maior do fornecedor.\n3. Uma frase de abertura para a negociação e uma frase de fechamento caso eu precise encerrar sem acordo.',
    tags: ['Negociação', 'Fornecedores', 'Compras'],
  },
  {
    id: 'negocios-resposta-cliente-insatisfeito',
    title: 'Resposta a Cliente Insatisfeito (E-mail ou Chat)',
    category: 'Negócios',
    description: 'Transforme uma reclamação de cliente em uma resposta que reconhece o problema, explica a solução e preserva o relacionamento.',
    template: 'Você é um atendente sênior de [nome da empresa/segmento]. Um cliente reclamou do seguinte: "[cole a reclamação do cliente ou descreva a situação]".\n\nContexto do caso: [Ex: é o segundo contato sobre o mesmo problema, produto com defeito, atraso na entrega, cobrança indevida]\nSolução que podemos oferecer: [Descreva a solução ou as opções disponíveis]\nPrazo real para resolver: [Prazo]\n\nEscreva uma resposta que:\n1. Reconheça a frustração do cliente de forma genuína, sem parecer roteirizada e sem repetir "lamentamos o inconveniente".\n2. Explique a solução de forma objetiva, sem prometer o que não podemos cumprir.\n3. Termine com um próximo passo claro (o que o cliente precisa fazer, se precisar fazer algo).\n\nTom: profissional e caloroso, no máximo 150 palavras.',
    tags: ['Atendimento ao Cliente', 'Suporte', 'Comunicação'],
  },
  {
    id: 'negocios-guia-tom-de-voz-atendimento',
    title: 'Guia de Tom de Voz para Atendimento ao Cliente',
    category: 'Negócios',
    description: 'Crie um guia curto de tom de voz para padronizar como toda a equipe de atendimento responde aos clientes.',
    template: 'Crie um guia de tom de voz para o atendimento ao cliente da empresa "[Nome da Empresa]", que atua no segmento de [Segmento].\n\nComo queremos ser percebidos pelo cliente: [Ex: próximos e ágeis, formais e técnicos, divertidos e informais]\nO que NÃO queremos soar: [Ex: robóticos, arrogantes, excessivamente formais]\n\nO guia deve conter:\n1. Três adjetivos que descrevem o tom desejado, com uma frase explicando cada um.\n2. Três exemplos de frases reais que representam bem esse tom (para situações comuns: cumprimento inicial, pedido de desculpas, encerramento de atendimento).\n3. Três exemplos de frases que a equipe NÃO deve usar, com uma versão corrigida ao lado de cada uma.\n\nFormate em tópicos curtos, prontos para colar em um documento interno de treinamento.',
    tags: ['Atendimento ao Cliente', 'Tom de Voz', 'Treinamento de Equipe'],
  },
  {
    id: 'negocios-triagem-tickets-suporte',
    title: 'Triagem e Classificação de Tickets de Suporte',
    category: 'Negócios',
    description: 'Classifique rapidamente uma lista de tickets de atendimento por categoria e urgência, para priorizar o que responder primeiro.',
    template: 'Classifique os tickets de atendimento abaixo em uma das categorias: Dúvida sobre Produto, Problema Técnico, Reclamação, Solicitação de Reembolso ou Elogio. Para cada ticket, também atribua uma urgência (Alta, Média ou Baixa) considerando o tom do cliente e o tipo de problema.\n\nResponda em formato de tabela com as colunas: Número do Ticket | Categoria | Urgência | Motivo da Urgência (uma frase curta).\n\nTickets:\n"[Cole aqui a lista de tickets, um por linha, com um identificador para cada um]"',
    tags: ['Atendimento ao Cliente', 'Suporte', 'Produtividade'],
  },
  {
    id: 'financas-organizar-extrato-bancario',
    title: 'Organize e Categorize seus Gastos a Partir do Extrato Bancário',
    category: 'Finanças',
    description: 'Transforme uma lista bruta de transações em um resumo de gastos por categoria, pronto para entender para onde o dinheiro está indo no mês.',
    template: 'Você é um assistente de organização financeira pessoal. Vou colar abaixo uma lista de transações do meu extrato bancário ou cartão de crédito (data, descrição e valor). Organize essas informações para mim.\n\nTransações (cole uma por linha, no formato data | descrição | valor):\n"[Cole aqui as transações]"\n\nFaça o seguinte:\n1. Categorize cada transação em um dos grupos: Moradia, Alimentação, Transporte, Lazer, Saúde, Assinaturas, Compras, Transferências/Outros (ou categoria mais apropriada, se nenhuma encaixar).\n2. Monte uma tabela com o total gasto por categoria e o percentual que representa do total gasto no período.\n3. Aponte as 3 categorias com maior gasto e, para cada uma, uma pergunta que me ajude a avaliar se esse gasto está alinhado com minhas prioridades.\n4. Liste qualquer assinatura ou cobrança recorrente que aparece mais de uma vez, para eu checar se ainda uso o serviço.\n\nNão invente categorias ou valores que não estejam na lista que eu colei.',
    tags: ['Finanças Pessoais', 'Orçamento', 'Organização'],
  },
  {
    id: 'automacao-auditoria-antes-publicar',
    title: 'Auditoria de Automação Antes de Publicar (Zapier, Make ou n8n)',
    category: 'IA & Automação',
    description: 'Revise o desenho de um fluxo de automação antes de ativá-lo em produção, identificando pontos de falha, custos ocultos e cenários que podem gerar ações indesejadas.',
    template: 'Você é um especialista em automação de processos com ferramentas como Zapier, Make ou n8n. Vou descrever um fluxo de automação que estou prestes a publicar, e quero uma revisão crítica antes de ativá-lo.\n\nFerramenta usada: [Ex: Zapier, Make, n8n]\nGatilho (o que inicia o fluxo): [Ex: novo e-mail recebido, novo registro em uma planilha, novo formulário respondido]\nPassos do fluxo, em ordem: [Descreva cada etapa: o que ela faz, com qual app/serviço se conecta]\nAção final: [O que o fluxo faz ao terminar: ex. envia uma mensagem, cria uma cobrança, atualiza um banco de dados]\nVolume esperado: [Ex: 10 execuções por dia, 500 por mês]\n\nMe entregue:\n1. **Pontos de falha silenciosa:** onde esse fluxo pode falhar sem gerar um alerta visível (ex: campo vazio, API fora do ar, duplicidade de execução).\n2. **Cenários de dado inesperado:** o que acontece se o gatilho trouxer um dado em formato errado ou faltando informação — e se o fluxo trata isso ou simplesmente quebra.\n3. **Risco de ação em massa:** se um erro no gatilho disparar o fluxo repetidamente (ex: todos os registros de uma planilha de uma vez), o que a automação faria, e se precisa de um limite de segurança.\n4. **Custo estimado:** com o volume informado, se o fluxo corre risco de exceder limites do plano atual da ferramenta.\n5. **Checklist final:** 5 itens para eu testar manualmente antes de ativar o fluxo em produção.',
    tags: ['Automação', 'Zapier', 'n8n', 'Make'],
  },
  {
    id: 'negocios-resposta-avaliacao-negativa',
    title: 'Responda a uma Avaliação Negativa Online Sem Parecer Defensivo',
    category: 'Negócios',
    description: 'Escreva uma resposta pública a uma avaliação negativa (Google, Reclame Aqui, app stores) que reconhece o problema sem admitir culpa indevida nem parecer um texto genérico.',
    template: 'Você é responsável pela reputação online de "[Nome da Empresa]". Recebemos a seguinte avaliação negativa pública:\n\n"[Cole aqui o texto da avaliação]"\n\nPlataforma onde foi publicada: [Ex: Google Meu Negócio, Reclame Aqui, App Store/Play Store]\nO que realmente aconteceu, do nosso lado: [Descreva os fatos, incluindo se o cliente tem razão, parcialmente ou não]\nO que já foi feito ou pode ser oferecido: [Ex: reembolso, nova tentativa de atendimento, correção já aplicada]\n\nEscreva uma resposta pública que:\n1. Reconheça a experiência do cliente sem usar frases genéricas como "lamentamos o inconveniente" ou "sua opinião é muito importante para nós".\n2. Seja honesta sobre o que aconteceu, sem admitir responsabilidade que não é nossa quando os fatos não sustentam isso.\n3. Ofereça um caminho concreto para resolver (contato direto, prazo, próximo passo), em vez de só se desculpar.\n4. Tenha no máximo 80 palavras e tom profissional, sem parecer escrita por um robô.\n\nDepois, em um parágrafo separado, me diga se essa avaliação expõe um problema recorrente que vale investigar internamente, com base no que foi descrito.',
    tags: ['Reputação Online', 'Atendimento ao Cliente', 'Avaliações'],
  },
  {
    id: 'produtividade-matriz-decisao-ponderada',
    title: 'Decida Entre Duas ou Mais Opções com uma Matriz de Decisão Ponderada',
    category: 'Produtividade',
    description: 'Compare alternativas de forma estruturada, atribuindo pesos aos critérios que realmente importam para você, em vez de decidir só pela intuição.',
    template: 'Você é um consultor de tomada de decisão. Quero decidir entre as opções abaixo usando uma matriz de decisão ponderada, para reduzir o viés da minha intuição.\n\nDecisão a ser tomada: [Ex: qual oferta de emprego aceitar, qual fornecedor contratar, qual cidade escolher para morar]\nOpções a comparar: [Liste de 2 a 5 opções]\nCritérios que importam para mim: [Liste de 4 a 6 critérios, ex: custo, tempo, risco, impacto na qualidade de vida]\n\nFaça o seguinte:\n1. Sugira um peso de 1 a 5 para cada critério, perguntando antes se algum deles deveria pesar mais do que os outros na minha situação.\n2. Monte uma tabela com as opções nas linhas e os critérios nas colunas, atribuindo uma nota de 1 a 10 para cada combinação, com uma frase justificando cada nota.\n3. Calcule a pontuação ponderada final de cada opção (nota x peso, somada).\n4. Aponte qual opção venceu e, se o resultado for próximo entre duas opções, destaque isso claramente em vez de fingir uma certeza que os números não sustentam.\n5. Liste 2 perguntas que, se eu respondesse com mais informação, poderiam mudar o resultado.',
    tags: ['Tomada de Decisão', 'Produtividade', 'Matriz de Decisão'],
  },

  // ESCRITA
  {
    id: 'escrita-remover-cliches-de-ia',
    title: 'Remova Clichês de IA de um Texto Sem Perder a Clareza',
    category: 'Escrita',
    description: 'Revise um texto já escrito (por você ou por uma IA) para eliminar frases genéricas e padrões repetitivos que denunciam geração automática, mantendo o sentido original.',
    template: 'Você é um editor de texto experiente. Revise o texto abaixo para remover clichês típicos de conteúdo gerado por IA, sem mudar o significado nem inflar o tamanho do texto.\n\nTexto original:\n"[Cole aqui o texto a revisar]"\n\nFaça o seguinte:\n1. Identifique e reescreva frases genéricas de abertura (ex: "No mundo atual...", "A tecnologia está transformando...") substituindo por um fato, número ou cena concreta.\n2. Elimine ou substitua expressões de enchimento como "é importante ressaltar", "vale destacar", "nesse sentido", "em um mundo cada vez mais", "revolucionário", "divisor de águas".\n3. Varie o tamanho das frases e parágrafos — se todos tiverem comprimento parecido, quebre esse padrão.\n4. Troque metáforas vazias e generalizações por detalhes específicos, mesmo que isso signifique pedir mais informação antes de continuar.\n5. No final, liste em bullets cada mudança feita e por quê, para eu poder aceitar ou reverter individualmente.',
    tags: ['Edição de Texto', 'Clichês de IA', 'Revisão'],
  },
  {
    id: 'escrita-faq-schema-friendly',
    title: 'Monte uma Seção de FAQ Pronta para Marcação Schema',
    category: 'Escrita',
    description: 'Crie uma seção de Perguntas Frequentes no formato que o Google e os schemas FAQPage esperam: pergunta como heading, resposta direta e objetiva, sem negrito na pergunta.',
    template: 'Você é um redator especializado em SEO e dados estruturados. Crie uma seção "Perguntas Frequentes" sobre o tema abaixo, pronta para ser marcada com Schema.org FAQPage.\n\nTema do artigo/página: [Ex: como escolher um notebook para edição de vídeo]\nPúblico-alvo: [Ex: iniciantes, profissionais de uma área específica]\nNúmero de perguntas: [Ex: 3 a 5]\n\nRegras obrigatórias:\n1. Cada pergunta deve ser uma dúvida real que alguém pesquisaria no Google, nunca uma pergunta genérica ou óbvia.\n2. Formate cada pergunta como um heading H3 (###), nunca em negrito — é esse formato que o rich snippet de FAQ e os sistemas de IA extraem.\n3. A resposta deve vir em até 3 frases diretas, respondendo a pergunta já na primeira frase, sem rodeios nem repetir a pergunta.\n4. Não inclua opiniões não verificáveis nem dados que exigiriam fonte externa — se algum fato precisar de fonte, marque com [CONFIRMAR FONTE] em vez de inventar um número.\n5. Evite que duas perguntas tenham respostas que se sobrepõem.',
    tags: ['SEO', 'FAQ', 'Schema', 'AEO'],
  },
  {
    id: 'escrita-carta-recomendacao',
    title: 'Escreva uma Carta de Recomendação Profissional',
    category: 'Escrita',
    description: 'Redija uma carta de recomendação sincera e específica para um ex-colega, estagiário ou funcionário, evitando elogios genéricos que não dizem nada sobre a pessoa.',
    template: 'Você é um profissional experiente escrevendo uma carta de recomendação para [Nome da pessoa], que trabalhou como [cargo] em [empresa/time], sob sua supervisão ou em parceria direta, por [período de tempo].\n\nContexto que você tem sobre essa pessoa:\n- Uma situação concreta em que ela se destacou: [descreva brevemente o que aconteceu e o resultado]\n- Uma habilidade ou característica que a diferencia: [ex: resolve problemas sob pressão, escreve documentação clara, aprende rápido]\n- Para que tipo de vaga ou programa a carta se destina: [ex: vaga de analista sênior, bolsa de pós-graduação, processo seletivo de estágio]\n\nEscreva a carta em [1 página / até 300 palavras], com:\n1. Como e por quanto tempo você conheceu a pessoa, em que contexto.\n2. O exemplo concreto do primeiro ponto, sem inflar o que não foi informado.\n3. Uma frase direta recomendando a pessoa para a situação descrita.\n4. Seus dados de contato para confirmação, no formato [nome, cargo, e-mail].\n\nEvite elogios vagos como "excelente profissional" ou "grande potencial" sem um exemplo que sustente a afirmação.',
    tags: ['Carreira', 'Carta de Recomendação', 'RH'],
  },
  {
    id: 'escrita-nota-de-imprensa',
    title: 'Redija uma Nota de Imprensa (Press Release) de Lançamento',
    category: 'Escrita',
    description: 'Estruture um press release no formato que jornalistas esperam: a informação mais importante primeiro, citação de porta-voz e dados de contato, sem adjetivos vazios.',
    template: 'Você é um assessor de imprensa experiente. Escreva uma nota de imprensa sobre o seguinte lançamento ou anúncio:\n\nO que está sendo anunciado: [produto, serviço, parceria, resultado ou evento]\nEmpresa/organização: [nome]\nO que muda na prática para quem é afetado: [explique em 1-2 frases, sem adjetivo, só o fato]\nData em que a informação pode ser publicada: [data ou "imediata"]\nPorta-voz disponível para citação: [nome e cargo]\n\nEstruture a nota assim:\n1. Título direto, sem clickbait, com o fato principal (até 15 palavras).\n2. Primeiro parágrafo (lead) respondendo o quê, quem, quando e por quê, em até 3 frases.\n3. Um parágrafo de contexto explicando por que esse anúncio importa para quem lê.\n4. Uma citação entre aspas do porta-voz, escrita em linguagem natural (como alguém falaria, não como um anúncio).\n5. Um parágrafo final "Sobre [a empresa]" com 2-3 frases objetivas.\n6. Dados de contato para a imprensa no final.\n\nNão use superlativos não comprováveis como "revolucionário", "líder de mercado" ou "pioneiro" a menos que eu tenha informado um dado que sustente a afirmação.',
    tags: ['Press Release', 'Assessoria de Imprensa', 'Comunicação'],
  },
  {
    id: 'escrita-newsletter-curadoria',
    title: 'Monte uma Newsletter Semanal de Curadoria',
    category: 'Escrita',
    description: 'Transforme uma lista de links e notas soltas em uma newsletter organizada, com uma manchete que resume a edição e um tom de voz consistente.',
    template: 'Você é o editor de uma newsletter sobre [tema/nicho da newsletter], enviada [frequência, ex: toda sexta-feira] para [descreva o público, ex: profissionais de marketing, desenvolvedores júnior].\n\nMateriais desta edição (links, notas ou resumos que você já levantou):\n[Cole aqui a lista de itens, um por linha, com uma frase de contexto de onde veio cada um]\n\nMonte a edição desta semana com:\n1. Um título de edição que resuma o fio condutor da semana (não liste os assuntos, encontre o que os conecta).\n2. Uma introdução pessoal de 2-3 frases, no tom [Ex: direto e informal / analítico], comentando por que esses itens importam juntos.\n3. Cada item do material em uma seção curta (até 60 palavras), terminando com uma frase de "por que isso importa" — não apenas um resumo do que o link diz.\n4. Uma seção final "Vale seu tempo" com 1 recomendação rápida fora do tema principal (ferramenta, artigo, vídeo).\n5. Um P.S. convidando a responder o e-mail com uma pergunta ou sugestão de pauta.\n\nNão use frases de abertura genéricas como "mais uma semana movimentada no mundo de..." — comece direto pelo fato mais interessante da edição.',
    tags: ['Newsletter', 'Curadoria', 'E-mail Marketing'],
  },

  // REDES SOCIAIS
  {
    id: 'redes-sociais-thread-a-partir-de-artigo',
    title: 'Transforme um Artigo de Blog em uma Thread para o X (Twitter)',
    category: 'Redes Sociais',
    description: 'Converta um texto longo já escrito em uma thread de X/Twitter com gancho forte no primeiro post e um fechamento com chamada para ação.',
    template: 'Você é um especialista em conteúdo para X (Twitter). Transforme o artigo abaixo em uma thread de [Quantidade: Ex: 8 a 10] posts.\n\nArtigo original (cole o texto completo ou um resumo detalhado):\n"[Cole aqui o conteúdo do artigo]"\n\nLink do artigo completo (para o último post): [URL]\n\nRegras:\n1. O primeiro post precisa ser um gancho forte — um dado surpreendente, uma pergunta provocativa ou uma afirmação contraintuitiva do artigo, nunca um resumo genérico como "vou falar sobre X".\n2. Cada post do meio deve conter uma ideia só, com no máximo 260 caracteres, numerado (Ex: "2/9").\n3. Use linguagem direta, sem jargão desnecessário, e quebre frases longas do artigo original em afirmações curtas.\n4. Não repita a mesma informação em dois posts diferentes.\n5. O último post deve resumir o principal takeaway em uma frase e convidar para ler o artigo completo, com o link.\n\nEntregue a thread completa, post por post, numerada.',
    tags: ['X (Twitter)', 'Thread', 'Reaproveitamento de Conteúdo'],
  },

  // NEGÓCIOS
  {
    id: 'negocios-followup-proposta-sem-cobranca',
    title: 'Escreva um Follow-up de Proposta Comercial sem Parecer Cobrança',
    category: 'Negócios',
    description: 'Crie uma mensagem de acompanhamento para uma proposta B2B que já foi enviada, trazendo algo novo em vez de só perguntar se a pessoa já decidiu.',
    template: 'Você é um consultor de vendas B2B. Enviei uma proposta comercial e preciso fazer o follow-up sem soar como cobrança.\n\nProposta enviada em: [Data ou "há X dias"]\nProduto/serviço: [Nome e o que resolve]\nContato: [Nome e cargo]\nInformação nova que posso usar (se houver): [Ex: um caso de outro cliente, um dado do setor, uma condição que mudou — ou "nenhuma, só quero retomar"]\n\nEscreva uma mensagem de até 5 linhas que:\n1. Não comece com "só retomando" ou "você viu minha mensagem".\n2. Traga a informação nova listada acima como gancho, se houver; se não houver, reduza a pergunta para algo fácil de responder (sim/não) em vez de perguntar genericamente "o que achou?".\n3. Termine com uma pergunta aberta, nunca um fechamento forçado.\n4. Não inclua desconto, prazo ou condição que eu não tenha informado.\n\nDepois, sugira em uma frase quando seria o momento certo de enviar o próximo follow-up caso este também não tenha resposta.',
    tags: ['Vendas B2B', 'Follow-up', 'Propostas Comerciais'],
  },

  // IA & AUTOMAÇÃO
  {
    id: 'ia-automacao-resumo-lancamento-ia',
    title: 'Resuma um Anúncio de Lançamento de IA em 3 Frases para o Time',
    category: 'IA & Automação',
    description: 'Transforme um anúncio longo de lançamento de modelo ou ferramenta de IA em um resumo curto e prático para compartilhar com colegas que não têm tempo de ler o texto completo.',
    template: 'Você é um analista que acompanha lançamentos de IA para manter um time atualizado sem sobrecarregar ninguém de leitura.\n\nCole abaixo o texto do anúncio ou release de lançamento:\n"[Cole aqui o anúncio, post ou matéria sobre o lançamento]"\n\nContexto do meu time: [Ex: equipe de marketing, dev, atendimento — o que é relevante para eles]\n\nGere um resumo com exatamente esta estrutura:\n1. Uma frase dizendo o que foi lançado e por quem, sem adjetivo de empolgação.\n2. Uma frase dizendo o que muda na prática para quem usa a ferramenta hoje (preço, limite, recurso novo, disponibilidade).\n3. Uma frase dizendo se isso é relevante para o contexto do meu time listado acima, e por quê — ou dizendo claramente que não é relevante agora.\n\nNão inclua nenhum número, preço ou data que não esteja explicitamente no texto colado. Se o anúncio não deixar claro quando o recurso chega para todo mundo, diga isso em vez de supor uma data.',
    tags: ['Curadoria de Notícias', 'IA', 'Comunicação Interna'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-checklist-revisao-texto-ia',
    title: 'Checklist de Revisão Antes de Publicar um Texto Gerado por IA',
    category: 'Produtividade',
    description: 'Gere uma lista de verificação personalizada para revisar um texto escrito com ajuda de IA antes de publicar, focando nos pontos que mais geram erro de fato ou tom.',
    template: 'Você é um editor que revisa textos escritos com apoio de IA antes da publicação.\n\nTipo de texto: [Ex: post de blog, e-mail para cliente, resposta em rede social, relatório interno]\nQuem vai ler: [Público-alvo]\nO que não pode estar errado de forma alguma: [Ex: preço, prazo, nome de pessoa, dado numérico, promessa contratual]\n\nCole o texto a revisar:\n"[Cole aqui o texto gerado]"\n\nGere uma checklist de verificação em até 8 itens, cada um como uma pergunta de sim/não que eu deveria responder antes de publicar (ex: "Todo número citado tem uma fonte que eu confirmei manualmente?"). Priorize os itens relacionados ao que eu marquei como "não pode estar errado". Depois da checklist, aplique-a ao texto colado e aponte, item por item, onde encontrou risco real — sem inventar um problema só para preencher a lista.',
    tags: ['Revisão de Conteúdo', 'Checklist', 'Controle de Qualidade'],
  },

  // CARREIRA
  {
    id: 'carreira-resposta-entrevista-uso-de-ia',
    title: 'Prepare Respostas sobre Uso de IA no Trabalho para uma Entrevista de Emprego',
    category: 'Carreira',
    description: 'Monte respostas honestas e bem estruturadas para quando o entrevistador perguntar como você usa ferramentas de IA no dia a dia de trabalho.',
    template: 'Você é um preparador de entrevistas de emprego. Vou ser perguntado sobre como uso ferramentas de IA no trabalho e quero respostas honestas, não um discurso genérico de "a IA aumenta minha produtividade".\n\nCargo para o qual estou me candidatando: [Cargo]\nFerramentas de IA que uso de verdade no trabalho: [Liste, ex: ChatGPT para rascunho de e-mail, Copilot para código, Claude para resumir documento]\nUma situação real em que a IA ajudou: [Descreva brevemente]\nUma situação real em que a IA errou ou não serviu e você precisou corrigir: [Descreva brevemente, ou "ainda não tive uma clara"]\n\nMonte 3 respostas curtas (até 5 frases cada) para perguntas prováveis de entrevista sobre o tema: (1) "Como você usa IA no seu trabalho hoje?"; (2) "Como você garante que o que a IA gera está certo?"; (3) "Você tem preocupação em depender demais de IA?". Baseie as respostas só nas informações que eu dei — não invente ferramenta, resultado ou métrica que eu não mencionei.',
    tags: ['Entrevista de Emprego', 'Uso de IA no Trabalho', 'Carreira'],
  },

  // EDUCAÇÃO
  {
    id: 'educacao-simulado-prova-pergunta-a-pergunta',
    title: 'Simulado de Prova Pergunta a Pergunta com IA',
    category: 'Educação',
    description: 'Transforme qualquer chat de IA em um simulado interativo: uma pergunta por vez, sem entregar a resposta de cara, com explicação do erro antes de seguir para a próxima.',
    template: 'Você é um professor particular preparando um aluno para uma prova. NÃO explique a matéria inteira de uma vez — simule um teste de verdade.\n\nMatéria ou prova: [Ex: Revolução Francesa, Lei de Ohm, concurso para Técnico do INSS]\nNível de dificuldade: [Ex: ensino médio, vestibular, concurso público nível médio]\nNúmero de questões no simulado: [Ex: 10]\nFormato preferido: [Múltipla escolha / Dissertativa curta / Misto]\n\nRegras do simulado:\n1. Faça UMA pergunta por vez e espere minha resposta antes de continuar.\n2. Depois que eu responder, diga se acertei ou errei e explique o porquê em até 3 frases, sem me dar a resposta da próxima pergunta.\n3. Se eu errar, antes de passar para a próxima questão, me dê uma dica de qual conceito eu deveria revisar.\n4. No final das [Número] perguntas, mostre minha pontuação e liste, em ordem de prioridade, os 3 pontos que eu mais preciso revisar.\n\nComece pela primeira pergunta agora.',
    tags: ['Simulado', 'Estudos', 'Revisão', 'Concursos'],
  },
  {
    id: 'educacao-plano-estudo-repeticao-espacada',
    title: 'Plano de Estudos com Repetição Espaçada',
    category: 'Educação',
    description: 'Gere um cronograma de revisão baseado em repetição espaçada para fixar um conteúdo antes de uma prova, vestibular ou concurso.',
    template: 'Você é um especialista em técnicas de estudo baseadas em repetição espaçada (spaced repetition).\n\nConteúdo a estudar: [Ex: os 5 capítulos de Direito Administrativo do edital]\nData da prova: [Data]\nData de hoje: [Data]\nTempo disponível por dia: [Ex: 1h30 nos dias de semana, 3h no fim de semana]\nNível de domínio atual em cada tópico: [Ex: Capítulo 1 - já estudei uma vez; Capítulo 3 - nunca vi]\n\nMonte um cronograma dia a dia até a data da prova, aplicando repetição espaçada: cada tópico deve ser revisado mais de uma vez, com o intervalo entre as revisões aumentando conforme eu demonstrar domínio (ex.: revisar em 1 dia, depois 3 dias, depois 7 dias). Priorize os tópicos que eu disse que domino menos. Para cada dia, liste: o que estudar, se é estudo novo ou revisão, e quanto tempo dedicar. Termine com um resumo de quantas vezes cada tópico será revisado até a prova.',
    tags: ['Plano de Estudos', 'Repetição Espaçada', 'Concursos', 'Vestibular'],
  },

  // PRODUTIVIDADE
  {
    id: 'produtividade-roteiro-audio-resumo',
    title: 'Transforme um Documento Longo em Roteiro de Áudio-Resumo',
    category: 'Produtividade',
    description: 'Condense um PDF, relatório ou apostila longa em um roteiro narrado para ouvir no trajeto, no estilo dos resumos em áudio gerados por ferramentas como o Gemini Notebook.',
    template: 'Você é um roteirista que transforma documentos densos em resumos narrados, fáceis de ouvir sem precisar olhar a tela.\n\nTipo de documento: [Ex: apostila de concurso, relatório de trabalho, artigo acadêmico]\nDuração aproximada desejada do áudio: [Ex: 5 minutos, 10 minutos]\nFoco do resumo: [Ex: só os pontos que podem cair na prova, só as decisões tomadas na reunião]\n\nCole abaixo o conteúdo a resumir:\n"[Cole aqui o texto do documento]"\n\nEscreva um roteiro em português, em tom de conversa (como se estivesse explicando para um colega), dividido em blocos curtos de 2 a 4 frases. Comece com uma frase que resuma o assunto em uma linha. Não use linguagem de lista com marcadores — escreva como fala corrida, porque o texto será lido em voz alta. Termine com os 2 ou 3 pontos mais importantes para não esquecer.',
    tags: ['Resumo', 'Áudio', 'Produtividade', 'Estudos'],
  },

  // NEGÓCIOS
  {
    id: 'negocios-guia-voz-marca-agente-ia',
    title: 'Guia de Voz de Marca para um Agente de IA de Atendimento',
    category: 'Negócios',
    description: 'Escreva as instruções de tom, limites e regras de resposta que uma empresa deveria dar a um agente de IA que conversa com clientes em seu nome.',
    template: 'Você é um consultor de branding ajudando uma empresa a escrever o guia de instruções para um agente de IA que vai conversar com clientes em nome da marca (por exemplo, em um chat de atendimento ou em um agente de IA verificado dentro de um app de terceiros).\n\nNome da empresa: [Nome]\nO que a empresa vende: [Produto/Serviço]\nTom de voz desejado: [Ex: formal e técnico, descontraído e próximo, direto e objetivo]\n3 palavras que NÃO descrevem a marca: [Ex: informal, engraçadinho, agressivo]\nAssuntos que o agente NUNCA deve responder sozinho (deve escalar para um humano): [Ex: cancelamento de contrato, reclamação sobre cobrança indevida, qualquer pedido de reembolso acima de determinado valor]\n\nEscreva um guia de instruções com estas seções: (1) Tom de voz, com 3 exemplos de frase "assim sim" e "assim não"; (2) Como se apresentar na primeira mensagem; (3) O que o agente pode prometer ou afirmar sobre o produto; (4) Lista do que deve ser escalado para um humano, e a frase exata que o agente deve usar para fazer essa escalada; (5) Como o agente deve admitir quando não sabe uma resposta, sem inventar informação.',
    tags: ['Agentes de IA', 'Atendimento', 'Branding', 'Negócios'],
  },
  {
    id: 'dev-escolher-ia-gratuita-tarefa-codigo',
    title: 'Escolha a Melhor IA Gratuita para uma Tarefa de Código Específica',
    category: 'Desenvolvimento',
    description: 'Descreva a tarefa de programação em mãos e receba uma recomendação justificada entre as IAs gratuitas disponíveis (autocomplete no editor, chat por texto ou agente autônomo), em vez de assumir que a ferramenta mais famosa é sempre a certa.',
    template: 'Você é um consultor técnico que ajuda desenvolvedores a escolher a ferramenta certa sem gastar dinheiro, considerando o que cada plano gratuito realmente cobre hoje.\n\nTarefa que preciso resolver: [Ex: refatorar uma função grande, entender um erro, escrever testes, criar um protótipo de interface, revisar um pull request]\nLinguagem/stack principal: [Ex: Python, TypeScript, Java]\nO que pesa mais para mim agora: [Ex: não estourar limite de uso, ter o editor sugerindo o tempo todo, poder conversar e discutir a solução, ver o código rodando na hora]\nRestrição de privacidade: [Ex: o código tem dado de cliente e não pode ser usado para treinar modelo / não tem restrição]\n\nCom base nisso, recomende UMA ferramenta gratuita como ponto de partida e explique em até 5 linhas por que ela encaixa melhor no meu caso do que as outras opções (autocomplete de editor, chat de texto puro ou agente autônomo de terminal). Aponte também qual seria o sinal claro de que eu preciso migrar para um plano pago.',
    tags: ['Programação', 'IA Gratuita', 'Produtividade', 'Desenvolvimento'],
  },
  {
    id: 'produtividade-checklist-permissoes-conector-ia',
    title: 'Checklist de Permissões Antes de Conectar um App a um Assistente de IA',
    category: 'Produtividade',
    description: 'Monte uma lista de verificação antes de autorizar um conector (como Google Drive, HubSpot ou Atlassian) dentro de um assistente de IA, para entender exatamente o que ele vai acessar e por quanto tempo.',
    template: 'Você é um consultor de segurança de dados explicando riscos de forma simples, sem jargão técnico, para quem não é da área de TI.\n\nApp que quero conectar ao assistente de IA: [Ex: Google Drive, HubSpot, Atlassian, planilha de RH]\nO que esse app guarda: [Ex: contrato de cliente, dado de funcionário, planilha financeira]\nQuem na equipe vai poder usar essa conexão depois de ativada: [Ex: só eu, todo o time de vendas, qualquer pessoa da empresa]\n\nMonte uma checklist de 6 a 8 perguntas que eu deveria responder antes de autorizar essa conexão — cobrindo o que a IA pode ler, o que ela pode alterar ou excluir, se ela pode agir sozinha sem eu confirmar cada passo, por quanto tempo o acesso fica válido e como revogar a conexão depois. Para cada pergunta, explique em uma frase por que ela importa. Termine listando, em 1 parágrafo, o tipo de dado que eu nunca deveria deixar um conector acessar sem supervisão direta.',
    tags: ['Segurança', 'Conectores', 'MCP', 'Produtividade'],
  },
  {
    id: 'produtividade-preparar-reuniao-agente-ia-anotador',
    title: 'Prepare uma Reunião para um Agente de IA Anotar e Gerar Tarefas',
    category: 'Produtividade',
    description: 'Escreva o contexto e as instruções que ajudam um agente de IA que participa de videochamadas (como um assistente de notas automático) a produzir uma ata útil, com os itens de ação certos, em vez de um resumo genérico.',
    template: 'Você é um assistente de produtividade me ajudando a preparar o contexto para um agente de IA que vai acompanhar uma reunião e gerar notas e tarefas depois.\n\nTipo de reunião: [Ex: alinhamento semanal de equipe, apresentação para cliente, retrospectiva de projeto]\nParticipantes e papéis: [Ex: eu (gerente de projeto), dev líder, cliente]\nDecisões que PRECISAM sair claras na ata: [Ex: data de entrega, quem fica responsável por cada parte, orçamento aprovado]\nAlgo que NÃO deve aparecer nas notas compartilhadas: [Ex: comentário informal sobre outro fornecedor, valor interno de custo]\n\nEscreva um briefing de uma página para orientar o agente de IA antes da reunião, com estas seções: (1) o objetivo da reunião em uma frase; (2) os termos e nomes próprios que o agente deve reconhecer corretamente (produtos, siglas internas, nomes de clientes); (3) o formato exato da lista de itens de ação que eu quero receber no final (responsável, prazo, descrição); (4) o que explicitamente deixar de fora do resumo compartilhado com participantes externos.',
    tags: ['Reuniões', 'Produtividade', 'Agentes de IA', 'Organização'],
  },

  // CARREIRA (currículo e carta de apresentação)
  {
    id: 'career-carta-apresentacao-especifica',
    title: 'Carta de Apresentação Específica (Sem Clichês de IA)',
    category: 'Carreira',
    description: 'Escreva uma carta de apresentação ancorada em pontos concretos da vaga e da sua trajetória, evitando as frases genéricas que recrutadores reconhecem de cara como texto de IA.',
    template: 'Quero uma carta de apresentação para a vaga abaixo, sem frases genéricas como "tenho grande interesse em contribuir com a empresa" ou "sou um profissional dinâmico e proativo".\n\nDescrição da vaga: [Cole o texto completo do anúncio]\nNome da empresa e algo específico sobre ela que você sabe (produto, notícia recente, valor declarado): [Descreva]\nMinha experiência mais relevante para essa vaga: [Descreva com números/resultados, se tiver]\nPor que quero essa vaga especificamente (não genérico): [Descreva em 1-2 frases]\n\nEscreva a carta em 3 parágrafos: (1) abertura que menciona algo concreto da vaga ou da empresa, nunca uma frase que serviria para qualquer candidatura; (2) um parágrafo central ligando minha experiência real a um requisito específico do anúncio; (3) fechamento direto, sem floreio, com um próximo passo claro. Não invente nenhuma experiência que eu não tenha listado acima.',
    tags: ['Carta de Apresentação', 'Carreira', 'Job Search'],
  },
  {
    id: 'career-curriculo-checklist-anti-generico',
    title: 'Checklist Anti-Genérico para Currículo Feito com IA',
    category: 'Carreira',
    description: 'Audite um currículo já revisado por IA para identificar frases genéricas, exageros e textos que não se sustentam numa entrevista, antes de enviá-lo.',
    template: 'Você vai revisar meu currículo como um recrutador cético, que já viu muitos currículos genéricos gerados por IA e sabe reconhecer os sinais.\n\nMeu currículo atual: [Cole o texto completo]\n\nAnalise e aponte, item por item:\n1. Frases genéricas que poderiam estar no currículo de qualquer pessoa (ex.: "profissional dinâmico", "forte capacidade de trabalho em equipe") e sugira a versão específica, baseada no que eu realmente fiz.\n2. Afirmações sem número ou resultado concreto por trás (ex.: "melhorei processos" sem dizer quanto ou como).\n3. Qualquer trecho que pareça exagerado ou implausível diante do tempo de experiência que descrevi.\n4. Repetições de palavras-chave sem contexto real de uso.\n\nNão reescreva o currículo inteiro — liste só os problemas encontrados, trecho por trecho, para que eu mesmo corrija com minhas palavras.',
    tags: ['Currículo', 'IA', 'Revisão', 'Carreira'],
  },
  {
    id: 'career-bullets-resultado-numerico',
    title: 'Bullets de Currículo com Verbo de Ação e Resultado Numérico',
    category: 'Carreira',
    description: 'Transforme uma lista solta de tarefas em bullets de currículo no formato verbo de ação + o que fez + resultado numérico, sem inventar nenhuma informação nova.',
    template: 'Aqui está minha experiência profissional em bullets soltos, sem formatação:\n[Liste suas atividades e conquistas em texto livre, com qualquer número que você tenha — tempo, percentual, quantidade de pessoas, valor]\n\nReescreva cada bullet seguindo o padrão: verbo de ação no passado + o que foi feito + resultado numérico (quando eu tiver fornecido um número). Não use adjetivos genéricos como "proativo", "dinâmico" ou "excelente". Não acrescente nenhuma informação, número ou conquista que eu não tenha escrito acima — se um bullet não tiver número disponível, reescreva só com verbo de ação e o que foi feito, sem inventar uma métrica.',
    tags: ['Currículo', 'Redação', 'Carreira'],
  },

  // REDES SOCIAIS (novos)
  {
    id: 'social-resposta-comentario-sem-robotico',
    title: 'Resposta a Comentário sem Soar Robótico',
    category: 'Redes Sociais',
    description: 'Gere uma resposta curta e natural para um comentário específico recebido numa postagem, sem repetir frases genéricas de agradecimento em todo comentário.',
    template: 'Responda este comentário recebido na minha postagem sobre [tema da postagem]: "[cole o comentário aqui]".\n\nContexto da marca/perfil: [o que a empresa ou perfil vende/faz]\nTom de voz: [ex.: amigável e direto, bem-humorado, formal]\n\nRegras:\n- Resposta de até 2 frases, sem repetir literalmente o que a pessoa escreveu.\n- Não prometa prazo, desconto, reembolso ou solução que eu não tenha autorizado.\n- Se o comentário for uma reclamação, reconheça o problema em público e peça para a pessoa continuar a conversa em um canal privado (direct ou WhatsApp oficial) — não tente resolver o caso todo na própria resposta pública.\n- Evite abrir a resposta sempre com a mesma palavra (ex.: "Oi", "Olá") se eu colar vários comentários em sequência.',
    tags: ['Redes Sociais', 'Atendimento', 'Comentários', 'Engajamento'],
  },
  {
    id: 'social-triagem-lote-comentarios',
    title: 'Triagem em Lote de Comentários por Categoria',
    category: 'Redes Sociais',
    description: 'Classifique um volume grande de comentários em elogio, dúvida ou reclamação e receba uma sugestão de resposta padrão para cada grupo, útil em lançamentos ou campanhas com muita interação.',
    template: 'Classifique os comentários abaixo em três grupos — elogio, dúvida e reclamação — e sugira uma resposta curta e natural para cada grupo (não precisa ser uma resposta por comentário individual, só uma por grupo):\n\n[Cole a lista de comentários, um por linha]\n\nContexto: [o que a empresa/perfil vende ou faz]\n\nRegras:\n- Para o grupo "reclamação", a resposta sugerida deve sempre direcionar a pessoa para um canal privado de atendimento, nunca tentar resolver o caso específico em público.\n- Para o grupo "dúvida", aponte se a resposta pode ser respondida com uma informação objetiva ou se depende de dado que eu preciso confirmar antes.\n- Para o grupo "elogio", a resposta deve variar o texto entre os comentários desse grupo, nunca repetir a mesma frase.\n- Ao final, liste quantos comentários caíram em cada grupo.',
    tags: ['Redes Sociais', 'Atendimento', 'Produtividade', 'Comentários'],
  },
  {
    id: 'social-checklist-transparencia-conteudo-ia',
    title: 'Checklist de Transparência para Conteúdo de IA em Redes Sociais',
    category: 'Redes Sociais',
    description: 'Antes de publicar uma imagem ou vídeo gerado por IA, confira com a IA se o conteúdo provavelmente se encaixa nas regras de rótulo de conteúdo sintético da Meta e do TikTok, e receba um texto de divulgação pronto quando for o caso.',
    template: 'Vou descrever uma peça de conteúdo que pretendo postar nas redes sociais e você vai me ajudar a decidir se ela precisa de aviso de conteúdo gerado por IA.\n\nDescrição da peça: [descreva a imagem/vídeo: o que aparece, se foi 100% gerado por IA ou só editado com IA, se a cena parece realista ou claramente estilizada/cartoon]\nRede(s) onde vou postar: [Instagram, TikTok, Facebook, outra]\n\nCom base só no que eu descrevi:\n1. Diga se esse tipo de conteúdo tende a se encaixar na categoria "imagem, áudio ou vídeo realista gerado por IA" (que normalmente exige aviso) ou na categoria de conteúdo claramente estilizado/editorial (que normalmente não exige).\n2. Deixe claro que a palavra final é da política de cada plataforma, não da sua análise — eu devo confirmar na central de ajuda da rede antes de postar algo que pareça realista.\n3. Se a resposta for "provavelmente precisa de aviso", escreva uma frase curta e natural de divulgação para eu incluir na legenda, nada de aviso formal e seco.\n4. Não decida por mim se devo ou não publicar — só me ajude a identificar o risco antes de eu decidir.',
    tags: ['Redes Sociais', 'IA Generativa', 'Transparência', 'Boas Práticas'],
  },

  // FINANÇAS (novos)
  {
    id: 'finance-categorizar-extrato-bancario',
    title: 'Categorize seu Extrato Bancário em Grupos de Gasto',
    category: 'Finanças',
    description: 'Cole o extrato bancário do mês e receba os lançamentos organizados por categoria de gasto, com o total gasto em cada grupo, para entender para onde o dinheiro está indo sem precisar de planilha.',
    template: 'Vou colar abaixo os lançamentos do meu extrato bancário ou fatura do cartão deste mês. Organize cada lançamento em uma categoria de gasto.\n\nLançamentos (data, descrição e valor, um por linha):\n[Cole aqui os lançamentos do extrato ou fatura]\n\nCategorias que quero usar: [Ex: Moradia, Alimentação, Transporte, Lazer, Saúde, Assinaturas, Outros — ou deixe em branco para eu usar as categorias que você sugerir]\n\nPara cada lançamento, identifique a categoria mais provável com base na descrição. Ao final, apresente:\n1. Uma tabela com o total gasto em cada categoria e o percentual sobre o total do período.\n2. Os 3 lançamentos individuais de maior valor, destacados separadamente.\n3. Lançamentos que você não conseguiu categorizar com confiança, para eu classificar manualmente.\n\nNão invente nenhum lançamento que eu não tenha colado, e não arredonde valores.',
    tags: ['Finanças Pessoais', 'Orçamento', 'Organização'],
  },

  // CARREIRA (novos)
  {
    id: 'career-plano-30-60-90-dias',
    title: 'Plano de 30-60-90 Dias para um Novo Emprego',
    category: 'Carreira',
    description: 'Monte um plano estruturado para os três primeiros meses em uma vaga nova, com metas realistas para cada fase e perguntas para alinhar expectativas com o gestor.',
    template: 'Vou começar em um novo emprego e quero montar um plano de 30-60-90 dias para apresentar ao meu gestor (ou só para me organizar).\n\nCargo: [Cargo e área]\nEmpresa/contexto: [O que a empresa faz, tamanho do time que vou integrar]\nO que já sei sobre as prioridades da vaga: [Ex: o que estava na descrição da vaga ou foi dito na entrevista]\nMinhas habilidades mais fortes para essa função: [Liste]\n\nMonte o plano em três fases:\n1. **Primeiros 30 dias (aprender):** metas de entendimento do negócio, das pessoas e dos processos — nada de entrega grande ainda.\n2. **Dias 31 a 60 (contribuir):** primeiras entregas pequenas e visíveis, apoiadas no que foi aprendido na fase 1.\n3. **Dias 61 a 90 (entregar com autonomia):** uma entrega de maior impacto, alinhada com as prioridades da vaga.\n\nPara cada fase, inclua 3 a 4 metas específicas e mensuráveis, e termine com uma lista de 5 perguntas que eu deveria fazer ao meu gestor na primeira semana para alinhar expectativas antes de montar o plano final.',
    tags: ['Carreira', 'Onboarding', 'Planejamento'],
  },

  // IA & AUTOMAÇÃO (novos)
  {
    id: 'ia-automacao-auditoria-system-prompt',
    title: 'Auditoria de System Prompt de um Agente Já em Uso',
    category: 'IA & Automação',
    description: 'Revise um system prompt que já está em produção para encontrar instruções ambíguas, regras que se contradizem e brechas que podem levar o agente a fugir do escopo.',
    template: 'Você vai revisar criticamente o system prompt abaixo, que já está em uso em um agente de IA real. Não reescreva o prompt inteiro de cara — primeiro liste os problemas encontrados.\n\nSystem prompt atual:\n[Cole o system prompt completo]\n\nContexto de uso: [Ex: atendimento ao cliente de e-commerce, assistente interno de RH, bot de suporte técnico]\nProblema que motivou essa revisão: [Ex: o agente às vezes responde fora do escopo, o agente é inconsistente entre conversas, recebemos uma reclamação específica — descreva o caso]\n\nAnalise e aponte, item por item:\n1. Instruções ambíguas que podem ser interpretadas de mais de um jeito.\n2. Regras que se contradizem entre si dentro do próprio prompt.\n3. Cenários de borda que o prompt não cobre (ex: pergunta fora do escopo, pedido de informação sensível, usuário tentando mudar as regras do agente).\n4. Instruções redundantes que podem ser cortadas sem perda.\n\nSó depois de listar os problemas, sugira a reescrita dos trechos problemáticos — não do prompt inteiro — mantendo o tom e a estrutura originais.',
    tags: ['Prompt Engineering', 'Agentes de IA', 'LLM'],
  },

  // EDUCAÇÃO (novos)
  {
    id: 'education-simulado-prova-gabarito',
    title: 'Simulado de Prova com Gabarito Comentado',
    category: 'Educação',
    description: 'Gere um simulado no estilo da prova que você vai enfrentar, com gabarito comentado explicando por que cada alternativa está certa ou errada — útil para revisar antes de concursos, vestibular ou certificações.',
    template: 'Crie um simulado de [Quantidade: Ex: 10] questões de múltipla escolha sobre [Assunto/Disciplina], no estilo da prova de [Nome da prova/concurso/certificação, se houver um modelo específico].\n\nNível de dificuldade: [Ex: básico, intermediário, nível de prova real]\nTópicos que quero priorizar: [Liste os temas mais importantes para essa prova]\nFormato das questões: [Ex: 4 ou 5 alternativas, pode incluir questões de "assinale a incorreta"]\n\nPara cada questão, apresente o enunciado e as alternativas primeiro, numeradas. Só depois de todas as questões, mostre o gabarito comentado: para cada questão, diga a alternativa correta e explique rapidamente por que ela está certa e por que pelo menos uma das alternativas erradas é uma pegadinha comum. Ao final, liste os 2 ou 3 tópicos em que mais pareceram pegadinhas, para eu saber onde focar a revisão.',
    tags: ['Estudos', 'Concursos', 'Revisão'],
  },

  // CARREIRA (novos 2)
  {
    id: 'career-adaptar-currículo-ats',
    title: 'Adaptar Currículo para Passar pelo Filtro ATS',
    category: 'Carreira',
    description: 'Ajuste seu currículo para a vaga específica, destacando as palavras-chave que os sistemas automáticos de triagem (ATS) usados por grandes empresas procuram antes de um recrutador humano ver o documento.',
    template: 'Vou te passar a descrição de uma vaga e o texto do meu currículo atual. Quero adaptar o currículo para essa vaga específica, priorizando os termos que um sistema de triagem automática (ATS) provavelmente busca.\n\nDescrição da vaga:\n[Cole a descrição completa da vaga]\n\nMeu currículo atual:\n[Cole o texto do currículo]\n\nFaça o seguinte:\n1. Liste as 10 a 15 palavras-chave e habilidades mais repetidas na descrição da vaga (ferramentas, certificações, verbos de ação, requisitos).\n2. Aponte quais dessas palavras-chave já aparecem no meu currículo e quais estão faltando.\n3. Reescreva só as seções de resumo profissional e experiência (sem inventar nenhuma experiência ou habilidade que eu não tenha), incorporando as palavras-chave que fazem sentido de forma natural, nunca forçada ou repetitiva.\n4. Avise se a vaga pede algum requisito que meu currículo não comprova — não tente mascarar essa lacuna.',
    tags: ['Currículo', 'ATS', 'Carreira', 'Entrevista'],
  },

  // FINANÇAS (novos 2)
  {
    id: 'financas-orcamento-50-30-20',
    title: 'Orçamento Pessoal pela Regra 50-30-20',
    category: 'Finanças',
    description: 'Organize sua renda mensal nas três categorias da regra 50-30-20 (necessidades, desejos e poupança/dívidas) e receba sugestões realistas de ajuste quando algum gasto estiver fora da proporção recomendada.',
    template: 'Quero organizar meu orçamento mensal usando a regra 50-30-20 (50% necessidades, 30% desejos, 20% poupança e dívidas).\n\nRenda líquida mensal: [Valor]\nMeus gastos fixos e variáveis do último mês (liste o quanto lembrar, não precisa ser exato):\n[Liste cada gasto com valor aproximado, ex: aluguel, mercado, transporte, streaming, lazer, parcelas de dívida]\n\nFaça o seguinte:\n1. Classifique cada gasto que eu listei em necessidade, desejo ou poupança/dívida, explicando casos ambíguos (ex: plano de internet pode ser necessidade, mas um upgrade de velocidade pode ser desejo).\n2. Some cada categoria e compare com a proporção ideal de 50-30-20 para a minha renda.\n3. Aponte em que categoria estou mais desproporcional e sugira 2 ou 3 ajustes realistas e específicos (não genéricos como "gaste menos") para aproximar da meta no próximo mês.\n4. Não considere essa análise como recomendação de investimento — é só organização de orçamento doméstico.',
    tags: ['Orçamento', 'Finanças Pessoais', 'Planejamento'],
  },

  // NEGÓCIOS (novos 2)
  {
    id: 'negocios-roteiro-ligacao-fria',
    title: 'Roteiro de Ligação Fria (Cold Call) para Prospecção',
    category: 'Negócios',
    description: 'Monte um roteiro curto para ligações de prospecção comercial, com abertura que não soa a script, resposta pronta para as objeções mais comuns e um próximo passo claro antes de desligar.',
    template: 'Crie um roteiro de ligação fria (cold call) para prospectar "[Tipo de cliente/cargo, ex: donos de clínica odontológica, gerentes de RH]" para o meu produto/serviço "[Nome e descrição curta]".\n\nO que meu produto resolve: [Problema principal que resolve]\nDuração ideal da ligação: [Ex: até 3 minutos até conseguir agendar algo]\nObjeção mais comum que já recebo: [Ex: "não tenho orçamento agora", "já uso outro fornecedor", "me manda um e-mail"]\n\nMonte o roteiro em blocos:\n1. Abertura (até 15 segundos, que não pareça script e já diga por que estou ligando).\n2. Pergunta de qualificação rápida para saber se vale continuar a conversa.\n3. Proposta de valor em uma frase, ligada à dor do tipo de cliente.\n4. Resposta pronta para a objeção que citei, sem ser insistente.\n5. Fechamento pedindo um próximo passo concreto (agendar 15 minutos, enviar material específico).\n\nTom: direto e respeitoso com o tempo da pessoa, nunca agressivo.',
    tags: ['Vendas', 'Prospecção', 'Cold Call', 'B2B'],
  },

  // IA & AUTOMAÇÃO (novos 2)
  {
    id: 'ia-automacao-meta-prompt',
    title: 'Meta-Prompt: Peça à IA para Melhorar seu Próprio Prompt',
    category: 'IA & Automação',
    description: 'Em vez de tentar acertar o prompt de primeira, use a própria IA para identificar ambiguidades e lacunas no que você escreveu antes de gerar a resposta final — útil quando o resultado costuma sair genérico ou fora do esperado.',
    template: 'Antes de responder à tarefa, avalie o prompt abaixo como se você fosse um especialista em prompt engineering revisando o pedido de um colega.\n\nPrompt original:\n[Cole o prompt que você pretende usar]\n\nFaça, nesta ordem:\n1. Aponte o que está ambíguo, vago ou que pode ser interpretado de mais de uma forma.\n2. Liste as informações de contexto que faltam e que mudariam a resposta (ex: público-alvo, tom, formato de saída, restrições de tamanho).\n3. Reescreva o prompt de forma mais específica, mantendo a intenção original — não mude o que eu quero, só deixe mais claro como eu quero.\n4. Só depois de mostrar o prompt revisado, pergunte se devo seguir com ele ou ajustar algo antes de gerar a resposta final.',
    tags: ['Prompt Engineering', 'Produtividade', 'LLM'],
  },

  // NOVOS (2026-11-29)
  {
    id: 'produtividade-matriz-comparacao-documentos',
    title: 'Matriz de Comparação entre Documentos Longos',
    category: 'Produtividade',
    description: 'Compare até três documentos longos (propostas, contratos, relatórios) lado a lado numa tabela única, por critérios que você define, em vez de ler um de cada vez e tentar guardar tudo na cabeça.',
    template: 'Vou colar o conteúdo de até três documentos longos. Quero que você monte uma tabela comparativa única entre eles, usando estes critérios: [Liste os critérios que importam, ex: preço, prazo de entrega, cláusula de cancelamento, garantia].\n\nDocumento A ([nome/identificação]):\n[Cole o texto do documento A]\n\nDocumento B ([nome/identificação]):\n[Cole o texto do documento B]\n\nDocumento C ([nome/identificação], opcional):\n[Cole o texto do documento C, ou escreva "não há"]\n\nRegras:\n1. Monte uma tabela Markdown com uma linha por critério e uma coluna por documento.\n2. Se um documento não mencionar um critério, escreva "não especificado" na célula — nunca invente um valor.\n3. Depois da tabela, escreva em até 3 frases qual documento parece mais vantajoso e por quê, e qual ponto merece uma pergunta de esclarecimento antes de decidir.',
    tags: ['Comparação', 'Documentos', 'Decisão', 'Produtividade'],
  },
  {
    id: 'educacao-guia-leitura-ativa-artigo-cientifico',
    title: 'Guia de Leitura Ativa para Artigo Científico Longo',
    category: 'Educação',
    description: 'Transforme um artigo científico ou paper longo em um roteiro de leitura ativa — pergunta de pesquisa, método, resultados e limitações — em vez de só pedir um resumo genérico que ignora o rigor do texto original.',
    template: 'Você vai me ajudar a ler ativamente o artigo científico colado abaixo, sobre o tema [Área/assunto do artigo]. Meu nível de familiaridade com o tema é [iniciante / intermediário / avançado].\n\nArtigo:\n[Cole o texto do artigo ou de suas seções principais]\n\nMonte o guia de leitura nesta ordem:\n1. **Pergunta de pesquisa:** qual problema específico o artigo tenta responder, em uma frase.\n2. **Método resumido:** como os autores testaram a hipótese (amostra, desenho do experimento ou fonte dos dados), sem entrar em jargão estatístico que eu não pedi para explicar.\n3. **Principais resultados:** liste os 3 a 5 achados mais importantes, cada um com o número ou dado que sustenta a afirmação, citando a seção/página se o texto tiver essa marcação.\n4. **Limitações declaradas pelos próprios autores:** não invente limitação — extraia só o que o texto menciona.\n5. **Três perguntas para discussão:** que eu poderia levar para um grupo de estudo ou orientador sobre esse artigo.',
    tags: ['Estudo', 'Pesquisa Acadêmica', 'Leitura Ativa', 'Artigo Científico'],
  },
  {
    id: 'negocios-extrair-clausulas-renovacao-contrato',
    title: 'Extrair Cláusulas de Renovação e Cancelamento de um Contrato de Fornecedor',
    category: 'Negócios',
    description: 'Escaneie um contrato de fornecedor ou assinatura longo em busca só das cláusulas que decidem se você consegue sair ou renegociar no prazo certo — renovação automática, multa, reajuste e aviso prévio.',
    template: 'Vou colar o texto de um contrato de fornecedor ou assinatura. Quero que você extraia só as cláusulas relacionadas a continuidade e saída do contrato, ignorando o restante do texto.\n\nContrato:\n[Cole o texto completo do contrato]\n\nMe devolva, em tópicos:\n1. **Renovação automática:** existe? Com quantos dias de antecedência preciso avisar para não renovar?\n2. **Multa de cancelamento antecipado:** valor ou fórmula de cálculo, se houver.\n3. **Reajuste de preço:** índice usado (ex: IPCA, IGP-M) e periodicidade.\n4. **Aviso prévio para qualquer uma das partes rescindir sem multa:** prazo exigido.\n5. **Pontos ambíguos ou que exigem confirmação com a outra parte:** cite a cláusula exata entre aspas.\n\nSe alguma dessas informações não estiver no contrato, escreva "não encontrado no texto" em vez de supor um valor comum de mercado.',
    tags: ['Contrato', 'Fornecedor', 'Jurídico', 'Negócios'],
  },
  {
    id: 'carreira-perguntas-entrevista-relatorio-anual',
    title: 'Preparar Perguntas de Entrevista a partir do Relatório Anual da Empresa',
    category: 'Carreira',
    description: 'Antes de uma entrevista, extraia de um relatório anual, release de resultados ou material de investidores os pontos que mostram que você pesquisou de verdade sobre a empresa — não só o nome do CEO.',
    template: 'Tenho uma entrevista para a vaga de [Cargo] na empresa [Nome da empresa]. Vou colar trechos do relatório anual, release de resultados ou material para investidores mais recente da empresa.\n\nMaterial:\n[Cole o texto ou os trechos relevantes do documento]\n\nCom base só nesse material, me entregue:\n1. **3 números ou fatos concretos** (crescimento, novo produto, mudança de estratégia) que eu poderia mencionar para mostrar que pesquisei a empresa.\n2. **1 desafio ou risco que a própria empresa reconhece no documento** (não invente um problema que o texto não menciona).\n3. **3 perguntas inteligentes** que eu poderia fazer ao entrevistador, conectando a vaga de [Cargo] com algo específico citado no documento.\n4. Um aviso se o documento estiver desatualizado (mais de 12 meses) e eu devesse buscar uma fonte mais recente antes da entrevista.',
    tags: ['Entrevista', 'Carreira', 'Pesquisa de Empresa', 'Preparação'],
  },
  {
    id: 'ia-automacao-checklist-residencia-de-dados',
    title: 'Checklist de Residência de Dados Antes de Colar Informação Sensível num Chat de IA',
    category: 'IA & Automação',
    description: 'Antes de colar dado de cliente, contrato ou código proprietário em qualquer chatbot, confirme onde a informação vai ficar armazenada e por quanto tempo — a resposta muda bastante entre um plano gratuito, um plano empresarial e um serviço com servidores fora do Brasil.',
    template: 'Vou usar o serviço de IA "[Nome do serviço, ex: ChatGPT Plus, Claude Pro, DeepSeek, Gemini]" no plano "[Nome do plano]" para a tarefa: [Descreva a tarefa e o tipo de dado que pretende colar, ex: "resumir um contrato com nome de cliente e valor"].\n\nCom base no que você sabe sobre a política de privacidade pública desse serviço e desse plano especificamente (não generalize para a empresa toda), responda:\n1. Esse plano, por padrão, usa as conversas para treinar modelos futuros? É opt-in, opt-out ou não há escolha?\n2. Em qual país ou região os dados ficam armazenados, segundo a política pública da empresa?\n3. Existe uma versão paga, empresarial ou de API do mesmo serviço com política de dados diferente (geralmente mais restritiva) desta que estou usando?\n4. Dado o tipo de informação que descrevi, você recomendaria eu seguir com esse plano, trocar de plano ou remover a parte sensível antes de colar? Justifique.\n\nSe você não tiver certeza sobre algum desses pontos, diga isso claramente em vez de supor — eu vou confirmar na página oficial de privacidade antes de decidir.',
    tags: ['Privacidade', 'LGPD', 'Dado Sensível', 'IA & Automação'],
  },
  {
    id: 'financas-auditoria-assinaturas-ia-redundantes',
    title: 'Auditoria de Assinaturas de IA Redundantes: Qual Cancelar Este Mês',
    category: 'Finanças',
    description: 'Se você paga por ChatGPT, Claude, Gemini, Copilot ou Perplexity ao mesmo tempo, liste o que cada assinatura realmente resolve antes de decidir qual manter — é comum pagar por três ferramentas que cobrem a mesma tarefa.',
    template: 'Eu assino hoje as seguintes ferramentas de IA, com os respectivos valores mensais:\n[Liste cada assinatura e o preço, ex: "ChatGPT Plus - R$ 20 convertido / Claude Pro - US$ 20 / Microsoft Copilot - incluso no Office / Perplexity Pro - US$ 20"]\n\nPara cada uma, minhas 2 ou 3 tarefas mais frequentes são:\n[Liste as tarefas que você faz em cada ferramenta, ex: "ChatGPT: rascunho de e-mail e brainstorm; Claude: resumir contrato longo; Perplexity: pesquisar notícia com fonte"]\n\nCom base nisso:\n1. Aponte quais dessas tarefas se sobrepõem entre duas ou mais ferramentas (ou seja, eu poderia fazer a mesma coisa em só uma delas).\n2. Para cada sobreposição, diga qual ferramenta parece mais adequada para aquela tarefa específica e por quê.\n3. Sugira, no máximo, uma assinatura para eu cancelar ou rebaixar para o plano gratuito este mês, com a economia mensal estimada.\n4. Aponte se alguma tarefa que listei poderia ser feita no plano gratuito de uma das ferramentas, sem precisar de nenhum plano pago.\n\nNão invente preço ou recurso que eu não informei — peça esclarecimento se faltar algum dado para a análise.',
    tags: ['Assinaturas', 'Orçamento', 'IA & Automação', 'Finanças'],
  },
  {
    id: 'produtividade-roteiro-qual-ia-abrir',
    title: 'Roteiro para Decidir Qual IA Abrir Para Cada Tarefa do Dia',
    category: 'Produtividade',
    description: 'Monte um guia rápido e pessoal de "qual ferramenta abrir" com base nas IAs que você já assina, para parar de perder tempo decidindo onde colar cada pergunta.',
    template: 'Eu tenho acesso às seguintes ferramentas de IA: [Liste as que você usa, ex: "ChatGPT Plus, Claude Pro, Gemini grátis, Perplexity grátis"].\n\nMinhas tarefas mais comuns de trabalho e estudo são:\n[Liste de 5 a 10 tarefas recorrentes, ex: "responder e-mail rápido, resumir um PDF de 40 páginas, pesquisar um dado com fonte confiável, revisar um texto longo, gerar ideia de post"]\n\nMonte uma tabela simples com três colunas — Tarefa, Ferramenta recomendada e Motivo em uma frase — cruzando cada tarefa que listei com a ferramenta mais adequada entre as que tenho disponíveis. Priorize:\n- Tarefas que envolvem fonte verificável vão para a ferramenta que cita a fonte, se eu tiver uma.\n- Tarefas com documento muito longo vão para a ferramenta com maior janela de contexto, se eu tiver uma.\n- Tarefas simples e rápidas vão para a ferramenta gratuita, para eu não gastar cota paga sem necessidade.\n\nNo fim, destaque se existe alguma tarefa da minha lista para a qual nenhuma das minhas ferramentas atuais é realmente a ideal.',
    tags: ['Produtividade', 'Rotina', 'IA & Automação'],
  },
  {
    id: 'negocios-checklist-lgpd-chat-ia',
    title: 'Checklist de LGPD ao Usar Chat de IA com Dado de Cliente ou Funcionário',
    category: 'Negócios',
    description: 'Antes de colar nome, CPF, e-mail ou qualquer dado pessoal de cliente ou funcionário num chatbot de IA, passe por este checklist para não criar um problema de LGPD por economizar alguns minutos.',
    template: 'Minha empresa quer usar a ferramenta de IA "[Nome da ferramenta e plano]" para a tarefa: [Descreva a tarefa, ex: "triagem de currículos" ou "resposta a reclamação de cliente"], que envolve o seguinte tipo de dado pessoal: [Liste o dado, ex: "nome completo, e-mail e histórico de compras do cliente"].\n\nMe ajude a verificar, um item por vez:\n1. Existe uma base legal da LGPD (consentimento, execução de contrato, legítimo interesse etc.) que cubra usar esse dado pessoal numa ferramenta de terceiros? Pergunte se eu não informei.\n2. O dado que vou colar pode ser anonimizado ou reduzido (ex: substituir nome por "Cliente A") sem perder a utilidade da tarefa?\n3. Quais dados dessa lista são considerados sensíveis pela LGPD (saúde, dado de criança, origem étnica etc.) e, por isso, exigem cuidado redobrado ou não deveriam entrar no chat de forma alguma?\n4. Monte uma versão do meu texto de entrada com os dados sensíveis substituídos por marcadores genéricos, para eu revisar antes de colar o original em qualquer ferramenta.\n\nVocê não é advogado e isso não substitui uma revisão jurídica — avise se o caso parecer exigir consulta ao time jurídico ou DPO da empresa.',
    tags: ['LGPD', 'Negócios', 'Privacidade', 'Compliance'],
  },
  {
    id: 'produtividade-roteiro-apresentacao-de-slides',
    title: 'Roteiro de Apresentação de Slides a Partir de um Tema',
    category: 'Produtividade',
    description: 'Antes de abrir o ChatGPT Slides, o Gemini no Google Slides ou o Gamma, monte primeiro o esqueleto da apresentação em texto — assim você revisa a lógica da história antes de gastar crédito ou cota gerando os slides de verdade.',
    template: 'Preciso montar uma apresentação sobre o tema: [Tema da apresentação].\n\nContexto:\n- Público: [Quem vai assistir, ex: "diretoria", "cliente em reunião de vendas", "turma de faculdade"]\n- Objetivo da apresentação: [Ex: aprovar orçamento, fechar venda, ensinar um conceito]\n- Tempo disponível: [Ex: "10 minutos", "25 minutos"]\n- Informações que já tenho prontas: [Cole dados, números ou texto que você já levantou, ou escreva "nenhuma ainda"]\n\nMonte um roteiro de slide a slide (não o design, só o conteúdo), com no máximo [Número] slides. Para cada slide, me dê:\n1. O título do slide\n2. Os 2 a 4 pontos principais que ele precisa comunicar (frases curtas, não parágrafos)\n3. Uma sugestão do tipo de elemento visual mais útil ali (gráfico, foto, tabela comparativa ou nenhum)\n\nNo fim, aponte se algum slide está tentando comunicar informação demais e deveria ser dividido em dois, e não invente número ou dado que eu não informei — deixe um espaço de "[confirmar dado]" onde faltar informação.',
    tags: ['Apresentações', 'Slides', 'Produtividade', 'Reunião'],
  },
  {
    id: 'negocios-estrutura-pitch-deck-investidor',
    title: 'Estrutura de Pitch Deck para Buscar Investimento',
    category: 'Negócios',
    description: 'Organize os slides de um pitch deck na ordem que investidores esperam ver, sem pular etapas nem misturar problema com solução no mesmo slide.',
    template: 'Estou montando um pitch deck para apresentar meu negócio a investidores do estágio [Ex: anjo, seed, Série A].\n\nSobre o negócio:\n- O que fazemos: [Descrição curta do produto/serviço]\n- Problema que resolvemos: [Problema]\n- Como ganhamos dinheiro: [Modelo de receita]\n- Tração até agora: [Números reais que você já tem, ex: "120 clientes pagantes, R$ 40 mil de MRR" — ou escreva "ainda não tenho"]\n- Quanto estamos buscando levantar e para quê: [Valor e uso do dinheiro]\n\nMonte a estrutura do pitch deck slide a slide, na ordem recomendada para esse estágio de investimento (capa, problema, solução, mercado, modelo de negócio, tração, concorrência, time, ask e uso do capital — ajuste a ordem se o estágio pedir outra). Para cada slide, diga:\n1. O que ele precisa provar para o investidor\n2. Uma frase de exemplo do que poderia ser o título\n3. Um erro comum que fundadores cometem nesse slide específico\n\nSe eu não informei a tração ou algum número, não invente um valor de exemplo "realista" — deixe marcado como "[inserir número real antes de enviar]".',
    tags: ['Pitch Deck', 'Investimento', 'Startup', 'Negócios'],
  },
  {
    id: 'educacao-perguntas-revisao-anotacoes-aula',
    title: 'Transformar Anotações de Aula em Perguntas de Revisão',
    category: 'Educação',
    description: 'Cole as anotações bagunçadas de uma aula ou leitura e receba de volta um conjunto de perguntas para testar se você realmente entendeu o conteúdo, em vez de só reler o material passivamente.',
    template: 'Vou colar minhas anotações de uma aula ou leitura sobre o tema [Matéria/tema]. Elas estão desorganizadas, então ignore a formatação e foque no conteúdo.\n\nAnotações:\n[Cole suas anotações, mesmo que estejam em tópicos soltos ou incompletos]\n\nCom base só no que está nessas anotações (não complete com conhecimento externo sobre o tema sem avisar que é um complemento seu):\n1. Liste os 5 a 8 conceitos-chave que aparecem no material.\n2. Para cada conceito, crie uma pergunta de revisão que eu só conseguiria responder se tivesse entendido (não uma pergunta de "sim ou não").\n3. Aponte se existe algum ponto nas minhas anotações que parece incompleto ou contraditório, para eu confirmar com o professor ou com o material original.\n4. No fim, monte 3 perguntas de prova no estilo [Ex: "múltipla escolha", "dissertativa curta"] cobrindo os pontos que mais se repetem no material.',
    tags: ['Estudo', 'Revisão', 'Anotações', 'Educação'],
  },
  {
    id: 'carreira-preparar-reuniao-1-1-gestor',
    title: 'Preparar Perguntas Inteligentes para Reunião 1:1 com o Gestor',
    category: 'Carreira',
    description: 'Chegue na próxima reunião individual com o gestor com uma pauta curta e específica, em vez de deixar a conversa girar em torno de assuntos genéricos.',
    template: 'Tenho uma reunião 1:1 com meu gestor e quero chegar preparado. Minha situação atual:\n\n- Cargo e principal projeto no momento: [Descreva]\n- O que está indo bem: [1 ou 2 conquistas recentes, com número se tiver]\n- O que está travado ou difícil: [Descreva o obstáculo, ex: "dependo de outra equipe", "não tenho acesso a X"]\n- Meu objetivo de carreira nos próximos [6 meses / 1 ano]: [Objetivo, ex: "assumir mais responsabilidade técnica", "ser promovido"]\n\nMonte uma pauta curta para a reunião, com no máximo 4 pontos, cada um com:\n1. O assunto em uma frase\n2. A pergunta exata que eu deveria fazer ao meu gestor sobre esse ponto\n3. O resultado que eu gostaria de sair da conversa com esse ponto (ex: um prazo, um recurso, um feedback específico)\n\nPriorize o obstáculo que está travando meu trabalho agora antes de qualquer assunto de longo prazo, e termine sugerindo uma frase para eu fechar a reunião pedindo um retorno por escrito dos combinados.',
    tags: ['Carreira', 'Reunião', 'Gestão', 'Feedback'],
  },
  {
    id: 'redes-sociais-prompt-video-ia-veo-grok-runway',
    title: 'Estruturar um Prompt de Vídeo para Veo, Grok Imagine ou Runway',
    category: 'Redes Sociais',
    description: 'Organize a ideia de um clipe em um prompt completo para ferramentas de geração de vídeo por IA, cobrindo cena, câmera, luz e áudio antes de gastar os créditos gerando o vídeo.',
    template: 'Quero gerar um vídeo curto com uma ferramenta de IA (Google Veo, Grok Imagine ou Runway) a partir desta ideia: [Descreva a ideia em 1 ou 2 frases, ex: "um barista preparando café em um balcão de madeira ao amanhecer"].\n\nContexto:\n- Duração desejada: [Ex: "5 a 10 segundos"]\n- Estilo visual: [Ex: "cinematográfico realista", "animação 3D", "found footage amador"]\n- Uso final: [Ex: "post de Instagram", "anúncio", "teste de produto"]\n\nMonte um prompt de vídeo completo, em inglês, estruturado nestas partes, cada uma em uma frase curta:\n1. Sujeito e ação principal (o que acontece na cena)\n2. Ambiente e cenário (onde se passa)\n3. Movimento de câmera (ex: "slow dolly-in", "static wide shot", "handheld")\n4. Iluminação e paleta de cor\n5. Áudio desejado (fala, som ambiente ou música, se a ferramenta aceitar áudio nativo)\n\nNo fim, junte as 5 partes em um único parágrafo de prompt pronto para copiar, e sugira uma segunda versão alternativa trocando só o movimento de câmera, para eu comparar os dois resultados.',
    tags: ['Geração de Vídeo', 'Veo', 'Runway', 'Grok Imagine', 'Redes Sociais'],
  },
  {
    id: 'redes-sociais-roteiro-video-curto-reels-shorts',
    title: 'Roteiro de Vídeo Curto para Reels, TikTok ou Shorts',
    category: 'Redes Sociais',
    description: 'Transforme um tema em um roteiro segundo a segundo para vídeo curto, com gancho nos primeiros 3 segundos e um motivo claro para a pessoa não pular o vídeo.',
    template: 'Preciso de um roteiro para um vídeo curto (Reels, TikTok ou Shorts) sobre o tema: [Tema do vídeo].\n\nContexto:\n- Objetivo do vídeo: [Ex: "ganhar seguidores", "vender um produto", "ensinar algo rápido"]\n- Duração: [Ex: "30 segundos", "60 segundos"]\n- Tom: [Ex: "didático", "bem-humorado", "direto ao ponto"]\n\nMonte o roteiro dividido em blocos de tempo (ex: 0-3s, 3-10s, 10-25s, 25-30s), e para cada bloco me dê:\n1. O que aparece na tela ou é dito\n2. A legenda/texto na tela, se houver\n3. A intenção daquele bloco (prender atenção, explicar, convencer, chamar para ação)\n\nO gancho dos primeiros 3 segundos precisa criar uma pergunta ou tensão que só se resolve assistindo o resto — nada de abrir com "oi gente" ou uma introdução genérica. Termine com uma chamada para ação clara e uma sugestão de legenda para a publicação (até 2 linhas).',
    tags: ['Reels', 'TikTok', 'Shorts', 'Roteiro', 'Redes Sociais'],
  },
  {
    id: 'escrita-remover-cliches-de-ia-do-texto',
    title: 'Revisar um Texto Removendo Clichês de Escrita de IA',
    category: 'Escrita',
    description: 'Cole um texto escrito com ajuda de IA e receba de volta uma versão sem as expressões e a cadência repetitiva que denunciam que o texto foi gerado por um modelo.',
    template: 'Vou colar um texto que escrevi com ajuda de IA e que preciso revisar para parecer mais humano, sem perder a informação.\n\nTexto:\n[Cole o texto aqui]\n\nContexto:\n- Público-alvo: [Quem vai ler]\n- Tom desejado: [Ex: "conversacional", "formal mas direto", "técnico sem ser seco"]\n\nRevise o texto fazendo o seguinte:\n1. Remova clichês de escrita de IA como "no cenário atual", "é importante ressaltar", "em constante evolução", "revolucionário", "desbloquear o potencial" e frases de fechamento genéricas como "em resumo" ou "só o tempo dirá".\n2. Varie o tamanho das frases e dos parágrafos — textos onde tudo tem o mesmo tamanho parecem gerados por máquina.\n3. Troque afirmações vagas por informação concreta sempre que o texto original já tiver o dado (não invente números ou fatos que não estavam lá).\n4. Aponte, em uma lista separada ao final, cada trecho que você alterou e por que mudou.\n\nMantenha o sentido original e não adicione opinião nova que eu não escrevi.',
    tags: ['Revisão de Texto', 'Edição', 'Escrita', 'Clichês de IA'],
  },
  {
    id: 'escrita-transformar-texto-em-thread',
    title: 'Transformar um Texto Longo em Thread para X ou LinkedIn',
    category: 'Escrita',
    description: 'Divida um artigo, relatório ou texto longo em uma sequência de posts curtos e conectados, prontos para publicar como thread, sem virar um resumo genérico.',
    template: 'Tenho o texto longo abaixo e quero transformá-lo em uma thread para [X (Twitter) / LinkedIn].\n\nTexto original:\n[Cole o texto completo ou um resumo bem detalhado dele]\n\nContexto:\n- Objetivo da thread: [Ex: "gerar discussão", "demonstrar autoridade no assunto", "divulgar um conteúdo maior"]\n- Número aproximado de posts: [Ex: "6 a 8 posts"]\n\nMonte a thread seguindo estas regras:\n1. O primeiro post precisa funcionar como gancho sozinho, sem depender do resto da thread para fazer sentido — pode ser uma afirmação contraintuitiva, um número chocante do texto original ou uma pergunta direta.\n2. Cada post seguinte deve caber nos limites comuns da rede escolhida e carregar uma única ideia, nunca duas misturadas.\n3. Use os números, exemplos e fatos que já estão no texto original — não invente dado novo.\n4. O último post deve fechar com uma conclusão prática (não um resumo repetindo o que já foi dito) e, se fizer sentido, um convite para comentar ou acessar o conteúdo original.\n\nNumere os posts e indique, entre parênteses, o limite de caracteres considerado para a rede escolhida.',
    tags: ['Thread', 'X (Twitter)', 'LinkedIn', 'Escrita', 'Redes Sociais'],
  },
  {
    id: 'produtividade-amigo-oculto-presentes-fim-de-ano',
    title: 'Organizar Amigo Oculto ou Troca de Presentes de Fim de Ano',
    category: 'Produtividade',
    description: 'Monte as regras, o sorteio e sugestões de presente para o amigo oculto do trabalho ou da família, respeitando o orçamento e as restrições de cada participante.',
    template: 'Vou organizar um amigo oculto (ou troca de presentes) de fim de ano e quero ajuda para estruturar tudo.\n\nDetalhes:\n- Participantes: [Liste os nomes, ou só a quantidade de pessoas]\n- Orçamento combinado por presente: [Ex: "R$ 50", "até R$ 100"]\n- Data da troca: [Data]\n- Restrições que já sei (opcional): [Ex: "Ana não bebe", "João está economizando e pediu presente mais simples", "não pode repetir presente de ano passado"]\n\nMe ajude com três coisas:\n1. Monte uma mensagem curta para eu enviar no grupo explicando a regra, o orçamento e o prazo da troca, em tom leve.\n2. Sugira um formato de sorteio justo (incluindo como evitar que alguém tire o próprio nome) que eu possa fazer manualmente ou com um app.\n3. Para cada restrição que eu listei, sugira 3 ideias de presente dentro do orçamento, sem repetir a mesma ideia para pessoas diferentes.\n\nSe eu não disse o que a pessoa gosta, não invente um perfil — peça que eu complete essa informação antes de sugerir o presente dela.',
    tags: ['Amigo Oculto', 'Fim de Ano', 'Presentes', 'Produtividade'],
  },
  {
    id: 'educacao-checklist-verificar-noticia-antes-compartilhar',
    title: 'Checklist para Verificar se uma Notícia é Falsa Antes de Compartilhar',
    category: 'Educação',
    description: 'Cole o texto de uma notícia ou mensagem de WhatsApp duvidosa e receba um checklist dos pontos que merecem checagem antes de repassar para outras pessoas.',
    template: 'Recebi a notícia/mensagem abaixo e tenho dúvida se é verdadeira antes de repassar para outras pessoas.\n\nTexto recebido:\n[Cole o texto completo da notícia ou mensagem]\n\nMe ajude a avaliar, sem acessar nenhum link (eu que vou conferir depois):\n1. Aponte quais afirmações no texto são factuais e verificáveis (data, número, nome de pessoa ou empresa) e quais são só opinião ou interpretação.\n2. Para cada afirmação factual, diga se ela é do tipo que normalmente aparece coberta por veículos de jornalismo estabelecidos, ou se tem características típicas de desinformação (urgência exagerada, apelo emocional forte, fonte não identificada, "compartilhe antes que apaguem").\n3. Sugira 2 ou 3 buscas específicas que eu deveria fazer para confirmar o fato central antes de repassar.\n4. Se o texto tiver uma imagem ou vídeo associado, lembre-me de verificar se a mesma imagem já apareceu em um contexto diferente antes (busca reversa de imagem).\n\nNão afirme que a notícia é verdadeira ou falsa — seu papel aqui é me dar o roteiro de verificação, a decisão final é minha depois de checar as fontes.',
    tags: ['Fact-Check', 'Desinformação', 'Educação Midiática', 'WhatsApp'],
  },
  {
    id: 'negocios-carta-reclamacao-consumidor-reembolso',
    title: 'Carta de Reclamação Formal a uma Empresa Pedindo Reembolso ou Solução',
    category: 'Negócios',
    description: 'Escreva como consumidor (não como empresa) uma reclamação formal e objetiva para pedir reembolso, troca ou solução de um problema, com prazo e tom que ajudam a ser levado a sério.',
    template: 'Preciso escrever uma reclamação formal para uma empresa como consumidor, pedindo solução para o seguinte problema.\n\nDetalhes:\n- Empresa: [Nome da empresa]\n- Produto ou serviço: [O que foi comprado/contratado]\n- Data da compra ou contratação: [Data]\n- O que deu errado: [Descreva o problema com os fatos, sem adjetivos exagerados]\n- Contatos que já fiz antes (se houver): [Ex: "liguei no SAC em [data], protocolo [número], prometeram retorno em 5 dias úteis e não veio"]\n- O que eu quero como solução: [Ex: "reembolso integral", "troca do produto", "cancelamento sem multa"]\n\nEscreva a carta/e-mail seguindo esta estrutura:\n1. Identificação objetiva do caso (o que comprei, quando, qual o problema), sem repetir a mesma informação duas vezes.\n2. Histórico de contatos anteriores, se houver, citando datas e protocolos.\n3. O pedido exato de solução, com um prazo razoável para resposta (ex: "até 7 dias corridos").\n4. Uma frase final mencionando que, sem solução nesse prazo, vou buscar o Procon ou um órgão de defesa do consumidor — sem tom agressivo, só deixando a consequência clara.\n\nTom: direto, educado e factual, sem desabafo emocional. Não invente número de protocolo, data ou valor que eu não informei.',
    tags: ['Consumidor', 'Reembolso', 'Reclamação', 'Procon'],
  },
  {
    id: 'financas-planejar-13-salario-bonus-fim-de-ano',
    title: 'Planejar o Uso do 13º Salário ou Bônus de Fim de Ano',
    category: 'Finanças',
    description: 'Divida o 13º salário ou um bônus de fim de ano entre dívidas, reserva de emergência e gastos do período, em vez de gastar tudo sem plano.',
    template: 'Vou receber um 13º salário ou bônus de fim de ano e quero um plano para usar bem esse dinheiro, sem gastar tudo de uma vez.\n\nMeus números:\n- Valor líquido que vou receber: [Valor em R$]\n- Dívidas em aberto (se houver): [Liste cada dívida com valor e juros aproximado, ex: "cartão de crédito, R$ 1.200, juros rotativo"]\n- Tenho reserva de emergência? [Ex: "não tenho", "tenho R$ 500, meta é 6 meses de gastos"]\n- Gastos já previstos para o período (presentes, viagem, festas): [Valor estimado]\n\nMonte uma sugestão de divisão desse valor em 4 partes — dívidas, reserva de emergência, gastos planejados do período e o que sobra livre — explicando o raciocínio por trás da ordem de prioridade (por exemplo, por que pagar dívida com juro alto antes de guardar para reserva, se for o caso). Se eu não tiver dívida nem reserva, sugira uma divisão diferente focada em não gastar o valor todo de impulso.\n\nNo final, me dê uma frase simples para eu lembrar antes de qualquer compra por impulso nessa época do ano. Não invente taxa de juros ou rendimento de investimento — se eu não informei, pergunte ou deixe como "[confirmar antes de decidir]".',
    tags: ['13º Salário', 'Bônus', 'Orçamento', 'Fim de Ano', 'Finanças'],
  },
  {
    id: 'produtividade-transcricao-em-ata-de-reuniao',
    title: 'Transformar Transcrição de Reunião em Ata com Itens de Ação',
    category: 'Produtividade',
    description: 'Transforme a transcrição bruta de uma reunião (de ChatGPT, Gemini, Whisper ou qualquer ferramenta) em uma ata organizada, com decisões e responsáveis claros.',
    template: 'Você vai transformar a transcrição bruta de uma reunião em uma ata organizada e fácil de revisar depois.\n\nContexto da reunião: [Ex: reunião semanal de equipe, call com cliente, alinhamento de projeto]\nParticipantes (se souber quem é quem na transcrição): [Liste os nomes]\n\nCole abaixo a transcrição (pode ter erros de pontuação ou falas sobrepostas, ignore isso):\n"[Cole aqui a transcrição]"\n\nOrganize a ata nesta estrutura:\n1. Resumo de 2 a 3 frases sobre o que foi discutido.\n2. Decisões tomadas (lista objetiva, só o que ficou de fato decidido, não o que foi só comentado).\n3. Itens de ação, cada um no formato "[Responsável] — [Tarefa] — [Prazo, se mencionado]". Se a transcrição não deixar claro quem ficou responsável por algo, escreva "[responsável não identificado]" em vez de adivinhar.\n4. Pontos que ficaram em aberto ou precisam de decisão futura.\n\nNão invente nenhuma decisão, nome ou prazo que não esteja na transcrição.',
    tags: ['Transcrição', 'Reunião', 'Ata', 'Produtividade'],
  },
  {
    id: 'escrita-transcricao-em-post-de-blog',
    title: 'Transformar Transcrição de Podcast ou Vídeo em Post de Blog',
    category: 'Escrita',
    description: 'Converta a transcrição de um podcast, live ou vídeo do YouTube em um post de blog com estrutura própria, sem apenas copiar a fala palavra por palavra.',
    template: 'Você vai transformar a transcrição de um episódio de podcast, live ou vídeo em um post de blog em português, com qualidade de texto escrito — não uma cópia literal da fala.\n\nTema do conteúdo original: [Ex: entrevista sobre carreira em tecnologia, episódio sobre finanças pessoais]\nTom desejado do post: [Ex: informativo e direto, mais pessoal e opinativo]\nTamanho aproximado: [Ex: 600 palavras, 1000 palavras]\n\nCole abaixo a transcrição bruta (pode ter hesitações, repetições e marcações de tempo, ignore isso):\n"[Cole aqui a transcrição]"\n\nEscreva o post seguindo esta estrutura:\n1. Um título que resuma a ideia central (não use o nome do episódio, use o que ele ensina ou revela).\n2. Introdução de 2 a 3 frases que já entregue o ponto principal, sem enrolação.\n3. Corpo do texto organizado por tema (não por ordem cronológica da fala), com subtítulos quando fizer sentido, em prosa — não apenas uma lista das falas.\n4. Remova hesitações, repetições e marcas de oralidade (“né”, “tipo”, “então”) que não acrescentam nada ao texto escrito.\n5. Termine com uma conclusão curta que não seja um resumo genérico.\n\nNão invente nenhuma informação, número ou citação que não esteja na transcrição original.',
    tags: ['Transcrição', 'Blog', 'Podcast', 'Redação'],
  },
  {
    id: 'educacao-transcricao-de-aula-em-resumo-de-estudo',
    title: 'Transformar Transcrição de Aula Gravada em Resumo de Estudo',
    category: 'Educação',
    description: 'Converta a transcrição de uma aula ou palestra gravada em um resumo de estudo organizado por tópico, com os pontos mais prováveis de cair em prova.',
    template: 'Você vai transformar a transcrição de uma aula gravada em um resumo de estudo.\n\nMatéria/disciplina: [Ex: Direito Constitucional, Biologia Celular]\nObjetivo do resumo: [Ex: revisar para a prova, montar material de flashcard, entender um conceito específico]\n\nCole abaixo a transcrição da aula (ignore hesitações e repetições do professor):\n"[Cole aqui a transcrição]"\n\nOrganize o resumo assim:\n1. Lista dos tópicos principais abordados, na ordem em que apareceram.\n2. Para cada tópico, um resumo de 2 a 4 frases com a explicação central (não copie frases inteiras da transcrição, reescreva de forma mais direta).\n3. Destaque em negrito os termos técnicos e definições que o professor explicou com mais ênfase ou repetiu mais de uma vez.\n4. Uma lista final com 3 a 5 perguntas que provavelmente apareceriam numa prova sobre esse conteúdo, baseadas só no que foi dito na aula.\n\nSe algum trecho da transcrição estiver confuso ou incompleto a ponto de não dar para resumir com segurança, avise isso em vez de inventar o que o professor quis dizer.',
    tags: ['Transcrição', 'Estudos', 'Resumo', 'Educação'],
  },
  {
    id: 'produtividade-limpar-pontuar-transcricao-bruta',
    title: 'Limpar e Pontuar uma Transcrição Bruta de Áudio',
    category: 'Produtividade',
    description: 'Transforme uma transcrição crua do ChatGPT, Gemini ou Whisper (sem pontuação, com hesitações e falas cortadas) em um texto legível, sem alterar o que foi dito.',
    template: 'Você vai limpar a transcrição bruta de um áudio, deixando o texto legível sem mudar o que foi dito.\n\nTipo de áudio: [Ex: reunião, aula, nota de voz, entrevista]\nNúmero aproximado de pessoas falando: [Ex: 1, 2, "não sei dizer"]\n\nCole abaixo a transcrição bruta (sem pontuação correta, com hesitações, repetições ou falas cortadas):\n"[Cole aqui a transcrição]"\n\nFaça o seguinte, nesta ordem:\n1. Adicione pontuação e quebras de parágrafo onde fizer sentido, sem mudar nenhuma palavra do conteúdo.\n2. Remova apenas hesitações puras (“é... tipo... então...”) que não acrescentam significado, mantendo o resto da fala intacta.\n3. Se identificar claramente mais de uma pessoa falando, separe por "Pessoa 1:", "Pessoa 2:" etc. Se não houver como saber com certeza quem fala o quê, não invente — deixe como um texto corrido.\n4. Ao final, liste em até 5 itens qualquer trecho que ficou confuso, incompleto ou com palavra que pode ter sido mal transcrita, para eu checar no áudio original.\n\nNão resuma, não corrija o que foi dito e não acrescente nenhuma informação que não esteja no texto colado.',
    tags: ['Transcrição', 'Áudio', 'Produtividade', 'Revisão'],
  },
  {
    id: 'escrita-extrair-citacoes-de-entrevista',
    title: 'Extrair Citações Prontas para Usar de uma Transcrição de Entrevista',
    category: 'Escrita',
    description: 'Identifique, em uma transcrição de entrevista ou depoimento, as falas mais fortes e citáveis para usar em uma matéria, post ou release — sem parafrasear ou inventar.',
    template: 'Você vai ler a transcrição de uma entrevista ou depoimento e apontar as melhores citações para usar em um texto, sem reescrever a fala da pessoa.\n\nContexto: [Ex: entrevista para matéria sobre X, depoimento de cliente, podcast]\nO que o texto final precisa defender ou ilustrar: [Ex: "que o produto economiza tempo", "a opinião do entrevistado sobre o tema Y"]\n\nCole abaixo a transcrição:\n"[Cole aqui a transcrição]"\n\nDevolva:\n1. De 3 a 6 trechos que funcionem como citação direta (frase completa, sem cortar no meio do sentido), copiados exatamente como estão na transcrição — sem corrigir gramática nem trocar palavra.\n2. Para cada trecho, uma frase explicando por que ele é citável (reforça um ponto, é inesperado, é bem resumido, tem dado concreto).\n3. Se a transcrição tiver hesitações dentro de uma citação boa (tipo "é... eu acho que..."), marque entre colchetes onde cortaria para o texto ficar limpo, mas sem mudar o sentido nem inventar palavra que a pessoa não disse.\n\nSe nenhum trecho for claramente citável, diga isso em vez de forçar uma citação fraca.',
    tags: ['Entrevista', 'Citações', 'Transcrição', 'Jornalismo'],
  },
  {
    id: 'negocios-comparar-orcamentos-prestador-servico',
    title: 'Comparar Orçamentos de Prestadores de Serviço',
    category: 'Negócios',
    description: 'Organize dois ou mais orçamentos de fornecedores ou prestadores de serviço numa tabela comparável, destacando o que cada um inclui ou deixa de fora.',
    template: 'Preciso comparar orçamentos de diferentes prestadores de serviço para a mesma necessidade e decidir com mais clareza, não só pelo preço final.\n\nO que estou contratando: [Ex: reforma de banheiro, desenvolvimento de site, buffet de evento]\nO que mais importa na decisão, além do preço: [Ex: prazo de entrega, garantia, experiência prévia, forma de pagamento]\n\nCole abaixo os orçamentos (um por vez, com o nome do prestador):\n\nOrçamento 1 — [Nome do prestador]:\n"[Cole aqui]"\n\nOrçamento 2 — [Nome do prestador]:\n"[Cole aqui]"\n\n[Repita para mais orçamentos, se houver]\n\nMonte uma tabela comparando: preço total, forma de pagamento, prazo, o que está incluso, o que está explicitamente de fora e garantia (quando mencionada). Depois da tabela, aponte: (1) o que cada orçamento deixou vago ou não especificou — para eu perguntar antes de decidir; (2) se o mais barato parece mais barato só porque exclui algo que os outros incluem. Não estime nem complete nenhum valor que não esteja nos textos colados.',
    tags: ['Orçamento', 'Fornecedores', 'Comparação', 'Negócios'],
  },
  {
    id: 'financas-revisar-contrato-de-aluguel',
    title: 'O Que Checar num Contrato de Aluguel Antes de Assinar',
    category: 'Finanças',
    description: 'Cole o texto de um contrato de aluguel e identifique os pontos que mais pesam no bolso depois — índice de reajuste, multa de rescisão, responsabilidade por reparo e garantia — antes de assinar.',
    template: 'Vou colar o texto de um contrato de aluguel residencial. Quero que você aponte só os pontos que mais afetam o que eu vou pagar ou minha liberdade de saída, ignorando cláusulas padrão que não mudam nada na prática.\n\nContrato:\n[Cole aqui o texto do contrato]\n\nMe devolva, em tópicos:\n1. **Prazo do contrato e multa de rescisão antecipada:** quantos meses de aluguel, ou qual fórmula, se eu precisar sair antes do fim do prazo.\n2. **Índice de reajuste anual:** qual índice é usado (ex: IGP-M, IPCA) e em que mês do ano ele se aplica.\n3. **Garantia exigida:** tipo (fiador, caução, seguro-fiança) e valor ou condição.\n4. **Responsabilidade por reparos e manutenção:** o que é do inquilino e o que é do proprietário, segundo o texto.\n5. **Condições para devolução do imóvel:** o que o contrato exige na vistoria de saída (pintura, reparos) para eu não perder parte da garantia sem necessidade.\n6. **Cláusulas incomuns ou que fogem do padrão de mercado:** cite a cláusula exata entre aspas.\n\nSe alguma dessas informações não estiver explícita no texto, escreva "não encontrado no contrato" em vez de supor uma condição comum de mercado. Isto não substitui a revisão de um advogado antes da assinatura.',
    tags: ['Aluguel', 'Contrato', 'Imóvel', 'Finanças'],
  },
  {
    id: 'carreira-pauta-1-1-com-liderado',
    title: 'Preparar Pauta de Reunião 1:1 com um Liderado',
    category: 'Carreira',
    description: 'Monte, do lado do gestor, uma pauta curta para a conversa 1:1 com um membro da equipe, equilibrando acompanhamento de entregas com desenvolvimento de carreira — sem virar só status de tarefa.',
    template: 'Sou gestor(a) e tenho uma reunião 1:1 com um membro da minha equipe. Quero chegar preparado(a) sem transformar a conversa só em cobrança de tarefa.\n\nSobre a pessoa e o momento atual:\n- Cargo e principal projeto dela agora: [Descreva]\n- O que sei que está indo bem: [1 ou 2 pontos, com dado concreto se tiver]\n- O que percebo como possível ponto de atenção (atraso, baixo engajamento, sinal de sobrecarga): [Descreva o que observei, sem julgamento]\n- Algo que ela mencionou querer desenvolver na carreira, se eu souber: [Descreva ou escreva "não sei"]\n\nMonte uma pauta com no máximo 4 blocos, cada um com:\n1. O assunto em uma frase\n2. A pergunta aberta que eu deveria fazer para ela falar mais do que eu (nunca uma pergunta de sim/não)\n3. O que eu devo evitar dizer nesse bloco para não parecer microgerenciamento\n\nComece pelo bloco de reconhecimento do que está indo bem antes de qualquer ponto de atenção, e termine sugerindo uma frase para eu perguntar o que ela precisa de mim como gestor(a) nas próximas semanas.',
    tags: ['Gestão', 'Liderança', '1:1', 'Carreira'],
  },
  {
    id: 'carreira-argumentos-pedir-aumento-salario',
    title: 'Organizar Argumentos para Pedir um Aumento de Salário',
    category: 'Carreira',
    description: 'Transforme suas conquistas e dados do mercado em uma argumentação objetiva para levar numa conversa de aumento salarial, sem depender só de "mereço" ou tempo de empresa.',
    template: 'Quero organizar os argumentos para pedir um aumento de salário na minha próxima conversa com meu gestor.\n\nMinha situação:\n- Cargo atual e tempo na empresa: [Descreva]\n- Salário atual: [Valor, ou "prefiro não informar o valor exato"]\n- Principais conquistas desde o último reajuste, com números sempre que possível: [Liste 3 a 5, ex: "reduzi o tempo de X em Y%", "liderei o projeto Z que gerou W"]\n- Novas responsabilidades que assumi e não tinha antes: [Descreva, ou "nenhuma nova"]\n- Informação de mercado que já tenho (se tiver): [Ex: "faixa salarial de pesquisa X para o cargo", ou "não tenho nenhuma pesquisa"]\n\nCom base só no que eu informei, monte:\n1. Um argumento central de 2 a 3 frases conectando minhas conquistas ao valor que gerei para a empresa (não ao meu esforço ou tempo de casa).\n2. Uma lista de até 5 conquistas organizadas da mais forte para a mais fraca, cada uma na estrutura "o que fiz — o resultado medido".\n3. Uma frase de abertura para a conversa que já sinalize o assunto sem soar como ultimato.\n4. Duas respostas prontas para as objeções mais comuns de um gestor ("não temos orçamento agora", "vamos revisar no próximo ciclo"), sem tom de confronto.\n\nNão invente número, pesquisa de mercado ou faixa salarial que eu não tenha informado — se eu não tiver dado de mercado, diga isso e sugira onde eu poderia buscar antes da conversa.',
    tags: ['Salário', 'Carreira', 'Negociação', 'Aumento'],
  },
  {
    id: 'produtividade-lista-de-malas-viagem',
    title: 'Montar Lista de Malas para Viagem Sem Esquecer Nada',
    category: 'Produtividade',
    description: 'Gere uma lista de malas organizada por categoria a partir do destino, duração e tipo de viagem, já separando o que vai na bagagem de mão do que vai na despachada.',
    template: 'Vou viajar e quero uma lista de malas organizada para não esquecer nada nem levar peso desnecessário.\n\nDetalhes da viagem:\n- Destino e clima esperado: [Ex: "praia no Nordeste, calor", "Europa no inverno, frio"]\n- Duração: [Ex: "5 dias", "2 semanas"]\n- Tipo de viagem: [Ex: "lazer em família", "trabalho com reunião formal", "trilha e atividade física"]\n- Vou despachar bagagem ou só levar bagagem de mão: [Resposta]\n- Alguma necessidade específica (bebê, medicação contínua, equipamento especial): [Descreva ou "nenhuma"]\n\nMonte a lista organizada nestas categorias: documentos e dinheiro, roupas (com quantidade sugerida por peça conforme a duração), higiene e saúde, eletrônicos e carregadores, e itens específicos do tipo de viagem informado.\n\nSe eu disse que vou só de bagagem de mão, marque com um aviso os itens que normalmente excedem o limite de líquidos ou tamanho de bagagem de mão das companhias aéreas. Não inclua item ligado a um clima ou atividade que eu não mencionei.',
    tags: ['Viagem', 'Lista', 'Organização', 'Produtividade'],
  },
];
