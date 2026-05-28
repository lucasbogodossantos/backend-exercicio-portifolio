
const API_POSTS = "https://backend-exercicio-portifolio.onrender.com/posts";

function formatarData(dateStr) {
    const [y, m, d] = dateStr.split("-");
    const meses = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
    return `${d} ${meses[parseInt(m) - 1]} ${y}`;
}

async function carregarPosts() {
    const grid    = document.getElementById("posts-grid");
    const loading = document.getElementById("loading");
    const erro    = document.getElementById("erro");
    const erroMsg = document.getElementById("erroMsg");

    if (!grid) return; // não estamos na página de publicações

    grid.innerHTML = "";
    loading.style.display = "flex";
    erro.style.display = "none";

    try {
        const res = await fetch(API_POSTS);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const posts = await res.json();

        loading.style.display = "none";

        if (!Array.isArray(posts) || posts.length === 0) {
            erro.style.display = "block";
            erroMsg.textContent = "Nenhuma publicação encontrada.";
            return;
        }

        posts.forEach((post, i) => {
            const card = document.createElement("div");
            card.className = "card-post";
            card.style.animationDelay = `${i * 40}ms`;
            card.innerHTML = `
                <div class="card-data">${formatarData(post.dataPublicacao)}</div>
                <h2 class="card-titulo">${post.titulo}</h2>
                <p class="card-descricao">${post.descricao}</p>
                <div class="card-autor">
                    <img src="${post.fotoAutor}" alt="${post.autor}"
                         onerror="this.src='https://i.pravatar.cc/150?img=${post.id}'">
                    <div>
                        <div class="card-autor-nome">${post.autor}</div>
                        <div class="card-autor-label">Autor</div>
                    </div>
                </div>`;
            grid.appendChild(card);
        });

    } catch (err) {
        loading.style.display = "none";
        erro.style.display = "block";
        erroMsg.textContent = `Erro ao carregar publicações: ${err.message}`;
    }
}

// Roda só na página de publicações
if (document.getElementById("posts-grid")) {
    carregarPosts();
}


// ==========================
// BUSCAR CEP  (só no cadastro)
// ==========================
const btnBuscarCep = document.getElementById("buscarCep");

if (btnBuscarCep) {

    const logradouro = document.getElementById("logradouro");
    const bairro     = document.getElementById("bairro");
    const cidade     = document.getElementById("cidade");
    const uf         = document.getElementById("uf");
    const mensagem   = document.getElementById("mensagem");

    btnBuscarCep.addEventListener("click", async () => {
        const cepInput = document.getElementById("cep").value.replace(/\D/g, "");

        if (cepInput.length !== 8) {
            mensagem.innerHTML = "CEP deve ter 8 dígitos";
            mensagem.style.color = "red";
            return;
        }

        mensagem.innerHTML = "Buscando CEP...";
        mensagem.style.color = "yellow";

        try {
            const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${cepInput}`);
            if (!res.ok) throw new Error("CEP não encontrado");
            const data = await res.json();

            logradouro.value = data.street;
            bairro.value     = data.neighborhood;
            cidade.value     = data.city;
            uf.value         = data.state;

            mensagem.innerHTML = "CEP encontrado com sucesso!";
            mensagem.style.color = "lightgreen";

            localStorage.setItem("endereco", JSON.stringify(data));

        } catch (err) {
            mensagem.innerHTML = "Erro ao buscar CEP";
            mensagem.style.color = "orange";
        }
    });
}


// ==========================
// RESTAURAR DADOS  (só no cadastro)
// ==========================
window.addEventListener("load", () => {
    const logradouro = document.getElementById("logradouro");
    if (!logradouro) return; // não estamos no cadastro

    const dados = localStorage.getItem("endereco");
    if (dados) {
        const data = JSON.parse(dados);
        logradouro.value                         = data.street;
        document.getElementById("bairro").value  = data.neighborhood;
        document.getElementById("cidade").value  = data.city;
        document.getElementById("uf").value      = data.state;
    }
});


// ==========================
// ENVIO DO FORM  (só no cadastro)
// ==========================
const form = document.getElementById("formCadastro");

if (form) {

    const mensagem = document.getElementById("mensagem");

    form.addEventListener("submit", async function(e) {
        e.preventDefault();
        mensagem.innerHTML = "";

        const nome          = document.getElementById("nome").value.trim();
        const telefone      = document.getElementById("telefone").value.trim();
        const cep           = document.getElementById("cep").value.trim();
        const email         = document.getElementById("email").value.trim();
        const senha         = document.getElementById("password").value;
        const confirmarSenha = document.getElementById("confirmapassword").value;

        let erros = [];

        if (nome.split(" ").length < 2)
            erros.push("Digite nome e sobrenome");

        if (!/^\d{2}\s\d{5}-\d{4}$/.test(telefone))
            erros.push("Telefone inválido");

        if (!/^\d{5}-?\d{3}$/.test(cep))
            erros.push("CEP inválido");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            erros.push("Email inválido");

        if (senha.length < 6)
            erros.push("Senha deve ter no mínimo 6 caracteres");

        if (senha !== confirmarSenha)
            erros.push("Senhas não coincidem");

        if (erros.length > 0) {
            mensagem.innerHTML = erros.map(e => `<p>${e}</p>`).join("");
            mensagem.style.color = "red";
            return;
        }

        try {
            const resposta = await fetch("https://backend-node-nmze.onrender.com/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: nome, email, phone: telefone,
                    cep, password: senha, confirmPassword: confirmarSenha
                })
            });

            const data = await resposta.json();

            if (!resposta.ok) {
                mensagem.style.color = "red";
                mensagem.innerHTML = JSON.stringify(data);
                return;
            }

            mensagem.style.color = "lightgreen";
            mensagem.innerHTML = `Parabéns <b>${nome}</b>, cadastro realizado!`;

        } catch (erro) {
            mensagem.style.color = "orange";
            mensagem.innerHTML = "Erro ao conectar com a API.";
        }
    });
}
