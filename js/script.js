const formulario = document.getElementById("formulario");
const listaEmpresas = document.getElementById("listaEmpresas");

let empresas = [];

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);

    let valorReceber = quantidade * 220;

    let premiacao = 0;
    let textoPremio = "";

    if (quantidade <= 1000) {
        textoPremio = "Abaixo da Meta";
    }
    else if (quantidade <= 10000) {
        premiacao = valorReceber * 0.08;
        textoPremio = "R$ " + premiacao.toFixed(2);
    }
    else if (quantidade <= 15000) {
        premiacao = valorReceber * 0.10;
        textoPremio = "R$ " + premiacao.toFixed(2);
    }
    else if (quantidade <= 25000) {
        premiacao = valorReceber * 0.15;
        textoPremio = "R$ " + premiacao.toFixed(2);
    }
    else {
        premiacao = valorReceber * 0.20;
        textoPremio = "R$ " + premiacao.toFixed(2);
    }

    let valorFinal = valorReceber + premiacao;

    empresas.push({
        descricao: descricao,
        quantidade: quantidade,
        valorReceber: valorReceber,
        textoPremio: textoPremio,
        valorFinal: valorFinal
    });

    mostrarEmpresas();

    formulario.reset();

});

function mostrarEmpresas(){

    listaEmpresas.innerHTML = "";

    for(let i = 0; i < empresas.length; i++){

        listaEmpresas.innerHTML += `
            <div class="empresa">
                <p><b>Empresa:</b> ${empresas[i].descricao}</p>
                <p><b>Quantidade:</b> ${empresas[i].quantidade} toneladas</p>
                <p><b>Valor a Receber:</b> R$ ${empresas[i].valorReceber.toFixed(2)}</p>
                <p><b>Premiação:</b> ${empresas[i].textoPremio}</p>
                <p><b>Valor Final:</b> R$ ${empresas[i].valorFinal.toFixed(2)}</p>
            </div>
        `;
    }

}