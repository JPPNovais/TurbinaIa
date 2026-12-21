---
title: "Como Usar o Claude: Guia para Iniciantes no Chat, Projects e Artefatos"
seoTitle: "Como Usar o Claude: Guia Completo para Iniciantes"
description: "Como criar conta no Claude, enviar arquivos, usar Projects e Artifacts, e o que a memória lembra entre conversas — passo a passo para quem começa agora."
category: tutoriais
tags:
  - Claude
  - Anthropic
  - Tutorial
  - IA para Iniciantes
  - Produtividade
author: Redação Turbina IA
isFeatured: false
date: "2026-12-01"
coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
---

No ícone de clipe de papel, ao lado da caixa de texto do Claude, cabe até 20 arquivos por conversa — inclusive um PDF de mil páginas, segundo a [central de ajuda da Anthropic](https://support.claude.com/en/articles/8241126-upload-files-to-claude). É um detalhe que escapa de quem conhece o Claude só de ouvir falar e nunca abriu o chat para testar. Este guia parte do zero: criar a conta, mandar a primeira mensagem, enviar um arquivo, organizar o trabalho em Projects e entender o que são os Artifacts — os blocos de documento, planilha ou código que abrem ao lado da conversa.

> **Resposta Rápida (TL;DR):** Para usar o Claude, crie uma conta grátis em claude.ai, digite uma pergunta ou tarefa na caixa de chat e envie. O plano gratuito já permite enviar arquivos (PDF, DOCX, planilhas, imagens), criar Artifacts e abrir até 5 Projects com memória entre conversas. Recursos como Claude Code, o modo Research e os modelos Opus ficam reservados para planos pagos.

## O que é o Claude, exatamente

O Claude é o assistente de IA da [Anthropic](https://support.claude.com/en/articles/11817273-how-does-memory-work), empresa americana fundada por ex-pesquisadores da OpenAI. Ele responde perguntas, resume documentos, escreve e revisa textos, analisa planilhas e gera código — tudo por uma conversa em linguagem natural, parecida com uma troca de mensagens. Quem já usou ChatGPT ou Gemini vai reconhecer a lógica rapidamente; a comparação detalhada entre os três está em [ChatGPT vs Gemini vs Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026), e o [comparador de IAs](/comparador) do Turbina IA coloca os modelos lado a lado caso a dúvida seja qual ferramenta escolher antes mesmo de começar.

Vale um aviso logo de cara: como qualquer modelo de linguagem, o [Claude](/blog/chatgpt-vs-gemini-vs-claude-qual-a-melhor-ia-em-2026) pode errar — gerar um dado impreciso, citar uma fonte que não existe ou interpretar mal um pedido ambíguo. Quanto mais claro for o seu pedido, menor a chance disso acontecer, e informação crítica (datas, valores, nomes) merece sempre uma conferência à parte.


![Imagem ilustrativa sobre Como Usar o Claude: Guia para Iniciantes no Chat, Projects e Artefatos](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80)

## Como criar uma conta no Claude

O cadastro não exige cartão de crédito e leva menos de dois minutos:

1. **Acesse claude.ai** — pelo navegador do computador ou pelo aplicativo oficial para iOS e Android, disponível nas lojas da Apple e do Google.
2. **Escolha como entrar** — com um endereço de e-mail (chega um código de confirmação) ou com uma conta Google existente.
3. **Confirme o código ou o login** — e preencha nome e data de nascimento quando solicitado.
4. **Pronto** — a tela de chat abre direto, sem tour obrigatório nem configuração extra.

A partir daqui, qualquer mensagem na caixa de texto já inicia uma conversa. Não existe um "comando" especial para começar: basta escrever o que você precisa, como faria com uma pessoa.

![Pessoa digitando em laptop com interface de chat](https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80)

## Escrevendo o primeiro prompt

A diferença entre uma resposta genérica e uma realmente útil está em quanto contexto você dá. Em vez de "escreva um post para Instagram", funciona melhor: "escreva três legendas curtas para Instagram sobre o lançamento de um curso de inglês online, tom informal, com uma chamada para ação no final de cada uma." O Claude usa esse contexto para ajustar tom, tamanho e formato — e, se o resultado não vier como esperado, basta pedir ajuste na mesma conversa ("deixe mais direto" ou "troque o tom para mais formal") em vez de recomeçar do zero.

Para quem quer modelos prontos em português, a lista [+35 Prompts para o Claude](/blog/35-prompts-para-o-claude-modelos-prontos-para-copiar-2026) reúne exemplos testados para texto longo, análise de documento e código — um bom ponto de partida antes de criar os próprios. O Turbina IA também mantém uma [biblioteca de prompts](/prompts) com modelos para outras ferramentas, caso o plano seja comparar abordagens.

## Enviando arquivos: PDF, planilhas e imagens

Clicar no ícone de clipe de papel (ou arrastar o arquivo direto para a caixa de texto) abre a opção de enviar um documento junto com a pergunta. Segundo a central de ajuda da Anthropic, cada conversa aceita até 20 arquivos, com até 500 MB por arquivo e imagens de até 8000x8000 pixels — e os formatos aceitos incluem PDF, DOCX, CSV, TXT, HTML, EPUB, JSON e XLSX, além de JPEG, PNG, GIF e WebP ([Upload de arquivos no Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude)).

Com PDF existe uma régua própria: até 100 páginas, o Claude lê tanto o texto quanto elementos visuais (gráficos, tabelas digitalizadas); de 101 a 1000 páginas, a leitura fica só no texto; acima de 1000 páginas, o envio é recusado com um aviso de arquivo grande demais. Na prática, isso cobre a esmagadora maioria dos contratos, apostilas e relatórios que alguém envia no dia a dia — o limite só pesa para quem tenta subir um livro inteiro de uma vez.

Um uso comum é pedir um resumo logo após o envio: "resuma este contrato em tópicos, destacando valores, prazos e cláusulas de rescisão." Para quem lida com volume alto de documentos de forma recorrente, vale comparar as opções na lista de [melhores IAs para resumir PDF](/blog/melhor-ia-para-resumir-pdf-e-documentos-longos-chatgpt-claude-gemini-e-notebooklm), já que cada ferramenta tem limites de contexto diferentes.

## Projects: separando o trabalho por contexto

Quando a mesma conversa longa começa a misturar assuntos diferentes, os Projects resolvem. Um Project é um espaço próprio, com histórico de chat e uma "base de conhecimento" separada: você sobe os documentos relevantes de um tema (um guia de marca, um contrato modelo, as atas de uma reunião recorrente) e toda conversa aberta dentro daquele Project já parte desse contexto, sem precisar reenviar os arquivos a cada pergunta ([O que são Projects](https://support.claude.com/en/articles/9517075-what-are-projects)).

O recurso está disponível desde o plano gratuito, com um teto de 5 Projects por conta. Quem assina um plano pago (Pro, Max, Ultra, Team ou Enterprise) ganha o modo de conhecimento ampliado, que usa recuperação de contexto (RAG) para caber até 10 vezes mais material dentro de um único Project — útil para quem organiza uma base de dezenas de documentos. Nos planos Team e Enterprise, um Project pode ainda ser compartilhado com a equipe, com permissão de visualizar ou editar.

Para criar um, procure o botão de novo Project na barra lateral, dê um nome e, se quiser, escreva uma instrução fixa (por exemplo, "responda sempre em português formal, sem emojis") — ela vale para toda conversa aberta ali dentro.

## Artifacts: o documento, a planilha ou o código que abre ao lado do chat

Quando o Claude gera algo "substancial" — um documento de várias páginas, um site de uma página só, um gráfico, uma apresentação de slides —, ele costuma abrir esse conteúdo numa janela separada, ao lado da conversa, em vez de despejar tudo no meio do chat. Esse painel é o Artifact, e ele fica salvo numa aba própria para ser retomado depois ([O que são Artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)).

Dá para pedir um Artifact direto ("crie um documento com esse relatório formatado em seções") ou começar de um modelo pronto — Docs, Slides e Design estão liberados em todos os planos, enquanto Sheets, Whiteboards e Motion ainda estão em beta e, no caso do Motion, restritos a contas Team e Enterprise. Documentos exportam para Word, PDF, Markdown ou Google Docs; apresentações saem em PowerPoint ou PDF. Para editar, duas opções: pedir a mudança por texto ("troque o título do slide 2") ou, dentro de um documento, selecionar o trecho e escolher "Editar com Claude" para atingir só aquela parte.

No celular, Artifacts podem ser criados, vistos e editados normalmente, mas mudar as configurações de compartilhamento exige abrir a versão web ou o aplicativo de desktop — uma limitação que a própria Anthropic documenta na central de ajuda. Vale notar também que Artifacts criados em conversas anteriores a 16 de setembro de 2026 (os chamados "legados") continuam funcionando e podem ser publicados, mas não é mais possível criar novos a partir daquele formato antigo.

## Memória: o que o Claude guarda entre conversas

Diferente de um chat que "esquece tudo" ao ser fechado, o Claude registra tópicos aos poucos, enquanto a conversa acontece, e usa esse histórico em conversas futuras — por exemplo, lembrar que você trabalha com contabilidade e ajustar o vocabulário sem precisar repetir isso toda vez. O recurso vem ativado por padrão nos planos Free, Pro, Max e Ultra, tanto no site quanto nos aplicativos de desktop e celular ([Como funciona a memória no Claude](https://support.claude.com/en/articles/11817273-how-does-memory-work)).

A comparação com o que o ChatGPT e o Gemini guardam está no guia de [memória do ChatGPT, do Gemini e do Claude](/blog/memoria-do-chatgpt-do-gemini-e-do-claude-como-ver-e-apagar-o-que-cada-ia-lembra-de-voce). Para ver ou mudar o que ficou guardado, o caminho é **Configurações > Your Claude > Gerenciar memória** (em contas com o menu antigo, é **Configurações > Memória**). Cada item aparece como um "tópico" separado: é possível abrir, editar com o ícone de lápis ou excluir individualmente. Também funciona pedir direto na conversa — "esqueça que eu trabalho na empresa X" ou "lembre que eu prefiro respostas mais curtas" — e o ajuste vale a partir da próxima conversa.

Quem prefere desligar o recurso tem duas opções na mesma tela: "pausar memória" (o Claude mantém o que já tinha guardado, mas para de usar e de criar novos registros) ou "redefinir memória" (apaga tudo de forma permanente, inclusive memórias de Projects). Para não guardar nada em uma conversa específica sem mudar a configuração geral, dá para desativar a memória só daquele chat antes de enviar a primeira mensagem.

## O Claude é gratuito?

Sim, com limites. A conta grátis libera os modelos da família Sonnet e Haiku, Projects, Artifacts, memória e envio de arquivos — mas não dá acesso ao Opus, ao Claude Code nem ao modo Research. O detalhe de planos, preços em reais e o que cada nível libera está todo em [Claude Grátis em 2026](/blog/claude-gratis-em-2026-o-que-o-plano-sem-custo-da-anthropic-permite-fazer); quem programa pelo terminal encontra o passo a passo específico em [Claude Code: como instalar e usar](/blog/claude-code-como-instalar-e-usar-a-ia-da-anthropic-para-programar-no-terminal). Para decidir entre pagar pelo Claude ou por outra IA, o comparativo [Qual IA assinar](/blog/qual-ia-assinar-chatgpt-plus-claude-pro-ou-google-ai-pro) cruza Claude Pro, ChatGPT Plus e Google AI Pro lado a lado.

## Erros comuns de quem está começando

**Tratar a resposta como definitiva.** O Claude pode errar um dado, uma data ou um cálculo com a mesma confiança de quando acerta. Revise qualquer informação que vá para um documento oficial, uma decisão financeira ou algo que você vai repassar para outra pessoa.

**Reenviar o mesmo arquivo em cada pergunta.** Se o assunto vai se repetir por dias, crie um Project e suba os documentos uma única vez — economiza tempo e mantém o contexto consistente entre conversas.

**Ignorar os Artifacts.** Pedir "coloque isso em um documento" ou "monte uma apresentação com esses pontos" costuma gerar um resultado bem mais organizado do que receber tudo em texto corrido no meio do chat.

**Colar dado sensível sem necessidade.** Números de documentos oficiais, senhas e dados financeiros de terceiros não deveriam entrar em nenhum [prompt](/prompts), mesmo com a memória desativada — é uma prática de segurança básica, válida para qualquer IA.

## Perguntas Frequentes

### Preciso de cartão de crédito para usar o Claude?

Não. A conta gratuita é criada só com e-mail ou login do Google, sem cobrança nenhuma, e já permite enviar arquivos, criar Artifacts e abrir até 5 Projects.

### O Claude lembra de conversas antigas automaticamente?

Sim, por padrão. A memória guarda tópicos relevantes enquanto você conversa e os usa em conversas futuras, mas é possível ver, editar, pausar ou apagar tudo em Configurações > Your Claude > Gerenciar memória.

### Dá para usar o Claude no celular como no computador?

Quase tudo. O aplicativo para iOS e Android permite chat, envio de arquivo e visualização e edição de Artifacts; apenas mudar as configurações de compartilhamento de um Artifact exige abrir a versão web ou o app de desktop.

## Fontes e Referências

- [Upload de arquivos no Claude — Central de Ajuda da Anthropic](https://support.claude.com/en/articles/8241126-upload-files-to-claude)
- [O que são Projects — Central de Ajuda da Anthropic](https://support.claude.com/en/articles/9517075-what-are-projects)
- [O que são Artifacts e como usá-los — Central de Ajuda da Anthropic](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
- [Como funciona a memória no Claude — Central de Ajuda da Anthropic](https://support.claude.com/en/articles/11817273-how-does-memory-work)
- [Claude — Página oficial de preços](https://claude.com/pricing)