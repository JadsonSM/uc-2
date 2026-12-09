// 1 - Crie um objeto chamado "carro" com as seguintes propriedades: marca, modelo, ano e cor.
//  Atribua valores apropriados a cada propriedade e exiba as informações do carro no console.

/*
const carro = {
  marca: "Fiat",
  modelo: "Uno",
  ano: 2020,
  cor: "Vermelho"
};

// Exibindo as informações do carro no console

console.log("FICHA DO VEÍCULO");

console.log(`Marca: ${carro.marca}`);
console.log(`Modelo: ${carro.modelo}`);
console.log(`Ano: ${carro.ano}`);
console.log(`Cor: ${carro.cor}`);
*/

// EXERCÍCIO PRÁTICO - OBJETOS LITERAIS

/*
Crie um objeto chamado "livro" para cadastrar as informações de uma obroga.
O objeto devec possior as seguintes propriedades:
- título;
- autor;
- páginas;
- disponibilidade (bolean: true ou false).

Após declarar o objeto, exoba no terminal uma ficha formatada mostrando o valor de cada uma das propriedads usando console.log() e template literals.
*/

/*
const livro = {
  titulo: "Engenharia de Software",
  autor: "Ian Sommerville",
  paginas: 784,
  disponibilidade: true
};

console.log("FICHA DO LIVRO");
console.log(`Título: ${livro.titulo}`);
console.log(`Autor: ${livro.autor}`);
console.log(`Páginas: ${livro.paginas}`);
console.log(`Disponibilidade: ${livro.disponibilidade}`);
*/

/*
const celular = {
    marca: "Samsung",
    modelo: "Galaxy S26",
    bateria: 85,

 // Método (ação do objeto)

 ligarPara: function (nome) {
    console.log(`📞 Discando para ${nome}...`);}
};
    console.log(`Aparelho: ${celular.marca} ${celular.modelo}`);
    console.log(`Bateria: ${celular.bateria}%`);

// Executando o metódo

celular.ligarPara("Iago");
*/

// Exemplo: Acesso e atualização de valor do objeto

/*const aluno = {
    nome: "Jadson Medeiros",
    curso: "Desenvolvedor full stack",
    media: 6.5,
    matriculado: true
}

console.log(`Aluno: ${aluno.nome}`)
console.log(`Média inicial: ${aluno.media}`)

// Atuaalizando o valor da propriedade media

aluno.media = 8.0;
console.log(`Média atualizada após recuperação: ${aluno.media.toFixed(2)}`);
*/

//Exemplo: Objeto contndo um Array

const produto = {
    id: 101,
    nome: "Mouse Gamer Ergonomico",
    preco: 150.00,
    emEstoque: true,
    categorias: ["perfifericos", "hardware", "promocao"] // Propriedade do tipo Array
};

console.log(`Produto: ${produto.nome}`);
console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
console.log(`Primeira categoria: ${produto.categorias[0]}`);
console.log(`Total de categorias vinculadas: ${produto.categorias.length}`);
