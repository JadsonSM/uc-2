// ESTRUTURA DE SWITCH

/*
switch (valor) {
    case "esperado":{
        console.log("Valor esperado");
        break;
    }
}
*/

/*
const fruta = "banana";

switch (fruta) {
    case "banana":
        console.log("Você escolheu uma banana."); //Lá ele
        break;
}
*/

/*
const fruta = "maçã";

switch (fruta) {
    case "banana":
        console.log("Você escolheu uma banana.");
        break;
    case "maçã":
        console.log("Você escolheu uma maçã.");
        break;
    default:
        console.log("Fruta não reconhecida.");
}
*/

/*
const fruta = "maçã";

switch (fruta) {
    case "maçã":
        console.log("Você escolheu uma maçã.");
        break;
    case "banana":
        console.log("Você escolheu uma banana.");
        break;
    default:
        console.log("Fruta não reconhecida.");
}
*/

const qualquer = "onça";

switch (qualquer) {
  case "maçã":
  case "banana":
  case "uva": {
    console.log("comida.");
    break;
  }
  case "gato":
  case "cavalo":
  case "cachorro": {
    console.log("animal.");
    break;
  }
  case "bicicleta":
  case "carro":
  case "moto": {
    console.log("Veículo.");
    break;
  }
  default: {
    console.log("Valor não reconhecida.");
  }
}
