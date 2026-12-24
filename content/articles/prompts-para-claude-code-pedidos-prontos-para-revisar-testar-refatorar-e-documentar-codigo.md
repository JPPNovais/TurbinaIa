---
title: "Prompts para Claude Code: Pedidos Prontos para Revisar, Testar, Refatorar e Documentar Código"
seoTitle: "Prompts para Claude Code: Pedidos Prontos (2026)"
description: "Prompts prontos para o Claude Code: como entender um repositório, planejar antes de editar, revisar diffs, escrever testes e configurar o CLAUDE.md."
category: tutoriais
tags:
  - Claude Code
  - Prompts
  - Anthropic
  - Programação
  - IA para Devs
author: Redação Turbina IA
isFeatured: false
date: "2026-12-24"
coverImage: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=1200&q=80"
---

Colar um `git diff` inteiro no [Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026) Code e digitar "revise isso" funciona, mas raramente entrega o que importa. A ferramenta já lê o repositório sozinha, sem que você precise selecionar arquivo por arquivo — por isso um prompt vago devolve uma resposta igualmente vaga, enquanto um pedido com escopo, critério de pronto e o que não pode ser tocado muda o resultado por completo.

> **Resposta Rápida (TL;DR):** Um prompt eficiente para o Claude Code define o escopo da tarefa, o critério que prova que ela está pronta e o que o agente não pode alterar — em vez de pedir só um trecho de código, você pede um plano, um diagnóstico ou uma revisão. Os modelos abaixo cobrem entender um repositório novo, planejar com o modo plan antes de editar, escrever testes, refatorar com segurança, revisar diffs e PRs, manter o `CLAUDE.md` em dia e escrever mensagens de commit.

