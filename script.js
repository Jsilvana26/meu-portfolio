const projetos = [
  {
    nome: "Site Pessoal",
    descricao: "Meu primeiro site usando HTML e CSS.",
    link: "#"
  },
  {
    nome: "Calculadora Simples",
    descricao: "Projeto em JavaScript que realiza cálculos básicos.",
    link: "#"
  },
  {
    nome: "Página Responsiva",
    descricao: "Layout adaptado para celular usando CSS Grid.",
    link: "#"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("projeto");

  div.innerHTML = `
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
    <a href="${p.link}" target="_blank">Ver projeto</a>
  `;

  lista.appendChild(div);
});