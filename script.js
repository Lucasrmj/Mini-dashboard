const users = document.getElementById("users");
const sales = document.getElementById("sales");
const views = document.getElementById("views");

const refreshBtn = document.getElementById("refresh");
const toggleThemeBtn = document.getElementById("toggle-theme");

const loader = document.getElementById("loader");
const body = document.body;

// Atualizar dados com loader fake
refreshBtn.addEventListener("click", () => {
  loader.classList.remove("hidden");

  setTimeout(() => {
    users.textContent = Math.floor(Math.random() * 500);
    sales.textContent = Math.floor(Math.random() * 100);
    views.textContent = Math.floor(Math.random() * 2000);

    loader.classList.add("hidden");
  }, 1200);
});

// Toggle tema
toggleThemeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");

  toggleThemeBtn.textContent =
    body.classList.contains("dark") ? "🌙" : "☀️";
});
