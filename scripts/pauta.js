/**
 * Pauta do gerador automático.
 *
 * Em 3 meses, 103 notícias trouxeram 4 cliques e 37 guias trouxeram 35.
 * Desde 07/11/2026 o rodízio não gera mais notícia: só guias, ferramentas e
 * "uso", com o backlog evergreen na frente. As notícias antigas sem acesso
 * saíram do índice (`noindex: true` no frontmatter). Notícia só com
 * ARTICLE_TYPE=noticia e ALLOW_NEWS=1, por decisão manual.
 *
 * Uso programático (o generate-article.js importa daqui):
 *   const { pickArticleType, nextBacklogItem, loadArticles } = require('./pauta');
 */

const fs = require('fs');
const path = require('path');

/**
 * Fila evergreen. Um item sai da fila quando `coveredBy` casa com o slug
 * ou o título de um artigo já publicado — assim a rotina não reescreve
 * o que já existe.
 *
 * Ordem (revisão de 09/11/2026, Search Console 11/10–07/11): listas de
 * prompts por área e recortes de "melhor IA" vêm antes, porque são o tipo de
 * post que recebe clique (prompts-para-gemini, copywriting, marketing,
 * programação). Os guias de AEO pendentes de docs/PLANO-AEO-GEO.md ficam no
 * fim: o pilar de AEO teve 14 impressões e 0 clique no mesmo período.
 *
 * Revisão de 16/11/2026 (Search Console 08–14/11): os itens de prompts e de
 * "melhor IA gratuita" acima já saíram. Entra o custo de API em reais, que
 * tem busca ("valor api claude", posição 10; "consumo api gemini") e aponta
 * para a /calculadora, que está entre as páginas com clique. O guia de AEO
 * restante continua no fim.
 *
 * Revisão de 21/11/2026 (Search Console 28d até 16/11): a fila tinha zerado
 * (todos os itens publicados). Entram 9 temas para as próximas 4 semanas, só
 * guias e listas, sem notícia. Prioridade: (1) listas de prompts, o tipo de
 * post com mais clique (prompts-para-gemini, marketing, copywriting); (2)
 * recortes "melhor IA para X" que alimentam o ranking e o /comparador, com
 * busca vista no GSC ("ia gratuita para criar imagens" e variações, ~15
 * consultas em posição 50–148, sem página de escolha de ferramenta); (3) um
 * guia de economia na API que aponta para a /calculadora. Já publicados em
 * 21/11 e fora da fila: qual-ia-assinar-… e melhor-ia-para-escrever-textos-….
 *
 * Revisão de 23/11/2026 (Search Console 15–21/11): apareceram ~30 buscas de
 * preço de plano do Claude ("quanto custa o claude", "claude valores",
 * "claude mensalidade em reais", "planos claude code"), várias em posição
 * 3–11, caindo no claude-gratis-em-2026 (que ganhou tabela em reais). O
 * gemini-gratis passa a pedir a mesma seção de preço, e entra logo depois um
 * guia de planos do ChatGPT no mesmo formato. Os dois passam à frente das
 * listas de prompts de Excel e de imagens.
 *
 * Revisão de 30/11/2026 (Search Console 22–28/11): a fila tinha só 2 itens.
 * As buscas sobre o Claude (~90 impressões na semana, de "claude planos" a
 * "claude é gratuito") e "como usar o chatgpt" (posição 38) mostram procura
 * por guia de uso, não só por preço. Entram guias de uso do Claude e do
 * Gemini, no formato de como-usar-chatgpt-guia-completo-para-iniciantes, sem
 * repetir as tabelas de preço de claude-gratis-em-2026 e gemini-gratis-em-2026
 * (que já recebem as buscas de preço): linkam para elas.
 *
 * Revisão de 07/12/2026 (Search Console 28d até 05/12): a fila zerou de novo.
 * Entra primeiro um guia de preço do Claude Code: ~20 consultas diferentes em
 * 28 dias ("planos claude code" em posição 9,75, "claude code preço brasil",
 * "claude code é pago", "claude code grátis") caem hoje só numa FAQ do
 * claude-gratis-em-2026. Depois, uma lista de prompts de carreira, o formato
 * de post que mais recebe clique (prompts-para-gemini, programação,
 * copywriting); a seção de carreira de prompts-prontos-para-chatgpt tem só 11.
 *
 * Revisão de 14/12/2026 (Search Console 06–12/12 e 28d até 12/12): a fila
 * tinha só o item de currículo. Entram (1) prompts para fotos no Gemini:
 * "prompts para gemini fotos" (posição 30), "prompts para fotos gemini" (36),
 * "melhores prompts para fotos no gemini" (22), encostados em
 * prompts-para-gemini, o post de prompts com mais clique; (2) um guia de como
 * assinar e pagar ChatGPT, Claude e Gemini no Brasil: "como assinar o gemini"
 * (posição 55), "claude valor assinatura" (42), "assinatura claude" (19); (3)
 * prompts para blog, ainda pequeno ("prompts de ia para blog", posição 51).
 * Também: suggestInternalPosts reserva vagas para os guias mais novos — a
 * lista fixa sozinha já enchia o limite e os guias de dezembro saíam sem
 * nenhum link de entrada.
 *
 * Revisão de 21/12/2026 (Search Console 13–19/12 e 28d até 19/12): a fila
 * zerou de novo. Entram (1) planos do Claude, com ~14 buscas de preço sem
 * página própria; (2) prompts para Claude Code, encostado no guia de
 * instalação (posição 53 → 19) e em prompts-para-programacao (a página de
 * blog com mais clique na semana); (3) agregadores de IA, busca pequena.
 * Os guias publicados de 10 a 20/12 continuavam com 0 link de entrada mesmo
 * aparecendo na lista sugerida: formatPostList agora separa os guias recentes
 * e o redator é obrigado a linkar pelo menos um deles.
 */
