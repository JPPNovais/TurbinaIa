---
title: "+50 Prompts para o Gemini: Modelos Prontos para Copiar (2026)"
seoTitle: "+50 Prompts para o Gemini Prontos para Copiar (2026)"
description: "+50 prompts para o Gemini prontos para copiar, em português: editar fotos, Google Workspace, Gems, Deep Research, estudos, marketing e código."
category: tutoriais
tags:
  - Gemini
  - Prompts
  - Google Gemini
  - Engenharia de Prompt
  - Produtividade
author: Redação Turbina IA
isFeatured: true
date: "2026-06-04"
updatedAt: "2026-11-02"
coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80"
---

## 10 prompts para Gemini para copiar

```
Escreva um e-mail profissional para [nome do destinatário] solicitando [objetivo do e-mail]. O tom deve ser [formal/amigável/assertivo]. Inclua uma chamada para ação clara no final. Limite a [X] parágrafos.
```

```
Resuma o seguinte e-mail em 3 bullet points com os pontos mais importantes que precisam de ação minha:

[Cole aqui o conteúdo do e-mail]
```

```
Crie um sumário executivo de no máximo 200 palavras para o documento abaixo. Destaque o problema, a solução proposta e os próximos passos:

[Cole o documento aqui]
```

```
Com base nas tarefas abaixo, crie um plano de dia organizado em blocos de tempo de 90 minutos, priorizando pelo critério [urgência/importância/energia necessária]:

[Liste as tarefas]
```

```
[Anexe uma selfie com o rosto bem iluminado] Transforme esta foto em um retrato profissional para o LinkedIn. Mantenha meu rosto, meus traços e minha expressão exatamente como estão. Troque a roupa por [camisa social azul-marinho / blazer cinza], use um fundo de escritório cinza-claro desfocado e luz suave de estúdio vindo da esquerda. Enquadramento do peito para cima, formato quadrado, aparência de foto real e sem efeito de pintura.
```

```
[Anexe a foto do produto] Coloque este [produto] sobre [superfície, ex.: uma bancada de madeira clara] em um cenário de [ambiente, ex.: cozinha moderna com luz natural da manhã]. O produto precisa ficar idêntico ao original — formato, cor, rótulo e proporções. Acrescente uma sombra realista e deixe espaço livre à direita para texto. Formato vertical 4:5, estilo de foto publicitária.
```

```
Revise o texto abaixo corrigindo erros gramaticais, melhorando a clareza e ajustando o estilo para um público [técnico/leigo/executivo]. Mostre as alterações explicando brevemente cada mudança:

[Cole o texto aqui]
```

```
Sou iniciante em Google Sheets. Explique passo a passo como criar uma fórmula para [objetivo, ex.: calcular o total de vendas por vendedor em uma tabela com colunas Nome, Produto e Valor].
```

```
Estou recebendo o seguinte erro ao executar meu código [linguagem]:

[Cole a mensagem de erro]

O código relevante é:

[Cole o trecho de código]

Explique a causa do erro e mostre como corrigi-lo.
```

```
[Compartilhe uma foto do quadro branco ou das anotações à mão] Transcreva o conteúdo desta imagem e organize em um resumo de reunião com três partes: decisões tomadas, tarefas (com responsável, se aparecer) e dúvidas em aberto. Marque com [?] qualquer trecho que você não conseguiu ler com certeza.
```

A diferença prática entre um prompt de Gemini e um prompt de ChatGPT está no que vai junto com o texto. No Gemini, o pedido pode apontar para uma foto anexada, um documento longo colado de uma vez ou um app do Google (Gmail, Docs, Sheets) quando a conta tem o Gemini no Workspace. No ChatGPT, a estrutura papel + contexto + tarefa + formato também funciona — a [lista de prompts para ChatGPT](/blog/prompts-prontos-para-chatgpt) usa esse formato —, mas uma frase como "use o e-mail aberto no Gmail" só faz sentido no Gemini. Os dez modelos acima já separam o que é só texto do que depende de anexo.

O Gemini responde bem a instruções claras, contexto detalhado e objetivos específicos. O problema é que a maioria das pessoas digita perguntas vagas e depois fica insatisfeita com o resultado. A diferença entre uma resposta mediana e uma resposta excelente quase sempre está na qualidade do prompt.

