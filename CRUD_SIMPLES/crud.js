const fs = require ("fs");
const prompt = require ("prompt-sync")();

function menu(){
    console.log("\nMenu de contatos:");
    console.log("\n1- Adicionar contatos:");
    console.log("\n2- Listar contatos:");
    console.log("\n3- Atualizar contatos:");
    console.log("\n4- Excluir contatos:");
    console.log("\n5- Sair:");
}

function main(){
    do{
        menu();
        opcao = prompt("escolha a opção:");
        switch (opcao){
            case "1":
                adicionar();
                break;
            case "2":
                listar();
                break;
            case "3":
                atualizar();
                break;
                case"4":
                    excluir();
                    break;
            case "5":
                console.log("Saindo...");
                break;
            default:
                console.log("Opção inválida!");
        }
    } while (opcao !== "5");
}

// Função para adicionar um contato
function lerDados(){
    const dados = fs .readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados || "[]"
    );// Retorna um array vazio se o arquivo estiver vazio
}
function adicionar(){
    const nome = prompt("Digite o nome do contato: ");
    const telefone = prompt("Digite o telefone do contato: ");
    const contatos = lerDados();
    contatos.push({ nome, telefone });
    salvarDados(contatos);
    console.log("contato adicionado com sucesso!");
}
function listar(){
    const contatos = lerDados();
    console.log("Contatos: ");
    contatos.forEach((contato, index) => {
        console.log(`${index + 1}. ${contato.nome} - ${contato.telefone}`);
    });
}