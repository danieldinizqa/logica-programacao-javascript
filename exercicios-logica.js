// Exercício 1 — Entendendo Variáveis e Valores
let nomeProduto = "Notebook Alienware M18 r1";
let estoque = 8;
let preco = 3500.00;
console.log(`O produto ${nomeProduto} custa R$ ${preco} e temos ${estoque} unidades em estoque.`);

// Exercício 2 — Condicionais: Produto Disponível ou Não
function verificarEstoque(quantidade) {
    if (quantidade > 0) return "Produto disponível";
    return "Produto esgotado";
}

// Exercício 3 — Verificar Idade para Cadastro
function validarCadastro(idade) {
    if (idade >= 18) return "Cadastro aprovado";
    if (idade >= 13) return "Cadastro permitido com responsável";
    return "Cadastro não permitido";
}

// Exercício 4 — Calculando Valor Final de Compra
let soma = 50 + 30 + 20;
let desconto = soma * 0.10;
let valorFinal = soma - desconto;
console.log(`Valor total: R$ ${soma}. Com 10% de desconto: R$ ${valorFinal}`);

// Exercício 5 — Repetição: Listar Números Pares (1 a 20)
console.log("Números pares de 1 a 20:");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) console.log(i);
}

// Exercício 6 — Simular Busca de Produto
const catalogo = ["camiseta", "notebook", "mouse", "cadeira"];
function buscarProduto(nome) {
    return catalogo.includes(nome.toLowerCase()) ? "Produto encontrado" : "Produto não encontrado";
}

// Exercício 7 — Encontrar o Maior Preço
const precos = [10, 50, 30, 80, 20];
const maiorPreco = Math.max(...precos);
console.log(`O maior preço da lista é: ${maiorPreco}`);

// Exercício 8 — Criar Função: Calcular Média
const calcularMedia = (n1, n2, n3) => (n1 + n2 + n3) / 3;

// Exercício 9 — Função para Validar Email
function validarEmail(email) {
    return email.includes("@") ? "Email válido" : "Email inválido";
}

// Exercício 10 — Contagem Regressiva
console.log("Contagem regressiva:");
for (let i = 10; i >= 0; i--) {
    console.log(i);
}

// Exercício 11 — Ordenar Lista de Preços
const listaDesordenada = [35, 10, 90, 22, 5];
console.log("Preços ordenados:", listaDesordenada.sort((a, b) => a - b));

// Exercício 12 — Soma de 1 a 100
let somaTotal = 0;
for (let i = 1; i <= 100; i++) {
    somaTotal += i;
}
console.log(`A soma de 1 a 100 é: ${somaTotal}`);

// Exercício 13 — Verificar se o Número é Primo
function ePrimo(num) {
    if (num <= 1) return "Não é primo";
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return "Não é primo";
    }
    return "É primo";
}

// Exercício 14 — Contar Vogais em uma Frase
function contarVogais(frase) {
    const vogais = frase.match(/[aeiou]/gi);
    const total = vogais ? vogais.length : 0;
    return `A frase contém ${total} vogais.`;
}

// Exercício 15 — Função que Verifica se número é Par ou Ímpar
const verificarParImpar = (num) => (num % 2 === 0 ? "Par" : "Ímpar");