/*
Exercício 1.3
Faça um programa que leia 3 números, some-os e exiba 
a média entre eles.
*/

/*
prompt retorna valores do tipo string. Você precisa 
converter esses valores para números antes de realizar 
operações matemáticas.
*/
const num1 = parseFloat(prompt("Digite o primeiro número: "));
const num2 = parseFloat(prompt("Digite mais um número: "));
const num3 = parseFloat(prompt("Digite o último número: "));
//a média é a soma dos números dividida pela quantidade de números
// nesse caso, 3 números
const media = (num1 + num2 + num3) /3;

alert(`A média entre esses três números é: ${media.toFixed(2)}`); // toFixed(2) para limitar a 2 casas decimais

console.log("Numeros digitados: ", num1, num2, num3);
console.log("Média: ",media); // toFixed(2) para limitar a 2 casas decimais

5


