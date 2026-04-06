    class Funcionario {
        constructor(nome, cargo, salario) {
            this.nome = nome;
            this.cargo = cargo;
            this.salario = parseFloat(salario);
        }
    }
    let funcionarios = [];

    function exibirMenu() {
        console.log("\n=== SISTEMA DE CADASTRO DE FUNCIONÁRIOS ===");
        console.log("1 - Cadastrar funcionário");
        console.log("2 - Listar todos os funcionários");
        console.log("3 - Editar funcionário");
        console.log("4 - Excluir funcionário");
        console.log("5 - Funcionário com maior salário");
        console.log("6 - Funcionário com menor salário");
        console.log("0 - Sair");
        return prompt("Escolha uma opção: ");
    }

    function cadastrarFuncionario() {
        let nome = prompt("Nome do funcionário: ");
        let cargo = prompt("Cargo: ");
        let salario = prompt("Salário: ");
        
        funcionarios.push(new Funcionario(nome, cargo, salario));
        console.log("Cadastro realizado com sucesso!");
    }

    function listarFuncionarios() {
        if (funcionarios.length === 0) {
            console.log("Lista vazia.");
            return;
        }
        
        console.log("\n--- FUNCIONÁRIOS CADASTRADOS ---");
        funcionarios.forEach((func, index) => {
            console.log(`${index + 1}. ${func.nome} - ${func.cargo} - R$ ${func.salario.toFixed(2)}`);
        });
    }

    function editarFuncionario() {
        listarFuncionarios();
        if (funcionarios.length === 0) return;
        
        let posicao = parseInt(prompt("Digite o número do funcionário que deseja editar: ")) - 1;
        
        if (posicao < 0 || posicao >= funcionarios.length) {
            console.log("Posição inválida.");
            return;
        }
        
        let func = funcionarios[posicao];
        console.log(`\nDados atuais: ${func.nome} - ${func.cargo} - R$ ${func.salario}`);
        
        let novoNome = prompt(`Novo nome (atual: ${func.nome}): `);
        let novoCargo = prompt(`Novo cargo (atual: ${func.cargo}): `);
        let novoSalario = prompt(`Novo salário (atual: ${func.salario}): `);
        
        if (novoNome) func.nome = novoNome;
        if (novoCargo) func.cargo = novoCargo;
        if (novoSalario) func.salario = parseFloat(novoSalario);
        
        console.log("Dados atualizados com sucesso!");
    }

    function excluirFuncionario() {
        listarFuncionarios();
        if (funcionarios.length === 0) return;
        
        let posicao = parseInt(prompt("Digite o número do funcionário que deseja excluir: ")) - 1;
        
        if (posicao < 0 || posicao >= funcionarios.length) {
            console.log("Posição inválida.");
            return;
        }
        
        let confirmacao = prompt(`Tem certeza que deseja excluir ${funcionarios[posicao].nome}? (s/n): `);
        
        if (confirmacao.toLowerCase() === 's') {
            funcionarios.splice(posicao, 1);
            console.log("Funcionário removido com sucesso!");
        } else {
            console.log("Exclusão cancelada.");
        }
    }

    function maiorSalario() {
        if (funcionarios.length === 0) {
            console.log("Nenhum funcionário cadastrado.");
            return;
        }
        
        let maior = funcionarios.reduce((prev, current) => prev.salario > current.salario ? prev : current);
        console.log(`Maior salário: ${maior.nome} - R$ ${maior.salario.toFixed(2)}`);
    }

    function menorSalario() {
        if (funcionarios.length === 0) {
            console.log("Nenhum funcionário cadastrado.");
            return;
        }
        
        let menor = funcionarios.reduce((prev, current) => prev.salario < current.salario ? prev : current);
        console.log(`Menor salário: ${menor.nome} - R$ ${menor.salario.toFixed(2)}`);
    }

    function executarPrograma() {
        let opcao;
        
        do {
            opcao = exibirMenu();
            
            switch(opcao) {
                case "1": cadastrarFuncionario(); break;
                case "2": listarFuncionarios(); break;
                case "3": editarFuncionario(); break;
                case "4": excluirFuncionario(); break;
                case "5": maiorSalario(); break;
                case "6": menorSalario(); break;
                case "0": console.log("Encerrando..."); break;
                default: console.log("Opção inválida!");
            }
        } while (opcao !== "0");
    }

 