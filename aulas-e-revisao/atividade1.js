// Classe para representar um funcionário
class Funcionario {
  constructor(nome, cargo, salario) {
      this.nome = nome;
      this.cargo = cargo;
      this.salario = parseFloat(salario);
  }
}

// Array para armazenar os funcionários
let funcionarios = [];

// Função para exibir o menu
function exibirMenu() {
  console.log("\n=== SISTEMA DE CADASTRO DE FUNCIONÁRIOS ===");
  console.log("1 - Cadastrar funcionário");
  console.log("2 - Listar todos os funcionários");
  console.log("3 - Funcionário com maior salário");
  console.log("4 - Funcionário com menor salário");
  console.log("0 - Sair");
  return prompt("Escolha uma opção: ");
}

// Função para cadastrar funcionário
function cadastrarFuncionario() {
  let nome = prompt("Digite o nome do funcionário: ");
  let cargo = prompt("Digite o cargo: ");
  let salario = prompt("Digite o salário: ");
  
  let funcionario = new Funcionario(nome, cargo, salario);
  funcionarios.push(funcionario);
  console.log("Funcionário cadastrado com sucesso!");
}

// Função para listar funcionários
function listarFuncionarios() {
  if (funcionarios.length === 0) {
      console.log("Nenhum funcionário cadastrado.");
      return;
  }
  
  console.log("\n--- LISTA DE FUNCIONÁRIOS ---");
  funcionarios.forEach((func, index) => {
      console.log(`${index + 1}. Nome: ${func.nome} | Cargo: ${func.cargo} | Salário: R$ ${func.salario.toFixed(2)}`);
  });
}

// Função para encontrar maior salário
function maiorSalario() {
  if (funcionarios.length === 0) {
      console.log("Nenhum funcionário cadastrado.");
      return;
  }
  
  let maior = funcionarios[0];
  for (let func of funcionarios) {
      if (func.salario > maior.salario) {
          maior = func;
      }
  }
  
  console.log(`\nFuncionário com maior salário:`);
  console.log(`Nome: ${maior.nome} | Cargo: ${maior.cargo} | Salário: R$ ${maior.salario.toFixed(2)}`);
}

// Função para encontrar menor salário
function menorSalario() {
  if (funcionarios.length === 0) {
      console.log("Nenhum funcionário cadastrado.");
      return;
  }
  
  let menor = funcionarios[0];
  for (let func of funcionarios) {
      if (func.salario < menor.salario) {
          menor = func;
      }
  }
  
  console.log(`\nFuncionário com menor salário:`);
  console.log(`Nome: ${menor.nome} | Cargo: ${menor.cargo} | Salário: R$ ${menor.salario.toFixed(2)}`);
}

// Programa principal
function executarPrograma() {
  let opcao;
  
  do {
      opcao = exibirMenu();
      
      switch(opcao) {
          case "1":
              cadastrarFuncionario();
              break;
          case "2":
              listarFuncionarios();
              break;
          case "3":
              maiorSalario();
              break;
          case "4":
              menorSalario();
              break;
          case "0":
              console.log("Programa encerrado.");
              break;
          default:
              console.log("Opção inválida!");
      }
  } while (opcao !== "0");
}

