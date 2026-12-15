---
title: "Prompts para Fotos no Gemini: Modelos Prontos para Editar e Criar a Partir da Sua Foto"
seoTitle: "Prompts para fotos no Gemini: modelos prontos"
description: "Prompts prontos para editar suas próprias fotos no Gemini: retrato de estúdio, Polaroid, troca de fundo, roupa e restauração de foto antiga."
category: tutoriais
tags:
  - Gemini
  - Prompts
  - Edição de Fotos
author: Redação Turbina IA
isFeatured: false
date: "2026-12-15"
coverImage: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80"
---

Em 8 de dezembro, o Google trocou o motor de imagem do Gemini de novo. O [Nano Banana 3](https://blog.google/intl/pt-br/novidades/tecnologia/nano-banana-3-gemini-app/) chegou com camadas editáveis, isolamento de objetos e fundo transparente — recursos que, até pouco tempo atrás, só apareciam em programa de edição de verdade. Só que a maioria das pessoas ainda digita prompts genéricos tipo "deixe essa foto mais bonita" e recebe de volta algo torto, com o rosto diferente do original.

> **Resposta Rápida (TL;DR):** Para editar sua própria foto no Gemini, anexe a imagem e descreva a mudança em uma frase objetiva — troca de fundo, estilo (Polaroid, estúdio, ilustração) ou um ajuste específico como trocar a roupa. Peça expressamente para manter o rosto, o tom de pele e a expressão originais, porque sem essa instrução o Nano Banana tende a alterar traços da pessoa. O recurso de edição é liberado só para contas com 18 anos ou mais, e os limites de uso diário mudam de acordo com a assinatura.

O problema não é o modelo — é o [prompt](/prompts). Editar uma foto que já existe pede um comando diferente de criar uma imagem do zero: você está pedindo para a IA preservar 90% do que já está ali e mudar só uma parte. Dá para fazer isso com texto simples, sem aprender nada de edição profissional, mas a estrutura do pedido importa.

## Como funciona a edição de fotos no Gemini

O fluxo é direto: você entra no Gemini (site ou app), anexa a foto e escreve o que quer mudar na mesma conversa. Segundo o passo a passo descrito pelo [Canaltech](https://canaltech.com.br/apps/edicao-de-fotos-com-ia-como-usar-o-nano-banana-pro-no-gemini/), para ativar o modo mais avançado de edição é preciso abrir o menu de modelos e escolher a opção de raciocínio antes de anexar o arquivo e enviar o prompt — o nome exato do item no menu muda conforme a versão do app, então vale procurar pelo seletor de modelo se "Raciocínio" não aparecer com esse nome na sua conta.

Isso difere de gerar uma imagem do zero, onde você descreve a cena inteira sem ponto de partida (esse uso está em [prompts para gerar imagens com IA](/blog/prompts-para-gerar-imagens-com-ia-30-modelos-por-estilo-para-chatgpt-e-gemini), que cobre os 30 estilos para criação). Aqui, a lógica é a oposta: quanto mais você travar o que *não* pode mudar, melhor o resultado.

O lançamento do Nano Banana 3 trouxe outra mudança relevante para quem edita retrato: cada imagem gerada ou editada carrega a marca d'água digital SynthID e as credenciais de conteúdo C2PA, que identificam o arquivo como produzido por IA mesmo depois de compartilhado. Não dá para remover isso, e não deveria — é o jeito do Google sinalizar que a imagem passou por edição artificial.


![Imagem ilustrativa sobre Prompts para Fotos no Gemini: Modelos Prontos para Editar e Criar a Partir da Sua Foto](https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80)

## O requisito de idade e os limites de uso

O anúncio oficial do Google [confirma que o acesso ao Nano Banana 3 vale para usuários do Gemini com 18 anos ou mais](https://blog.google/intl/pt-br/novidades/tecnologia/nano-banana-3-gemini-app/), com limites de uso que variam de acordo com a assinatura — Google AI Plus, Pro e Ultra recebem cotas maiores do que a conta gratuita. O Google não publica um número fixo de imagens por dia no anúncio, e reportagens recentes mostram esse limite mudando repetidas vezes nos últimos meses, então qualquer número específico que você veja hoje pode estar desatualizado amanhã. Na dúvida, o próprio app avisa quando a cota do dia acabou.

Vale manter em mente: se você está testando a edição de fotos pela primeira vez e não vê o recurso disponível, o motivo mais comum é a idade da conta Google cadastrada, não um bug.

## Prompts para editar sua própria foto

Os exemplos abaixo partem de uma foto real sua — rosto, corpo ou objeto que você fotografou. Substitua o que está entre colchetes.

### Retrato de estúdio profissional

```
Transforme esta foto em um retrato de estúdio profissional, com iluminação suave e fundo neutro em [cor]. Mantenha o rosto, o tom de pele e a expressão exatamente como na foto original — não altere traços faciais.
```

Essa é a base de qualquer edição de retrato: travar identidade, mudar só cenário e luz. É o mesmo princípio que o [Canaltech recomenda em seu guia de seis prompts para o Nano Banana](https://canaltech.com.br/apps/6-prompts-para-aproveitar-o-melhor-do-nano-banana-ao-editar-fotos-no-gemini/) — pedir um resultado realista que preserve a fisionomia da pessoa, em vez de deixar a IA "reinventar" o rosto.

### Efeito Polaroid

```
Aplique um efeito de foto Polaroid vintage nesta imagem: borda branca irregular, leve granulação, cores levemente saturadas e um tom amarelado sutil, como se tivesse sido tirada nos anos 1980.
```

### Trocar o fundo sem mexer na pessoa

```
Troque o fundo desta foto para [descrição do novo cenário], mantendo a pessoa, a pose, a roupa e a iluminação sobre ela exatamente como estão. Ajuste só a luz ambiente para combinar com o novo fundo.
```

Esse tipo de pedido — trocar só o fundo — tem página própria de referência no [Canaltech](https://canaltech.com.br/apps/quer-remover-ou-alterar-fundo-de-fotos-no-gemini-veja-o-prompt-pronto/), que trata como um dos usos mais buscados da ferramenta.

### Trocar a roupa

```
Nesta foto, troque a roupa da pessoa por [descrição da roupa], mantendo a pose, o rosto, o cabelo e o fundo originais. A roupa nova deve se ajustar ao corpo e à luz da cena.
```

### Foto de casal a partir de duas imagens separadas

```
Combine estas duas fotos em uma única imagem de casal, posicionados lado a lado em [cenário], com iluminação e proporção consistentes entre as duas pessoas. Mantenha o rosto de cada um fiel à foto de origem.
```

### Restaurar foto antiga

```
Restaure esta foto antiga: remova riscos, manchas e desbotamento, recupere a nitidez e equilibre o contraste. Não adicione cores que não existiam na foto original em preto e branco, a menos que eu peça colorização.
```

Se a ideia é também colorir uma foto em preto e branco, peça isso em um pedido separado — misturar "restaurar" e "colorizar" no mesmo prompt costuma produzir cores artificiais demais.


![Imagem ilustrativa sobre Prompts para Fotos no Gemini: Modelos Prontos para Editar e Criar a Partir da Sua Foto](https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80)

## Pedindo variações sem perder a edição anterior

Uma dúvida comum é como ajustar um detalhe depois que o [Gemini](/blog/prompts-para-gemini) já entregou uma edição quase certa — por exemplo, o fundo ficou bom, mas a cor da roupa saiu errada. Em vez de escrever um prompt novo do zero, continue na mesma conversa e peça o ajuste sobre o resultado que já apareceu:

```
Mantenha exatamente como está, só troque a cor da [roupa/objeto] para [cor]. Não mexa em mais nada da composição.
```

Isso funciona porque o Gemini guarda o contexto da conversa: a imagem mais recente vira o novo ponto de partida, e um pedido bem delimitado evita que ele refaça a cena inteira (e, com isso, mude o rosto de novo). Se o resultado fugir muito do esperado depois de duas ou três tentativas de ajuste, geralmente compensa mais recomeçar da foto original com um prompt mais detalhado do que insistir em corrigir por cima de uma edição já distorcida.

Vale notar que, pelo celular, o fluxo de anexar foto e revisar o resultado é mais rápido porque a câmera e a galeria já estão a um toque de distância — mas a lógica do prompt é idêntica à do navegador. O que muda entre as plataformas é a navegação até o seletor de modelo, não a estrutura do pedido em si.

## Erros comuns que estragam o resultado

O erro mais frequente é pedir mudança de fundo ou de roupa sem dizer explicitamente "mantenha o rosto igual ao original". Sem essa trava, o modelo às vezes generaliza o rosto para um "rosto médio" mais parecido com uma pessoa genérica do que com você. O segundo erro é empilhar pedidos demais num só prompt — trocar fundo, roupa e pose ao mesmo tempo tende a sair pior do que três edições em sequência, uma de cada vez, partindo sempre do resultado anterior.

Fotos de outras pessoas merecem um cuidado à parte: evite enviar imagem de alguém sem autorização, ainda mais para edições que alteram aparência, roupa ou contexto. A marca d'água SynthID ajuda a rastrear que a imagem foi editada por IA, mas não resolve o problema de consentimento.

## O que muda em relação a gerar imagem do zero

Quem já usa o Gemini para criar imagens vindas do nada — ilustração, logo, post de rede social — segue a lógica descrita em [prompts para gerar imagens com IA](/blog/prompts-para-gerar-imagens-com-ia-30-modelos-por-estilo-para-chatgpt-e-gemini): sujeito, estilo, luz e enquadramento, tudo escrito do zero. Editar uma foto própria inverte essa ordem — o sujeito já existe na imagem, então o prompt serve para proteger o que não deve mudar e descrever só a alteração pontual. Se você ainda não conhece os recursos básicos do Gemini (como anexar arquivo, trocar de modelo, usar no navegador ou no app), vale passar primeiro pelo [guia de como usar o Gemini para iniciantes](/blog/como-usar-o-gemini-guia-para-iniciantes-no-celular-no-navegador-e-no-google-workspace) antes de tentar os prompts de edição. Para outros tipos de prompt no Gemini fora de imagem — texto, planilha, pesquisa —, a lista de [+50 prompts para o Gemini](/blog/prompts-para-gemini) cobre o restante dos usos do assistente.

Quem usa a API do Gemini em vez do app para processar fotos em volume (por exemplo, gerando variações para um catálogo de produtos) pode comparar o custo por imagem na [calculadora de custos de IA](/calculadora) antes de rodar um lote grande, já que o preço por token muda conforme o modelo escolhido.

## Perguntas Frequentes

### Preciso ter o Google AI Pro para editar fotos no Gemini?

Não. A edição básica de fotos está disponível para contas gratuitas com 18 anos ou mais, mas os planos pagos (Google AI Plus, Pro e Ultra) recebem cotas de uso maiores, conforme o [anúncio oficial do Nano Banana 3](https://blog.google/intl/pt-br/novidades/tecnologia/nano-banana-3-gemini-app/).

### Por que o Gemini mudou o rosto da minha foto depois de editar o fundo?

Porque o prompt não travou explicitamente a preservação do rosto. Inclua sempre uma frase como "mantenha o rosto, o tom de pele e a expressão exatamente como na foto original" — sem essa instrução, o modelo tem liberdade para alterar traços faciais ao recompor a cena.

### Dá para remover a marca d'água SynthID das imagens editadas?

Não é algo pensado para ser removido pelo usuário. O SynthID e as credenciais C2PA são aplicados pelo Google a toda imagem gerada ou editada com Nano Banana justamente para identificar conteúdo produzido por IA, segundo descreve o [Canaltech](https://canaltech.com.br/apps/edicao-de-fotos-com-ia-como-usar-o-nano-banana-pro-no-gemini/).

## Fontes e Referências

- [Apresentamos o Nano Banana 3 e uma experiência de imagem totalmente nova no Gemini](https://blog.google/intl/pt-br/novidades/tecnologia/nano-banana-3-gemini-app/)
- [Edição de fotos com IA: como usar o Nano Banana Pro no Gemini](https://canaltech.com.br/apps/edicao-de-fotos-com-ia-como-usar-o-nano-banana-pro-no-gemini/)
- [6 prompts para aproveitar o melhor do Nano Banana ao editar fotos no Gemini](https://canaltech.com.br/apps/6-prompts-para-aproveitar-o-melhor-do-nano-banana-ao-editar-fotos-no-gemini/)
- [Quer remover ou alterar fundo de fotos no Gemini? Veja o prompt pronto](https://canaltech.com.br/apps/quer-remover-ou-alterar-fundo-de-fotos-no-gemini-veja-o-prompt-pronto/)