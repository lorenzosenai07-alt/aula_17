// Exemplo escolar: os cadastros ficam salvos somente neste navegador.
const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
  formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const existe = usuarios.some(usuario => usuario.email === email);

    if (existe) {
      document.getElementById("mensagemCadastro").textContent = "Este e-mail já está cadastrado.";
      return;
    }

    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    document.getElementById("mensagemCadastro").textContent = "Cadastro realizado! Você já pode entrar.";
    formCadastro.reset();
  });
}

const formLogin = document.getElementById("formLogin");

if (formLogin) {
  formLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("inputLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value;
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuarios.find(usuario =>
      usuario.email === email && usuario.senha === senha
    );

    document.getElementById("mensagemLogin").textContent = usuarioEncontrado
      ? "Login realizado com sucesso! Bem-vindo(a), " + usuarioEncontrado.nome + "!"
      : "E-mail ou senha incorretos.";
  });
}

const formRecuperar = document.getElementById("formRecuperar");

if (formRecuperar) {
  formRecuperar.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("mensagemRecuperar").textContent =
      "Se o e-mail estiver cadastrado, siga as orientações do seu professor para a recuperação.";
    formRecuperar.reset();
  });
}

function comprar(nomeProduto) {
  alert("Você selecionou: " + nomeProduto);
}
