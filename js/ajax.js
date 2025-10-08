// Função principal que busca o perfil e exibe na tela
async function carregarPerfil() {
    const usuario = "kaio-oliveira5";
    const url = `https://api.github.com/users/${usuario}`;

    try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error("Erro ao buscar perfil");
    }

    const dados = await resposta.json();

    // Preenche os elementos da página
    document.getElementById("avatar").src = dados.avatar_url;
    document.getElementById("name").textContent = dados.name || "Sem nome";
    document.getElementById("username").textContent = dados.login;
    document.getElementById("repos").textContent = dados.public_repos;
    document.getElementById("followers").textContent = dados.followers;
    document.getElementById("following").textContent = dados.following;
    document.getElementById("profileLink").href = dados.html_url;

    } catch (erro) {
    console.error("Erro:", erro);
    alert("Não foi possível carregar o perfil do GitHub!");
    }
}

// Chama a função automaticamente ao carregar a página
carregarPerfil();