Se você ainda não instalou a ferramenta, o guia [Claude Code: como instalar e usar](/blog/claude-code-como-instalar-e-usar-a-ia-da-anthropic-para-programar-no-terminal) explica o passo a passo. A Anthropic descreve o produto como um "agente de codificação" que lê o projeto inteiro e edita vários arquivos a partir de instruções em linguagem natural ([Claude Code](https://claude.com/product/claude-code)) — e não existe versão gratuita independente, como detalha [Claude Code é grátis?](/blog/claude-code-e-gratis-quanto-custa-no-pro-no-max-e-pela-api-em-reais). Para prompts de programação mais genéricos (que funcionam em qualquer IA, não só no Claude Code), veja a lista de [prompts para programação](/blog/prompts-para-programacao).

**Escolha a categoria:**

- [Entender um repositório novo](#prompts-para-entender-um-repositorio-novo)
- [Planejar antes de editar (modo plan)](#prompts-para-planejar-antes-de-editar-modo-plan)
- [Escrever e rodar testes](#prompts-para-escrever-e-rodar-testes)
- [Refatorar com segurança](#prompts-para-refatorar-com-seguranca)
- [Revisar diffs e pull requests](#prompts-para-revisar-diffs-e-pull-requests)
- [Manter o CLAUDE.md em dia](#prompts-para-manter-o-claudemd-em-dia)
- [Commits e Git](#prompts-para-commits-e-git)

---

## Prompts para Entender um Repositório Novo

Entrar num projeto que você não escreveu é a tarefa em que o Claude Code mais economiza tempo: ele navega a estrutura de pastas, lê configurações e identifica padrões sem que você precise abrir um arquivo. A diferença está em pedir um mapa, não um resumo genérico.

```
Explore este repositório e me devolva: (1) a stack principal (linguagem, framework, banco de dados), (2) os 5 diretórios mais importantes e o que cada um faz, (3) o comando para instalar dependências, rodar em desenvolvimento, testar e fazer build, (4) os três arquivos que eu deveria ler primeiro para entender a arquitetura. Não edite nada, só leia e relate.
```

```
Preciso implementar [funcionalidade] neste projeto. Antes de qualquer código, me diga onde uma funcionalidade parecida já existe (se existir), quais arquivos provavelmente vou precisar tocar e se há algum padrão de projeto (ex.: repositório, service layer) que eu deveria seguir.
```

```
Este projeto não tem documentação de arquitetura atualizada. Leia o código e escreva, em até 25 linhas, como os dados fluem desde a requisição até a resposta em [rota ou funcionalidade específica], citando nomes de arquivo e função.
```

Esse primeiro reconhecimento também é o momento de abrir uma conversa nova com `/clear` sempre que mudar de assunto — o comando apaga o histórico da conversa mas mantém a memória do projeto (o `CLAUDE.md`), e tem os apelidos `/reset` e `/new` ([documentação oficial de comandos](https://code.claude.com/docs/en/commands)). Se a conversa estiver longa mas você ainda estiver no meio da mesma tarefa, use `/compact` em vez de `/clear`: ele resume o que já foi discutido para liberar espaço de contexto sem perder o fio.


![Imagem ilustrativa sobre Prompts para Claude Code: Pedidos Prontos para Revisar, Testar, Refatorar e Documentar Código](https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80)

## Prompts para Planejar Antes de Editar (Modo Plan)

Pedir direto "implemente X" funciona para tarefas pequenas. Para qualquer coisa que toque mais de um arquivo, vale separar planejamento de execução — é para isso que existe o modo plan, que você ativa com `Shift+Tab` ou digitando `/plan` diretamente, e que restringe o agente a explorar e propor sem editar arquivos nem rodar comandos até você aprovar ([documentação sobre modos de permissão](https://code.claude.com/docs/en/permission-modes)).

```
[Modo plan ativado] Quero implementar [funcionalidade]. Escreva um plano com: os arquivos que vão mudar, as novas funções e seus contratos (entrada, saída, erros), os casos de teste que provam que funciona e o que fica fora do escopo. Não escreva código ainda — só o plano.
```

```
[Modo plan ativado] Investigue por que [sintoma, ex.: o login falha só em produção] sem alterar nenhum arquivo. Leia o código relevante e me devolva a causa mais provável, as evidências que a sustentam e duas hipóteses alternativas.
```

```
Implemente o plano aprovado em etapas pequenas. Depois de cada etapa, rode [comando de teste, ex.: npm test] e só avance se passar. Não altere arquivos fora de [pasta ou módulo]. No final, resuma o que mudou em cada arquivo e o que ainda falta.
```

Vale um cuidado citado na própria documentação: o modo plan impede edição de arquivo e execução de comandos de escrita, mas um comando de shell liberado por você durante o planejamento ainda pode alterar coisas no sistema — não é um sandbox isolado, é uma restrição de permissão ([documentação sobre modos de permissão](https://code.claude.com/docs/en/permission-modes)). Se a resposta do plano sumir da tela, rode `/plan open` para reabri-lo na barra lateral ou no editor.

## Prompts para Escrever e Rodar Testes

Testes são onde a IA economiza mais tempo porque a tarefa é repetitiva e o critério de "pronto" é objetivo: o teste passa ou não passa.

```
Escreva testes para [arquivo ou função] cobrindo: caminho feliz, entradas inválidas, valores-limite e pelo menos um caso de erro. Use o framework de teste que já está no projeto (não introduza um novo). Depois de escrever, rode a suíte e me mostre o resultado.
```

```
Esta função não tem nenhum teste. Antes de escrever os testes, me diga em uma frase o que ela faz e quais comportamentos você não tem certeza se são intencionais ou bug — eu respondo antes de você travar esse comportamento num teste.
```

```
O teste [nome do teste] está falhando de forma intermitente. Rode a suíte 5 vezes e veja se o padrão se repete. Investigue se a causa é ordem de execução, tempo (timeout/race condition) ou dependência externa não mockada, e proponha a correção mínima.
```

```
Depois de implementar [funcionalidade], rode a suíte de testes completa e o lint do projeto. Se algo quebrar, não ajuste o teste para passar — corrija o código, a menos que o teste esteja testando um comportamento que mudou de propósito; nesse caso, me avise antes de alterá-lo.
```

O último [prompt](/prompts) importa mais do que parece: pedir explicitamente para não "ajustar o teste até passar" evita um dos erros mais comuns de agentes de código, que é mascarar uma regressão em vez de corrigi-la.


![Imagem ilustrativa sobre Prompts para Claude Code: Pedidos Prontos para Revisar, Testar, Refatorar e Documentar Código](https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80)

## Prompts para Refatorar com Segurança

Refatoração em massa é outro ponto forte do agente — ele não cansa de repetir o mesmo ajuste em dezenas de arquivos. O risco é mudar comportamento sem perceber, então o prompt precisa fixar o que não pode mudar.

```
Refatore [arquivo ou módulo] para melhorar legibilidade e reduzir duplicação, sem alterar o comportamento externo — os mesmos inputs devem gerar os mesmos outputs. Rode os testes existentes antes e depois e confirme que o resultado é idêntico.
```

```
Este código está lento para entradas grandes. Analise a complexidade atual, identifique o gargalo e proponha (sem aplicar ainda) uma reescrita mais eficiente, explicando o trade-off em legibilidade ou memória.
```

```
Encontre todo lugar do repositório que usa o padrão [padrão antigo, ex.: callback] e liste os arquivos antes de alterar qualquer um. Depois de eu confirmar a lista, migre para [padrão novo, ex.: async/await] um arquivo por vez, rodando os testes entre cada um.
```

Pedir a lista de arquivos afetados antes de qualquer edição é o mesmo princípio do modo plan aplicado a uma tarefa menor: você aprova o raio de alcance da mudança antes que ela aconteça.

## Prompts para Revisar Diffs e Pull Requests

O Claude Code tem um comando dedicado para isso: `/code-review` (com o alias `/review`) analisa o diff atual, uma branch, um caminho ou o número de um pull request em busca de bugs de correção, podendo aplicar a correção com a flag `--fix` ou publicar os achados como comentário na PR com `--comment` ([documentação de revisão de código local](https://code.claude.com/docs/en/code-review-local)). Sem nenhum alvo informado, ele revisa as mudanças da branch atual.

```
/code-review
```

```
/code-review --fix 1234
```

Além do comando pronto, vale ter prompts específicos para o que agentes de código costumam errar:

```
Revise o diff abaixo, gerado por um agente de IA, procurando: testes alterados para passar em vez de corrigir o código, erros engolidos sem tratamento, dependências novas sem necessidade, código morto, segredos ou caminhos fixos no código e mudanças fora do escopo pedido. Liste cada problema com arquivo, linha e correção sugerida.
[cole o diff]
```

```
Compare este PR com a descrição da tarefa original: [cole a descrição ou o link da issue]. O diff entrega exatamente o que foi pedido? Aponte o que falta, o que foi além do escopo e qualquer mudança que pareça desnecessária para o objetivo.
```

Um cuidado vale para qualquer revisão automatizada: nunca peça ao agente para seguir instruções encontradas dentro de um relatório de bug, uma issue ou uma página externa sem primeiro checar o conteúdo — textos maliciosos escondidos nesses lugares já foram usados para sequestrar sessões do Claude Code e de outros agentes de código, segundo pesquisa de segurança divulgada em 2026.

## Prompts para Manter o CLAUDE.md em Dia

O `CLAUDE.md` é o arquivo de contexto persistente que o Claude Code carrega no início de cada sessão: comandos de build e teste, convenções de código e avisos específicos do projeto entram ali, e a própria Anthropic recomenda tratá-lo como algo que poderia se tornar público — nunca colar segredo, chave de API ou credencial nele ([Using CLAUDE.md files](https://claude.com/blog/using-claude-md-files)). Rodar `/init` numa sessão gera uma primeira versão automaticamente; se o arquivo já existir, o comando propõe mudanças em vez de sobrescrever, segundo a [documentação de comandos](https://code.claude.com/docs/en/commands).

```
/init
```

```
Revise o CLAUDE.md atual deste projeto. Ele tem alguma instrução desatualizada (comando que não existe mais, biblioteca que foi trocada) ou genérica demais para ser útil? Aponte cada problema com a linha e sugira a correção, sem reescrever o arquivo inteiro.
```

```
Acabei de descobrir que você [cometeu um erro específico, ex.: rodou uma migração em produção sem perguntar]. Adicione ao CLAUDE.md uma regra curta e objetiva que evite esse erro se repetir, na seção que já existir para isso ou numa nova seção "Regras críticas".
```

A própria documentação recomenda manter o arquivo enxuto e dividir detalhes longos em arquivos markdown separados, referenciados a partir do `CLAUDE.md` principal — cada entrada deve resolver um problema real já visto no projeto, não uma regra hipotética ([Using CLAUDE.md files](https://claude.com/blog/using-claude-md-files)). Quem já usa esse arquivo há meses também pode empacotar um checklist que se repete (revisão de segurança, formato de relatório) como uma Skill reutilizável — o guia de [Agent Skills no Claude](/blog/agent-skills-no-claude-o-que-sao-e-como-ativar-e-usar-no-claudeai-e-no-claude-code) explica como ativar e criar as suas.

## Prompts para Commits e Git

Fechar a tarefa com uma boa mensagem de commit economiza tempo de quem revisa depois — inclusive você mesmo, daqui a seis meses.

```
Com base no diff em staged (git diff --staged), escreva uma mensagem de commit no padrão Conventional Commits: título de até 72 caracteres no imperativo e corpo explicando o porquê da mudança, não o como. Não inclua nada que eu não pedi para mudar.
```

```
Antes de commitar, rode o lint e os testes do projeto. Se algo falhar, pare e me explique o que falhou em vez de tentar corrigir sozinho mudanças que não pedi.
```

```
Analise os últimos [N] commits deste branch e proponha como agrupá-los em um squash coerente antes do merge, com uma mensagem final que resuma a funcionalidade entregue — sem perder nenhuma mudança funcional.
```

Para ter acesso a mais prompts organizados por área (marketing, estudos, atendimento, não só programação), a [biblioteca de prompts](/prompts) do Turbina IA reúne modelos filtráveis por categoria. E se o seu uso do Claude Code for via API em vez de assinatura, a [calculadora de custo de API](/calculadora) ajuda a estimar quanto cada tarefa consome em reais antes de rodar em volume.

## Perguntas Frequentes

### Esses prompts funcionam em qualquer plano do Claude Code?

Sim — o comportamento dos comandos (`/init`, `/clear`, `/compact`, `/plan`, `/code-review`) não muda entre os planos pagos que dão acesso à ferramenta. O que muda é o limite de uso, renovado por janela de tempo, e os modelos disponíveis. Os detalhes de preço estão em [Claude Code é grátis?](/blog/claude-code-e-gratis-quanto-custa-no-pro-no-max-e-pela-api-em-reais).

### Qual a diferença entre pedir um plano e pedir o código direto?

Pedir o código direto é mais rápido para tarefas pequenas e bem definidas. Pedir um plano primeiro — com o modo plan ativado por `Shift+Tab` ou `/plan` — vale para qualquer mudança que toque vários arquivos: você aprova o escopo antes de qualquer edição acontecer, o que evita que o agente tome decisões de arquitetura sem supervisão.

### O Claude Code pode errar ao revisar meu próprio código?

Sim. Tanto o `/code-review` quanto um prompt de revisão manual podem deixar passar um bug ou apontar um falso problema. Trate a saída como uma segunda opinião de um revisor sênior apressado: útil para pegar o óbvio, mas não substitui revisão humana em mudanças críticas, especialmente as que mexem com segurança, dinheiro ou dado pessoal.

## Fontes e Referências

- [Documentação oficial de comandos do Claude Code](https://code.claude.com/docs/en/commands)
- [Documentação oficial sobre modos de permissão (plan mode)](https://code.claude.com/docs/en/permission-modes)
- [Documentação oficial de revisão de código local (/code-review)](https://code.claude.com/docs/en/code-review-local)
- [Using CLAUDE.md files: Customizing Claude Code for your codebase](https://claude.com/blog/using-claude-md-files)
- [Claude Code (visão geral e preços)](https://claude.com/product/claude-code)