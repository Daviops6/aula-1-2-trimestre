//Criando o array frutas
let frutas = ['Maçã', 'Banana', 'laranja', 'Uva'];

console.log(frutas);

//Mostrando o tamanho do arry "Frutas"

console.log("o tamanho do array 'fruta é de : " + frutas.length);

//Mostrando o um elemento expecifico no array "frutas"

console.log(frutas[3]);

//Inserindo um novo elemento com push

console.log(frutas.push('Uva'));
console.log(frutas);
console.log('O novo tamanho do array é ', frutas.length);

//Interando sobre o array frutas com FOR
for (let i = 0; i < frutas.length; i++) {
  console.log('Na posicao' + i + 'temos a fruta: ' +frutas[i]);
}
