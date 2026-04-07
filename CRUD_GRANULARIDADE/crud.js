const fs = require ("fs");
const prompt = require ("prompt-sync")();

//menu
function menu(){
    console.log("\nMenu de contatos:");
    console.log("\n1- Adicionar contatos:");
    console.log("\n2- Listar contatos:");
    console.log("\n3- Atualizar contatos:");
    console.log("\n4- Excluir contatos:");
    console.log("\n5- Sair:");
}

// escolha de grupo
function escolherGrupo(){
    console.log("\nTipo de Contato:");
    console.log("1. Aluno");
    console.log("2. Professor");

    const opcaoGrupo = prompt("Escolha: ");
    if (opcaoGrupo === "1") return "aluno";
    if (opcaoGrupo === "2") return "professor";

    console.log("Opção inválida!");
    return null;
} 

//leitura do json   
function lerDados(){
    const dados = fs .readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados || "[]"
    );// Retorna um array vazio se o arquivo estiver vazio
}
//salvar no json
function salvarDados(dados){
    fs.writeFileSync("contatos.json", JSON.stringify(dados, null, 2));
}
//adicionar contato
function adicionar(){
    const grupo = escolherGrupo();
    if (!grupo) return; // (!grupo) == (grupo === null || grupo === undefined)

    const nome = prompt("Nome: ");
    const telefone = prompt("Telefone: ");

    const dados = lerDados();
    dados[grupo].push({ grupo, nome, telefone });

    salvarDados(dados);
    console.log("Contato adicionado com sucesso!");

}

//listar contatos
function listar(){
    const grupo = escolherGrupo();
    if (!grupo) return;

    const dados = lerDados();

    console.log(`\n Lista de ${grupo.toUpperCase}:`);
    dados[grupo].forEach((contato, index) => {
        console.log(`${index + 1}. Nome: ${contato.nome}, Telefone: ${contato.telefone}`);
    });
}

//atualizar contato
function atualizar(){
    const grupo = escolherGrupo();
    if (!grupo) return;

    const dados = lerDados();

    