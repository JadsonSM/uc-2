const rl = require("node:readline")
const prompt = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

prompt.question("Digite um número e veja a tabuada: ", (answer) => {
  const numero = Number.parseInt(answer);
  if (isNaN(numero)) {
    console.log("Por favor, digite um número válido.");
  } else {
    console.log(`A Tabuada do ${numero} é: `);
    for (let i = 1; i <= 10; i++) {
      console.log(`${numero} x ${i} = ${numero * i}`);
    }
  }
  prompt.close();
});
