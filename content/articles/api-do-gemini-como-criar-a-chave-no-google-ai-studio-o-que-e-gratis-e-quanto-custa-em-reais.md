---
title: "API do Gemini: como criar a chave no Google AI Studio, o que é grátis e quanto custa em reais"
seoTitle: "API do Gemini: chave grátis e preço em reais"
description: "Como criar a chave da API do Gemini no Google AI Studio, o que o tier gratuito permite e quanto custam os modelos Flash, Flash-Lite e Pro em reais."
category: tutoriais
tags:
  - Gemini
  - API
  - Google AI Studio
author: Redação Turbina IA
isFeatured: false
date: "2027-01-01"
coverImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=80"
---

Resumir um contrato de trinta páginas pela API do [Gemini](/blog/prompts-para-gemini) custa, na prática, menos de um centavo de real. O Gemini 3.5 Flash-Lite cobra US$ 0,30 por um milhão de tokens de entrada, e um contrato inteiro cabe em menos de 20 mil. O que trava quem nunca usou a API não é o preço — é o primeiro passo: abrir o Google AI Studio, gerar a chave certa e entender o que realmente vem de graça antes de cadastrar um cartão.

> **Resposta Rápida (TL;DR):** a chave da API do Gemini é gratuita para criar e tem um nível de uso sem custo, mas com limites baixos (algo como 250 pedidos por dia no modelo Flash, sem cartão cadastrado). Para passar desses limites ou usar os modelos mais novos, é preciso ativar a cobrança por token: os valores vão de US$ 0,30 a US$ 20 por milhão de tokens, dependendo do modelo, e dá para estimar o custo em reais antes de rodar qualquer coisa.

## Como criar a chave da API do Gemini

O caminho é curto. No Google AI Studio, existe uma página dedicada a gerar e gerenciar chaves, ligada a um projeto do Google Cloud — se você nunca usou o Cloud antes, o próprio AI Studio cria um projeto padrão automaticamente, sem burocracia extra. Basta entrar com a conta Google, clicar no botão de criar chave e escolher entre gerar um projeto novo (o caminho mais rápido para testar) ou usar um projeto já existente (melhor para quem já organiza outros recursos do Google Cloud por equipe).

A chave aparece como uma sequência que começa com "AIza" seguida de letras e números. Ela deve ser tratada como senha: quem tiver acesso a ela consome a cota do seu projeto — e, se a cobrança estiver ativa, gera despesa na sua conta. Nunca cole a chave em código versionado no GitHub nem em prints compartilhados; o próprio painel do Google permite restringir uma chave para que ela só funcione com a API do Gemini, reduzindo o estrago se vazar.

Vale um alerta de prazo: desde maio de 2026, toda chave nova criada no AI Studio já nasce no formato mais recente de autenticação, e o Google vem empurrando quem ainda usa uma chave do modelo antigo para migrar. Se você gerou sua chave há mais de um ano e nunca mexeu nela, vale conferir no próprio painel se ela precisa ser recriada — é mais rápido trocar a chave do que descobrir isso quando uma chamada para de funcionar em produção.


![Imagem ilustrativa sobre API do Gemini: como criar a chave no Google AI Studio, o que é grátis e quanto custa em reais](https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80)

## O que é gratuito de verdade

