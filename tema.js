// ============================================
// Botão de modo escuro / claro (usado nas duas páginas)
// A escolha fica salva e vale para o site inteiro.
// ============================================
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

function applyTheme(dark) {
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  themeBtn.textContent = dark ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
  themeBtn.title = dark ? "Modo claro" : "Modo escuro";
  themeBtn.setAttribute("aria-pressed", String(dark));
}

applyTheme(root.dataset.theme === "dark");

themeBtn.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.classList.add("theme-switching");
  applyTheme(dark);
  localStorage.setItem("tema", dark ? "escuro" : "claro");
  setTimeout(() => root.classList.remove("theme-switching"), 450);
});