const BACKLOG = [
  {
    id: 'aeo-schema',
    title: 'Dados estruturados (Schema) para iniciantes: como FAQ, Article e HowTo ajudam o Google e as IAs a citar uma página',
    seoHint: 'Schema para iniciantes: FAQ, Article e HowTo',
    coveredBy: /schema|dados-estruturados|dados estruturados/i,
    note: 'Guia prático de AEO. Mostre o JSON-LD mínimo (Article, FAQPage, HowTo) e o que cada um faz. Não prometa que o schema sozinho faz a página ser citada.',
  },
  {
    id: 'aeo-faq',
    title: 'FAQ que a IA cita: como escrever perguntas e respostas para o Google e para os assistentes',
    seoHint: 'FAQ que a IA cita: como escrever as respostas',
    coveredBy: /faq-que-a-ia|perguntas-que-(a-ia|o-chatgpt)-cita/i,
    note: 'Guia de AEO. Explique o formato H3 + resposta direta, o que entra no FAQPage e o que não deve ir para a FAQ. Aponte o verificador de IA do site.',
  },
  {
    id: 'prompts-chatgpt-atendimento',
    title: 'Prompts para ChatGPT de atendimento: modelos para e-mail, chat e objeção',
    seoHint: 'Prompts para ChatGPT de atendimento ao cliente',
    coveredBy: /prompts-para-chatgpt-de-atendimento|prompts-de-chatgpt-para-atendimento|prompts-(para-)?atendimento-ao-cliente/i,
    note: 'Lista de prompts por área, no mesmo formato dos posts prompts-para-… (blocos de código copiáveis, variáveis em colchetes). Linkar a lista geral de prompts para ChatGPT.',
  },
  {
    id: 'prompts-chatgpt-rh',
    title: 'Prompts para ChatGPT de RH: descrição de vaga, triagem e feedback',
    seoHint: 'Prompts para ChatGPT de RH e recrutamento',
    coveredBy: /prompts-para-chatgpt-de-rh|prompts-para-rh/i,
    note: 'Lista de prompts por área. Deixe claro que a IA não substitui a decisão de contratação nem deve receber dado sensível de candidato.',
  },
  {
    id: 'prompts-vendas-ecommerce',
    title: 'Prompts de vendas para e-commerce: ficha, carrinho abandonado e anúncio de loja virtual',
    seoHint: 'Prompts de vendas para e-commerce',
    coveredBy: /prompts-de-vendas-para-e-commerce|prompts-vendas-ecommerce/i,
    note: 'O post prompts-para-negocios-e-empreendedores já tem uma seção curta com esse H2. Este guia aprofunda (Mercado Livre, Shopee, ficha, anúncio) e linka aquela seção. Não copie os mesmos quatro prompts.',
  },
  {
    id: 'prompts-whatsapp-vendas',
    title: 'Prompts para WhatsApp de vendas: prospecção, follow-up e resposta a objeção',
    seoHint: 'Prompts para WhatsApp de vendas e prospecção',
    coveredBy: /prompts?-(para|de)-whatsapp|prospeccao-(de-clientes-)?(via|no|pelo)-whatsapp/i,
    note: 'Busca vista no Search Console em 01–07/11/2026 ("prompt para prospecção de clientes via whatsapp"). Mensagens curtas, com variáveis em colchetes. Lembre de pedir consentimento antes de mandar mensagem a quem não é cliente e de não colar dado pessoal no chat. Linkar prompts-para-negocios-e-empreendedores e o guia de atendimento.',
  },
  {
    id: 'melhor-ia-gratuita',
    title: 'Melhor IA gratuita em 2026: ChatGPT, Gemini, Claude e o que o plano grátis inclui',
    seoHint: 'Melhor IA Gratuita em 2026: ChatGPT, Gemini e Claude',
    coveredBy: /melhores-ias-gratuitas-2026/i,
    note: 'Coberto pela revisão de novembro de 2026 desse slug. Não republicar. Os recortes por tarefa (estudar, programar) seguem na fila.',
  },
  {
    id: 'melhor-ia-gratuita-estudar',
    title: 'Melhor IA gratuita para estudar: ChatGPT, Gemini e Claude no resumo e no simulado',
    seoHint: 'Melhor IA gratuita para estudar',
    coveredBy: /melhor-ia-gratuita-para-estudar/i,
    note: 'Comparativo “melhor IA para X”. Linkar melhores-ias-gratuitas-2026 e prompts-para-estudos-e-concursos. Preços e modelos só com fonte oficial da data da pesquisa.',
  },
  {
    id: 'melhor-ia-gratuita-programar',
    title: 'Melhor IA gratuita para programar: Copilot, ChatGPT, Claude e Gemini no código',
    seoHint: 'Melhor IA gratuita para programar',
    coveredBy: /melhor-ia-gratuita-para-programar/i,
    note: 'Comparativo. Linkar melhores-ias-gratuitas-2026 e prompts-para-programacao. Não copie limite de plano sem a página oficial.',
  },
  {
    id: 'aeo-vs-seo',
    title: 'AEO vs SEO na prática: o que muda na página quando o objetivo é ser citado por uma IA',
    seoHint: 'AEO vs SEO: o que muda na página',
    coveredBy: /aeo-vs-seo|aeo-versus-seo/i,
    note: 'Comparativo. SEO continua valendo; AEO muda o formato da resposta (definição no início, FAQ, fontes). Linkar o pilar de AEO e o guia de aparecer no ChatGPT.',
  },
  {
    id: 'custo-api-reais',
    title: 'Quanto custa a API do ChatGPT, do Claude e do Gemini em reais: exemplos por tarefa',
    seoHint: 'Quanto custa a API do Claude, GPT e Gemini em R$',
    coveredBy: /quanto-custa-a-api|custo-da-api|preco-da-api|api-.*em-reais/i,
    note: 'Buscas vistas no Search Console em 08–14/11/2026: "valor api claude" (posição 10), "consumo api gemini", "gemini consumo de tokens". Use só os preços de src/data/calculator-models.ts e o câmbio de src/data/exchange-rate.ts, citando a data. Mostre 3 ou 4 tarefas comuns (resumir PDF, atendimento por chat, gerar post) com tokens de entrada e saída estimados e o custo em R$. Explique token em uma frase e linke a /calculadora e o /comparador. Não invente preço nem limite de plano.',
  },
  {
    id: 'aparecer-gemini-copilot',
    title: 'Como aparecer nas respostas do Gemini e do Copilot (e do Perplexity)',
    seoHint: 'Como aparecer nas respostas do Gemini e do Copilot',
    coveredBy: /aparecer-nas-respostas-do-gemini|aparecer-nas-respostas-do-copilot|otimizar-para-o-perplexity/i,
    note: 'Guia de AEO. O post de aparecer no ChatGPT já existe: diferencie Gemini, Copilot e Perplexity e linke aquele guia em vez de repeti-lo. Não invente um “algoritmo” desses produtos.',
  },
  // --- Revisão de 21/11/2026: próximas 4 semanas ---
  {
    id: 'prompts-para-claude',
    title: 'Prompts para Claude: modelos para texto longo, análise de documento e código',
    seoHint: 'Prompts para Claude: modelos prontos para copiar',
    coveredBy: /prompts-para-(o-)?claude/i,
    note: 'Lista no formato dos posts prompts-para-… (blocos de código copiáveis, variáveis em colchetes), espelhando prompts-para-gemini, que tem clique. Foque no que o Claude faz bem: documento longo, revisão, código. Plano e modelo só com src/data/ai-models.ts. Linkar prompts-para-gemini, prompts-prontos-para-chatgpt, claude-gratis-em-2026 e o /comparador.',
  },
  {
    id: 'melhor-ia-imagens',
    title: 'Melhor IA para criar imagens em 2026: ChatGPT, Gemini, Midjourney e Stable Diffusion',
    seoHint: 'Melhor IA para criar imagens em 2026 (grátis e paga)',
    coveredBy: /melhor-ia-para-(criar-|gerar-)?image/i,
    note: 'Busca vista no Search Console (28d até 16/11/2026): "ia gratuita para criar imagens", "melhor ia para criar imagens gratuitos", "ias gratuitas para gerar imagens", em posição 50–148. Comparativo de ferramenta (qual usar), não tutorial: o passo a passo já está em como-criar-imagens-com-ia-gratis — linke em vez de repetir. Tabela com plano grátis e preço só de src/data/ai-models.ts (ChatGPT Images, Midjourney, Stable Diffusion, Gemini), citando a data de pricesCheckedAt. Linkar o ranking e o /comparador.',
  },
  {
    id: 'gemini-gratis',
    title: 'Gemini grátis em 2026: o que o plano sem custo do Google inclui e quando vale o AI Plus',
    seoHint: 'Gemini grátis em 2026: o que inclui e quando pagar',
    coveredBy: /gemini-gratis-em-|gemini-gratuito-em-|plano-gratis-do-gemini/i,
    note: 'Espelha claude-gratis-em-2026. Use só o que src/data/ai-models.ts e a página oficial dizem (gratuito: Flash-Lite e 15 GB; AI Plus R$ 24,99; AI Pro R$ 96,99), com a data de pricesCheckedAt. Inclua uma seção "Quanto custa o Gemini em reais" com a tabela dos planos (o Google publica preço em R$ no Brasil, então não converta) e uma pergunta de FAQ "Quanto custa o Gemini Pro?". Linkar melhores-ias-gratuitas-2026, claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer, qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro e prompts-para-gemini.',
  },
  {
    id: 'chatgpt-planos',
    title: 'Planos do ChatGPT em 2026: o que o grátis, o Go, o Plus e o Pro incluem e quanto custam em reais',
    seoHint: 'Planos do ChatGPT: Grátis, Go, Plus e Pro em reais',
    coveredBy: /planos-do-chatgpt|chatgpt-go-plus-pro|quanto-custa-o-chatgpt/i,
    note: 'Mesmo formato do claude-gratis-em-2026 (que recebe buscas de preço de plano em posição 3–11): tabela plano a plano e uma tabela em reais. Use só src/data/ai-models.ts (pricing e pricesCheckedAt) e converta pelo câmbio de src/data/exchange-rate.ts citando a data da PTAX e avisando que IOF e impostos ficam de fora; se o plano tiver preço oficial em R$, use esse. Não repita o comparativo de qual-ia-assinar: aqui é só o ChatGPT, com o que cada plano libera (modelos, limites, Codex). FAQ com "Quanto custa o ChatGPT Plus em reais?" e "O ChatGPT Go vale a pena?". Linkar qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro, claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer, chatgpt-gratis-sem-limite-de-mensagens-de-texto-o-que-muda-com-o-gpt-56-luna e o /comparador.',
  },
  {
    id: 'prompts-excel-planilhas',
    title: 'Prompts para Excel e planilhas no ChatGPT: fórmulas, tabela dinâmica e análise de dados',
    seoHint: 'Prompts para Excel no ChatGPT: fórmulas e análise',
    coveredBy: /prompts-para-(excel|planilha)/i,
    note: 'Lista de prompts por tarefa (PROCV/XLOOKUP, SOMASES, tabela dinâmica, limpeza de dados, gráfico, Google Sheets). Cada prompt pede a fórmula e a explicação. Avise para não colar dado pessoal ou sigiloso. Linkar prompts-prontos-para-chatgpt e prompts-para-negocios-e-empreendedores.',
  },
  {
    id: 'prompts-imagens',
    title: 'Prompts para gerar imagens com IA: 30 modelos por estilo para ChatGPT e Gemini',
    seoHint: 'Prompts para gerar imagens com IA: 30 modelos',
    coveredBy: /prompts-para-(gerar-|criar-)?imagens?/i,
    note: 'Lista de prompts copiáveis por estilo (foto de produto, retrato, ilustração, logo, post de rede social), com a estrutura sujeito + estilo + luz + enquadramento. Não repita os prompts de foto que já estão em como-criar-imagens-com-ia-gratis; linke aquele guia e o de melhor IA para imagens.',
  },
  {
    id: 'melhor-ia-resumir-pdf',
    title: 'Melhor IA para resumir PDF e documentos longos: ChatGPT, Claude, Gemini e NotebookLM',
    seoHint: 'Melhor IA para resumir PDF e documentos longos',
    coveredBy: /melhor-ia-para-resumir|resumir-pdf/i,
    note: 'Comparativo “melhor IA para X”. Critérios: tamanho do arquivo, contexto (só os números de src/data/ai-models.ts), limite do plano grátis, citação da página de origem. Inclua 3 prompts de resumo copiáveis. Linkar o ranking, melhor-ia-gratuita-para-estudar e a /calculadora (para quem resume em volume pela API).',
  },
  {
    id: 'economizar-api',
    title: 'Como reduzir o custo da API de IA: modelo menor, cache, Batch e prompt mais curto',
    seoHint: 'Como reduzir o custo da API de IA (cache e Batch)',
    coveredBy: /reduzir-o-custo-da-api|economizar-na-api|baratear-a-api/i,
    note: 'Complementa quanto-custa-a-api-do-chatgpt-do-claude-e-do-gemini-em-reais (não repita a tabela de preços). Use só o que está em src/data/ai-models.ts e calculator-models.ts: Batch com 50% de desconto (OpenAI e Anthropic), Flex pela metade (OpenAI), leitura de cache do Claude, faixa de contexto longo que encarece o prompt acima do limite. Exemplos com src/lib/api-cost.ts e câmbio de src/data/exchange-rate.ts. Linkar a /calculadora em cada exemplo.',
  },
  // --- Revisão de 30/11/2026 ---
  {
    id: 'como-usar-claude',
    title: 'Como usar o Claude: guia para iniciantes do chat, Projects, arquivos e Artefatos',
    seoHint: 'Como usar o Claude: guia completo para iniciantes',
    coveredBy: /como-usar-(o-)?claude/i,
    note: 'Guia de uso passo a passo (criar conta, primeiro prompt, enviar PDF, Projects, Artefatos, memória, app no celular), no formato de como-usar-chatgpt-guia-completo-para-iniciantes. Busca vista no Search Console 22–28/11/2026: ~90 impressões em consultas sobre o Claude ("claude planos", "o claude é gratuito", "claude pode ser usado de graça"). Recursos e limites só da central de ajuda (support.claude.com) e de claude.com/pricing, citando a data. NÃO repita a tabela de planos e preços: responda "o Claude é gratuito?" em duas frases e linke claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer. Linkar também 35-prompts-para-o-claude-modelos-prontos-para-copiar-2026, claude-code-como-instalar-e-usar-a-ia-da-anthropic-para-programar-no-terminal e qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro.',
  },
  {
    id: 'como-usar-gemini',
    title: 'Como usar o Gemini: guia para iniciantes no celular, no navegador e no Google Workspace',
    seoHint: 'Como usar o Gemini: guia completo para iniciantes',
    coveredBy: /como-usar-(o-)?gemini/i,
    note: 'Guia de uso passo a passo (conta Google, app no Android/iPhone, primeiro prompt, enviar arquivo, Gems, Deep Research, Gemini no Gmail/Docs), no formato de como-usar-chatgpt-guia-completo-para-iniciantes. Recursos só da central de ajuda do Google (support.google.com/gemini) e de gemini.google/us/subscriptions/?hl=en (a versão sem /us/ geolocaliza), citando a data. NÃO repita a tabela de planos: linke gemini-gratis-em-2026-o-que-o-plano-sem-custo-do-google-inclui-e-quando-vale-o-ai-plus para preço. Linkar prompts-para-gemini e melhores-ias-gratuitas-2026.',
  },
  {
    id: 'prompts-professores',
    title: 'Prompts para professores: plano de aula, atividade, avaliação e correção com IA',
    seoHint: 'Prompts para professores: plano de aula e avaliação',
    coveredBy: /prompts-para-professor/i,
    note: 'Lista por tarefa com blocos copiáveis (plano de aula pela BNCC, atividade por nível, rubrica, feedback ao aluno, comunicado aos pais). Lembre de não colar dado de aluno. Linkar prompts-para-estudos-e-concursos e melhor-ia-gratuita-para-estudar.',
  },
  {
    id: 'alternativas-chatgpt',
    title: 'Alternativas ao ChatGPT em 2026: Gemini, Claude, Copilot, Perplexity e DeepSeek',
    seoHint: 'Alternativas ao ChatGPT em 2026 (grátis e pagas)',
    coveredBy: /alternativas-ao-chatgpt|concorrentes-do-chatgpt/i,
    note: 'Busca vista no Search Console: "ias como claude", "concorrente do chatgpt gratuito". Não repita a ficha de melhores-ias-gratuitas-2026 nem o comparativo triplo: organize por motivo da troca (preço, privacidade, documento longo, pesquisa com fonte, código). Plano e preço só de src/data/ai-models.ts. Linkar o ranking, o /comparador e qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro.',
  },
  // --- Revisão de 07/12/2026 ---
  {
    id: 'claude-code-preco',
    title: 'Claude Code é grátis? Quanto custa no Pro, no Max e pela API, em reais',
    seoHint: 'Claude Code é grátis? Preço no Pro, Max e API em R$',
    coveredBy: /claude-code-(e-gratis|preco|quanto-custa|planos)|quanto-custa-o-claude-code/i,
    note: 'Buscas vistas no Search Console (28d até 05/12/2026): "planos claude code" (posição 9,75), "claude code preço brasil", "claude code é pago", "claude code grátis", "como ter o claude code de graça". Responda no primeiro parágrafo: o plano Free não inclui o Claude Code; ele vem em todos os planos pagos (Pro, Max, Ultra, Team) e divide o mesmo limite de uso do chat; também dá para usar pela API, pagando por token. Planos e preços só de claude.com/pricing (com User-Agent de navegador) e da central de ajuda support.claude.com, citando a data da consulta; tokens da API só de src/data/calculator-models.ts; reais pela PTAX de src/data/exchange-rate.ts, avisando que IOF e impostos ficam de fora. Mostre quando a assinatura compensa e quando a API compensa sem inventar quantas tarefas cabem no limite (a Anthropic não publica número). NÃO repita a tabela completa de planos do claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer: linke para ela. Linkar também claude-code-como-instalar-e-usar-a-ia-da-anthropic-para-programar-no-terminal, melhor-ia-gratuita-para-programar-em-2026-copilot-chatgpt-claude-e-gemini-no-codigo, a /calculadora e o /comparador.',
  },
  {
    id: 'prompts-curriculo-entrevista',
    title: 'Prompts para currículo e entrevista de emprego: modelos para ChatGPT, Gemini e Claude',
    seoHint: 'Prompts para currículo e entrevista de emprego',
    coveredBy: /prompts-para-(curriculo|entrevista|carreira)/i,
    note: 'Lista de prompts por etapa, no formato dos posts prompts-para-… (blocos de código copiáveis, variáveis em colchetes): currículo adaptado à vaga, resumo do LinkedIn, carta de apresentação, simulação de entrevista com perguntas comportamentais, resposta a "fale sobre você", negociação de salário e e-mail de follow-up. Não repita os 11 prompts da seção de carreira de prompts-prontos-para-chatgpt; linke aquela lista. Avise para não colar CPF, endereço nem dado de terceiros e para conferir tudo que a IA escrever sobre a própria experiência (ela pode inventar). Linkar também prompts-para-chatgpt-de-rh-descricao-de-vaga-triagem-de-curriculos-e-feedback (o lado do recrutador) e melhor-ia-para-escrever-textos-chatgpt-claude-ou-gemini.',
  },
  // --- Revisão de 14/12/2026 ---
  {
    id: 'prompts-fotos-gemini',
    title: 'Prompts para fotos no Gemini: modelos para editar e criar imagens a partir da sua foto',
    seoHint: 'Prompts para fotos no Gemini: modelos prontos',
    coveredBy: /prompts-(para-)?(fotos?|editar-fotos?)-(no-|com-o-)?gemini|prompts-de-fotos?-(no-|para-o-)?gemini/i,
    note: 'Buscas vistas no Search Console (28d até 12/12/2026): "prompts para gemini fotos" (posição 30), "prompts para fotos gemini" (36), "melhores prompts para fotos no gemini" (22). Lista no formato dos posts prompts-para-… (blocos de código copiáveis, variáveis em colchetes), focada em editar a PRÓPRIA foto no app do Gemini: retrato profissional para LinkedIn, troca de fundo, foto de produto, restaurar foto antiga, estilo ilustração. Nome do modelo de imagem e limites do plano grátis só da central de ajuda do Google (support.google.com/gemini) ou de gemini.google/us/subscriptions/?hl=en, citando a data; se não achar, não cite modelo nem limite. Avise para não enviar foto de outra pessoa sem autorização. Não repita os 30 prompts de prompts-para-gerar-imagens-com-ia-30-modelos-por-estilo-para-chatgpt-e-gemini (lá é criar do zero): linke aquele post, prompts-para-gemini e como-usar-o-gemini-guia-para-iniciantes-no-celular-no-navegador-e-no-google-workspace.',
  },
  {
    id: 'como-assinar-ia',
    title: 'Como assinar ChatGPT, Claude e Gemini no Brasil: forma de pagamento, cobrança em reais e cancelamento',
    seoHint: 'Como assinar ChatGPT, Claude e Gemini no Brasil',
    coveredBy: /como-assinar-(o-)?(chatgpt|claude|gemini)|como-pagar-(o-)?(chatgpt|claude|gemini)/i,
    note: 'Buscas vistas no Search Console (28d até 12/12/2026): "como assinar o gemini" (posição 55), "claude valor assinatura" (42), "assinatura claude" (19), "claude pro indicação". Guia de passo a passo (onde clicar para assinar no site e no app, cobrança pela App Store/Google Play x site, moeda da cobrança, como cancelar e o que acontece com o histórico), só com a central de ajuda de cada empresa (help.openai.com, support.claude.com, support.google.com) citando a data. NÃO repita as tabelas de preço: linke planos-do-chatgpt-em-2026-o-que-o-gratis-o-go-o-plus-e-o-pro-incluem-e-quanto-custam-em-reais, claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer, gemini-gratis-em-2026-o-que-o-plano-sem-custo-do-google-inclui-e-quando-vale-o-ai-plus e qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro. Se falar de IOF, diga só que cobrança em dólar no cartão tem IOF, sem inventar alíquota.',
  },
  {
    id: 'prompts-blog',
    title: 'Prompts de IA para blog: pauta, estrutura, rascunho, SEO e revisão',
    seoHint: 'Prompts de IA para blog: pauta, rascunho e SEO',
    coveredBy: /prompts-(de-ia-)?para-blog/i,
    note: 'Busca vista no Search Console (28d até 12/12/2026): "prompts de ia para blog" (posição 51). Lista por etapa com blocos copiáveis (ideias de pauta a partir de perguntas reais, estrutura com H2/H3, lede com resposta direta, FAQ, meta description de até 155 caracteres, revisão de fatos). Insista que número, preço e citação precisam ser conferidos na fonte, porque a IA inventa. Não repita prompts-para-copywriting-e-redacao nem prompts-para-marketing-digital: linke os dois e o pilar o-que-e-aeo-geo-como-aparecer-nas-respostas-de-ia.',
  },
  {
    id: 'planos-do-claude',
    title: 'Planos do Claude em 2026: o que o Free, o Pro, o Max e o Team incluem e quanto custam em reais',
    seoHint: 'Planos do Claude: Free, Pro e Max em reais (2026)',
    coveredBy: /planos-do-claude|claude-planos|precos?-do-claude/i,
    note: 'Search Console 28d até 19/12/2026: ~14 buscas de preço do Claude sem página própria ("planos claude" posição 15,8; "claude planos" 25,7; "claude preço" 6,3; "quanto custa o claude" 6; "assinatura claude" 19,3; "claude barato" 22; "claude valor assinatura" 47,7), hoje caindo no claude-gratis-em-2026, que desde 07/12 responde "o Claude é grátis?". Mesmo formato de planos-do-chatgpt-em-2026-…: tabela por plano (limite de uso, modelos, Claude Code incluso ou não) e tabela em reais pela PTAX do dia, com IOF fora da conta. Preços SÓ de claude.com/pricing, com a data da consulta escrita no texto. Linkar claude-gratis-em-2026-… (o plano Free), claude-code-e-gratis-… (Claude Code), como-assinar-chatgpt-claude-e-gemini-no-brasil-… (pagamento) e qual-ia-assinar-…. Não repetir o FAQ do claude-gratis.',
  },
  {
    id: 'prompts-claude-code',
    title: 'Prompts para Claude Code: pedidos prontos para revisar, testar, refatorar e documentar código',
    seoHint: 'Prompts para Claude Code: modelos prontos',
    coveredBy: /prompts-(para-)?(o-)?claude-code/i,
    note: 'Search Console 7d (13–19/12/2026): o guia claude-code-como-instalar-… teve 48 impressões (posição 53,5 → 19,4) e "claude code install" 10 impressões em posição 9; prompts-para-programacao é a página de blog com mais clique na semana (3). Lista no formato prompts-para-… (blocos copiáveis, variáveis em colchetes), por tarefa: entender um repositório, plano antes de editar, testes, refatoração, revisão de diff, CLAUDE.md e commit. Comandos e recursos só como estão na documentação oficial da Anthropic. Linkar claude-code-como-instalar-…, claude-code-e-gratis-…, agent-skills-no-claude-… e prompts-para-programacao.',
  },
  {
    id: 'ias-num-lugar-so',
    title: 'Todas as IAs num só lugar: Poe, Perplexity, Copilot e outros serviços que reúnem vários modelos',
    seoHint: 'Todas as IAs em um só lugar: vale a pena?',
    coveredBy: /ias?-(em|num)-(um-)?(so|unico)-lugar|varias-ias-em-um/i,
    note: 'Busca pequena, mas com posição boa: "todas as ias em um só lugar" teve 6 impressões em 28d até 19/12/2026, posição 14. Explique o que cada serviço oferece de graça e no pago, quais modelos aparecem (só o que a página oficial lista na data da pesquisa) e a diferença entre usar o agregador e assinar direto. Linkar o /comparador, melhores-ias-gratuitas-2026 e qual-ia-assinar-…. Fica depois dos dois itens acima.',
  },
  // Revisão de 28/12/2026: a fila tinha zerado. Os 4 itens abaixo vêm do
  // Search Console 28d até 26/12/2026 e da troca de nomes dos modelos na
  // página de planos do Gemini (Helium, Neon e Carbon; o Argon saiu).
  {
    id: 'modelos-do-gemini',
    title: 'Gemini Helium, Neon e Carbon: qual a diferença entre os modelos do Gemini e em que plano cada um está',
    seoHint: 'Gemini Helium, Neon e Carbon: qual a diferença',
    coveredBy: /helium-neon|modelos-do-gemini|gemini-helium/i,
    note: 'Em 28/12/2026 a página gemini.google/br/subscriptions/ lista: plano sem custo com seleção automática de modelo; Gemini Helium a partir do Google AI Plus (R$ 24,99/mês); Gemini Neon no AI Pro (R$ 96,99/mês); Gemini Carbon no AI Ultra (a partir de R$ 779,90/mês). O Gemini 4 Argon não aparece mais. Explique para que serve cada modelo e em que plano está, SÓ com o que a página de planos e o blog oficial do Google (blog.google) dizem, com a data da consulta no texto. Reconfira os preços na página no dia. Não repita a tabela de gemini-gratis-em-2026-…: linke esse guia, qual-ia-assinar-…, como-usar-o-gemini-guia-para-iniciantes-… e o /comparador.',
  },
  {
    id: 'api-gemini',
    title: 'API do Gemini: como criar a chave no Google AI Studio, o que é grátis e quanto custa em reais',
    seoHint: 'API do Gemini: chave grátis e preço em reais',
    coveredBy: /api-do-gemini|gemini-api|chave-(da-)?api-(do-)?gemini/i,
    note: 'Search Console 28d até 26/12/2026: "custo api gemini" 13 impressões (posição 33,6), "api ia em reais" 5 (29), "valor api claude" 5 (20) — o guia quanto-custa-a-api-… tem 129 impressões e 0 clique. Passo a passo: criar a chave no AI Studio, nível gratuito e limites, primeiro pedido com curl, e preço por milhão de tokens SÓ de ai.google.dev / aistudio.google.com/docs/pricing com a data. Em reais, use a PTAX de src/data/exchange-rate.ts e mande para a /calculadora. Não repita a tabela de exemplos por tarefa do quanto-custa-a-api-…: linke esse guia, como-reduzir-o-custo-da-api-de-ia-… e a /calculadora. Nunca mostre chave real.',
  },
  {
    id: 'como-usar-copilot',
    title: 'Como usar o Microsoft Copilot de graça: no Windows, no Edge e no celular',
    seoHint: 'Como usar o Copilot da Microsoft grátis',
    coveredBy: /como-usar-o-(microsoft-)?copilot|copilot-gratis-no-windows|microsoft-copilot-gratis/i,
    note: 'Fecha a série "como usar" (como-usar-chatgpt-… 20 impr, como-usar-o-gemini-… 130 impr em 28d até 26/12/2026). Diferencie o Copilot da Microsoft do GitHub Copilot (linke github-copilot-gratis-…). Recursos e limites do grátis só como estão em microsoft.com/copilot e na ajuda oficial da Microsoft, com a data. Linkar alternativas-ao-chatgpt-em-2026-…, melhores-ias-gratuitas-2026 e microsoft-desiste-da-corrida-pelo-chatbot-pessoal-….',
  },
  {
    id: 'gemini-no-gmail-docs',
    title: 'Gemini no Gmail, no Docs e no Drive: como usar e em que plano cada recurso está',
    seoHint: 'Gemini no Gmail e no Docs: como usar',
    coveredBy: /gemini-no-gmail|gemini-no-(google-)?docs/i,
    note: 'A página de planos (28/12/2026) põe "Gemini no Gmail" a partir do AI Plus e Docs, Planilhas e Drive a partir do AI Pro. Passo a passo por app (resumir e-mail, rascunho, revisar texto no Docs, perguntar ao Drive), com o que a ajuda oficial (support.google.com) diz, na data. Linkar como-usar-o-gemini-guia-para-iniciantes-…, gemini-gratis-em-2026-… e como-usar-o-gemini-notebook-….',
  },
];

