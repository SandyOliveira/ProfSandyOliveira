// Menu responsivo
document.getElementById("menu-toggle").addEventListener("click", function () {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
});

// HERO SLIDES
const hero = document.getElementById('hero');
const imagens = ["assets/hero/hero.png", "assets/hero/hero1.png", "assets/hero/hero2.png"]; 
let index = 0;

hero.style.backgroundImage = `url(${imagens[index]})`;

setInterval(() => {
    index = (index + 1) % imagens.length;
    hero.style.backgroundImage = `url(${imagens[index]})`;
}, 4000);


// MODALS
function abrirModal(id) {
    document.getElementById(id).style.display = 'flex';
}
function fecharModal(id) {
    document.getElementById(id).style.display = 'none';
}

const slides = document.querySelectorAll('.carousel img');
let i = 0;

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === i);
  });
}

setInterval(() => {
  i = (i + 1) % slides.length;
  showSlide(i);
}, 3000); 
