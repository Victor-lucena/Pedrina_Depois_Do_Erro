# VAULT — Game Market

Projeto demonstrativo de uma loja de jogos.

## Organização do JavaScript

O arquivo `script.js` utiliza Programação Orientada a Objetos (POO):

- `class Jogo`: define o modelo de cada jogo, com atributos como nome, gênero, preço, desenvolvedora, ano, plataformas, modo de jogo, jogabilidade e idiomas. Cada jogo do catálogo é criado com `new Jogo(...)`.
- `class Carrinho`: controla os itens do carrinho e possui métodos para adicionar, remover, limpar, contar itens e calcular o total.
- `games`: array que armazena as instâncias de `Jogo`.
- `state`: mantém o estado da interface, incluindo filtros, favoritos, carrinho e usuário.

## Funcionalidades

- Catálogo com filtros, pesquisa e ordenação.
- Favoritos.
- Carrinho com quantidade e total.
- Botão **Ver detalhes** em cada jogo.
- Janela de detalhes com informações adicionais.
- Login e finalização de compra demonstrativos.

## Como executar

Abra o arquivo `index.html` em um navegador. É necessária conexão com a internet para carregar as fontes e as imagens hospedadas externamente.

**Observação:** preços, avaliações e algumas informações exibidas são dados demonstrativos do projeto. Confira os dados antes de apresentar como informações comerciais oficiais.
