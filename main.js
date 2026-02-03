// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Destacar o link ativo no menu
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('nav a');
    const menuLength = menuItem.length;
    
    for (let i = 0; i < menuLength; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].className = "active";
        }
    }

    // 2. Animação de Fade-In ao rolar a página ou carregar
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.2, // O elemento aparece quando 20% dele estiver visível
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});