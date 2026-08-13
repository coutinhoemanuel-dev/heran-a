class cliente extends pessoa{

    constructor (Nome, Idade){
        super(Nome,Idade);
        this.cpf = cpf;
    }
    imprimirDetalhes(){
        return `
        Nome:${this.Nome}
        Idade:${this.Idade}
        cpf:${this.cpf}
        `
    }
}
const cliente1 = new pessoa(
    "Gisele",
    10,
    123456789
);
const cliente2 = new pessoa(
    "João Henrique",
    10,
    987654321
);
function mostrarClientes(){
    
    document.getElementById("resultado").innerHTML = 
    document.getElementById("resultado").innerHTML = "<b>Cliente</b>"+
    cliente1.imprimirDetalhes()+
    "<br><br><b> Cliente2</b><br></br>"
    cliente2.imprimirDetalhes()
}