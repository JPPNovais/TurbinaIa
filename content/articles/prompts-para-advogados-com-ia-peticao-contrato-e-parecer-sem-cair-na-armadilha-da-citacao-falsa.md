---
title: "Prompts para Advogados com IA: Petição, Contrato e Parecer sem Cair na Armadilha da Citação Falsa"
seoTitle: "Prompts para Advogados com IA: Guia Seguro"
description: "Prompts prontos para ChatGPT, Claude e Gemini na advocacia: petição, contrato e parecer. Veja como conferir citações de IA e não repetir os erros que já"
category: tutoriais
tags:
  - Prompts
  - Advocacia
  - ChatGPT
  - Claude
author: Redação Turbina IA
isFeatured: false
date: "2026-12-20"
coverImage: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80"
---

Em fevereiro de 2025, o Tribunal de Justiça de Santa Catarina multou um advogado que admitiu ter usado o ChatGPT para montar um recurso. O problema não foi usar a ferramenta — foi protocolar jurisprudência e doutrina que simplesmente não existiam, inventadas pelo modelo, e não conferir nada antes de assinar. O caso foi comunicado à OAB-SC e virou um entre dezenas de episódios parecidos registrados [no próprio site do tribunal](https://www.tjsc.jus.br/pt/web/imprensa/-/tjsc-multa-autor-de-recurso-por-jurisprudencia-falsa-gerada-por-ia) desde então.

> **Resposta Rápida (TL;DR):** IA pode acelerar petição, análise de contrato e parecer, mas toda citação de jurisprudência, súmula ou lei que ela sugerir precisa ser conferida na fonte oficial antes de entrar na peça — tribunais no Brasil e nos EUA já aplicaram multa a advogados por isso em 2025 e 2026. Os prompts abaixo servem para ChatGPT, Claude e Gemini, e vêm com os limites de cada um.

## O erro que já saiu caro para quem não confere

O primeiro caso famoso é de 2023, em Nova York: dois advogados citaram seis decisões que o ChatGPT tinha inventado, o juiz Kevin Castel aplicou multa de US$ 5 mil a cada um e, pior para eles, a dupla insistiu que os casos eram reais mesmo depois de questionada — [segundo a reportagem da Fortune](https://fortune.com/2023/06/23/lawyers-fined-filing-chatgpt-hallucinations-in-court/) sobre o episódio. Quase três anos depois, o problema não desapareceu — só mudou de escala. Levantamentos recentes contam [66 decisões judiciais americanas](https://news.bloomberglaw.com/litigation/attorney-is-sanctioned-for-suspected-ai-fabricated-citations) em que algum tribunal já repreendeu ou multou o uso indevido de IA generativa em peças, e só nos dois primeiros meses de 2026 uma corte de apelações no Colorado, uma vara federal no Kansas e outra na Pensilvânia aplicaram sanções que foram de advertência a US$ 5 mil — nesse último caso, com a revogação da credencial do advogado para atuar naquele tribunal, segundo o [Law360](https://www.law360.com/articles/2437157).

O padrão se repete no Brasil. Além do caso catarinense, uma advogada mineira foi multada em R$ 990 por citar precedentes e um desembargador que não existiam, com o processo encaminhado à OAB-MG, [segundo o Migalhas](https://www.migalhas.com.br/depeso/461358/o-advogado-pode-ser-multado-por-um-erro-da-inteligencia-artificial). No TRT-3, outro profissional pagou multa de R$ 1.200 por citar uma súmula inexistente — e ainda tentou argumentar que o uso de IA generativa, por si só, não configuraria má-fé, argumento que o tribunal rejeitou. A [Conjur registrou](https://www.conjur.com.br/?p=892454) que o volume desses episódios já irrita magistrados a ponto de abrir risco de enquadramento como litigância de má-fé, com multa recaindo sobre a parte e encaminhamento disciplinar à OAB sobre o advogado.

| Caso | Onde | O que aconteceu |
|---|---|---|
| Mata v. Avianca (2023) | Justiça Federal, Nova York | 6 decisões inventadas pelo [ChatGPT](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026); multa de US$ 5 mil a cada advogado |
| TJSC (fev. 2025) | Santa Catarina | Jurisprudência e doutrina fabricadas; caso remetido à OAB-SC |
| TJMG | Minas Gerais | Precedentes e nome de desembargador inexistentes; multa de R$ 990 |
| TRT-3 (out. 2025) | Minas Gerais | Súmula inexistente citada; multa de R$ 1.200 |
| Disputa de patente (fev. 2026) | Justiça Federal, Kansas (EUA) | 4 advogados sancionados; um perdeu a credencial no tribunal |

Por trás disso está um problema de origem: modelos de linguagem erram muito quando a pergunta é sobre direito específico. Um estudo do [RegLab de Stanford](https://law.stanford.edu/2024/01/11/hallucinating-law-legal-mistakes-with-large-language-models-are-pervasive/), publicado também [no arXiv](https://arxiv.org/abs/2401.01301), testou mais de 200 mil consultas jurídicas em modelos de propósito geral e encontrou taxa de alucinação entre 69% e 88% — e, ao perguntar qual foi a tese central de uma decisão (a *holding*), o erro passou de 75% das vezes. Uma pesquisa seguinte, essa testando ferramentas jurídicas comerciais (não modelos genéricos), achou taxa de erro acima de 17% nos produtos da LexisNexis e acima de 34% no assistente de IA do Westlaw, [segundo o resumo publicado pelo próprio laboratório de Stanford](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-queries). Ou seja: nem a ferramenta vendida especificamente para advogado garante citação real.


![Imagem ilustrativa sobre Prompts para Advogados com IA: Petição, Contrato e Parecer sem Cair na Armadilha da Citação Falsa](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80)

## O que a OAB e a ABA já falam sobre isso

A advocacia nos Estados Unidos já tem orientação formal há mais de um ano: o dever de competência técnica exige que o advogado entenda o que a ferramenta pode e não pode fazer, e a verificação da citação é parte desse dever — não existe tolerância para "eu não sabia que a IA inventa coisas", resume a [American Bar Association em artigo de 2026](https://www.americanbar.org/groups/litigation/resources/litigation-news/2026/how-not-address-ai-hallucinations/) sobre como não lidar com alucinações de IA.

No Brasil, a OAB ainda não editou uma norma geral obrigatória sobre como o advogado deve usar IA no dia a dia — isso está em elaboração dentro do Plano Nacional de Integração de Inteligência Artificial na Advocacia. O que já existe é a Resolução 16/2026, que trata de acordos (TACs) com empresas que vendem IA jurídica quando a ferramenta é usada para substituir indevidamente atos que só advogado pode praticar — e deixa claro que assinar um TAC não é a OAB aprovando ou recomendando a ferramenta, [conforme o comunicado oficial da entidade](https://www.oab.org.br/noticia/64819/oab-estabelece-regras-para-proteger-a-advocacia-no-uso-de-inteligencia-artificial). Na prática, o recado das duas entidades é o mesmo: a IA entra como instrumento de apoio, a responsabilidade pela peça continua sendo de quem assina.

## Três regras antes de digitar qualquer prompt jurídico

Nenhum [prompt](/prompts) bem escrito resolve isso sozinho, então vale fixar três hábitos antes de abrir o chat. Primeiro: não cole nome completo de cliente, CPF, número de processo em segredo de justiça ou dado de terceiro direto no chat — trate como qualquer outro dado pessoal sob a LGPD, e prefira descrever o caso com identificadores genéricos ("o locador", "a empresa X"). Segundo: toda jurisprudência, súmula ou citação de lei que a IA trouxer precisa ser conferida na fonte — buscador do próprio tribunal, JusBrasil, vLex ou base oficial — antes de entrar em qualquer peça; se você não achar a decisão citada, ela provavelmente não existe. Terceiro: a revisão final de conteúdo, argumento e cada referência é sempre do advogado que assina, porque é esse nome que vai responder perante o tribunal e a OAB se algo sair errado.


![Imagem ilustrativa sobre Prompts para Advogados com IA: Petição, Contrato e Parecer sem Cair na Armadilha da Citação Falsa](https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80)

## Prompts prontos para o dia a dia da advocacia

Os modelos abaixo servem de ponto de partida. Preencha os colchetes com os dados reais do caso (sem informação sensível de terceiros) e sempre revise a saída.

### Estrutura de petição inicial

```
Aja como um advogado sênior especializado em [área do direito, ex.: direito do consumidor].
Monte a estrutura de uma petição inicial para o seguinte caso: [resuma os fatos, sem nome completo de partes].
Pedido principal: [o que o cliente quer obter].
Organize em: fatos, fundamentação jurídica (indicando os artigos de lei aplicáveis, que eu vou conferir depois),
pedidos e valor da causa. Não invente número de processo, jurisprudência ou doutrina — onde faltar uma citação,
deixe um espaço marcado como [CONFERIR FONTE] em vez de preencher com algo que você não tem certeza de que existe.
```

### Análise de contrato

```
Analise o contrato abaixo como se fosse um advogado revisando para a parte contratante.
Aponte: (1) cláusulas que podem ser desfavoráveis a essa parte, (2) ausência de proteções usuais nesse
tipo de contrato, (3) ambiguidades que podem gerar disputa no futuro. Para cada ponto, cite o trecho exato
do contrato entre aspas. Não sugira jurisprudência ou lei específica sem eu pedir — meu foco aqui é só
o texto do contrato.

Contrato: [cole o texto do contrato, removendo dados pessoais que não sejam as partes contratantes]
```

### Parecer jurídico (primeira minuta)

```
Redija uma minuta de parecer jurídico sobre a seguinte questão: [descreva a dúvida ou caso concreto].
Estruture em: resumo da consulta, análise (argumentos a favor e contra), conclusão objetiva e ressalvas.
Marque com [CONFERIR] qualquer lei, súmula ou precedente que você citar, porque eu vou validar cada um
na fonte oficial antes de usar este texto como parecer final.
```

### Resumo de processo ou peça longa

```
Resuma o documento abaixo em até 15 linhas, destacando: partes envolvidas, pedido, decisão (se houver)
e prazos em aberto. Não tire conclusões jurídicas novas — apenas organize o que está escrito no documento.

Documento: [cole o texto ou anexe o arquivo]
```

### E-mail ou mensagem para o cliente em linguagem simples

```
Reescreva a explicação abaixo em linguagem simples, sem jargão jurídico, para um cliente leigo entender
o andamento do processo dele. Mantenha o tom respeitoso e deixe claro quais são os próximos passos e prazos.

Explicação técnica: [cole o texto jurídico original]
```

Quem também faz triagem de estagiário ou associado pode aproveitar os [prompts de RH para descrição de vaga e entrevista](/blog/prompts-para-chatgpt-de-rh-descricao-de-vaga-triagem-de-curriculos-e-feedback) do mesmo jeito.

## Qual IA usar: ChatGPT, Claude ou Gemini

Os três aceitam upload de PDF e Word para análise de contrato ou processo, mas a forma de organizar um caso varia. O Claude tem o recurso de Projects, que mantém arquivos de um mesmo caso disponíveis em todas as conversas daquele projeto, inclusive no plano gratuito (limitado a cinco projetos) — [conforme a central de ajuda da Anthropic](https://support.claude.com/en/articles/9517075-claude-projects). O ChatGPT aceita arquivos de até 512 MB e permite montar um GPT personalizado com instruções fixas, [segundo a documentação oficial da OpenAI](https://help.openai.com/en/articles/8555545-file-uploads-faq-for-chatgpt-and-api). Já o Gemini organiza esse tipo de contexto em Gems, que também aceitam upload de arquivo e se integram ao Google Drive e ao Workspace — útil para quem já usa Docs ou Gmail no escritório, [conforme a central de ajuda do Google](https://support.google.com/gemini/answer/14903178).

Para decidir qual assinar, vale comparar contexto, preço e limite de cada plano na [página de comparação de modelos](/comparador) do Turbina IA, e guardar a lista de prompts prontos na [biblioteca de prompts](/prompts) para não ter que reescrever tudo do zero a cada caso novo. Quem lida com processo ou laudo em PDF de centenas de páginas também pode conferir o [guia de IA para resumir documentos longos](/blog/melhor-ia-para-resumir-pdf-e-documentos-longos-chatgpt-claude-gemini-e-notebooklm), que compara os limites de cada ferramenta nesse tipo de arquivo — e quem usa o Claude no escritório pode aprofundar o uso de Projects no [guia de como usar o Claude para iniciantes](/blog/como-usar-o-claude-guia-para-iniciantes-no-chat-projects-e-artefatos).

## Perguntas Frequentes

### Posso colar o contrato ou o processo inteiro de um cliente no ChatGPT, Claude ou Gemini?

Dá para analisar o documento, mas remova ou substitua CPF, endereço e outros dados de terceiros antes de colar, e verifique a política de privacidade do plano que você usa — planos corporativos (ChatGPT Team/Enterprise, Claude for Work, Gemini via Workspace) costumam ter garantia contratual de que o conteúdo não treina o modelo, o que os planos individuais gratuitos nem sempre oferecem.

### A IA pode substituir a revisão de um advogado antes de protocolar uma peça?

Não. Tanto a OAB quanto a ABA tratam a revisão humana como parte do dever de competência técnica do advogado — a responsabilidade pela peça é de quem assina, e tribunais no Brasil e nos EUA já aplicaram multa justamente por falta dessa checagem, não pelo uso da IA em si.

### Como eu confiro se uma jurisprudência citada pela IA realmente existe?

Busque o número do processo ou o nome das partes direto no site do tribunal, no JusBrasil ou em uma base de jurisprudência paga; se a decisão não aparecer em nenhuma dessas fontes com esses dados exatos, trate como inexistente e remova a citação, mesmo que o texto gerado pela IA pareça convincente.

## Fontes e Referências

- [TJSC multa autor de recurso por jurisprudência falsa gerada por IA](https://www.tjsc.jus.br/pt/web/imprensa/-/tjsc-multa-autor-de-recurso-por-jurisprudencia-falsa-gerada-por-ia)
- [Lawyers fined for filing ChatGPT hallucinations in court – Fortune](https://fortune.com/2023/06/23/lawyers-fined-filing-chatgpt-hallucinations-in-court/)
- [Attorney Is Sanctioned for Suspected AI Fabricated Citations – Bloomberg Law](https://news.bloomberglaw.com/litigation/attorney-is-sanctioned-for-suspected-ai-fabricated-citations)
- [4 Attys Sanctioned Over AI Hallucinations In Legal Brief – Law360](https://www.law360.com/articles/2437157)
- [O advogado pode ser multado por um erro da inteligência artificial – Migalhas](https://www.migalhas.com.br/depeso/461358/o-advogado-pode-ser-multado-por-um-erro-da-inteligencia-artificial)
- [Erros no uso de IA pela advocacia irritam tribunais e abrem risco criminal – Conjur](https://www.conjur.com.br/?p=892454)
- [Hallucinating Law: Legal Mistakes with Large Language Models are Pervasive – Stanford Law](https://law.stanford.edu/2024/01/11/hallucinating-law-legal-mistakes-with-large-language-models-are-pervasive/)
- [Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models – arXiv](https://arxiv.org/abs/2401.01301)
- [AI on Trial: Legal Models Hallucinate in 1 out of 6 (or More) Benchmarking Queries – Stanford HAI](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-queries)
- [How Not to Address AI Hallucinations – American Bar Association](https://www.americanbar.org/groups/litigation/resources/litigation-news/2026/how-not-address-ai-hallucinations/)
- [OAB estabelece regras para proteger a advocacia no uso de inteligência artificial](https://www.oab.org.br/noticia/64819/oab-estabelece-regras-para-proteger-a-advocacia-no-uso-de-inteligencia-artificial)
- [Claude Projects – Central de Ajuda da Anthropic](https://support.claude.com/en/articles/9517075-claude-projects)
- [File uploads FAQ for ChatGPT and API – OpenAI](https://help.openai.com/en/articles/8555545-file-uploads-faq-for-chatgpt-and-api)
- [Upload & analyze files in Gemini Apps – Google](https://support.google.com/gemini/answer/14903178)