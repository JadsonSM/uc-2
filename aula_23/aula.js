/*
function saudacao() {
    console.log("Olá, seja bem-vindo ao JavaScript!");
}
saudacao();
*/

// function somar(a, b) {
//     let resultado = a + b;

//     console.log("O resultado da soma é: " + resultado);
// }

// somar(8, 10);

/*Explicação
a e b são parametros da função.
8 e 10 são argumentos enviados na chamada da função.
O programa realizar a soma e aprenseta o resultado no console.
*/

/*
function calcularMedia(nota1, nota2, nota3) {
    let media = (nota1 + nota2 + nota3) / 3;
     console.log("A média do aluno é: " + media.toFixed(2));
 }

calcularMedia(6, 8, 9);

*/

/* Explicação: a função calcularMedia recebe três parâmetros (nota1, nota2 e nota3) que representam as notas de um aluno. 
A função calcula a média dessas notas e exibe o resultado no console, formatado com duas casas decimais usando o método toFixed(2).
No exemplo, a função é chamada com os argumentos 5, 8 e 8, resultando na média do aluno.*/

// function verificarNumero(numero) {
//     if (numero % 2 === 0) {
//         console.log("O número " + numero + " é PAR.");
//     } else {
//         console.log("O número " + numero + " é ÍMPAR.");
//     }
// }

// verificarNumero(19);

// function tabuada(numero) {
//     let contador = 1;
//     while (contador <= 10) {
//        console.log(numero + " x " + contador + " = " + (numero * contador));
//        contador++;
//     }
// }

// tabuada(4);

// function multiplicar(a, b) {
//     let resultado = a * b;
//     return resultado;
// }

// let total = multiplicar(3, 8);
// console.log("O resultado da multiplicação é: " + total);

// function verificarMedia(media) {
//   if (media < 0 || media > 10) {
//     return "Informe uma nota válida entre 0 e 10.";
//   } else if (media >= 7) {
//     return "Aprovado";
//   } else if (media >= 5) {
//     return "Recuperação";
//   } else {
//     return "Reprovado";
//   }
// }
// console.log(verificarMedia(11));


// function calcularDesconto(preco) {
//     let desconto = preco * 0.10;
//     let precoFinal = preco - desconto;
//     return precoFinal;
// }

// let resultado = calcularDesconto(350);
// console.log("O preço final com desconto é: R$ " + resultado.toFixed(2));

function encontrarMaiorValor(a, b, c) {
    let maior = a;
    if (b > maior) {
        maior = b;
    }
    if (c > maior) {
        maior = c;
    }
    return maior;
}

let resultado = encontrarMaiorValor(18, 80, 55);
console.log("O maior valor é: " + resultado);   