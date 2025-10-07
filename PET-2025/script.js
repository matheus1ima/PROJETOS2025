const image = document.querySelector("img");
const texto = document.querySelector("h2");

function comer() {
    image.src = 'PETcomendo.png';
    texto.textContent = "Seu Pet está feliz comendo!"
}

function brincar() {
    image.src = 'PETbrincando.png';
    texto.textContent = "Seu Pet está animado brincando!"
}

function dormir() {
    image.src = 'PETdormindo.png'
    texto.textContent = "Seu Pet está descansando!"
}