// Lista de Exercícios - Aula 21

// Atividade 01: Escreva um loop for que exiba os números de 1 a 10 no console.
console.log("Exibindo números de 1 a 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Atividade 02: Crie um loop que exiba uma contagem regressiva de 10 até 0 e, ano final, exiba "Fim!"
console.log("Contagem regressiva de 10 até 0:");
for (let i = 10; i >= 0; i--) {
  console.log(i);
}
console.log("FIM!");

// Atividade 03: Exiba todos os números pares entre 0 e 20.
console.log("Exibindo números pares entre 0 e 20:");
for (let i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Atividade 04: Exiba todos os números ímpares entre 1 e 19.
console.log("Exibindo números ímpares entre 1 e 19:");
for (let i = 1; i < 20; i += 2) {
  console.log(i);
}

// Atividade 05: Dado um número const = 7, use umn for para imprimir a tabuada dele de 1 a 10 (ex: 7x1 = 7)
console.log("Exibindo a tabuada do número 7:");
const numero = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

// Atividade 06: Calcule e exiba a soma de todos os números de 1 a 100.
console.log("Calculando a soma de todos os números de 1 a 100:");
let soma = 0;
for (let i = 1; i <= 100; i++) {
  soma += i;
}
console.log(`A soma de todos os números de 1 a 100 é: ${soma}`);

// Atividade 08: Exiba todos os número ebtre 1 e 50 que sejam divisíveis por 3.
console.log("Exibindo números entre 1 e 50 divisíveis por 3:");
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}
