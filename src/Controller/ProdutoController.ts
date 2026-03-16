import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listarProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0

    cadastrar(produto: Produto): void {
        this.listarProdutos.push(produto);
        console.log("\nO Produto numero: " + produto.id + " Foi cadastrado com sucesso!");
    }
    listarTodos(): void {
        for (let produto of this.listarProdutos) {
            produto.visualizar();
        }
    }
    procurarPorId(id: number): void {

        let busca = null;
        for (let produto of this.listarProdutos) {
            if (produto.id === id) {
                busca = produto;
            }

        } if (busca != null)
            busca.visualizar();
        else
            console.log("\nProduto não encontrado!");
    }
    atualizar(produto: Produto): void {
        let busca = null;
        for (let p of this.listarProdutos) {
            if (p.id === produto.id) {
                busca = p;
            }
        }
        if (busca != null) {
            this.listarProdutos[this.listarProdutos.indexOf(busca)] = produto;
            console.log("Produto atualizado com sucesso!");

        } else {
            console.log("Produto não encontrado.");
        }

    }
   deletar(id: number): void {
        try {
             let busca = null;
            for (let produto of this.listarProdutos) {
                if (produto.id === id) {
                    busca = produto;
                }

            } if (busca != null) {
              this.listarProdutos.splice(this.listarProdutos.indexOf(busca), 1);
                console.log("\nProduto removido com sucesso!");

            } else {
                console.log("\nProduto não encontrado.");
            }
        } catch (error) {
            console.log("Erro ao deletar produto.");

        }
    }
    public gerarNumero(): number {
        return ++this.id;
    }
    public buscarNoArray(id: number): Produto | null{
    for(let produto of this.listarProdutos) {
        if (produto.id === id)
            return produto;
    }
        return null
}
}
    