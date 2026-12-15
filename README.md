# DevLab — APIs e JavaScript

Projeto desenvolvido como entregável da **Semana 05 — Desenvolvimento Web**, com foco em manipulação de objetos, arrays, programação assíncrona, consumo de APIs e manipulação dinâmica do DOM.

## 🚀 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- ViaCEP
- PokéAPI

## 📌 Funcionalidades

### 1. Manipulação de dados

- Validação de pedidos.
- Filtragem de pedidos com status pago.
- Cálculo do faturamento utilizando `reduce()`.
- Formatação de valores com `toFixed(2)`.
- Exibição dinâmica dos resultados.

### 2. Buscador de CEP

Integração com a API ViaCEP para consultar endereços brasileiros.

- Validação de CEP com expressões regulares.
- Requisições utilizando `fetch()` e `async/await`.
- Tratamento de erros de rede e HTTP.
- Exibição de Rua, Bairro, Cidade e UF.
- Histórico de CEPs pesquisados.
- Timeout de 5 segundos nas requisições.

API utilizada: https://viacep.com.br/

### 3. Mini Pokédex

Integração com a PokéAPI para consultar informações dos Pokémon.

- Busca pelo nome do Pokémon.
- Conversão do nome para letras minúsculas.
- Exibição da imagem e do nome.
- Identificação dos tipos.
- Tratamento de erros HTTP, incluindo erro 404.

API utilizada: https://pokeapi.co/

## 🔄 Estados da interface

O projeto implementa quatro estados para proporcionar uma melhor experiência ao usuário:

- **Carregando:** informa que a requisição está em andamento e desabilita o botão.
- **Erro:** apresenta mensagens quando ocorre uma falha de conexão ou HTTP.
- **Vazio/Não encontrado:** informa quando o CEP ou Pokémon não existe.
- **Sucesso:** apresenta os dados retornados pelas APIs.

## 🧠 Reflexão — Por que Promise.all pode ser mais rápido que vários await seguidos?

O `await` sequencial espera uma Promise ser resolvida antes de iniciar a próxima requisição. Isso faz com que o tempo de cada operação seja acumulado.

Já o `Promise.all()` permite iniciar várias requisições simultaneamente, executando-as em paralelo. Dessa forma, todas podem aproveitar o tempo de rede ao mesmo tempo, e o código aguarda a conclusão de todas para continuar.

Por exemplo:

```javascript
// Execução sequencial
const usuarios = await buscarUsuarios();
const produtos = await buscarProdutos();

// Execução paralela
const [usuarios, produtos] = await Promise.all([
    buscarUsuarios(),
    buscarProdutos()
]);
```

Assim, quando as operações são independentes, `Promise.all()` pode reduzir significativamente o tempo total de execução.

## 📂 Estrutura do projeto

```text
desafio-semana-05-javascript/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## ▶️ Como executar

1. Clone o repositório.
2. Abra a pasta no Visual Studio Code.
3. Execute o arquivo `index.html` utilizando a extensão Live Server.
4. Utilize as funcionalidades de consulta de CEP e busca de Pokémon.

## 👨‍💻 Autor

Desenvolvido como atividade prática de Desenvolvimento Web — Semana 05.