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
    



// Ex 2. Exibir posições

// Crie um array com 4 cores
// Mostre:
    
// “A cor Azul está na posição 0”