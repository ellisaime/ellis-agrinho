// Função simples para scroll suave ao clicar no botão
function saibaMais() {
    const section = document.getElementById('praticas');
    section.scrollIntoView({ behavior: 'smooth' });
}

// Efeito de mudar a cor do header ao rolar a página
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#e8f5e9';
    } else {
        nav.style.background = '#fff';
    }
});