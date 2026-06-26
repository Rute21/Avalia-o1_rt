const FormElet = document.querySelector('#form-elet')
const divListElet = document.querySelector('#div-list-elet')
const divFormElet = document.querySelector('#div-form-elet')


let elet = [];

FormElet.addEventListener('submit',(evt) =>{
    evt.preventDefault()

let descricao= document.getElementById("descricao").value;
let valor = Number(document.getElementById("valor").value);
let quantidade = Number(document.getElementById("quantidade").value);

const listElet = () =>{
    divListElet.innerHTML = ""

    let total = valor * quantidade;
    let adicional = "";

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
        adicional
    };
    elet.push(produto);

    divListElet.innerHTML = ""

    elet.forEach((produto)=>{
        divListElet.innerHTML += `<p> 
        Produto:${produto.descricao}<br>
        Valor:${produto.valor}<br>
        Quantidade:${produto.quantidade}<br>
        Total:${produto.total}<br>
        Valor adicional:${produto.adicional}<br>

        <hr>`;
      })
      

    listElet();

    FormElet.reset();
}
}) 

