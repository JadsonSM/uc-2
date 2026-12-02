import PromptSync from "prompt-sync";
// ATIVIDADE 5: Verificação de senha
{
  const input = PromptSync();
  console.log("Digite a senha para acessar o sistema!");
  const senha = Number(input("Insira a senha: "));

  if (senha === 1234) {
    console.log("Acesso permitido.");
  } else {
    console.log("Senha incorreta. Tente novamente.");
  }
}
// ATIVIDADE 6: Maior entre dois números
{
  const input = PromptSync();
  console.log("Descubra qual é o número maior: ");

  const numero1 = Number(input("Digite um número: "));
  const numero2 = Number(input("Digite outro número: "));

  if (numero1 > numero2) {
    console.log(`O numero ${numero1} é maior que o numero ${numero2}.`);
  } else if (numero1 < numero2) {
    console.log(`O número ${numero1} é menor que o número ${numero2}. `);
  } else {
    console.log("Os números são iguais.");
  }
}
// ATIVIDADE 7: Verificação de Temperatura
{
  const input = PromptSync();
  console.log("Qual é o clima de acordo com a temperatura?");
  const temperatura = Number(input("Digite a temperatura: "));

  if (temperatura >= 32) {
    console.log("Está quente!");
  } else {
    console.log("Está agradável!");
  }
}
// Atividade 8: Desconto em uma compra
{
  const input = PromptSync();
  const valorCompra = Number(input("Digite o valor da compra: "));

  if (valorCompra >= 100) {
    console.log("Cliente recebeu 10% de desconto.");
  } else {
    console.log("Cliente não recebeu desconto.");
  }
}
