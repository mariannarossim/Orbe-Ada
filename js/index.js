// Geração dinâmica das estrelas de fundo
(function createStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 120; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText =
      'width:' + size + 'px;' +
      'height:' + size + 'px;' +
      'top:' + Math.random() * 100 + '%;' +
      'left:' + Math.random() * 100 + '%;' +
      'animation-delay:' + (Math.random() * 4) + 's;' +
      'animation-duration:' + (2 + Math.random() * 4) + 's;';
    container.appendChild(star);
  }
})();

// Abre um modal pelo tipo: 'login' | 'cadastro' | 'recuperar'
function openModal(type) {
  document.querySelectorAll('.auth-modal').forEach(function (m) {
    m.classList.remove('active');
  });
  var modal = document.getElementById(type + '-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

// Fecha todos os modais
function closeModal() {
  document.querySelectorAll('.auth-modal').forEach(function (m) {
    m.classList.remove('active');
  });
  document.body.style.overflow = '';
}

// Fecha ao clicar fora do card (no backdrop)
document.querySelectorAll('.auth-modal').forEach(function (modal) {
  modal.addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });
});

// Fecha com Esc
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// Formulário de login
document.getElementById('modal-login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  window.location.href = 'html/dashboard.html';
});

// Formulário de cadastro
document.getElementById('modal-register-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var senha = document.getElementById('modal-senha-cadastro').value;
  var confirmar = document.getElementById('modal-confirmar').value;
  if (senha !== confirmar) {
    alert('As senhas não coincidem.');
    return;
  }
  window.location.href = 'html/dashboard.html';
});

// Formulário de recuperação de senha
document.getElementById('modal-recover-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var msg = document.getElementById('modal-recover-message');
  msg.textContent = 'Verifique seu e-mail para redefinir a senha.';
});

// Exibe o nome do arquivo escolhido no input de foto
document.getElementById('modal-foto').addEventListener('change', function () {
  var status = document.getElementById('modal-foto-status');
  status.textContent = this.files.length ? this.files[0].name : '';
});
