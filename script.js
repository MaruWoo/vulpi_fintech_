const campoValor = document.getElementById("valor");
const campoChave = document.getElementById("chave");
const botaoLimpar = document.getElementById("limpar");
const resumoTotal = document.getElementById("resumo-total");
const resumoAvatar = document.getElementById("resumo-avatar");
const resumoNome = document.getElementById("resumo-nome");
const resumoEmail = document.getElementById("resumo-email");
const resumoBanco = document.getElementById("resumo-banco");

const VALOR_MAXIMO = 999999999.99; 

function lerValor(texto) {
  const numero = parseFloat(texto.replace(/\./g, "").replace(",", "."));
  return isNaN(numero) ? 0 : Math.min(numero, VALOR_MAXIMO);
}

function formatarNumero(numero) {
  return numero.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function atualizarResumo() {
  const texto = "R$ " + formatarNumero(lerValor(campoValor.value));
  resumoTotal.textContent = texto;

  resumoTotal.dataset.tamanho = texto.length > 14 ? "pequeno" : texto.length > 11 ? "medio" : "normal";
}

campoValor.addEventListener("input", function () {
  let texto = campoValor.value.replace(/[^\d,]/g, "");
  const partes = texto.split(",");
  if (partes.length > 2) {
    texto = partes[0] + "," + partes.slice(1).join("");
  }
  campoValor.value = texto;
  atualizarResumo();
});

campoValor.addEventListener("blur", function () {
  campoValor.value = formatarNumero(lerValor(campoValor.value));
  atualizarResumo();
});

document.querySelectorAll("[data-add]").forEach(function (botao) {
  botao.addEventListener("click", function () {
    const novoValor = lerValor(campoValor.value) + Number(botao.dataset.add);
    campoValor.value = formatarNumero(novoValor);
    atualizarResumo();
  });
});

botaoLimpar.addEventListener("click", function () {
  campoValor.value = "";
  atualizarResumo();
  campoValor.focus();
});

document.querySelectorAll('input[name="contato"]').forEach(function (opcao) {
  opcao.addEventListener("change", function () {
    campoChave.value = opcao.dataset.email;
    resumoAvatar.textContent = opcao.dataset.iniciais;
    resumoAvatar.style.backgroundColor = opcao.dataset.cor;
    resumoNome.textContent = opcao.dataset.nome;
    resumoEmail.textContent = opcao.dataset.email;
    resumoBanco.textContent = opcao.dataset.banco;
  });
});

atualizarResumo();

const menuMobile = document.getElementById("menu-mobile");
const botaoAbrir = document.getElementById("abrir-menu");

function abrirMenu() {
  menuMobile.classList.remove("hidden");
  botaoAbrir.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function fecharMenu() {
  menuMobile.classList.add("hidden");
  botaoAbrir.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

botaoAbrir.addEventListener("click", abrirMenu);
document.getElementById("fechar-menu").addEventListener("click", fecharMenu);
document.getElementById("fechar-fundo").addEventListener("click", fecharMenu);
menuMobile.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", fecharMenu);
});
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") fecharMenu();
});

window.matchMedia("(min-width: 768px)").addEventListener("change", fecharMenu);

const botaoContatos = document.getElementById("ver-contatos");
const painelContatos = document.getElementById("contatos");

botaoContatos.addEventListener("click", function () {
  const abrir = painelContatos.dataset.aberto !== "true";
  painelContatos.dataset.aberto = abrir ? "true" : "false";
  botaoContatos.setAttribute("aria-expanded", String(abrir));
  botaoContatos.textContent = abrir ? "Ocultar contatos" : "Ver contatos";
});
