const readline = require("readline");

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});
rl.question("Digite um genero de filme que quer assistir(Ação, Terror, Animação, Comédia): " ,(filme)=>{
filme =filme
switch(filme){
case (filme="Ação"):
console.log("Sala 1")
break
case (filme="Comédia"):
console.log("Sala 2")
break
case (filme="Terror"):
console.log("Sala 3")
break
case (filme="Animação"):
console.log("Sala 4")
break
default:
console.log("Genero desconhecido")
}
rl.close()
})
//ATIVIDADE 1 
