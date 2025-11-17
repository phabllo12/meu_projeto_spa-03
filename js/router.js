function navegar() {
    const hash = window.location.hash.replace("#", "") || "home";
    const app = document.getElementById("app");

    if (Templates[hash]) {
        app.innerHTML = Templates[hash];

        if (hash === "form") {
            document.getElementById("meuForm").addEventListener("submit", function (e) {
                e.preventDefault();
                validarFormulario();
            });
        }

    } else {
        app.innerHTML = "<h2>Página não encontrada</h2>";
    }
}

window.addEventListener("hashchange", navegar);
window.addEventListener("load", navegar);
