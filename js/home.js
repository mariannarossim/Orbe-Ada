(function createStars() {
    var container = document.getElementById('stars');
    for (var i = 0; i < 120; i++) {
        var star = document.createElement('div');
        star.className = 'star';
        var size = Math.random() * 2 + 0.5;
        star.style.cssText =
            'width:' + size + 'px;' +
            'height:' + size + 'px;' +
            'top:' + Math.random() * 100 + '%;' +
            'left:' + Math.random() * 100 + '%;' +
            'animation-delay:' + (Math.random() * 5) + 's;' +
            'animation-duration:' + (3 + Math.random() * 4) + 's;';
        container.appendChild(star);
    }
})();

// Scroll suave para links do navbar
document.querySelectorAll('.nav-links a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Destaca link ativo conforme scroll
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
    var scrollY = window.scrollY + 100;
    sections.forEach(function(section) {
        if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
            navLinks.forEach(function(link) {
                link.classList.remove('nav-active');
                if (link.getAttribute('href') === '#' + section.id) {
                    link.classList.add('nav-active');
                }
            });
        }
    });
}, { passive: true });
