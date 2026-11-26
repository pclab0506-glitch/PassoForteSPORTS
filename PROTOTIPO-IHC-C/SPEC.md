# Especificação do site — Açaí da Ponte

## 1. Visão geral

Site responsivo para a açaiteria de bairro **Açaí da Ponte**, em Sena Madureira (AC). O objetivo principal é permitir que o cliente consulte rapidamente se a loja está aberta, escolha um copo e até três complementos, confira o preço total e envie o pedido para retirada pelo WhatsApp.

## 2. Público e contexto de uso

- Clientes locais, usando principalmente o celular.
- Uso frequente na rua, com conexão e atenção possivelmente limitadas e operação com uma mão.
- O fluxo deve ser direto, legível ao ar livre e tolerante a toques imprecisos.
- O proprietário deve conseguir atualizar preços, tamanhos e complementos em um único ponto de configuração.

## 3. Direção visual

O visual deve transmitir qualidade, acolhimento e modernidade, com composição sofisticada sem prejudicar a rapidez de uso.

### Paleta informada

| Cor | Uso sugerido |
|---|---|
| `#FAF7F2` | Fundo principal e áreas claras |
| `#4B1F5E` | Cor principal da marca, títulos e ações primárias |
| `#2E7D32` | Estado aberto e ação de envio pelo WhatsApp |
| `#2B2B2B` | Texto principal e elementos de alto contraste |

Foi informado também um `7` isolado junto à lista de cores, sem código de cor associado. Não é possível determinar uma cor adicional a partir desse valor; a paleta acima considera os quatro códigos hexadecimais completos fornecidos.

Usar contraste suficiente entre texto e fundo, tipografia simples e confortável de ler, espaçamento generoso e alvos de toque grandes. Evitar excesso de ornamentos, animações e elementos pequenos.

## 4. Estrutura da página

Uma página única, organizada nesta ordem:

1. **Cabeçalho da loja**: nome ou logotipo “Açaí da Ponte”, identificação de Sena Madureira (AC), estado “Aberta” ou “Fechada” e horário de funcionamento.
2. **Cardápio**: opções de tamanho com preço e lista de complementos disponíveis.
3. **Montagem do pedido**: seleção do tamanho e de até três complementos, com resumo e total atualizados em tempo real.
4. **Ações do pedido**: remover escolhas, recomeçar e enviar o pedido para retirada pelo WhatsApp.

O cabeçalho e o estado do pedido devem continuar fáceis de localizar em telas estreitas. Em celular, o resumo do total e a ação principal podem ficar em uma faixa fixa junto à parte inferior, desde que não cubram as opções nem os controles do aparelho.

## 5. Funcionamento

### 5.1 Estado da loja e horário

- Exibir um indicador textual claro, “Aberta” ou “Fechada”, acompanhado por um tratamento visual distinto; não depender só da cor.
- Mostrar os horários de funcionamento junto ao indicador.
- Calcular o estado automaticamente a partir dos horários configurados e do horário local de Sena Madureira (AC), considerando dias da semana e intervalos que atravessem a meia-noite, se existirem.
- Quando o horário ainda não tiver sido configurado, não inventar um estado: exibir “Consulte o horário pelo WhatsApp” ou outro texto informativo configurável.

### 5.2 Cardápio e montagem

- Apresentar os tamanhos de copo como opções selecionáveis, com nome e preço visíveis.
- Apresentar os complementos como opções selecionáveis, com nome e preço (inclusive preço zero, quando aplicável).
- Exigir a seleção de exatamente um tamanho antes de concluir o pedido.
- Permitir selecionar no máximo três complementos. Ao atingir o limite, impedir novas seleções e explicar o limite de forma breve.
- Atualizar o total imediatamente a cada seleção ou remoção.
- Exibir resumo legível das escolhas atuais e subtotal/total em reais (R$), com centavos quando necessários.
- Permitir desmarcar individualmente um complemento e trocar o tamanho sem reiniciar o pedido.
- Incluir “Limpar pedido” ou “Recomeçar”, com confirmação antes de apagar escolhas já feitas.
- Estado inicial sem seleções; valores inválidos ou ausência de tamanhos disponíveis devem impedir o envio e apresentar uma mensagem útil.

### 5.3 Envio para retirada pelo WhatsApp

