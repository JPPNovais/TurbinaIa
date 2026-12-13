---
title: "Agent Skills no Claude: o que são e como ativar e usar no claude.ai e no Claude Code"
seoTitle: "Agent Skills no Claude: como ativar e usar"
description: "Guia prático dos Agent Skills da Anthropic: como ativar no claude.ai, usar no Claude Code e os riscos de instalar uma skill de terceiros."
category: tutoriais
tags:
  - Claude
  - Agent Skills
  - Anthropic
  - Claude Code
author: Redação Turbina IA
isFeatured: false
date: "2026-12-13"
coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
---

Quase 280 milhões de skills já foram instaladas no Claude, e mais de 1 milhão foram publicadas por desenvolvedores e empresas, segundo a própria [Anthropic](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation). O número impressiona, mas a maioria de quem usa o claude.ai no dia a dia nunca abriu o menu onde essas skills ficam escondidas — nem sabe que ele existe.

> **Resposta Rápida (TL;DR):** Agent Skills são pastas com instruções, scripts e materiais de referência que o Claude carrega sob demanda para executar uma tarefa específica melhor do que faria só com um prompt solto. No claude.ai, as prontas (Excel, Word, PowerPoint, PDF) já vêm ativas para quem tem plano Pro, Max, Ultra, Team ou Enterprise; as personalizadas se instalam em Configurações > Personalizar > Skills. No Claude Code, basta criar uma pasta com um arquivo `SKILL.md` dentro de `~/.claude/skills/`.

## O que são, na prática, os Agent Skills

A ideia nasceu de um problema chato: toda vez que você pede ao [Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026) para fazer algo específico — preencher uma planilha do jeito que sua empresa usa, revisar um contrato seguindo um checklist interno — você acaba repetindo o mesmo contexto em cada conversa nova. Uma skill resolve isso guardando esse conhecimento numa pasta que o modelo lê quando (e só quando) a tarefa pede por ela.

O termo também aparece no [nosso glossário de IA](/glossario), que vale consultar sempre que uma sigla nova desse tipo surgir numa conversa. Tecnicamente, cada skill é um diretório com um arquivo `SKILL.md` obrigatório, que carrega em três camadas. A primeira é só o nome e a descrição, sempre presentes no prompt do sistema — segundo a documentação oficial, isso custa cerca de 100 tokens por skill, [de acordo com a Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview). A segunda camada, o corpo do `SKILL.md` com as instruções propriamente ditas, só é lida quando o Claude decide que a tarefa combina com a descrição daquela skill. A terceira são arquivos extras (scripts, planilhas de referência, documentação) que entram no contexto só se forem mesmo necessários. Essa arquitetura é chamada de "progressive disclosure" e é o motivo de dar para instalar dezenas de skills sem lotar a janela de contexto com coisa que não vai ser usada.


![Imagem ilustrativa sobre Agent Skills no Claude: o que são e como ativar e usar no claude.ai e no Claude Code](https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80)

## Skills prontas vs. skills personalizadas

A Anthropic distribui quatro skills prontas para os formatos de documento mais comuns, e elas não exigem nenhuma configuração:

| Skill pronta | O que faz |
|---|---|
| Word (docx) | Cria e edita documentos de texto formatados |
| Excel (xlsx) | Monta planilhas, fórmulas e relatórios com gráfico |
| PowerPoint (pptx) | Gera e edita apresentações de slides |
| PDF (pdf) | Cria e processa documentos em PDF, incluindo formulários |

