const divFormElet = document.querySelector('#div-form-elet')
const divListElet = document.querySelector('#div-list-elet')

let elet = [];

formElet.addEventListener('submit',(evt) =>{
    evt.preventDefault()

let descricao = document.getElementById("descricao").value;
let valor = Number(document.getElementById("valor").value);
let quantidade = Number(document.getElementById("quantidade").value);

const listElet = () =>{
    divListElet.innerHTML = ''

    let total = valor * quantidade;

    if(total <= 3000){
        adicional = "Isento";
    }
    else if(total <= 8000){
        adicional = "5% = R$ " + (total * 0.05).toFixed(2);
    }
    else if(total <= 12000){
        adicional = "10% = R$ " + (total * 0.10).toFixed(2);
    }
    else if(total <= 20000){
        adicional = "15% = R$ " + (total * 0.15).toFixed(2);
    }
    else{
        adicional = "20% = R$ " + (total * 0.20).toFixed(2);
    }

    let produto = {
        descricao,
        valor,
        quantidade,
        total,

       
        
    };

    produto.push(produto);

    listElet();

    formElet.reset();
}
}) 

