# Conversor de Moedas

Um conversor de moedas desenvolvido com **HTML, CSS e JavaScript**, que utiliza uma API externa para consultar taxas de câmbio e realizar conversões entre diferentes moedas.

O projeto também possui um gráfico histórico da cotação do dólar em relação ao real e um histórico das últimas conversões realizadas.

## Funcionalidades

- Conversão entre diferentes moedas.
- Consulta de taxas de câmbio através de uma API.
- Gráfico com a variação do dólar em relação ao real nos últimos 30 dias.
- Histórico das últimas 10 conversões.
- Armazenamento do histórico utilizando LocalStorage.
- Botão para inverter as moedas.
- Opção para limpar o histórico.
- Interface responsiva para diferentes tamanhos de tela.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- Frankfurter API
- Chart.js
- LocalStorage

## Moedas Disponíveis

- BRL — Real brasileiro
- USD — Dólar americano
- EUR — Euro
- GBP — Libra esterlina
- JPY — Iene japonês
- CAD — Dólar canadense
- ARS — Peso argentino

## Gráfico de Variação do Dólar

O projeto apresenta um gráfico de linhas que mostra a evolução da cotação do dólar americano em relação ao real brasileiro (USD/BRL), considerando os últimos 30 dias de calendário e as cotações disponíveis nesse período.

## Histórico de Conversões

As últimas 10 conversões são armazenadas no navegador utilizando LocalStorage.

O histórico apresenta:

- Data e horário da conversão.
- Valor original.
- Moeda de origem e destino.
- Resultado convertido.

Os dados permanecem salvos mesmo após fechar o navegador, desde que o armazenamento local não seja apagado.

## API Utilizada

**Frankfurter API**

Documentação: https://frankfurter.dev/

A API fornece taxas de câmbio e dados históricos sem necessidade de chave de acesso.

## Estrutura do Projeto

```text
conversor-moedas/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Como Executar o Projeto

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Instale a extensão Live Server.
4. Clique com o botão direito no arquivo `index.html`.
5. Selecione **Open with Live Server**.
6. O projeto será aberto automaticamente no navegador.

**Importante:** é necessária uma conexão com a internet para consultar as taxas de câmbio e carregar a biblioteca Chart.js.

## Exemplo de Conversão

Imagine que você deseja converter R$ 100,00 para dólares americanos.

O sistema consulta a taxa de câmbio na API e realiza o cálculo automaticamente.

```javascript
const convertedAmount = amount * exchangeRate;
```

## Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais de desenvolvimento web, incluindo:

- Manipulação do DOM.
- Funções e eventos JavaScript.
- Operações matemáticas.
- Consumo de APIs externas.
- Manipulação de dados JSON.
- Armazenamento de informações no navegador.
- Criação de gráficos dinâmicos.

## Autor

Desenvolvido por **João Marcos**.

Projeto desenvolvido para fins de estudo e aprimoramento das habilidades em programação e desenvolvimento web.

---

