// ATIVIDADE 3
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  readline.question('Digite um código: ', (produtos) => {
    const codigoProduto1 = "A1";
    const codigoProduto2 = "B2";
    const codigoProduto3 = "C3";
    switch (produtos) {
      case codigoProduto1:
        console.log("Você escolheu: Batata Chips");
        break;
      case codigoProduto2:
        console.log("Você escolheu: Amendoim");
        break;
      case codigoProduto3:
        console.log("Você escolheu: Refrigerante");
        break;
      default:
        console.log('Gênero desconhecido!');
    }
    readline.close();
  });
  