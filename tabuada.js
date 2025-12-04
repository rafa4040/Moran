function gerarTabuada() {
    const num = Number(document.getElementById("numero").value);
    const resultadoDiv = document.getElementById("resultado");

    if (!num && num !== 0) {
        resultadoDiv.innerHTML = "Digite um número válido!";
        return;
    }

    let html = "";
    for (let i = 1; i <= 10; i++) {
        html += `${num} × ${i} = ${num * i}<br>`;
    }

    resultadoDiv.innerHTML = html;
}

document.getElementById('btn-gerar-tabuada')
        .addEventListener('click', gerarTabuada);
