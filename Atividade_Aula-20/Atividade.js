import PromptSync from "prompt-sync";
// ATIVIDADE 5: Verificação de senha
{
  const input = PromptSync();
  const senha = Number(input("Insira a senha: "));

  if (senha === 1234) {
    console.log("Acesso permitido.");
  } else {
    console.log("Acesso negado.");
  }
}
// ATIVIDADE 6: Maior entre dois números
{
  const input = PromptSync();

  const numero1 = input("Digite um número: ");
  const numero2 = input("Digite outro número: ");

  if (numero1 > numero2) {
    console.log(`O numero ${numero1} é maior que o numero ${numero2}.`);
  } else if (numero1 < numero2) {
    console.log(`O número ${numero1} é menor que o número ${numero2}. `);
  } else {
    console.log("Os números são iguais.");
  }
}
// ATIVIDADE 7: Verificação de Temperatura

const temperatura = 32;

if (temperatura >= 30) {
  console.log("Está quente!");
} else {
  console.log("Está agradável!");
}

// Atividade 8: Desconto em uma compra
const valorCompra = 150;

if (valorCompra >= 100) {
  console.log("Cliente recebeu 10% de desconto.");
} else {
  console.log("Cliente não recebeu desconto.");
}