Este artigo reúne mais de 50 prompts prontos, organizados por categoria, com variáveis em [colchetes] para você adaptar ao seu caso. Todos foram escritos levando em conta as características do Gemini — inclusive sua integração com o ecossistema Google e sua capacidade de lidar com textos longos.

---

**Resposta Rápida (TL;DR):** Os melhores prompts para o Gemini têm quatro partes: o **papel** que ele deve assumir, o **contexto** (cole o texto, o e-mail ou anexe a foto), a **tarefa** com um verbo claro e o **formato** da resposta. Os modelos abaixo já seguem essa estrutura: copie, troque o que está entre [colchetes] e cole no [Gemini](https://gemini.google.com). Se você usa o Google no trabalho, comece pelos de Gmail e Docs; se quer editar imagens, pelos de fotos.

A maior parte também funciona no ChatGPT: a lista de [prompts para ChatGPT](/blog/prompts-prontos-para-chatgpt) traz mais de 100. Para código, veja os [prompts para programação](/blog/prompts-para-programacao); para anúncios, os [prompts de marketing digital](/blog/prompts-para-marketing-digital).

**Escolha a categoria:**

- [Produtividade e Google Workspace](#prompts-de-produtividade-e-google-workspace) — 10 prompts
- [Criar e editar fotos](#prompts-para-criar-e-editar-fotos-no-gemini) — 6 prompts
- [Gems, Deep Research e apps do Google](#prompts-para-gems-deep-research-e-apps-do-google) — 6 prompts
- [Estudo e pesquisa](#prompts-para-estudo-e-pesquisa) — 7 prompts
- [Marketing e conteúdo](#prompts-para-marketing-e-conteudo) — 8 prompts
- [Programação](#prompts-para-programacao) — 8 prompts
- [Criativos e multimodais](#prompts-criativos-e-multimodais-imagemvideo) — 7 prompts
- [Como fazer um prompt para o Gemini](#como-fazer-um-prompt-para-o-gemini) — a fórmula, com exemplo

---

## Como Fazer um Prompt para o Gemini

A fórmula que funciona na maioria dos casos tem quatro partes: **papel** (quem o Gemini deve ser), **contexto** (o material e a situação), **tarefa** (o que fazer, com um verbo claro) e **formato** (lista, tabela, e-mail, limite de palavras). Compare:

- **Prompt fraco:** "Me ajuda com um e-mail para o cliente."
- **Prompt forte:** "Você é gerente de contas. O cliente [nome] reclamou do atraso no pedido [número]. Escreva um e-mail de até 120 palavras pedindo desculpas, informando a nova data de entrega ([data]) e oferecendo [compensação]. Tom cordial e direto."

O segundo entrega ao Gemini tudo o que ele precisa para acertar de primeira. Além da fórmula, vale conhecer o que o Gemini tem de diferente de outros modelos:

**Janela de contexto longa:** O Gemini suporta janelas de contexto muito grandes (chegando a 1 milhão de tokens nos modelos avançados). Isso significa que você pode colar documentos inteiros, transcrições ou conversas longas e pedir para o modelo analisar tudo de uma vez — sem precisar resumir antes.

**Multimodalidade nativa:** O Gemini foi construído desde o início para entender texto, imagens, áudio e vídeo. Você pode compartilhar uma captura de tela, uma foto ou um vídeo curto e pedir para o modelo interpretar, descrever ou responder com base nesse conteúdo visual.

**Integração com Google Workspace:** Nas versões pagas (Gemini for Google Workspace), o modelo acessa seu Gmail, Google Docs, Sheets, Drive e Agenda. Isso abre possibilidades reais de automação dentro do ecossistema que muita gente já usa no trabalho.

**Instrução de papel funciona bem:** Começar o prompt com "Você é um especialista em [área]" ou "Aja como [função]" melhora consistentemente a qualidade das respostas, especialmente em tarefas técnicas.

Com isso em mente, os prompts abaixo já aplicam essas boas práticas. Para comparar como o Gemini se sai em relação a outros modelos, vale conferir nosso artigo [ChatGPT vs Gemini vs Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026).

---

## Prompts de Produtividade e Google Workspace

Estes prompts são especialmente úteis quando você usa o Gemini integrado ao Gmail, Docs ou Sheets — mas também funcionam colando o conteúdo manualmente.

![Teclado iluminado representando produtividade com ferramentas digitais](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80)

**Gmail e e-mails profissionais:**

```
Escreva um e-mail profissional para [nome do destinatário] solicitando [objetivo do e-mail]. O tom deve ser [formal/amigável/assertivo]. Inclua uma chamada para ação clara no final. Limite a [X] parágrafos.
```

```
Resuma o seguinte e-mail em 3 bullet points com os pontos mais importantes que precisam de ação minha:

[Cole aqui o conteúdo do e-mail]
```

```
Reescreva o e-mail abaixo deixando o tom mais [profissional/direto/cordial] sem alterar o conteúdo principal:

[Cole o e-mail original]
```

```
Leia a conversa de e-mails abaixo e escreva uma resposta que: (1) confirme o que já foi combinado, (2) responda à pergunta que [nome] deixou em aberto e (3) proponha [próximo passo, ex.: uma reunião na quinta às 10h]. Tom [cordial/objetivo]. No final, fora do e-mail, liste em uma linha o que ainda depende de mim.

[Cole a conversa completa, da mensagem mais antiga para a mais recente]
```

**Google Docs e redação:**

```
Revise o texto abaixo corrigindo erros gramaticais, melhorando a clareza e ajustando o estilo para um público [técnico/leigo/executivo]. Mostre as alterações explicando brevemente cada mudança:

[Cole o texto aqui]
```

```
Crie um sumário executivo de no máximo 200 palavras para o documento abaixo. Destaque o problema, a solução proposta e os próximos passos:

[Cole o documento aqui]
```

**Google Sheets e dados:**

```
Sou iniciante em Google Sheets. Explique passo a passo como criar uma fórmula para [objetivo, ex.: calcular o total de vendas por vendedor em uma tabela com colunas Nome, Produto e Valor].
```

```
Tenho uma planilha com as colunas [liste as colunas]. Preciso [descreva o que quer fazer, ex.: filtrar apenas linhas onde o valor na coluna C é maior que 1000 e a coluna D está vazia]. Qual fórmula ou função devo usar?
```

**Gestão de tempo e agenda:**

```
Com base nas tarefas abaixo, crie um plano de dia organizado em blocos de tempo de 90 minutos, priorizando pelo critério [urgência/importância/energia necessária]:

[Liste as tarefas]
```

```
Tenho uma reunião sobre [tema] em [tempo disponível para preparar]. Me dê uma pauta objetiva com 5 tópicos e 3 perguntas estratégicas que devo fazer.
```

---

## Prompts para Criar e Editar Fotos no Gemini

O Gemini cria e edita imagens a partir de uma foto sua e de uma descrição em português. O segredo é dizer o que deve **continuar igual** (rosto, produto, enquadramento) e o que deve **mudar** — sem isso, ele tende a "reinventar" a foto inteira. Anexe a imagem pelo botão de **+** antes de enviar o prompt.

```
[Anexe uma selfie com o rosto bem iluminado] Transforme esta foto em um retrato profissional para o LinkedIn. Mantenha meu rosto, meus traços e minha expressão exatamente como estão. Troque a roupa por [camisa social azul-marinho / blazer cinza], use um fundo de escritório cinza-claro desfocado e luz suave de estúdio vindo da esquerda. Enquadramento do peito para cima, formato quadrado, aparência de foto real e sem efeito de pintura.
```

```
[Anexe a foto antiga] Restaure esta foto: remova riscos, manchas e dobras e recupere a nitidez dos rostos sem mudar os traços das pessoas. Se ela estiver em preto e branco, colorize com tons naturais e discretos, coerentes com a época [ex.: anos 70]. Mantenha o enquadramento original e não acrescente pessoas nem objetos.
```

```
[Anexe a foto do produto] Coloque este [produto] sobre [superfície, ex.: uma bancada de madeira clara] em um cenário de [ambiente, ex.: cozinha moderna com luz natural da manhã]. O produto precisa ficar idêntico ao original — formato, cor, rótulo e proporções. Acrescente uma sombra realista e deixe espaço livre à direita para texto. Formato vertical 4:5, estilo de foto publicitária.
```

```
[Anexe uma foto de corpo inteiro] Crie uma figura colecionável em escala 1/7 da pessoa desta foto, em estilo realista, sobre uma base redonda de acrílico transparente em cima de uma mesa de escritório. Ao lado, coloque a caixa da figura com a ilustração do personagem e o nome "[nome]" na embalagem. Ao fundo, a tela do computador mostra o modelo 3D da figura. Iluminação de estúdio e aparência de foto real.
```

```
[Anexe a foto] Redesenhe esta foto no estilo [aquarela / ilustração de livro infantil / desenho a lápis / animação 3D], mantendo a composição, as poses e as roupas. Cores [suaves/vibrantes] e nenhum texto na imagem.
```

```
Na imagem que você acabou de gerar, mude apenas [o detalhe, ex.: a cor do casaco para verde-oliva] e mantenha todo o resto exatamente igual: rosto, fundo, luz e enquadramento.
```

O último prompt é o que mais economiza tempo: em vez de pedir uma imagem nova a cada ajuste, corrija **um detalhe por vez** na mesma conversa. Duas observações: o número de imagens por dia varia conforme o plano, e as imagens criadas pelo Gemini recebem uma marca d'água digital invisível (SynthID) que identifica o conteúdo como gerado por IA. Evite enviar fotos de outras pessoas sem autorização. Para mais modelos (ensaio, fundo, roupa, cenário), veja a lista completa de [prompts para fotos no Gemini](/blog/prompts-para-fotos-no-gemini-modelos-prontos-para-editar-e-criar-a-partir-da-sua-foto).

---

## Prompts para Gems, Deep Research e Apps do Google

Estes prompts usam recursos que só o Gemini tem. Os que consultam Gmail, Drive ou Maps exigem que o app correspondente esteja conectado ao Gemini (em **Configurações → Apps**); os nomes dos menus e a disponibilidade podem variar por plano e país. Na versão para empresas, o Gemini já consegue até [puxar dados de ferramentas como Salesforce e HubSpot](/blog/gemini-no-workspace-agora-puxa-dados-de-salesforce-hubspot-e-asana-como-ativar-as-integracoes-mcp).

**Gem (seu assistente personalizado):**

```
Escreva as instruções de um Gem chamado [nome, ex.: Revisor de Propostas]. Ele deve: (1) agir como [papel, ex.: gerente comercial com 10 anos de experiência], (2) sempre pedir [informação, ex.: o valor e o prazo da proposta] antes de começar, (3) entregar a resposta no formato [formato, ex.: tabela com problema, risco e sugestão] e (4) nunca [restrição, ex.: inventar números que eu não forneci]. Escreva em segunda pessoa, pronto para eu colar no campo de instruções do Gem.
```

**Deep Research (pesquisa longa com fontes):**

```
[Ative o Deep Research antes de enviar] Pesquise [tema, ex.: o mercado de energia solar residencial no Brasil em 2026]. Quero: tamanho e crescimento do mercado, principais empresas, preço médio para o consumidor, regras e incentivos em vigor e 3 riscos para quem quer entrar no setor. Priorize fontes oficiais e imprensa especializada dos últimos 12 meses e cite a fonte de cada número.
```

**YouTube, Gmail, Drive e Maps:**

```
Resuma este vídeo do YouTube em 5 pontos principais, com o minuto aproximado de cada um, e liste as ferramentas, livros ou sites citados: [cole o link do vídeo]
```

```
Procure no meu Gmail os e-mails de [remetente ou empresa] dos últimos [30 dias] sobre [assunto] e monte uma lista com: data, o que foi pedido, se eu já respondi e qual é o próximo passo.
```

```
Use os arquivos [nome do documento] e [nome da planilha] do meu Google Drive para montar um resumo de uma página sobre [tema], com os números mais importantes em uma tabela e as dúvidas que os arquivos não respondem.
```

```
Monte um roteiro de [3] dias em [cidade] para [perfil, ex.: um casal que gosta de comida e museus], com no máximo [2] deslocamentos longos por dia. Para cada dia, agrupe atrações próximas, sugira um restaurante [faixa de preço] por refeição e use o Google Maps para indicar o tempo de deslocamento entre os pontos.
```

Se você organiza estudos ou projetos em cadernos de fontes, vale ver também [como funciona o Gemini Notebook](/blog/notebooklm-virou-gemini-notebook-como-funciona-o-novo-recurso-que-executa-codigo-dentro-das-suas-notas), que reúne documentos e responde só com base neles.

---

## Prompts para Estudo e Pesquisa

```
Explique o conceito de [tema] como se eu fosse um [estudante do ensino médio / profissional de outra área / completo iniciante]. Use uma analogia do cotidiano.
```

```
Crie um plano de estudos de [X semanas] para aprender [tema/habilidade] partindo do nível [iniciante/intermediário]. Inclua recursos gratuitos quando possível e checkpoints semanais para medir progresso.
```

```
Leia o texto acadêmico abaixo e me entregue: (1) os 5 pontos principais, (2) a metodologia utilizada, (3) as limitações reconhecidas pelos autores, (4) uma pergunta que este estudo deixa em aberto:

[Cole o texto aqui]
```

```
Quero entender [tema complexo]. Faça isso em 3 etapas: primeiro explique o básico em 3 frases, depois aprofunde para nível intermediário, e por fim traga uma aplicação prática real.
```

```
Aja como professor de [disciplina]. Crie 10 questões de múltipla escolha com 4 alternativas cada sobre o tema [tópico específico]. Indique a resposta correta e uma explicação breve para cada questão.
```

```
Preciso escrever um trabalho acadêmico sobre [tema]. Me ajude a estruturar um esboço com introdução, 4 seções de desenvolvimento e conclusão. Para cada seção, sugira 2 argumentos ou pontos a desenvolver.
```

```
Transforme o conteúdo abaixo em 15 flashcards de revisão, do mais básico ao mais difícil. Entregue em uma tabela com as colunas Pergunta, Resposta (até 25 palavras) e Nível (fácil/médio/difícil), pronta para eu copiar para o Google Sheets:

[Cole o resumo, capítulo ou anotações]
```

---

## Prompts para Marketing e Conteúdo

Se você cria conteúdo regularmente, o Gemini pode ser um parceiro de produção — desde que você forneça contexto suficiente sobre tom, público e objetivo. Para um banco ainda maior de modelos, confira também nossa [biblioteca de prompts](/prompts) com opções específicas para redes sociais, e-mail marketing e SEO.

```
Crie 5 títulos para um artigo de blog sobre [tema]. Os títulos devem ser otimizados para SEO, incluir o número de dicas ou um benefício claro, e ter no máximo 60 caracteres.
```

```
Escreva uma legenda para Instagram sobre [tema/produto/serviço] para um público de [descreva o público]. Tom: [descontraído/inspiracional/educativo]. Inclua 3 hashtags relevantes no final.
```

```
Aja como estrategista de conteúdo. Crie um calendário editorial para [mês/período] com [X] posts para [plataforma]. O nicho é [descreva o nicho] e o objetivo principal é [engajamento/geração de leads/branding].
```

```
Escreva uma sequência de 3 e-mails de nutrição para leads que baixaram [tipo de material, ex.: e-book sobre produtividade]. Cada e-mail deve ter: assunto, abertura personalizada, corpo de até 150 palavras e CTA diferente.
```

```
Analise o seguinte texto de anúncio e me diga o que está funcionando, o que pode ser melhorado e reescreva uma versão otimizada para conversão:

[Cole o anúncio aqui]
```

```
Crie uma descrição de produto para [nome do produto] voltada para [público-alvo]. Destaque [benefício principal], [benefício secundário] e inclua uma frase de urgência ou escassez no final.
```

```
Transforme o seguinte artigo de blog em um roteiro de vídeo de [duração, ex.: 3 minutos] para YouTube. Inclua indicações de corte, momentos para inserir b-roll e uma chamada para inscrição natural:

[Cole o artigo aqui]
```

```
Aja como especialista em SEO. Para a palavra-chave [palavra-chave principal], me entregue: (1) a intenção de busca mais provável, (2) 8 perguntas reais que o público faz sobre o tema, para usar como FAQ, (3) uma estrutura de H2 e H3 para um artigo completo e (4) uma meta description de até 155 caracteres com a palavra-chave no início.
```

---

## Prompts para Programação

![Código em tela de computador representando desenvolvimento de software](https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80)

```
Aja como desenvolvedor sênior de [linguagem/framework]. Revise o código abaixo identificando: bugs, problemas de performance, questões de segurança e pontos de melhoria na legibilidade. Mostre o código corrigido com comentários explicando cada mudança:

[Cole o código aqui]
```

```
Escreva uma função em [linguagem] que recebe [descreva os parâmetros] e retorna [descreva o resultado esperado]. Inclua tratamento de erros e um exemplo de uso nos comentários.
```

```
Explique o código abaixo linha por linha como se eu fosse um iniciante em programação. Depois, sugira como torná-lo mais eficiente:

[Cole o código aqui]
```

```
Preciso criar [descreva a funcionalidade] usando [tecnologia/linguagem]. Quais são as abordagens possíveis? Liste vantagens e desvantagens de cada uma antes de recomendar a melhor para o meu caso.
```

```
Crie testes unitários para a função abaixo. Cubra os cenários de sucesso, entradas inválidas e edge cases:

[Cole a função aqui]
```

```
Estou recebendo o seguinte erro ao executar meu código [linguagem]:

[Cole a mensagem de erro]

O código relevante é:

[Cole o trecho de código]

Explique a causa do erro e mostre como corrigi-lo.
```

```
Converta o código abaixo de [linguagem de origem] para [linguagem de destino] mantendo a lógica original. Adicione comentários explicando as diferenças de abordagem entre as duas linguagens:

[Cole o código aqui]
```

```
Escreva um script do Google Apps Script que [descreva a automação, ex.: toda segunda-feira às 8h envie um e-mail de lembrete para os contatos da coluna B da aba "Clientes" cujo status na coluna D seja "pendente"]. Depois do código, explique em passos curtos onde colar o script, como autorizá-lo e como criar o acionador de tempo.
```

Se for automatizar esses prompts pela API do Gemini, estime antes quanto vai pagar por mês na [calculadora de custos de API](/calculadora), que compara o preço por token do Gemini, do ChatGPT e do Claude. Para se aprofundar em como estruturar pedidos técnicos para IAs de forma eficiente, o nosso [guia de engenharia de prompt](/blog/guia-prompts-chatgpt-como-criar-prompts-perfeitos-para-qualquer-tarefa) cobre os princípios que funcionam em qualquer modelo.

---

## Prompts Criativos e Multimodais (Imagem/Vídeo)

O Gemini pode analisar imagens e vídeos que você compartilha diretamente na conversa — o que abre possibilidades interessantes além do texto puro.

```
[Compartilhe uma imagem] Descreva esta imagem em detalhes para que eu possa usá-la como referência visual em um projeto de design. Inclua cores predominantes, composição, estilo e atmosfera geral.
```

```
[Compartilhe uma foto de produto] Escreva 3 versões de descrição para esta imagem de produto: uma para e-commerce (foco em especificações), uma para Instagram (foco em estilo de vida) e uma para um catálogo impresso (mais formal).
```

```
Escreva um conto de ficção científica de [X palavras] com as seguintes premissas: cenário: [descreva], protagonista: [descreva brevemente], conflito central: [descreva]. O tom deve ser [sombrio/otimista/filosófico].
```

```
Aja como diretor criativo. Crie um concept para uma campanha de [produto/marca] voltada para o público [descreva]. Inclua: tema central, paleta de cores sugerida, referências visuais, slogan e ideia para 3 peças diferentes.
```

```
Preciso de ideias para [tipo de conteúdo criativo, ex.: série de posts temáticos, roteiro de podcast, nome de projeto]. Me dê 10 opções variadas, do mais convencional ao mais ousado, com uma frase explicando cada uma.
```

```
Escreva os primeiros 3 capítulos de um roteiro para um mini-documentário sobre [tema]. Inclua indicações de entrevistados ideais, imagens de arquivo sugeridas e narração em off.
```

```
[Compartilhe uma foto do quadro branco ou das anotações à mão] Transcreva o conteúdo desta imagem e organize em um resumo de reunião com três partes: decisões tomadas, tarefas (com responsável, se aparecer) e dúvidas em aberto. Marque com [?] qualquer trecho que você não conseguiu ler com certeza.
```

---

## Como Usar Esses Prompts no Gemini

O processo é simples:

1. **Acesse** [gemini.google.com](https://gemini.google.com) no navegador ou pelo app no celular. Se tiver uma conta Google, já está pronto para usar a versão gratuita.
2. **Escolha o prompt** que melhor se encaixa no que você precisa fazer.
3. **Substitua as variáveis** entre [colchetes] com as informações do seu caso específico. Quanto mais contexto você fornecer, melhor o resultado.
4. **Cole e envie.** Se a resposta não atender ao que esperava, peça ajustes na sequência: "Reescreva de forma mais curta", "Adote um tom mais formal" ou "Adicione exemplos práticos".
5. **Itere.** O Gemini mantém o contexto da conversa, então você pode refinar o resultado em várias rodadas sem precisar repetir o contexto.

Para produção de conteúdo em escala, experimente também o nosso [gerador de conteúdo com IA](/gerador) diretamente no site.

---

## Perguntas Frequentes

### Quais são os melhores prompts para o Gemini?

Os que seguem a estrutura papel + contexto + tarefa + formato e aproveitam o que o Gemini tem de próprio: os de Gmail, Docs e Sheets para quem usa o Google no trabalho, os de edição de fotos (retrato profissional, restauração de foto antiga, produto com fundo novo) e os de Deep Research para pesquisas com fontes. Todos estão nesta lista, separados por categoria e prontos para copiar.

### Como fazer um prompt para o Gemini?

Diga quem ele deve ser, dê o contexto, peça a tarefa com um verbo claro e defina o formato da resposta. Exemplo: "Você é professor de matemática. Explique juros compostos para um aluno do 9º ano, com um exemplo de poupança, em até 5 parágrafos curtos." Se a resposta vier genérica, acrescente detalhes na mesma conversa em vez de começar do zero.

### Qual o melhor prompt para editar fotos no Gemini?

Anexe a foto e diga, nesta ordem, o que deve continuar igual ("mantenha meu rosto e meus traços"), o que deve mudar (roupa, fundo, luz), o estilo e o formato da imagem. O prompt de retrato profissional desta lista é um bom ponto de partida. Para ajustes, peça uma mudança por vez na mesma conversa.

### Os prompts do ChatGPT funcionam no Gemini?

Em grande parte, sim. Os princípios de engenharia de prompt são os mesmos: seja específico, forneça contexto, defina o formato de saída. Prompts estruturados para o ChatGPT geralmente funcionam bem no Gemini com pequenas adaptações. A principal diferença é que o Gemini responde melhor a instruções que exploram suas capacidades multimodais e integração com Google. Confira também a nossa [lista de prompts para ChatGPT](/blog/prompts-prontos-para-chatgpt) — são mais de 100 modelos, e a maioria funciona nos dois.

### O Gemini é gratuito?

Sim. A versão gratuita, em [gemini.google.com](https://gemini.google.com) e no app para celular, já roda todos os prompts desta lista, com limites diários nos modelos mais avançados, na criação de imagens e no Deep Research. Os planos pagos do Google (Google AI Plus, Pro e Ultra) ampliam esses limites e levam o Gemini para dentro do Gmail, do Docs e de outros apps do Workspace. Como os planos mudam com frequência, o [comparador de IAs](/comparador) mostra os preços atualizados lado a lado com os do ChatGPT e do Claude.

### Qual a diferença entre o Gemini e o ChatGPT na prática?

O Gemini se destaca na integração com o ecossistema Google, em tarefas que envolvem busca web em tempo real e no processamento de contextos muito longos. O ChatGPT tem um ecossistema de plugins e uma base de usuários mais consolidada. Para tarefas cotidianas, os dois entregam resultados comparáveis — a escolha geralmente depende de quais ferramentas você já usa. Veja a comparação completa em [ChatGPT vs Gemini vs Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026).

### Como fazer o Gemini dar respostas melhores?

Quatro práticas que funcionam consistentemente: (1) defina um papel para o modelo no início do prompt ("Aja como..."), (2) especifique o formato de saída que você quer (lista, tabela, parágrafos, código), (3) forneça exemplos do que você considera uma boa resposta, e (4) quebre tarefas complexas em etapas menores. Para dominar essas técnicas, o [guia de engenharia de prompt](/blog/guia-prompts-chatgpt-como-criar-prompts-perfeitos-para-qualquer-tarefa) explica cada uma com exemplos práticos.

---

## Fontes e Referências

- [Gemini — Google AI](https://gemini.google.com)
- [Google AI Blog — Updates on Gemini](https://blog.google/technology/google-deepmind/)
- [Google AI for Developers — Prompting Guide](https://ai.google.dev/gemini-api/docs/prompting-intro)
