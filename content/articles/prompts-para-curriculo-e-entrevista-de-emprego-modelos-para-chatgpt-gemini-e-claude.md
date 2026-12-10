---
title: "Prompts para Currículo e Entrevista de Emprego: Modelos para ChatGPT, Gemini e Claude"
seoTitle: "Prompts para Currículo e Entrevista de Emprego"
description: "73% dos candidatos no Brasil já usam IA no currículo. Prompts para currículo, carta, LinkedIn e treino de entrevista com ChatGPT, Gemini e Claude."
category: tutoriais
tags:
  - Prompts
  - Carreira
  - Currículo
  - Entrevista de Emprego
  - ChatGPT
author: Redação Turbina IA
isFeatured: false
date: "2026-12-10"
coverImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80"
---

Sete em cada dez currículos que chegam hoje a uma vaga no Brasil passaram pela mão de uma IA generativa antes do envio. O número é da pesquisa Talent Trends 2026, da consultoria Michael Page: 73% dos candidatos brasileiros usam inteligência artificial para adaptar o currículo à vaga que estão disputando, [segundo reportagem da Fast Company Brasil](https://fastcompanybrasil.com/futuro-do-trabalho/curriculos-perfeitos-demais-como-a-ia-esta-mudando-a-busca-por-emprego/). Do outro lado da mesa, 66% dos gestores de contratação dizem que esse mesmo recurso aumentou a quantidade de currículos falsos ou exagerados que recebem, [segundo pesquisa da Robert Half](https://www.roberthalf.com/br/pt/sobre-robert-half/imprensa/gestoresafirmam) divulgada em abril de 2026.

O resultado prático já apareceu nos dois lados: 58% dos recrutadores brasileiros afirmam já ter desclassificado um candidato depois de notar inconsistência entre o currículo e o que a pessoa realmente apresentou na entrevista, [mostra outra pesquisa da Robert Half citada pela Forbes Brasil](https://forbes.com.br/carreira/2026/04/dia-da-mentira-recrutadores-eliminam-candidatos-distorcoes-curriculo/). A ferramenta ajuda a escrever mais rápido. Não ajuda a disfarçar, numa conversa de 40 minutos, o que a pessoa não sabe fazer.

> **Resposta Rápida (TL;DR):** Os prompts abaixo cobrem as etapas de uma candidatura — currículo, LinkedIn, carta de apresentação, simulação de entrevista, perguntas difíceis e negociação — para usar no ChatGPT, no Gemini ou no Claude. A regra que atravessa todos: a IA organiza, revisa e treina; você confirma cada número e cada experiência antes de enviar ou de falar, porque quem responde pela entrevista é você, não o chat.

## Antes de Copiar: o Que Não Entra em Nenhum Prompt

Um [prompt](/prompts) de carreira carrega mais informação sensível do que parece à primeira vista — nome, histórico de empregos, às vezes até o motivo de uma demissão. Duas regras valem para todos os modelos abaixo, sem exceção.

A primeira é sobre dados pessoais: nunca cole CPF, RG, endereço completo, telefone ou e-mail dentro do prompt, nem o de referências ou ex-chefes. O que entra é o conteúdo profissional — cargo, empresa, período, entregas — e o texto público da vaga.

A segunda é sobre invenção. Modelos de linguagem completam frases, e se você escrever "aumentei as vendas em" sem um número, a IA tende a inventar um — esse efeito tem nome, [alucinação](/glossario), e é especialmente perigoso num currículo, porque é exatamente o tipo de detalhe que um recrutador pergunta na entrevista. Releia cada métrica, cada data e cada cargo que a IA devolver antes de usar. Se um número não é seu, apague.

| Pode colar no prompt | Nunca cole no prompt |
|---|---|
| Cargo, empresa, período e entregas já realizadas | CPF, RG, endereço completo ou telefone |
| Texto público da descrição da vaga | Dados de terceiros (chefe, colega, cliente) sem autorização |
| Métricas que você já tem comprovadas | Números "estimados" só para impressionar |
| Nome da empresa-alvo, se for informação pública | Informação sob NDA do seu emprego atual |


![Imagem ilustrativa sobre Prompts para Currículo e Entrevista de Emprego: Modelos para ChatGPT, Gemini e Claude](https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80)

## Prompts para o Currículo

A maioria das grandes empresas filtra currículos com algum sistema automático antes de um humano ler qualquer coisa — por isso vale checar se as palavras-chave da vaga aparecem no seu texto, não só se a formatação está bonita.

```
Aja como um recrutador que também entende como sistemas de triagem
automática (ATS) leem currículos. Compare o currículo abaixo com a
descrição da vaga e devolva: (1) as palavras-chave da vaga que não
aparecem no currículo; (2) em qual entrega eu poderia inserir cada
uma, sem inventar nada que eu não tenha feito; (3) uma versão revisada
do resumo profissional (3 linhas), usando essas palavras-chave de
forma natural.

Vaga: [cole a descrição completa]
Meu currículo: [cole o texto, sem CPF nem endereço]
```

O segundo prompt ataca o problema contrário: currículo fraco porque ninguém colocou número em nada. Ele foi desenhado para nunca inventar o que falta — só perguntar.

```
Para cada entrega abaixo, me ajude a transformar em uma frase no
formato "[verbo de ação] que gerou [resultado em número, % ou tempo]".
Se eu não tiver informado o número exato de alguma entrega, pergunte
a mim em vez de estimar um valor. Nunca escreva uma métrica que eu
não tenha dado.

Entregas, sem números: [liste em frases simples o que você fez]
```

## Prompts para LinkedIn e Carta de Apresentação

O LinkedIn pede um formato diferente do currículo: bullets curtos, verbos variados, sem repetir a mesma construção em cada cargo.

```
Reescreva as três experiências mais recentes do meu LinkedIn no
formato de bullets (3 a 4 por cargo), cada um começando com um verbo
de ação diferente dos demais da lista, terminando com o resultado
quando eu tiver informado. Não adicione nenhuma responsabilidade que
eu não tenha descrito abaixo.

[cole as experiências atuais do LinkedIn]
```

Para a candidatura em si, a maioria das vagas em plataformas online aceita uma mensagem curta no lugar da carta de apresentação tradicional — e uma mensagem de 120 palavras bem direcionada costuma ser lida até o fim, o que uma carta de página inteira não garante.

```
Escreva uma mensagem de candidatura de até 120 palavras (não uma
carta formal) para a vaga de [cargo] na [empresa]. Estrutura: (1) uma
frase conectando minha experiência em [área] com o desafio citado na
vaga; (2) duas entregas concretas que provam isso; (3) um fechamento
pedindo a conversa, sem parecer desesperado.

Trecho mais específico da vaga: [cole]
```


![Imagem ilustrativa sobre Prompts para Currículo e Entrevista de Emprego: Modelos para ChatGPT, Gemini e Claude](https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80)

## Prompts para Simular a Entrevista

Uma simulação genérica de "faça uma pergunta por vez" ajuda pouco quando a vaga é técnica e específica. O prompt a seguir monta uma banca com três perfis diferentes, cada um cobrando algo distinto.

```
Simule uma banca de entrevista para a vaga de [cargo] em uma empresa
de [setor/porte]. Você representa três entrevistadores: o gestor
direto, alguém de RH e um futuro colega de equipe. Cada um faz uma
pergunta específica da área, na ordem, espera minha resposta e dá
uma nota de 1 a 5 para clareza e relevância antes de passar à próxima.
No final, resuma meus três pontos mais fracos nas respostas.
```

Lacuna no currículo e troca frequente de emprego são dois motivos clássicos de pergunta incômoda. O prompt abaixo não inventa um motivo melhor — ajuda a dizer o motivo real de forma curta.

```
Tenho uma lacuna de [período] no currículo por [motivo real, ex.:
cuidado de familiar, estudo, demissão] e troquei de emprego [número]
vezes nos últimos [período]. Monte 2 ou 3 formas honestas e curtas de
explicar isso numa entrevista, sem inventar um motivo diferente do
real e sem que eu pareça estar pedindo desculpa por algo que não
precisa de desculpa.
```

## Prompts para "Fale Sobre Você" e Perguntas Difíceis

A pergunta de abertura quase sempre é alguma versão de "fale sobre você" — e é onde mais gente trava, porque tenta resumir a carreira inteira em um minuto.

```
Monte um roteiro de 60 segundos para a pergunta "fale um pouco sobre
você" numa entrevista para [cargo]. Estrutura: quem eu sou
profissionalmente em uma frase; o que fiz nos últimos [X anos]
relevante para essa vaga; por que busco essa mudança agora. Use só
as informações que eu der — não complete com adjetivos genéricos
como "proativo" ou "dinâmico" sem um exemplo que sustente isso.

Minha trajetória resumida: [escreva em 3 a 4 frases livres]
```

"Por que você saiu do seu último emprego" ou "qual é seu maior ponto de desenvolvimento" costumam pegar mal quando a resposta é vaga ou critica o ex-empregador.

```
A pergunta "[cole a pergunta exata]" costuma pegar mal quando a
resposta é genérica ou revela algo que preocupa o entrevistador. Com
base na minha situação real abaixo, sugira uma resposta honesta que
mostre autoconhecimento, sem soar como desculpa nem como crítica ao
ex-empregador.

Minha situação: [descreva o motivo real em poucas frases]
```

## Prompts para Negociação e Pós-Entrevista

Negociar com uma proposta concorrente na mão pede um tom diferente de pedir um aumento sem nada em mãos — o risco aqui é parecer que está blefando.

```
Recebi uma proposta de [valor] da empresa [A] para [cargo] e tenho
outra proposta de [valor] da empresa [B]. Quero negociar com a
empresa [preferida] sem perder a oferta dela. Escreva uma mensagem
curta e profissional informando a outra proposta e pedindo um prazo
ou um ajuste, sem ultimato e sem qualquer valor que eu não tenha de
fato em mãos.
```

Um e-mail de agradecimento enviado no dia seguinte continua sendo um dos poucos gestos que diferenciam um candidato de outro com currículo parecido.

```
Escreva um e-mail de agradecimento para enviar até 24 horas depois da
entrevista para [cargo] na [empresa], com no máximo 100 palavras:
agradecer o tempo, reforçar em uma frase por que me vejo na vaga com
base em algo específico dito na conversa, e perguntar com educação
sobre o próximo passo do processo.

Algo específico dito na entrevista: [descreva em poucas palavras]
```

## Qual IA Usar: ChatGPT, Gemini ou Claude

Para a maioria desses prompts, o plano gratuito de qualquer um dos três resolve — a diferença aparece em detalhes específicos. Quem vai colar uma descrição de vaga longa ou um PDF do próprio currículo tende a sentir menos trava no [Claude](/blog/35-prompts-para-o-claude-modelos-prontos-para-copiar-2026), pela janela de contexto maior; quem já usa o Google Workspace ganha acesso ao Gemini direto no Docs e no Gmail, sem precisar abrir outra aba. Para simulações de entrevista em voz — não só em texto —, o aplicativo de celular do ChatGPT ou do Gemini com o modo de voz ativado chega mais perto de uma conversa real do que digitar uma resposta e esperar o texto. Vale conferir [qual IA escreve melhor para o seu caso](/blog/melhor-ia-para-escrever-textos-chatgpt-claude-ou-gemini) e comparar os planos no [comparador de IAs](/comparador) antes de assinar qualquer versão paga — nenhum dos prompts deste guia exige isso.

Se a rotina de buscar vaga é constante, vale salvar esses modelos na [biblioteca de prompts do site](/prompts) para não perder o texto a cada candidatura nova. Este guia foca só na etapa de carreira; para outras tarefas do dia a dia no ChatGPT, sem repetir os mesmos modelos, há a [lista geral de prompts prontos](/blog/prompts-prontos-para-chatgpt). Quem está do outro lado do processo, montando a vaga e decidindo quem avança, encontra o par deste guia em [prompts para ChatGPT de RH](/blog/prompts-para-chatgpt-de-rh-descricao-de-vaga-triagem-de-curriculos-e-feedback) — vale ler para entender o que o recrutador também está pedindo à IA.

## O Que a IA Não Resolve

Vale lembrar o outro lado da estatística do início do texto: enquanto candidatos usam IA para escrever, empresas passaram a usar IA para entrevistar. Já são 63% dos candidatos nos Estados Unidos que passaram por ao menos uma entrevista condicionada por IA — seja em vídeo gravado e avaliado por algoritmo, seja em chat —, e 38% desistiram de um processo seletivo justamente por isso, [segundo o relatório Candidate AI Interview Report 2026, da Greenhouse](https://www.greenhouse.com/blog/2026-candidate-ai-interview-report). A fricção não é hipotética: o motivo mais citado para abandonar foi a entrevista gravada e avaliada sem nenhuma pessoa presente, seguido pela empresa não avisar como a IA seria usada no processo.

Isso não muda o conselho deste guia — treinar respostas, revisar o currículo, confirmar números —, mas explica por que preparar a fala importa tanto quanto preparar o texto. Se o primeiro contato for mesmo com uma IA entrevistadora, responder de forma clara e específica, sem enrolação, tende a pontuar melhor do que tentar "convencer" um sistema de avaliação automática. Se restar alguma dúvida sobre um termo técnico do processo — "triagem automática", "entrevista assíncrona" —, o [glossário de IA do site](/glossario) traz as definições rápidas.

## Perguntas Frequentes

### É arriscado usar IA para escrever meu currículo?

Não para organizar e revisar o texto. O risco aparece quando a pessoa deixa a IA inventar números, cargos ou responsabilidades que não existiram — é esse tipo de inconsistência que 58% dos recrutadores brasileiros já usaram para desclassificar um candidato, segundo a Robert Half. Use a IA para estruturar e ganhar tempo; confirme cada dado antes de enviar.

### Como o recrutador percebe um currículo feito só pela IA?

Geralmente na entrevista, não no papel. Um texto bem escrito passa a triagem inicial, mas quando o candidato não consegue detalhar, com exemplos próprios, uma experiência que o currículo descreve, a inconsistência aparece na conversa — e é esse descompasso, não o uso da ferramenta em si, que preocupa quem contrata.

### Como me preparar se a entrevista for feita por uma IA, não por uma pessoa?

Trate como qualquer entrevista: respostas específicas, com exemplo e resultado, em vez de frases genéricas. Avalie se a empresa informou como a ferramenta seria usada — a falta desse aviso é o segundo motivo mais citado por quem abandonou um processo assim, segundo o levantamento da Greenhouse. Se o formato for um vídeo gravado sem pessoa nenhuma do outro lado, pratique antes com um dos prompts de simulação deste guia.

## Fontes e Referências

- [Currículos perfeitos demais: como a IA está mudando a busca por emprego (Fast Company Brasil)](https://fastcompanybrasil.com/futuro-do-trabalho/curriculos-perfeitos-demais-como-a-ia-esta-mudando-a-busca-por-emprego/)
- [Pesquisa Robert Half sobre currículos falsos ou exagerados com uso de IA generativa](https://www.roberthalf.com/br/pt/sobre-robert-half/imprensa/gestoresafirmam)
- ["Dia da mentira": recrutadores eliminam candidatos por distorções no currículo (Forbes Brasil)](https://forbes.com.br/carreira/2026/04/dia-da-mentira-recrutadores-eliminam-candidatos-distorcoes-curriculo/)
- [Candidate AI Interview Report 2026 (Greenhouse)](https://www.greenhouse.com/blog/2026-candidate-ai-interview-report)
- [Como usar IA para se preparar para uma entrevista de emprego (Canaltech)](https://canaltech.com.br/inteligencia-artificial/como-usar-ia-para-se-preparar-para-uma-entrevista-de-emprego/)