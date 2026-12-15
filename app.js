
// ==========================================
// PARTE 1 - MANIPULAÇÃO E VALIDAÇÃO DE DADOS
// ==========================================

const pedidos = [
    { cliente: "Bia", valor: 120, status: "pago" },
    { cliente: "Carlos", valor: 85.50, status: "pendente" },
    { cliente: "Ana", valor: 200, status: "pago" },
    { cliente: "", valor: 50, status: "pago" },
    { cliente: "Pedro", valor: -30, status: "pago" },
    { cliente: "Lucas", valor: 75, status: "pago" },
    { cliente: "Mariana", valor: "inválido", status: "pago" }
];

// Validar pedidos
const pedidosValidos = pedidos.filter(pedido => {
    return (
        typeof pedido.cliente === "string" &&
        pedido.cliente.trim() !== "" &&
        typeof pedido.valor === "number" &&
        Number.isFinite(pedido.valor) &&
        pedido.valor > 0
    );
});

// Filtrar apenas pedidos pagos
const pedidosPagos = pedidosValidos.filter(pedido => {
    return pedido.status === "pago";
});

// Calcular faturamento
const faturamentoTotal = pedidosPagos.reduce((total, pedido) => {
    return total + pedido.valor;
}, 0);

// Formatar pedidos
const textosPedidos = pedidosPagos.map(pedido => {
    return `${pedido.cliente} — R$ ${pedido.valor.toFixed(2)}`;
});

// Exibir resultados no console
console.log("===== RESUMO DE PEDIDOS =====");
console.log("Pedidos válidos:", pedidosValidos);
console.log("Pedidos pagos:", pedidosPagos);
console.log("Faturamento:", faturamentoTotal.toFixed(2));
console.log("Lista:", textosPedidos);

// Atualizar interface
document.getElementById("total-pedidos").textContent = pedidosPagos.length;

document.getElementById("faturamento").textContent =
    `R$ ${faturamentoTotal.toFixed(2).replace(".", ",")}`;

const listaPedidos = document.getElementById("lista-pedidos");

textosPedidos.forEach(texto => {
    const item = document.createElement("li");
    item.textContent = texto;
    listaPedidos.appendChild(item);
});


// ==========================================
// PARTE 2 - BUSCADOR DE CEP
// ==========================================

const formCep = document.getElementById("form-cep");
const inputCep = document.getElementById("input-cep");
const btnCep = document.getElementById("btn-cep");
const statusCep = document.getElementById("status-cep");
const resultadoCep = document.getElementById("resultado-cep");
const historicoCep = document.getElementById("historico-cep");

// Array para armazenar o histórico
const historico = [];

formCep.addEventListener("submit", async (event) => {
    event.preventDefault();

    const cep = inputCep.value.trim().replace(/\D/g, "");

    // Limpar resultados anteriores
    resultadoCep.replaceChildren();

    // Validar CEP
    if (!/^\d{8}$/.test(cep)) {
        statusCep.textContent = "Digite um CEP válido com 8 dígitos.";
        statusCep.className = "status error";
        return;
    }

    // Estado: Carregando
    btnCep.disabled = true;
    statusCep.textContent = "Buscando...";
    statusCep.className = "status";

    try {
        const response = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`,
            { signal: AbortSignal.timeout(5000) }
        );

        // Verificar erro HTTP
        if (!response.ok) {
            throw new Error("Falha na conexão com o servidor.");
        }

        const dados = await response.json();

        // Estado: CEP não encontrado
        if (dados.erro) {
            statusCep.textContent = "CEP não encontrado.";
            statusCep.className = "status error";
            return;
        }

        // Estado: Sucesso
        statusCep.textContent = "";
        resultadoCep.replaceChildren();

        // Dados que serão apresentados
        const campos = [
            { nome: "Rua", valor: dados.logradouro || "Não informado" },
            { nome: "Bairro", valor: dados.bairro || "Não informado" },
            { nome: "Cidade", valor: dados.localidade || "Não informado" },
            { nome: "UF", valor: dados.uf || "Não informado" }
        ];

        campos.forEach(campo => {
            const container = document.createElement("div");
            container.className = "result-item";

            const dt = document.createElement("dt");
            dt.textContent = campo.nome;

            const dd = document.createElement("dd");
            dd.textContent = campo.valor;

            container.appendChild(dt);
            container.appendChild(dd);

            resultadoCep.appendChild(container);
        });

        // Registrar no histórico
        historico.unshift({
            cep: cep,
            cidade: dados.localidade,
            uf: dados.uf
        });

        atualizarHistorico();

    } catch (erro) {
        // Estado: Erro
        console.error("Erro ao buscar CEP:", erro);

        statusCep.textContent = "Falha na conexão. Verifique sua internet e tente novamente.";
        statusCep.className = "status error";

    } finally {
        btnCep.disabled = false;
    }
});

// Atualizar histórico de pesquisas
function atualizarHistorico() {
    historicoCep.replaceChildren();

    historico.forEach(item => {
        const li = document.createElement("li");

        li.textContent = `${item.cep} — ${item.cidade}/${item.uf}`;

        historicoCep.appendChild(li);
    });
}


// ==========================================
// PARTE 3 - MINI POKÉDEX
// ==========================================

const formPokemon = document.getElementById("form-pokemon");
const inputPokemon = document.getElementById("input-pokemon");
const btnPokemon = document.getElementById("btn-pokemon");
const statusPokemon = document.getElementById("status-pokemon");
const resultadoPokemon = document.getElementById("resultado-pokemon");

formPokemon.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = inputPokemon.value.trim().toLowerCase();

    // Limpar resultado anterior
    resultadoPokemon.replaceChildren();

    // Validar campo
    if (nome === "") {
        statusPokemon.textContent = "Digite o nome de um Pokémon.";
        statusPokemon.className = "status error";
        return;
    }

    // Estado: Carregando
    btnPokemon.disabled = true;
    statusPokemon.textContent = "Buscando Pokémon...";
    statusPokemon.className = "status";

    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`
        );

        // Verificar erros HTTP
        if (response.status === 404) {
            throw new Error("NOT_FOUND");
        }

        if (!response.ok) {
            throw new Error("Falha na conexão com a PokéAPI.");
        }

        const pokemon = await response.json();

        // Estado: Sucesso
        statusPokemon.textContent = "";
        resultadoPokemon.replaceChildren();

        // Criar card
        const card = document.createElement("article");
        card.className = "pokemon-card";

        // Imagem
        const imagem = document.createElement("img");
        imagem.src = pokemon.sprites.front_default || "";
        imagem.alt = `Imagem de ${pokemon.name}`;

        if (!pokemon.sprites.front_default) {
            imagem.hidden = true;
        }

        // Nome
        const titulo = document.createElement("h3");
        titulo.textContent = pokemon.name;

        // Tipos
        const tipos = document.createElement("div");
        tipos.className = "pokemon-types";

        pokemon.types.forEach(item => {
            const tipo = document.createElement("span");

            tipo.className = "type-badge";
            tipo.textContent = item.type.name;

            tipos.appendChild(tipo);
        });

        card.appendChild(imagem);
        card.appendChild(titulo);
        card.appendChild(tipos);

        resultadoPokemon.appendChild(card);

    } catch (erro) {
        console.error("Erro na PokéAPI:", erro);

        if (erro.message === "NOT_FOUND") {
            statusPokemon.textContent = "Pokémon não encontrado.";
        } else {
            statusPokemon.textContent =
                "Falha na conexão. Tente novamente.";
        }

        statusPokemon.className = "status error";

    } finally {
        btnPokemon.disabled = false;
    }
});