function loadArticles(articlesDir) {
  const dir = articlesDir || path.resolve(process.cwd(), 'content', 'articles');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const slug = file.replace(/\.md$/, '');
      const title = (raw.match(/^title:\s*"?(.+?)"?\s*$/m) || [])[1] || slug;
      const category = ((raw.match(/^category:\s*(\S+)/m) || [])[1] || '').replace(/["']/g, '');
      const date = (raw.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m) || [])[1] || '';
      const noindex = /^noindex:\s*true\s*$/m.test(raw.split(/\n---/)[0]);
      const links = [...new Set([...raw.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)].map((m) => m[1]))].filter((s) => s !== slug);
      return { slug, title: title.replace(/^"|"$/g, ''), category, date, noindex, links };
    });
}

/** Publicações que não são notícia desde a última notícia (as mais novas primeiro). */
function guidesSinceLastNews(articles) {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
  let count = 0;
  for (const article of sorted) {
    if (article.category === 'noticias') break;
    count += 1;
  }
  return count;
}

/**
 * Rodízio sem notícia: quarta é ferramenta, sexta é "uso", os outros dias são
 * guia. ARTICLE_TYPE=noticia|guia|ferramenta|uso ainda força o tipo (notícia
 * também exige ALLOW_NEWS=1 no finalize-article.js).
 */
