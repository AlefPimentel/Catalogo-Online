export default class Item {
    constructor(id, nome, foto, preco, tipo) {
        this.id = id;
        this.nome = nome;
        this.foto = foto;
        this.preco = preco;
        this.tipo = tipo.toLowerCase();
    }
}
