# Passo Forte — tênis esportivos

Loja estática de demonstração, feita com HTML, CSS e JavaScript. O fluxo de compra simula carrinho, endereço, formas de pagamento, QR de teste e confirmação. Não processa pagamentos reais nem calcula o frete.

## Publicação no GitHub Pages

O conteúdo fica na raiz do repositório. No GitHub, acesse **Settings → Pages** e escolha a branch `main` e a pasta `/ (root)` como fonte.

Modelos, preços, acessórios, numeração e horários editáveis ficam em `config.js`.

## Pagamentos

O QR e a confirmação exibidos no checkout são fictícios e servem somente para demonstrar o fluxo. Para receber pagamentos, configure um provedor Pix/cartão/boleto com confirmação no servidor. Nunca marque um pagamento real como aprovado com base no botão de simulação do navegador.