Aqui mora a maior confusão. Existe, sim, um nível de uso sem custo na API — e, segundo a própria página de ferramentas gratuitas de IA do [Google Cloud](https://cloud.google.com/use-cases/free-ai-tools?authuser=0), ele funciona "com limites de taxa mais baixos, voltados a teste", e é oferecido "de graça em todos os países disponíveis". Só que esse nível gratuito não é pensado para rodar um produto: ele serve para prototipar, aprender a API e decidir se vale pagar.

O número concreto que a página cita é para uma chave sem cobrança ativada usada no Gemini CLI: até 250 pedidos por dia, com limite de 10 por minuto, no modelo Flash. Fora da CLI, a própria documentação oficial não detalha um número fixo por modelo para o uso via API solta — ela manda consultar o painel de limites dentro do próprio AI Studio, porque esses números mudam com frequência e variam conforme o modelo escolhido. Ou seja: não dá para prometer "X mil chamadas grátis por mês" sem checar o painel na hora, e qualquer número de terceiro que você vir circulando pode já estar desatualizado.

Duas coisas pesam a favor de testar primeiro no nível gratuito: não precisa de cartão de crédito cadastrado, e dá para escrever o primeiro código, validar o formato da resposta e calcular quantos tokens uma tarefa real consome antes de decidir se compensa ativar a cobrança. A mesma documentação do Google Cloud cita um caminho ainda mais generoso para quem só quer testar pela linha de comando: autenticando o Gemini CLI direto com a conta Google, sem chave de API, o limite sobe para até 1.000 pedidos por dia — mais que o triplo do que a chave de API sem cobrança oferece.

Um token, para quem nunca mexeu com isso, é só o pedaço de texto que o modelo lê ou escreve por vez — em português, costuma dar algo entre três e quatro letras por token, então um e-mail de duzentas palavras gira perto de 300 tokens.

## Quanto custa a API do Gemini por modelo

Existem dois balcões para chamar os mesmos modelos Gemini: o Google AI Studio, voltado a quem só quer uma chave rápida e paga no cartão, e o Vertex AI, a versão do Google Cloud pensada para empresas que já usam outros serviços de nuvem e preferem faturamento centralizado e controles de governança. A tabela abaixo usa os preços publicados para o Vertex AI; para conferir se um valor específico mudou para a chave gerada no AI Studio, o caminho mais seguro é sempre olhar o painel de preços dentro do próprio AI Studio antes de rodar algo em produção.

Quando o projeto passa do teste para algo que roda todo dia, a cobrança é por token — e aqui o Google tem duas semanas de transição bem marcadas: o preço promocional de lançamento de alguns modelos Flash valeu até 31 de dezembro de 2026 e subiu a partir de hoje, 1º de janeiro de 2027. A tabela abaixo usa os valores vigentes, conforme a [página oficial de preços da API do Gemini no Google Cloud](https://cloud.google.com/vertex-ai/generative-ai/pricing), e converte para reais pela cotação PTAX de venda do dia 29/12/2026 (R$ 5,6797 por dólar) — sem somar IOF ou outros impostos de cartão internacional, que variam por banco.

| Modelo | Entrada (por 1M tokens) | Saída (por 1M tokens) | Entrada em R$ | Saída em R$ |
|---|---|---|---|---|
| Gemini 3.5 Flash-Lite | US$ 0,30 | US$ 2,50 | R$ 1,70 | R$ 14,20 |
| Gemini 3.6 / 3.7 / 3.8 Flash | US$ 1,50 | US$ 7,50 | R$ 8,52 | R$ 42,60 |
| Gemini 4 Hydrogen | US$ 1,50 | US$ 7,50 | R$ 8,52 | R$ 42,60 |
| Gemini 3.1 Pro (Preview, até 200 mil tokens) | US$ 2,00 | US$ 12,00 | R$ 11,36 | R$ 68,16 |
| Gemini 4 Neon | US$ 3,00 | US$ 15,00 | R$ 17,04 | R$ 85,20 |
| Gemini 4 Carbon | US$ 4,00 | US$ 20,00 | R$ 22,72 | R$ 113,59 |

Até 31 de dezembro de 2026, a família Flash (3.6, 3.7 e 3.8) tinha preço introdutório de US$ 0,75 de entrada e US$ 3,75 de saída — metade do valor atual. Quem automatizou algo com base naquele número precisa refazer a conta agora. Já o Gemini 3.1 Pro cobra mais caro acima de 200 mil tokens por [prompt](/prompts) (US$ 4,00/US$ 18,00), e o Gemini 4 Carbon e o já descontinuado Gemini 4 Argon tiveram o próprio período promocional, de US$ 2,00/US$ 10,00, encerrado em 30 de novembro de 2026.

Três detalhes da cobrança mudam a conta final, segundo a mesma documentação: requisições que terminam em erro (código 4xx ou 5xx) não são cobradas; o modo Batch, para processar lotes sem resposta imediata, custa cerca de metade do preço padrão; e a leitura de tokens já em cache roda perto de 10% do preço de entrada normal — útil para quem manda o mesmo documento longo em várias perguntas seguidas.


![Imagem ilustrativa sobre API do Gemini: como criar a chave no Google AI Studio, o que é grátis e quanto custa em reais](https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1200&q=80)

## Um exemplo de custo real

Pegue uma tarefa comum: resumir um PDF de 40 páginas, algo em torno de 22 mil tokens de entrada, pedindo uma saída de 800 tokens. No Gemini 3.5 Flash-Lite, isso dá US$ 0,0066 de entrada mais US$ 0,002 de saída — menos de um centavo de dólar, ou cerca de cinco centavos de real. Rodar a mesma tarefa mil vezes por mês ainda fica abaixo de R$ 50. Já no Gemini 4 Carbon, o mais caro da tabela, a mesma tarefa sobe para perto de R$ 0,28 por chamada — trinta mil vezes mais caro em valor absoluto, mas ainda barato em termos unitários, porque o benefício do modelo mais caro só aparece em tarefas de raciocínio longo, não num resumo simples.

Esse tipo de conta vale a pena fazer antes de escolher o modelo: para rascunho e chatbot de baixo risco, o Flash-Lite quase sempre resolve por um décimo do custo do Flash padrão. O guia sobre [quanto custa a API do ChatGPT, do Claude e do Gemini em reais](/blog/quanto-custa-a-api-do-chatgpt-do-claude-e-do-gemini-em-reais-exemplos-por-tarefa) detalha mais exemplos comparando os três provedores lado a lado, e a [calculadora de custos do Turbina IA](/calculadora) já aplica essa matemática automaticamente: basta informar o modelo e o número estimado de tokens de entrada e saída.

## Como reduzir o custo se o uso crescer

Se a tarefa for recorrente, três ajustes cortam a fatura sem trocar de modelo: mandar para o modo Batch tudo que não precisa de resposta em tempo real, reaproveitar o cache quando o mesmo contexto longo se repete em várias chamadas, e só subir para um modelo maior quando o menor falhar de verdade no teste — não por precaução. O guia [como reduzir o custo da API de IA](/blog/como-reduzir-o-custo-da-api-de-ia-modelo-menor-cache-batch-e-prompt-mais-curto) detalha esses três caminhos com mais exemplos numéricos, e o [comparador de IAs do Turbina IA](/comparador) ajuda a confrontar o Gemini com ChatGPT e Claude em preço, janela de contexto e limite de uso antes de bater o martelo.

Para quem está só começando e ainda usa o Gemini pelo aplicativo ou pelo navegador, sem tocar em código, vale primeiro o [guia de como usar o Gemini para iniciantes](/blog/como-usar-o-gemini-guia-para-iniciantes-no-celular-no-navegador-e-no-google-workspace): a API só compensa quando o uso vira rotina automatizada, não para conversar esporadicamente.

## Perguntas Frequentes

### A API do Gemini é realmente gratuita?

Para testar, sim: dá para criar a chave e fazer chamadas sem cartão de crédito, dentro de um limite baixo de pedidos por dia que varia por modelo. Para uso contínuo ou em produção, é preciso ativar a cobrança por token, e aí os valores da tabela acima passam a valer.

### Preciso de cartão de crédito para criar a chave?

Não para gerar a chave nem para usar o nível gratuito. O cartão só entra quando você decide ativar a cobrança, porque quer ultrapassar os limites de teste ou usar um modelo que não está disponível no tier sem custo.

### Qual a diferença entre usar o Gemini pelo aplicativo e pela API?

O aplicativo (ou o Gemini no navegador) é pensado para conversa: você paga uma assinatura mensal fixa, se pagar algo, e usa a interface pronta do Google. A API é para quem programa: você paga por token consumido, integra o modelo ao seu próprio sistema e escolhe exatamente qual modelo roda em cada chamada.

## Fontes e Referências

- [Preços da API do Gemini no Google Cloud](https://cloud.google.com/vertex-ai/generative-ai/pricing)
- [Ferramentas de IA gratuitas do Google Cloud](https://cloud.google.com/use-cases/free-ai-tools?authuser=0)