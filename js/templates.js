const Templates = {
    home: `
        <h1>Bem-vindo à SPA Neon 🔥</h1>
        <p>Escolha uma página no menu acima.</p>
    `,

    form: `
        <h1>Formulário</h1>
        <form id="meuForm">
            <input type="text" id="nome" placeholder="Seu nome..." required />
            <input type="email" id="email" placeholder="Seu e-mail..." required />
            <button type="submit">Enviar</button>
        </form>
        <p id="mensagem"></p>
    `,

    sobre: `
        <h1>Sobre</h1>
        <p>
            Este projeto demonstra uma aplicação de página única (SPA) desenvolvida
            para fins acadêmicos, utilizando recursos de organização modular, navegação
            dinâmica e manipulação do conteúdo exibido na interface.
        </p>
        <p>
            A aplicação inclui estrutura de rotas, troca de seções sem recarregar a página
            e validação de formulário para garantir consistência dos dados inseridos.
        </p>
    `
};
