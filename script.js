
// =====================================
// ELEMENTOS DO HTML
// =====================================

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertButton = document.getElementById("convertButton");
const swapButton = document.getElementById("swapButton");

const result = document.getElementById("result");
const rateDate = document.getElementById("rateDate");
const status = document.getElementById("status");

const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");
const chartStatus = document.getElementById("chartStatus");

// =====================================
// HISTÓRICO DE CONVERSÕES
// =====================================

// Recupera o histórico salvo no navegador
let history = JSON.parse(
    localStorage.getItem("conversionHistory") || "[]"
);

// Formata valores monetários
function formatCurrency(value, currency) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: currency
    });
}

// Salva uma conversão
function saveHistory(amount, from, to, converted) {

    const conversion = {
        amount: amount,
        from: from,
        to: to,
        converted: converted,
        date: new Date().toLocaleString("pt-BR")
    };

    // Adiciona a conversão mais recente no início
    history.unshift(conversion);

    // Mantém somente as últimas 10
    history = history.slice(0, 10);

    // Salva no armazenamento local
    localStorage.setItem(
        "conversionHistory",
        JSON.stringify(history)
    );

    displayHistory();
}

// Exibe o histórico na tabela
function displayHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML = `
            <tr>
                <td colspan="3">
                    Nenhuma conversão realizada.
                </td>
            </tr>
        `;

        return;
    }

    history.forEach(item => {

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        const originalCell = document.createElement("td");
        const resultCell = document.createElement("td");

        dateCell.textContent = item.date;

        originalCell.textContent =
            `${formatCurrency(item.amount, item.from)} → ${item.to}`;

        resultCell.textContent =
            formatCurrency(item.converted, item.to);

        row.append(dateCell, originalCell, resultCell);

        historyList.appendChild(row);

    });
}

// Limpa o histórico
clearHistory.addEventListener("click", () => {

    if (confirm("Deseja apagar todo o histórico?")) {

        history = [];

        localStorage.removeItem("conversionHistory");

        displayHistory();

    }

});

// =====================================
// CONVERSOR DE MOEDAS
// =====================================

async function convertCurrency() {

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        result.textContent = "Digite um valor maior que zero.";
        rateDate.textContent = "";
        return;
    }

    convertButton.disabled = true;
    convertButton.textContent = "Consultando...";

    status.textContent = "Buscando cotação...";

    try {

        let exchangeRate;
        let date;

        // Se as moedas forem iguais, a taxa será 1
        if (from === to) {

            exchangeRate = 1;
            date = "Conversão na mesma moeda";

        } else {

            // Consulta a cotação na API Frankfurter
            const url =
                `https://api.frankfurter.dev/v2/rate/${from}/${to}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Não foi possível consultar a cotação.");
            }

            const data = await response.json();

            exchangeRate = data.rate;
            date = data.date;

        }

        // Realiza o cálculo
        const convertedAmount = amount * exchangeRate;

        // Exibe o resultado
        result.textContent =
            formatCurrency(convertedAmount, to);

        rateDate.textContent =
            `1 ${from} = ${exchangeRate.toFixed(6)} ${to}`;

        status.textContent =
            `Data da cotação: ${date}`;

        // Registra no histórico
        saveHistory(amount, from, to, convertedAmount);

    } catch (error) {

        result.textContent =
            "Erro ao realizar a conversão.";

        status.textContent =
            "Verifique sua conexão e tente novamente.";

        console.error(error);

    } finally {

        convertButton.disabled = false;
        convertButton.textContent = "Converter agora";

    }

}

// Botão converter
convertButton.addEventListener("click", convertCurrency);

// Inverte as moedas
swapButton.addEventListener("click", () => {

    const previous = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = previous;

    convertCurrency();

});

// =====================================
// GRÁFICO DE VARIAÇÃO DO DÓLAR
// =====================================

let dollarChart = null;

// Calcula a data de 30 dias atrás
function getDateDaysAgo(days) {

    const date = new Date();

    date.setDate(date.getDate() - days);

    return date.toISOString().split("T")[0];

}

// Busca os dados históricos
async function loadDollarChart() {

    chartStatus.textContent = "Carregando gráfico...";

    try {

        const startDate = getDateDaysAgo(30);

        const endDate = new Date()
            .toISOString()
            .split("T")[0];

        // Busca a série histórica USD para BRL
        const url =
            `https://api.frankfurter.dev/v2/rates` +
            `?from=${startDate}&to=${endDate}` +
            `&base=USD&quotes=BRL`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erro ao buscar histórico do dólar.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("Não existem dados para o período.");
        }

        // Organiza datas e cotações
        const labels = data.map(item => {

            const [year, month, day] = item.date.split("-");

            return `${day}/${month}`;

        });

        const rates = data.map(item => item.rate);

        // Destrói o gráfico anterior, se existir
        if (dollarChart) {
            dollarChart.destroy();
        }

        // Cria o novo gráfico
        const ctx = document
            .getElementById("dollarChart")
            .getContext("2d");

        dollarChart = new Chart(ctx, {

            type: "line",

            data: {

                labels: labels,

                datasets: [{

                    label: "Dólar em reais (R$/US$)",

                    data: rates,

                    borderColor: "#2563eb",

                    backgroundColor: "rgba(37, 99, 235, 0.12)",

                    borderWidth: 3,

                    fill: true,

                    tension: 0.35,

                    pointRadius: 3,

                    pointBackgroundColor: "#2563eb"

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: true
                    },

                    tooltip: {

                        callbacks: {

                            label: function(context) {

                                return "R$ " +
                                    context.parsed.y.toFixed(4)
                                    .replace(".", ",");

                            }

                        }

                    }

                },

                scales: {

                    y: {

                        title: {
                            display: true,
                            text: "Valor em reais (R$)"
                        }

                    },

                    x: {

                        title: {
                            display: true,
                            text: "Data"
                        }

                    }

                }

            }

        });

        chartStatus.textContent =
            "Gráfico atualizado com " +
            data.length +
            " cotações disponíveis.";

    } catch (error) {

        chartStatus.textContent =
            "Não foi possível carregar o gráfico.";

        console.error(error);

    }

}

// =====================================
// INICIALIZAÇÃO
// =====================================

// Mostra o histórico salvo
displayHistory();

// Carrega o gráfico
loadDollarChart();

// Realiza a primeira conversão
convertCurrency();
