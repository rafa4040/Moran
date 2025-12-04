// Número aleatório entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

document.getElementById('btn-tentar').addEventListener('click', function() {
    const palpite = Number(document.getElementById('palpite').value);
    const mensagem = document.getElementById('mensagem');

    if (!palpite || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Parabéns! Você acertou!";
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "📈 Tente um número maior!";
    } else {
        mensagem.textContent = "📉 Tente um número menor!";
    }

    // Limpa apenas o campo de input
    document.getElementById('palpite').value = "";
});
