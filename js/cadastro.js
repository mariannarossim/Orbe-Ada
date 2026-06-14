// =========================
// FUNDO — ESTRELAS
// =========================
(function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 120; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2.5 + 0.5;
        star.style.cssText =
            'width:'  + size + 'px;' +
            'height:' + size + 'px;' +
            'top:'    + Math.random() * 100 + '%;' +
            'left:'   + Math.random() * 100 + '%;' +
            'animation-delay:'    + (Math.random() * 4)       + 's;' +
            'animation-duration:' + (2 + Math.random() * 4)   + 's;';
        container.appendChild(star);
    }
})();

// =========================
// ELEMENTOS
// =========================
const form = document.querySelector(".register-form");

const nome = document.getElementById("nomeInput");
const usuario = document.getElementById("usuarioInput");
const email = document.getElementById("emailInput");
const senha = document.getElementById("senhaInput");
const confirmarSenha = document.getElementById("confirmarSenhaInput");

const fotoInput = document.getElementById("fotoInput");
const preview = document.getElementById("preview");

// =========================
// PREVIEW DA FOTO
// =========================
fotoInput.addEventListener("change", () => {
    const arquivo = fotoInput.files[0];

    if (arquivo) {
        // valida se é imagem
        if (!arquivo.type.startsWith("image/")) {
            alert("Por favor, selecione uma imagem válida.");
            fotoInput.value = "";
            return;
        }

        // valida tamanho (máx 2MB)
        if (arquivo.size > 2 * 1024 * 1024) {
            alert("A imagem deve ter no máximo 2MB.");
            fotoInput.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            preview.src = e.target.result;
        };

        reader.readAsDataURL(arquivo);
    }
});

// =========================
// VALIDAÇÃO DO FORMULÁRIO
// =========================
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // valida campos vazios
    if (!nome.value || !usuario.value || !email.value || !senha.value || !confirmarSenha.value) {
        alert("Preencha todos os campos.");
        return;
    }

    // valida email simples
    if (!email.value.includes("@")) {
        alert("Digite um e-mail válido.");
        return;
    }

    // valida senha
    if (senha.value.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    // valida confirmação de senha
    if (senha.value !== confirmarSenha.value) {
        alert("As senhas não coincidem.");
        return;
    }

    // =========================
    // SUCESSO (SIMULAÇÃO)
    // =========================
    alert("Cadastro realizado com sucesso! 🚀");

    // aqui você pode enviar pro backend depois
    // exemplo futuro:
    // const formData = new FormData(form);
    // fetch("/cadastro", { method: "POST", body: formData });

    form.reset();
    preview.src = "https://via.placeholder.com/150";
});