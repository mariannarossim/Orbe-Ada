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
// FORMULÁRIO DE LOGIN
// =========================
document.querySelector('.login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    window.location.href = 'dashboard.html';
});
