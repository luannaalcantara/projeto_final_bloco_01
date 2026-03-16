import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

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
                break;

            case 2:
                console.log("Listar Produtos");
                break;

            case 3:
                console.log("Buscar Produto");
                break;

            case 4:
                console.log("Atualizar Produto");
                break;

            case 5:
                console.log("Deletar Produto");
                break;

            case 6:
                console.log("Encerrando sistema...");
                break;

            default:
                console.log("Opcao invalida!");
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

main();
