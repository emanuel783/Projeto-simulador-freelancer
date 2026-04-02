// variável para armazenar o total
let total = 0;

// Arrow Function para atualizar o valor na tela
const atualizarTotal = () => {
    document.getElementById("total").textContent = total.toFixed(2);
};

// função para adicionar serviço
function adicionarServico(valor) {
    // convertendo valor
    const valorConvertido = parseFloat(valor);

    total += valorConvertido;

    atualizarTotal();
}

// função para limpar
function limparTotal() {
    total = 0;
    atualizarTotal();
}