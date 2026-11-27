const CHAVE_TEMA = "tema";

function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE_TEMA);
    if (salvo === "dark" || salvo === "light") {
      return salvo;
    }
  } catch (erro) {
  }
  const prefereEscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefereEscuro ? "dark" : "light";
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
}

function atualizarBotao(botao, tema) {
  const escuro = tema === "dark";
  botao.textContent = escuro ? "☀️" : "🌙";
  botao.setAttribute("aria-pressed", String(escuro));
  botao.setAttribute("aria-label", escuro ? "Desativar modo noturno" : "Ativar modo noturno");
  botao.title = escuro ? "Modo claro" : "Modo noturno";
}

let temaAtual = temaInicial();
aplicarTema(temaAtual);

document.addEventListener("DOMContentLoaded", function () {
  const botao = document.getElementById("btn-tema");
  if (!botao) {
    return;
  }

  atualizarBotao(botao, temaAtual);

  botao.addEventListener("click", function () {
    temaAtual = temaAtual === "dark" ? "light" : "dark";
    aplicarTema(temaAtual);
    atualizarBotao(botao, temaAtual);
    try {
      localStorage.setItem(CHAVE_TEMA, temaAtual);
    } catch (erro) {
    }
  });
});