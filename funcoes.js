// Funções Nativas do JS
// Ajudam a manter um código limpo e organizado
// Evita muita repetição de Código
// Usamos principalmente quando trabalhamos com listas (array)

// Map -> Percorre uma lista e cria uma nova lista com base na condição

let numeros = [1, 2, 3, 4];

let numerosDobrados = numeros.map(function(num) { // esse "num" pode ser qualquer nome, pq é um auxiliar
    return num * 2;
});

console.log(numerosDobrados);

// Mesma função, mas agora com arrow function

let numerosDobradosArrow = numeros.map(num => num * 2);
console.log(numerosDobradosArrow);

// Quando precisamos usar o Return?
// Quando a função precisa ter mais de uma linha de código
// Ou quando queremos retornar um valor específico



// numeros.map(num => {
//     let resultado = num * 2;
//     return resultado;
// });

// FILTER -> Filtra os elementos da lista com base em uma condição

let numeros1 = [5, 10, 15, 20];

let maioresQueDez = numeros1.filter(num => num > 10);
console.log(maioresQueDez); // [15, 20]

// O filter não altera a lista original, ele cria uma nova lista



// Reduce -> Reduz os valores de um array (lista) para um único valor

let numeros2 = [1, 2, 3, 4];

// acumulador se chama total                                -> primeiro dentro do parênteses roxo
// variavel auxiliar se chama num                           -> segundo dentro do parênteses roxo
// 0 -> VALOR (e não posicionamento) inicial do acumulador  -> dps da vírgula
let soma = numeros2.reduce((total, num) => total + num, 0);

console.log(soma); // 10

// O reduce não altera a lista original, ele cria uma nova lista



// Find -> Retorna o primeiro elemento que atenda a condição

let produtos = [
    {
        id: 1,
        nome: "Teclado",
        preco: 50
    },
    {
        id: 2,
        nome: "Mouse",
        preco: 30
    }
];

let item = produtos.find(produto => produto.id === 2);
console.log(item);



// SPLIT -> Divide uma string em uma lista (array)

let frase = "JS é muito bom!!";

// Criando um array de palavras usando o split
let palavras = frase.split(" ");
console.log(palavras); // ["JS", "é", "muito", "bom!!"]



// TRIM -> Remove os espaços em branco do início e do fim de uma string

let nome = "    João    ";

let nomeLimpo = nome.trim();
console.log(nomeLimpo); // "João"
console.log(nome)



// Includes -> Verifica se um elemento existe em uma lista (array)

let frutas = ["Maçã", "Banana"];

let frutasIncludes = frutas.includes("Banana");

console.log(frutasIncludes);            // True (Verdadeiro)
console.log(frutas.includes("uva"));    // False (Falso)



// toLowerCase -> Converte uma string para minúsculo
// toUpperCase -> Converte uma string para maiúsculo

let nome1 = "Jonatas";
let cargo = "Lutador";

console.log(nome1.toLowerCase()); // kessia
console.log(cargo.toUpperCase()); // LUTADOR



// forEach -> Percorre TODOS os elementos do Array

let nomes2 = ["Pedro", "João", "Guilherme"];

nomes2.forEach(nomes2 => console.log("Seu nome é: ", nomes2));



// SOME -> Verifica se PELO MENOS UM elemento atende a condição

let numeros3 = [1, 3, 5, 8];

// se eu diviri um numero por 2 e o resto for igual a 0, então o número é par
// o operador % significa resto da divisão
// num % 2 === 0 -> significa: se o resto da divisão de num por 2 for igual a 0, então o número é par
let temPar = numeros3.some(num => num % 2 === 0);
console.log(temPar); // True (Verdadeiro)



// EVERY -> Verifica se TODOS os elementos atendem a condição

let numeros4 = [2, 4, 6, 8];

let todosPares = numeros4.every(num => num % 2 === 0);
console.log(todosPares); // True (Verdadeiro)



// SORT -> Ordena os elementos de um array

let numeros5 = [3, 5, 2, 4];
let letras2 = ["c", "a", "b"];

numeros5.sort((a, b) => a - b); // Para ordenar números
letras2.sort();                 // Para ordenar letras

console.log(numeros5); // [2, 3, 4, 5]
console.log(letras2); // ["a", "b", "c"]




// Reverse -> Inverte a ordem dos elementos de um array

let numeros6 = [1, 2, 3];

numeros6.reverse();

console.log(numeros6); // [3, 2, 1]



// Join -> Converte um array em uma string
// SPLIT (separa) e JOIN (junta tudo)

let palavras2 = ["JS", "é", "muito", "bom!!"];

let frase2 = palavras2.join(" ");
console.log(frase2); // "JS é muito bom!!"



// Push -> Adiciona um elemento no final do array
// Pop -> Remove o último elemento do array

let lista3 = ["A", "B", "C"];

lista3.push("D");
console.log(lista3); // ["A", "B", "C", "D"]

lista3.pop();
console.log(lista3); // ["A", "B", "C"]



// Shift -> Remove o primeiro elemento do array
// Unshift -> Adiciona um elemento no início do array

let lista4 = ["A", "B", "C"];

lista4.shift();
console.log(lista4); // ["B", "C"]

lista4.unshift("A");
console.log(lista4); // ["A", "B", "C"] 



// slice -> Cria uma cópia de uma parte do array
/*

    array.slice(inicio, fim)

    inicio -> onde começa 
    fim    -> onde termina (não inclui a posição(índice ou index))

*/


let numeros7 = [1, 2, 3, 4];

let parte = numeros7.slice(1, 3); // 1 e 3 são as posições do array

console.log(parte); // [2, 3] não pega a posião final (3)



// splice -> Remove ou substitui elementos do array
/*

    array.splice(index, count, item1,..., itemX)

    index -> onde começa 
    count -> quantos elementos remover
    item1...itemX -> elementos para adicionar

*/

// removendo elementos, sem adicionar
let numeros8 = [1, 2, 3, 4];

numeros8.splice(1, 1);
console.log(numeros8); // [1, 3, 4]


// removendo e adicionando mais dois elementos
let frutas2 = ["Banana", "Laranja", "Maçã", "Manga"];

frutas2.splice(0, 2, "Limão", "Kiwi");
console.log(frutas2); // ["Limão", "Kiwi", "Maçã", "Manga"]


// Adicionando elementos, sem remover
let frutasNovas = ["Banana", "Laranja", "Maçã", "Manga"];

frutasNovas.splice(1, 0, "Uva", "Pera");
console.log(frutasNovas); // ["Banana", "Uva", "Pera", "Laranja", "Maçã", "Manga"]



// REPLACE -> Substitui uma string por outra

let texto4 = "Olá mundo";

let novaFrase = texto4.replace("mundo", "Brasil"); // a primeira palavra "mundo" foi substituida por "Brasil"
console.log(novaFrase); // "Olá Brasil"




let textoP = document.getElementById("texto10");

let saudacao = prompt("Digite a saudação: ");

if (saudacao === "bom dia") {
    textoP.textContent = saudacao;
} else {
    textoP.textContent = "SEXTOUUUU";
}


