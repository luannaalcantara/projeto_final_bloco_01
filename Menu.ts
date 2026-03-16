import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { ProdutoSkinCare } from "./src/model/ProdutoSkinCare";
import { ProdutoMaquiagem } from "./src/model/ProdutoMaquiagem";

export function main() {

    let opcao: number;
    //const produto = new Produto(1, "Protetor Solar", 89.90, 20);
    // produto.visualizar();
    const produtoskincare = new ProdutoSkinCare(1, "Protetor", 89.90, 20, "Mista")
    produtoskincare.visualizar();

    const produtomaquiagem = new ProdutoMaquiagem(1, "Batom 24 horas", 39.90, 15, "Batom Matte", "Marrom");
    produtomaquiagem.visualizar();

    while (true) {
        console.log("**************************************");
        console.log("          BONITADEPELE STORE          ");
        console.log("         E-commerce de Beleza         ");
        console.log("**************************************");
        console.log("       1 - Cadastrar Produto          ");
        console.log("       2 - Listar Produtos            ");
        console.log("       3 - Buscar Produto             ");
        console.log("       4 - Atualizar Produto          ");
        console.log("       5 - Deletar Produto            ");
        console.log("       6 - Sair                       ");
        console.log("**************************************");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nBonita de Pele - Aqui a sua SkinCare fica em dia");
            sobre();
            process.exit(0);
        }
        switch (opcao) {

            case 1:
                console.log("Cadastrar Produto");

                keyPress()
                break;

            case 2:
                console.log("Listar Produtos");

                keyPress()
                break;

            case 3:
                console.log("Buscar Produto");
                keyPress()
                break;

            case 4:
                console.log("Atualizar Produto");
                keyPress()
                break;

            case 5:
                console.log("Deletar Produto");
                keyPress()
                break;

            case 6:
                console.log("Sair");
                keyPress()
                break;

            default:
                console.log("Opcao invalida!");
                keyPress()
                break;
        }
    }
}
export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Luanna Alcantara");
    console.log("Projeto Final Bloco 01");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}



main();