- O botão principal deve indicar claramente que envia o pedido pelo WhatsApp para retirada.
- Antes de abrir o WhatsApp, validar o tamanho escolhido e montar uma mensagem preenchida contendo, no mínimo:
  - nome da loja;
  - indicação “Pedido para retirada”;
  - tamanho e preço;
  - complementos escolhidos e seus preços;
  - total do pedido.
- Abrir uma conversa com o número de WhatsApp configurado da loja, usando um link de compartilhamento compatível com dispositivos móveis e navegador desktop.
- Não afirmar que o pedido foi recebido ou confirmado pela loja apenas por abrir o WhatsApp. Informar que o cliente deve enviar a mensagem no aplicativo para concluir o contato.
- Se o número ainda não estiver configurado, desabilitar o envio e explicar que o contato da loja precisa ser configurado.

## 6. Preços e configuração do cardápio

Manter em um único bloco/arquivo de configuração, fácil de localizar, os dados que o proprietário atualiza:

- nome da loja e cidade;
- número de WhatsApp em formato internacional, com código do país e DDD;
- fuso horário e horários por dia da semana;
- tamanhos, nomes e preços;
- complementos, nomes e preços;
- limite máximo de complementos (padrão: 3).

O restante do site deve ler os dados desse ponto único, sem repetir preços em marcação, lógica de cálculo ou mensagem do WhatsApp. Os valores reais do cardápio, horário e número de telefone não foram fornecidos e devem ser definidos pelo proprietário antes da publicação.

## 7. Requisitos de usabilidade e acessibilidade

- Priorizar layout mobile-first e funcionamento adequado em telas pequenas.
- Controles com área de toque confortável (idealmente cerca de 44 × 44 px ou maior) e espaço entre opções.
- Manter rótulos e preços explícitos; não depender de ícones sem texto.
- Garantir foco visível para navegação por teclado e rótulos associados aos controles.
- Comunicar seleção, limite de complementos, erros e estado da loja com texto além de cor.
- Usar linguagem curta, acolhedora e direta em português brasileiro.
- Evitar exigir cadastro, conta ou instalação de aplicativo para montar o pedido.

## 8. Requisitos técnicos

- Implementação futura em **HTML, CSS e JavaScript puros**, sem frameworks.
- Interface adaptável a celular e desktop.
- O cálculo do total e as validações devem ocorrer no navegador, com atualização imediata.
- Usar `Intl`/formatação equivalente para exibir valores em reais e datas/horários no contexto local configurado.
- Não depender de servidor para mostrar o cardápio ou montar o link do WhatsApp.

## 9. Critérios de aceite

1. A página identifica a loja, mostra o estado de funcionamento e exibe os horários configurados.
2. Os tamanhos, complementos e preços aparecem a partir de uma única configuração.
3. O cliente consegue escolher um tamanho e até três complementos.
4. O total muda imediatamente ao adicionar, remover ou trocar uma escolha.
5. O cliente pode remover uma escolha específica ou limpar o pedido inteiro.
6. Não é possível enviar sem escolher um tamanho.
7. O botão de envio abre o WhatsApp da loja com uma mensagem preenchida e total correto, identificando o pedido como retirada.
8. O fluxo é utilizável em tela pequena, com textos legíveis e controles confortáveis para toque.
9. Dados ausentes de horário ou telefone são tratados com orientação clara, sem inventar valores.

## 10. Situação das informações para publicação

### Já preparado no protótipo

- Símbolo vetorial original criado para a marca e aplicado no cabeçalho e no rodapé (`logo.svg`).
- Horário inicial sugerido: terça a domingo, das 14h às 22h; segunda-feira fechado. O site identifica esse horário como sugestão até a loja confirmar.
- Cardápio inicial demonstrativo: copos de 300 ml, 500 ml e 700 ml; complementos e preços editáveis em `config.js`.
- O `7` que apareceu isolado na lista de cores foi tratado como resíduo de formatação, pois não define uma cor.

### Ainda precisa de confirmação da loja

- Número oficial de WhatsApp com código do país e DDD. O botão de pedido permanece desabilitado até esse número ser configurado.
- Aprovação ou ajuste do horário sugerido.
- Aprovação dos tamanhos, complementos e preços demonstrativos.
