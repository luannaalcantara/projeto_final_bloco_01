import { Produto } from "./Produto";

export class ProdutoMaquiagem extends Produto {

    private _tipo: string; 
    private _cor: string;

    constructor (id: number, nome: string, preco: number, estoque: number, tipo: string, cor: string){
       
        super(id, nome, preco, estoque);
         this._tipo = tipo;
         this._cor = cor;

    } 
    public get tipo(){
        return this._tipo;
    }
    public set tipo(tipo: string){
        this._tipo = tipo;
    }
    public get cor(){
        return this._cor
    }
    public set cor(cor: string){
        this._cor = cor;
    }
    public visualizar(): void {
        super.visualizar();
        console.log("Tipo de Maquiagem: " + this._tipo);
        console.log("Cor da Maquiagem:  " + this._cor);
    }



    }