function pickArticleType(articles, env = process.env, now = new Date()) {
  const override = String(env.ARTICLE_TYPE || '').trim().toLowerCase();
  if (override === 'rodizio' || override === '') {
    const day = now.getUTCDay();
    if (day === 3) return 'ferramenta';
    if (day === 5) return 'uso';
    return 'guia';
  }
  if (override === 'noticia' || override === 'guia' || override === 'ferramenta' || override === 'uso') {
    return override;
  }
  return 'guia';
}

function isCovered(item, articles) {
  return articles.some((article) => item.coveredBy.test(`${article.slug} ${article.title}`));
}

function pendingBacklog(articles) {
  return BACKLOG.filter((item) => !isCovered(item, articles));
}

function nextBacklogItem(articles) {
  return pendingBacklog(articles)[0] || null;
}

/**
 * Lista curta de posts reais para o modelo linkar. Só entram slugs que existem.
 * As últimas `recentSlots` vagas ficam com os guias mais novos fora da lista
 * fixa — sem isso a lista fixa enchia o limite e post novo nunca recebia link.
 */
function suggestInternalPosts(articles, limit = 32, recentSlots = 8) {
  const preferred = [
    'prompts-prontos-para-chatgpt',
    'melhores-ias-2026-ranking',
    'melhores-ias-gratuitas-2026',
    'qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro',
    'planos-do-chatgpt-em-2026-o-que-o-gratis-o-go-o-plus-e-o-pro-incluem-e-quanto-custam-em-reais',
    'claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer',
    'gemini-gratis-em-2026-o-que-o-plano-sem-custo-do-google-inclui-e-quando-vale-o-ai-plus',
    'melhor-ia-para-resumir-pdf-e-documentos-longos-chatgpt-claude-gemini-e-notebooklm',
    'melhor-ia-para-escrever-textos-chatgpt-claude-ou-gemini',
    'quanto-custa-a-api-do-chatgpt-do-claude-e-do-gemini-em-reais-exemplos-por-tarefa',
    'como-aparecer-nas-respostas-do-chatgpt',
    'o-que-e-aeo-geo-como-aparecer-nas-respostas-de-ia',
    'guia-prompts-chatgpt-como-criar-prompts-perfeitos-para-qualquer-tarefa',
    'chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026',
    'como-usar-chatgpt-guia-completo-para-iniciantes',
    'prompts-para-gemini',
    'prompts-para-marketing-digital',
    'prompts-para-copywriting-e-redacao',
    'prompts-para-programacao',
    'prompts-para-negocios-e-empreendedores',
    'prompts-para-estudos-e-concursos',
    '20-prompts-de-chatgpt-para-atendimento-ao-cliente-e-mail-chat-e-reclamacoes-2026',
    'prompts-para-whatsapp-de-vendas-prospeccao-follow-up-e-resposta-a-objecao',
    'prompts-de-vendas-para-e-commerce-ficha-de-produto-carrinho-abandonado-e-anuncio-de-marketplace',
    'prompts-para-chatgpt-de-rh-descricao-de-vaga-triagem-de-curriculos-e-feedback',
    'melhor-ia-gratuita-para-estudar-chatgpt-gemini-e-claude-no-resumo-e-no-simulado',
    'melhor-ia-gratuita-para-programar-em-2026-copilot-chatgpt-claude-e-gemini-no-codigo',
  ];
  const bySlug = new Map(articles.filter((article) => !article.noindex).map((article) => [article.slug, article]));
  const picked = [];
  const seen = new Set();
  for (const slug of preferred) {
    if (picked.length >= limit - recentSlots) break;
    const article = bySlug.get(slug);
    if (!article || seen.has(slug)) continue;
    seen.add(slug);
    picked.push(article);
  }
  // Guias com menos links de entrada vêm primeiro (revisão de 28/12/2026: os
  // guias de 22–24/12 ficaram com 0 link porque o redator sempre escolhia os
  // mais novos da lista); no empate, o mais novo.
  const inbound = new Map();
  for (const article of articles) {
    for (const target of article.links || []) inbound.set(target, (inbound.get(target) || 0) + 1);
  }
  const guides = [...articles]
    .filter((article) => article.category !== 'noticias' && !article.noindex && !seen.has(article.slug))
    .sort((a, b) => (inbound.get(a.slug) || 0) - (inbound.get(b.slug) || 0) || b.date.localeCompare(a.date));
  for (const article of guides) {
    if (picked.length >= limit) break;
    picked.push(article);
  }
  return picked.slice(0, limit);
}

function formatPostList(articles, recentSlots = 8) {
  const posts = suggestInternalPosts(articles, 32, recentSlots);
  const line = (article) => `- [${article.title}](/blog/${article.slug})`;
  const fixed = posts.slice(0, posts.length - recentSlots);
  const recent = posts.slice(posts.length - recentSlots);
  return [
    ...fixed.map(line),
    '',
    'Guias recentes (pelo menos 1 dos links precisa ser para um destes, o que tiver mais relação com o tema — os primeiros ainda têm poucos links de entrada):',
    ...recent.map(line),
  ].join('\n');
}

module.exports = {
  BACKLOG,
  loadArticles,
  guidesSinceLastNews,
  pickArticleType,
  pendingBacklog,
  nextBacklogItem,
  suggestInternalPosts,
  formatPostList,
};
