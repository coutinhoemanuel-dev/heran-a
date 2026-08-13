class pessoa{
    constructor (Nome, Idade){
        this.Nome = Nome;
        this.Idade = Idade
    }

    imprimirDetalhes(){
        return `
        Nome:${this.Nome}
        Idade:${this.Idade}
        `
    }
    
}