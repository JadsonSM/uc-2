import PromptSync from "prompt-sync";

const input = PromptSync()

const lado_A = input("Insira o número do Lado A: ")
const lado_B = input("Insira o número do Lado B: ")
const lado_C = input("Insira o número do Lado C: ")

if (lado_A === lado_B && lado_B === lado_C){
   console.log("Esse é um triângulo Equiláreto!")
} else if( lado_A === lado_B || lado_B === lado_C || lado_A === lado_C){
   console.log("Esse é um triângulo Isóseles!")
} else {
   console.log("Esse é um triângulo Escaleno!")
}

// for (let i = 1; i <=5; i ++){
//    console.log(i);
// }