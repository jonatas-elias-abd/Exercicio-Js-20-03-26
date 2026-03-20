// Lista de produtos
const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 150 },
    { id: 3, nome: "Teclado", preco: 200 },
    { id: 4, nome: "Monitor", preco: 1200 }
];


// Filtrar produtos com preço acima de 500
const produtosCaros = produtos.filter(produto => produto.preco > 500); 


// Encontrar o primeiro produto chamado "Mouse"
const mouse = produtos.find(produto => produto.nome === "Mouse");


// Criar um array apenas com os nomes dos produtos
const nomesProdutos = produtos.map(produto => produto.nome);


// Somar todos os preços dos produtos usando reduce
const totalPreco = produtos.reduce((total, produto) => total + produto.preco, 0);


// Retorno:

console.log(produtosCaros); // [{ id: 1, nome: "Notebook", preco: 3500 }, { id: 4, nome: "Monitor", preco: 1200 }]
console.log(mouse); // { id: 2, nome: "Mouse", preco: 150 }
console.log(nomesProdutos); // ["Notebook", "Mouse", "Teclado", "Monitor"]
console.log(`O valor total dos produtos é: R$ ${totalPreco},00`); // O valor total dos produtos é: R$ 5050,00







// Ex. 1 Lista numerada

// Crie um array com 5 nomes
// Mostre no console assim:
    

//      `0 - Ana`
    
//      `1 - Carlos`
    
lista = ["Ana", "Carlos", "Pedro", "João", "Guilherme"];

lista.forEach((lista, index) => console.log(`${index} - ${lista}`)); // para mostrar o numero da posição, usamos o index






// Ex 2. Exibir posições

// Crie um array com 4 cores
// Mostre:
    

cores = ["Azul", "Vermelho", "Verde", "Amarelo"];

cores.forEach((cores, index) => console.log(`A cor ${cores} está na posição ${index}`));
// “A cor Azul está na posição 0”





// Ex 3. Primeiro e último

// - Crie um array com 5 valores
// - Mostre apenas o primeiro e o último usando índice

diasDaSemana = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

console.log(diasDaSemana[0]); // Primeiro valor
console.log(diasDaSemana[6]); // Último valor






// Ex 4. Contagem de itens

// - Crie um array com frutas
frutas = ["Banana", "Laranja", "Maçã", "Manga"];

// - Mostre quantos itens existem usando `.length`
console.log(frutas.length);




// ### 1. Filtrar por posição

// - Crie um array de números
// - Mostre apenas os que estão em posições pares (índice par)

numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

numeros.forEach((numeros, index) => {
    if (index % 2 === 0) {
        console.log(numeros);
    }
});