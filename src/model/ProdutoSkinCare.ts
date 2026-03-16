import { Produto } from "./Produto";

export class ProdutoSkinCare extends Produto {

    private _tipoPele: string;

    constructor(id: number, nome: string, preco: number, estoque: number, tipoPele: string) {

        super(id, nome, preco, estoque);
        this._tipoPele = tipoPele
    }
    public get tipoPele() {
        return this._tipoPele;
    }

    public set tipoPele(tipoPele: string) {
        this._tipoPele = tipoPele;
    }
    public visualizar(): void {
        super.visualizar();
        console.log("Tipo de Pele:  " + this._tipoPele);

    }

    }