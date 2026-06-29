// script.js

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu do celular
const botaoMenu = document.getElementById("navToggle");
const menu = document.getElementById("navLinks");

botaoMenu.addEventListener("click", () => {
  menu.classList.toggle("aberto");
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
  });
});

// Formulário de contato
const form = document.getElementById("formContato");
const retorno = document.getElementById("formRetorno");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = form.nome.value;

  retorno.textContent = `Valeu, ${nome}! Sua mensagem foi registrada. 🌸`;

  form.reset();
});
