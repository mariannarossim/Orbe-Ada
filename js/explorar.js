(function createStars() {
    var container = document.getElementById('stars');
    for (var i = 0; i < 150; i++) {
        var star = document.createElement('div');
        star.className = 'star';
        var size = Math.random() * 2.5 + 0.5;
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

function openModal(type) {
    document.querySelectorAll('.auth-modal').forEach(function(m) {
        m.classList.remove('active');
    });
    var modal = document.getElementById(type + '-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    document.querySelectorAll('.auth-modal').forEach(function(m) {
        m.classList.remove('active');
    });
    document.body.style.overflow = '';
}

function scrollToAcervo() {
    document.getElementById('acervo-section').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.auth-modal').forEach(function(modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
});

document.getElementById('modal-register-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // TODO: integrar com backend
});

document.getElementById('modal-login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // TODO: integrar com backend
});
