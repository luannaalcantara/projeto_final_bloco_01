import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    //cru
    cadastrar(produto: Produto): void;
    listarTodos(): void;
    procurarPorId(id: number): void;
    atualizar(produto: Produto): void;
    deletar(id: number): void;





}