Pedir "crie uma apresentação sobre os resultados do trimestre" já basta para o Claude acionar a skill de PowerPoint sozinho — não é preciso mencionar a palavra "skill" em nenhum momento, [conforme explica a central de ajuda da Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

Skills personalizadas são outra história: você (ou a empresa) escreve o `SKILL.md`, empacota a pasta e sobe pelo painel. É aí que entram casos como "revisar contrato seguindo nosso checklist jurídico" ou "gerar relatório de vendas no formato que o diretor pede" — conhecimento que só faz sentido para quem usa aquela skill.

## Como ativar e usar no claude.ai

O caminho muda um pouco dependendo do tipo de conta:

1. **Plano individual (Free, Pro, Max ou Ultra):** em Configurações, entre em **Capacidades** e ligue **Criar e editar arquivos** (o nome antigo da opção era "execução de código e criação de arquivos"). Depois, vá em **Personalizar > Skills** para ligar ou desligar cada skill.
2. **Plano Team ou Enterprise:** um administrador precisa primeiro ir em **Configurações da organização > Plugins e skills**, abrir a aba **Política** e habilitar tanto a criação de arquivos quanto as skills — no Team isso já vem ligado por padrão, no Enterprise precisa ativar manualmente. Só depois disso cada integrante libera as skills em **Personalizar > Skills**.

Para subir uma skill própria, o processo é: criar a pasta com a estrutura exigida, compactar em ZIP, ir em **Plugins** na barra lateral (ou `claude.ai/plugins`), clicar em **Adicionar** e escolher **Enviar plugin**. Nos planos Team e Enterprise, dá para compartilhar a skill com colegas específicos ou publicá-la na biblioteca da organização — às vezes passando por revisão de segurança antes. Todo esse fluxo está descrito [na central de ajuda da Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude), que também lista os erros mais comuns no upload: ZIP maior que o limite, nome da pasta diferente do nome da skill e arquivo `SKILL.md` ausente.

Se você está começando do zero no Claude, vale revisar antes [como usar o Claude no chat, em Projects e nos Artefatos](/blog/como-usar-o-claude-guia-para-iniciantes-no-chat-projects-e-artefatos) — as skills funcionam por cima dessa base, não substituem nada do que já existe.


![Imagem ilustrativa sobre Agent Skills no Claude: o que são e como ativar e usar no claude.ai e no Claude Code](https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80)

## Como usar no Claude Code

No terminal, o fluxo é mais simples porque não existe upload: skills personalizadas são só pastas no sistema de arquivos. Basta criar `~/.claude/skills/<nome-da-skill>/SKILL.md` para uma skill pessoal, ou `.claude/skills/<nome-da-skill>/SKILL.md` dentro do repositório para uma skill do projeto, que o Claude Code descobre e usa automaticamente. A [documentação técnica da Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) é explícita sobre uma diferença importante: as skills prontas de documento (Word, Excel, PowerPoint, PDF) não estão disponíveis no Claude Code — elas são exclusivas do claude.ai e da API. O que vem embutido no Claude Code é outra coisa: uma skill de referência de API e SDK para oito linguagens de programação, distribuída como projeto aberto no GitHub.

Quem já instalou o Claude Code e quer ir além do básico encontra o passo a passo de instalação [neste guia completo do Claude Code](/blog/claude-code-como-instalar-e-usar-a-ia-da-anthropic-para-programar-no-terminal). Vale lembrar que uma skill criada no Claude Code não aparece automaticamente no claude.ai, nem o contrário — cada ambiente tem sua própria pasta, e a Anthropic confirma que não existe sincronização entre eles.

## Como escrever uma skill própria em cinco minutos

O arquivo mínimo tem cabeçalho YAML com dois campos obrigatórios, `name` e `description`, seguidos do corpo com as instruções:

```markdown
---
name: resumo-reuniao
description: Resume atas de reunião em tópicos de ação com responsável e prazo. Use quando o usuário colar uma transcrição ou pedir resumo de reunião.
---

# Resumo de Reunião

## Instruções
1. Leia a transcrição completa antes de resumir.
2. Liste decisões tomadas, separadas de itens ainda em aberto.
3. Para cada item de ação, aponte responsável e prazo, se existirem.

## Exemplo
[Cole aqui um exemplo de transcrição e o resumo esperado]
```

A descrição é o campo que mais importa: é contra ela que o Claude compara o seu pedido para decidir se aciona a skill, então precisa dizer o quê a skill faz e quando usá-la — não basta um título vago. O nome só pode ter letras minúsculas, números e hífen, no máximo 64 caracteres, e não pode usar as palavras reservadas "anthropic" ou "claude", segundo as regras de formatação [publicadas pela Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview).

## O cuidado que a maioria ignora: segurança

Uma skill dá ao Claude acesso a executar código e ler arquivos — o que é exatamente o que a torna útil, e também o que a torna arriscada se vier de fonte errada. A própria Anthropic é direta sobre isso: só use skills criadas por você mesmo ou obtidas diretamente da Anthropic, e audite com cuidado qualquer uma vinda de terceiros antes de instalar, porque uma skill malcriada pode levar a vazamento de dados ou acesso indevido ao sistema. O recurso também não está coberto por acordos de retenção zero de dados — skills e dados de execução seguem a política padrão de retenção, [conforme a documentação oficial](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview).

Na prática, isso significa revisar o `SKILL.md` e qualquer script embutido antes de confiar numa skill compartilhada por um colega ou baixada de um repositório desconhecido — principalmente se ela chamar URLs externas, porque o conteúdo buscado por ela pode trazer instruções maliciosas disfarçadas.

## De recurso exclusivo do Claude a padrão aberto do setor

Esse é o detalhe que passou batido para muita gente: desde dezembro de 2025 o formato de Agent Skills deixou de ser só do Claude e virou um padrão aberto, publicado em agentskills.io, [segundo o anúncio original](https://claude.com/blog/skills). Em 22 de outubro de 2026, a Anthropic foi além e doou a administração do padrão — nome, logotipo, organização no GitHub e o próprio domínio — para a Agentic AI Foundation (AAIF), ligada à Linux Foundation e cofundada por Anthropic, Block e OpenAI, [conforme detalhou a Anthropic](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation). A manutenção do padrão passa a ser feita por engenheiros de Anthropic, Google e OpenAI atuando como pessoas físicas, não como representantes de empresa.

Na prática para quem usa IA no Brasil: uma skill escrita no formato `SKILL.md` tende a funcionar, com pouco ou nenhum ajuste, em qualquer uma das mais de 70 plataformas que já adotaram o padrão — a própria [Anthropic cita ChatGPT, Cursor, GitHub Copilot e VS Code](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) na lista. Isso não é garantia de que toda skill roda identicamente em todo lugar — cada plataforma mantém suas próprias regras de diretório e permissão —, mas reduz bastante o retrabalho de quem mantém a mesma automação em mais de uma ferramenta. Para decidir se o Claude é mesmo a IA certa para o seu caso antes de investir tempo criando skills, vale comparar recursos e preços lado a lado no [nosso comparador de IAs](/comparador) e conferir o restante do [guia de ferramentas de IA](/ferramentas) do site.

## Perguntas Frequentes

### Preciso saber programar para usar uma Agent Skill?

Não para usar as prontas: Word, Excel, PowerPoint e PDF funcionam só de pedir a tarefa, sem configurar nada. Para criar uma skill personalizada, ajuda saber estruturar instruções em Markdown, mas não é obrigatório escrever código — scripts dentro da skill são opcionais.

### O plano grátis do Claude tem acesso a Agent Skills?

As skills prontas de documento funcionam no app do Claude para quem tem conta, mas instalar skills personalizadas exige a opção de criação de arquivos ativada, disponível a partir do plano Pro — o Free não tem esse recurso liberado, segundo a central de ajuda da Anthropic.

### Uma skill que funciona no ChatGPT funciona também no Claude?

Na maioria dos casos sim, porque ambos seguem o mesmo padrão de pasta com `SKILL.md`, hoje mantido pela Agentic AI Foundation. Mas cada plataforma pode ter regras próprias de instalação e permissão, então vale testar antes de confiar cegamente numa skill feita para outra ferramenta.

## Fontes e Referências

- [Donating Agent Skills to the Agentic AI Foundation](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
- [Introducing Agent Skills](https://claude.com/blog/skills)
- [Agent Skills — Claude Docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)