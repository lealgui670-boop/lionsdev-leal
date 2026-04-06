class Filme {
    constructor(titulo, diretor, ano, genero) {
        this.titulo = titulo;
        this.diretor = diretor;
        this.ano = parseInt(ano);
        this.genero = genero;   
    }
}

let filmes = [];

function mostrarMenu() {
    console.log("\n=== CATÁLOGO DE FILMES ===");
    console.log("1 - Cadastrar filme");
    console.log("2 - Listar filmes");
    console.log("3 - Editar filme");
    console.log("4 - Excluir filme");
    console.log("0 - Sair");
    return prompt("Escolha: ");
}

function cadastrarFilme() {
    let titulo = prompt("Título do filme: ");
    let diretor = prompt("Diretor: ");
    let ano = prompt("Ano de lançamento: ");
    let genero = prompt("Gênero: ");
    
    filmes.push(new Filme(titulo, diretor, ano, genero));
    console.log("Filme adicionado ao catálogo!");
}

function listarFilmes() {
    if (filmes.length === 0) {
        console.log("Catálogo vazio.");
        return;
    }
    
    console.log("\n--- MEUS FILMES ---");
    filmes.forEach((filme, index) => {
        console.log(`${index + 1}. "${filme.titulo}" (${filme.ano}) - Dir: ${filme.diretor} - ${filme.genero}`);
    });
}

function editarFilme() {
    listarFilmes();
    if (filmes.length === 0) return;
    
    let num = parseInt(prompt("Número do filme para editar: ")) - 1;
    
    if (num < 0 || num >= filmes.length) {
        console.log("Número inválido.");
        return;
    }
    
    let filme = filmes[num];
    console.log(`\nEditando: ${filme.titulo}`);
    
    let novoTitulo = prompt(`Novo título (Enter para manter "${filme.titulo}"): `);
    let novoDiretor = prompt(`Novo diretor (Enter para manter "${filme.diretor}"): `);
    let novoAno = prompt(`Novo ano (Enter para manter "${filme.ano}"): `);
    let novoGenero = prompt(`Novo gênero (Enter para manter "${filme.genero}"): `);
    
    if (novoTitulo) filme.titulo = novoTitulo;
    if (novoDiretor) filme.diretor = novoDiretor;
    if (novoAno) filme.ano = parseInt(novoAno);
    if (novoGenero) filme.genero = novoGenero;
    
    console.log("Filme atualizado!");
}

function excluirFilme() {
    listarFilmes();
    if (filmes.length === 0) return;
    
    let num = parseInt(prompt("Número do filme para excluir: ")) - 1;
    
    if (num < 0 || num >= filmes.length) {
        console.log("Número inválido.");
        return;
    }
    
    let confirma = prompt(`Remover "${filmes[num].titulo}"? (s/n): `);
    
    if (confirma.toLowerCase() === 's') {
        filmes.splice(num, 1);
        console.log("Filme removido do catálogo.");
    }
}

function iniciarSistema() {
    let opcao;
    
    do {
        opcao = mostrarMenu();
        
        switch(opcao) {
            case "1": cadastrarFilme(); break;
            case "2": listarFilmes(); break;
            case "3": editarFilme(); break;
            case "4": excluirFilme(); break;
            case "0": console.log("Até logo!"); break;
            default: console.log("Opção não reconhecida.");
        }
    } while (opcao !== "0");
}

