function validarFormulario() {
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");

    if (!nome.value || nome.value.length < 3) {
        mensagem.innerHTML = "Nome inválido!";
        mensagem.style.color = "yellow";
        return false;
    }

    if (!email.value.includes("@")) {
        mensagem.innerHTML = "E-mail inválido!";
        mensagem.style.color = "yellow";
        return false;
    }

    mensagem.innerHTML = "Formulário enviado com sucesso!";
    mensagem.style.color = "lightgreen";
    return true;
}
