---
title: "Prompts para Professores: Plano de Aula, Atividade e Feedback com IA"
seoTitle: "Prompts para Professores: Plano de Aula com IA"
description: "Prompts para professores usarem IA no plano de aula, em atividades e no feedback a alunos, já considerando as novas regras do MEC para correção."
category: tutoriais
tags:
  - Prompts
  - Educação
  - ChatGPT
author: Redação Turbina IA
isFeatured: false
date: "2026-12-03"
coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
---

Mais da metade dos professores brasileiros — 56% — já usa alguma ferramenta de inteligência artificial no trabalho, contra uma média de 36% nos países da OCDE, segundo o levantamento Talis 2024, feito pelo Inep com as secretarias estaduais de educação entre junho e julho daquele ano. Dentro desse grupo, [77% recorre à IA especificamente para gerar planos de aula ou atividades](https://canaltech.com.br/inteligencia-artificial/professores-no-brasil-usam-mais-ia-que-media-de-outros-paises-veja-aplicacoes/) — o uso mais comum de todos, acima até de correção de texto ou comunicação com as famílias.

> **Resposta Rápida (TL;DR):** ChatGPT, Gemini e Claude já ajudam professores a economizar tempo no plano de aula, na criação de atividades diferenciadas e na redação de feedback para os alunos. O que mudou em 2026 é que o Conselho Nacional de Educação passou a vetar que a IA decida sozinha a nota de uma redação ou prova — ela pode sugerir, o professor é que corrige. Os prompts abaixo foram escritos considerando essa regra: peça rascunho e sugestão, nunca peça "a nota final".

## O que já não dá para pedir à IA (e por que isso mudou em 2026)

Antes dos prompts, uma regra que muda o que vale colar num chat de IA. Em setembro de 2026 o Conselho Nacional de Educação aprovou um parecer sobre uso de inteligência artificial na educação, homologado pelo MEC em novembro — e uma das restrições mais comentadas é justamente sobre correção: [o texto limita o uso de IA para corrigir redações e provas de forma autônoma](https://tecnoblog.net/noticias/cne-proibe-ia-para-corrigir-redacoes-nas-escolas-veja-o-que-muda/), porque a decisão que afeta a vida acadêmica do estudante — a nota — não pode sair de uma ferramenta sem um professor revisando. [A Canaltech descreve a mesma restrição](https://canaltech.com.br/inteligencia-artificial/o-que-muda-com-nova-regra-do-governo-que-proibe-ia-de-corrigir-redacoes-e-provas/): escolas e universidades têm até 12 meses para adaptar suas políticas internas, mas a proibição de delegar a correção à IA já vale.

O mesmo parecer trata de alunos pequenos: para a educação infantil e os cinco primeiros anos do fundamental, [não é permitido o acesso direto, autônomo ou sem supervisão a ferramentas de IA generativa](https://www.dgabc.com.br/Noticia/4344526/conselho-nacional-de-educacao-proibe-uso-autonomo-de-ia-por-alunos-ate-o-5-ano), com o texto citando a recomendação da Unesco de reservar o uso autônomo para alunos a partir dos 13 anos. Na prática, os prompts de correção e feedback deste guia são para o professor usar sozinho, revisando o que a IA sugere antes de passar qualquer coisa ao aluno — nunca uma ferramenta que o estudante abra para "corrigir a prova".

Vale um alerta extra: especialistas ouvidos pela [CNN Brasil](https://www.cnnbrasil.com.br/educacao/ia-nas-escolas-a-tecnologia-pode-aumentar-as-desigualdades/) apontam que a mesma ferramenta de IA produz experiências bem diferentes dependendo da escola — o que separa uma rede da outra não é só o acesso à ferramenta, é ter professor treinado, infraestrutura de internet e um protocolo claro de proteção de dados por trás. Os prompts abaixo ajudam na tarefa pontual; não substituem a formação que a própria rede de ensino precisa oferecer.


![Imagem ilustrativa sobre Prompts para Professores: Plano de Aula, Atividade e Feedback com IA](https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80)

## Prompts para plano de aula alinhado à BNCC

Um plano de aula de verdade tem objetivo, habilidade (com o código da BNCC), metodologia e avaliação — não só "um resumo do assunto". É esse esqueleto que vale pedir à IA preencher, com você revisando antes de levar para a sala.

```
Aja como um professor experiente de [componente curricular, ex.: Ciências] do [ano/série].
Crie um plano de aula de [duração, ex.: 50 minutos] sobre o tema "[tema da aula]",
alinhado à habilidade [código BNCC, se souber, ex.: EF06CI01] ou ao objetivo de
aprendizagem "[o que o aluno deve aprender]".

Estruture em:
1. Objetivo de aprendizagem (1 frase)
2. Habilidade da BNCC trabalhada
3. Introdução/motivação (até 5 minutos)
4. Desenvolvimento (atividade principal, com passo a passo)
5. Fechamento e verificação de aprendizagem
6. Recursos necessários

Turma com [número] alunos, [observação da turma, ex.: "ritmo heterogêneo,
3 alunos com adaptação curricular"]. Não invente o código da habilidade se
não tiver certeza — avise que preciso confirmar na BNCC.
```

Peça sempre para a IA avisar quando não tiver certeza do código da habilidade: modelos erram número de código com frequência, e é o professor quem responde pela aula perante a coordenação.

```
Transforme este plano de aula em uma sequência de 3 aulas (uma por semana),
mantendo a mesma habilidade da BNCC mas aumentando a complexidade a cada aula.
Aula 1: introdução e conceito. Aula 2: prática guiada. Aula 3: aplicação
e avaliação formativa.

[cole o plano de aula gerado acima]
```

## Prompts para atividades diferenciadas

Turma heterogênea pede versões diferentes do mesmo exercício — não um exercício só mais fácil ou mais difícil, mas o mesmo objetivo em formatos distintos.

```
Com base neste conteúdo: "[cole o resumo do conteúdo ou o tema]", crie três
versões do mesmo exercício sobre [habilidade/objetivo]:

1. Versão de apoio: para alunos que ainda não consolidaram o pré-requisito,
   com mais estrutura e exemplos resolvidos.
2. Versão padrão: para a turma em geral.
3. Versão de aprofundamento: para quem já domina o básico, com um desafio
   que exige aplicar o conceito em situação nova.

Mantenha o mesmo objetivo de aprendizagem nas três versões — a diferença é
o nível de apoio, não o assunto.
```

```
Crie uma atividade prática e de baixo custo sobre "[tema]" para ser feita em
sala sem internet e sem impressora, usando apenas o que a maioria das escolas
públicas já tem (quadro, papel, lápis). Inclua o tempo estimado e uma forma
simples de verificar se o aluno entendeu.
```


![Imagem ilustrativa sobre Prompts para Professores: Plano de Aula, Atividade e Feedback com IA](https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80)

## Prompts para montar uma prova ou lista de exercícios

Aqui vale o mesmo cuidado do início: a IA ajuda a montar a prova, não a aplicar a nota. Use os [prompts](/prompts) abaixo para gerar o instrumento, depois revise cada questão como revisaria a de um colega.

```
Crie uma prova de [componente curricular] para o [ano/série] sobre
"[conteúdo(s)]", com [número] questões, sendo:
- [X] de múltipla escolha (4 alternativas, 1 correta, sem "todas as
  anteriores")
- [Y] discursivas, pedindo justificativa
- [Z] de interpretação (texto, gráfico ou imagem, que você vai descrever)

Para cada questão, indique a habilidade da BNCC avaliada e o nível de
dificuldade (fácil, médio, difícil). No final, monte um gabarito comentado
explicando por que a alternativa correta é correta e por que as outras
erram.
```

```
Crie uma rubrica de correção para esta questão discursiva: "[cole a
questão]". A rubrica deve ter 4 níveis de desempenho (insuficiente,
básico, adequado, avançado) com uma frase descrevendo o que o aluno
precisa demonstrar em cada nível. Isso é para eu usar como critério ao
corrigir manualmente, não para a IA atribuir nota.
```

## Prompts para feedback e sugestões de correção (não a nota final)

Esta é a fronteira que o parecer do CNE desenhou: pedir à IA uma sugestão de feedback que você edita e assina é diferente de deixar a IA decidir a nota. Os prompts abaixo foram desenhados para o primeiro caso.

```
Aqui está a resposta de um aluno para a questão "[cole a questão]":

"[cole a resposta do aluno, SEM nome, SEM número de matrícula e SEM
qualquer outro dado que identifique a criança ou adolescente]"

Com base nesta rubrica: "[cole a rubrica]", escreva um rascunho de
feedback que: (1) aponte o que a resposta acertou, (2) aponte com
precisão onde o raciocínio falhou ou ficou incompleto, (3) sugira uma
pergunta para o aluno pensar sozinho, em vez de dar a resposta certa
pronta. Não atribua nota nem conceito — isso eu decido depois de ler.
```

```
Revise a redação abaixo como um professor de redação revisaria: aponte
problemas de coesão, repetição de palavras, parágrafos sem tese e
desvios do tema proposto. Não reescreva o texto inteiro — aponte trecho
por trecho o que precisa de ajuste e por quê.

Tema da redação: "[tema]"

Texto do aluno (sem identificação): "[cole o texto]"
```

Repare no aviso dentro dos próprios prompts: nenhuma informação que identifique o aluno — nome completo, número de matrícula, CPF do responsável — deve ser colada em um chat de IA. Isso vale tanto pela [LGPD quanto pelo próprio parecer do CNE, que exige que a escola informe as famílias quando ferramentas assim entram em uso](https://www.dgabc.com.br/Noticia/4344526/conselho-nacional-de-educacao-proibe-uso-autonomo-de-ia-por-alunos-ate-o-5-ano).

## Prompts para comunicação com as famílias

```
Escreva um comunicado para os responsáveis sobre [assunto: ex. "mudança
no calendário de provas" / "comportamento recorrente de um aluno" /
"resultado da turma em uma avaliação"], em tom profissional e direto,
sem jargão pedagógico. Inclua: o fato, o que a escola já fez a respeito
e o que se espera da família. Máximo de 150 palavras.
```

```
Transforme estas anotações de uma reunião de pais em uma ata organizada
por tópicos, com data, presentes, assuntos tratados e combinados:

"[cole as anotações soltas]"
```

## Qual IA usar: ChatGPT, Gemini ou Claude

Para a maioria dessas tarefas, o plano gratuito de qualquer um dos três resolve — a diferença aparece no volume de uso e no que a escola já disponibiliza. Quem usa o Google Workspace for Education costuma já ter acesso ao Gemini integrado ao Docs; quem prefere colar PDFs longos (um livro didático inteiro, uma apostila) tende a sentir menos travas no Claude, pela janela de contexto maior. Para comparar o que cada plano gratuito realmente inclui hoje, vale conferir [este ranking de IAs gratuitas](/blog/melhores-ias-gratuitas-2026) e a tabela comparativa no [/comparador](/comparador) antes de assinar qualquer plano pago — a maioria dos usos deste guia nem exige isso. Quem usa esses prompts também para preparar simulado ou revisão com os próprios alunos pode olhar a lista de [prompts para estudos e concursos](/blog/prompts-para-estudos-e-concursos), que segue a mesma lógica de variáveis em colchetes.

Se a ideia é usar esses prompts com mais frequência, vale guardar os modelos prontos na [biblioteca de prompts do site](/prompts) e revisitar o [glossário de termos de IA](/glossario) sempre que aparecer uma palavra nova (como "alucinação" ou "janela de contexto") numa reunião pedagógica.

## Perguntas Frequentes

### Posso deixar a IA corrigir as provas da minha turma?

Não de forma autônoma. O parecer do Conselho Nacional de Educação homologado pelo MEC em novembro de 2026 restringe justamente esse uso: a IA pode sugerir pontos fortes, erros e uma rubrica, mas a decisão da nota continua sendo do professor, que revisa o que a ferramenta sugeriu antes de lançar qualquer resultado.

### É seguro colar a resposta de um aluno em um chat de IA?

Só sem identificação. Remova nome, número de matrícula e qualquer outro dado que identifique a criança ou adolescente antes de colar o texto — tanto pela LGPD quanto pela diretriz do CNE, que pede que a escola informe as famílias sobre o uso dessas ferramentas.

### Esses prompts funcionam em qualquer IA?

Sim, com pequenos ajustes. ChatGPT, Gemini e Claude entendem a mesma estrutura de prompt (contexto, tarefa, formato de saída); a diferença prática é o limite de uso do plano gratuito e o tamanho do material que você consegue colar de uma vez, maior nos modelos com janela de contexto estendida.

## Fontes e Referências

- [Professores no Brasil usam mais IA que média de outros países, veja aplicações (Canaltech)](https://canaltech.com.br/inteligencia-artificial/professores-no-brasil-usam-mais-ia-que-media-de-outros-paises-veja-aplicacoes/)
- [Professores no Brasil usam mais IA que média dos países da OCDE (Agência Brasil)](https://agenciabrasil.ebc.com.br/educacao/noticia/2025-10/professores-no-brasil-usam-mais-ia-que-media-dos-paises-da-ocde/)
- [Governo pode proibir uso de IA para corrigir redações nas escolas; entenda as regras (Tecnoblog)](https://tecnoblog.net/noticias/cne-proibe-ia-para-corrigir-redacoes-nas-escolas-veja-o-que-muda/)
- [O que muda com nova regra do governo que proíbe IA de corrigir redações e provas (Canaltech)](https://canaltech.com.br/inteligencia-artificial/o-que-muda-com-nova-regra-do-governo-que-proibe-ia-de-corrigir-redacoes-e-provas/)
- [Conselho Nacional de Educação proíbe uso autônomo de IA por alunos até o 5º ano (DGABC)](https://www.dgabc.com.br/Noticia/4344526/conselho-nacional-de-educacao-proibe-uso-autonomo-de-ia-por-alunos-ate-o-5-ano)
- [IA nas escolas: a tecnologia pode aumentar as desigualdades? (CNN Brasil)](https://www.cnnbrasil.com.br/educacao/ia-nas-escolas-a-tecnologia-pode-aumentar-as-desigualdades/)