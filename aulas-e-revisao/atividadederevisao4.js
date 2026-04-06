let notas = [7.5, 8.5, 6.0, 9.0, 5.5, 8.0, 7.0, 9.5, 6.5, 8.5];

let soma = 0;
for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
let media = soma / notas.length;
console.log("Media: " + media.toFixed(2));

let notaMaisAlta = notas[0];
let notaMaisBaixa = notas[0];
for (let i = 1; i < notas.length; i++) {
    if (notas[i] > notaMaisAlta) {
        notaMaisAlta = notas[i];
    }
    if (notas[i] < notaMaisBaixa) {
        notaMaisBaixa = notas[i];
    }
}
console.log("Maior nota: " + notaMaisAlta);
console.log("Menor nota: " + notaMaisBaixa);

let acimaDaMedia = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] > media) {
        acimaDaMedia++;
    }
}
console.log("Acima da media: " + acimaDaMedia);

notas.push(7.8);
console.log("Notas atualizadas: " + notas);

let reprovados = 0;
for (let i = 0; i < notas.length; i++) {
    if (notas[i] < 8.0) {
        reprovados++;
    }
}
console.log("Reprovados: " + reprovados);