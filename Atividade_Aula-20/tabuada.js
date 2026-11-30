import PromptSync from "prompt-sync";

const input = PromptSync();

const numero = Number(input("Insira qual o número da tabuada que você quer saber: "))

for (let i = 0; i <= 9; i++){
    console.log(`${numero} x ${i} = ${numero * i}`)
}