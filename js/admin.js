import { auth } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const bemvindo = document.getElementById("bemvindo");
const btnLogout = document.getElementById("logout");

// mesma lista de admins
const ADMINS = ["admin@ipanalia.com.br"];

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "../pages/login.html";
  } else if (!ADMINS.includes(user.email)) {
    alert("⚠️ Você não tem permissão para acessar esta página.");
    await signOut(auth);
    window.location.href = "../pages/login.html";
  } else {
    bemvindo.textContent = `Bem-vindo, ${user.email} (Admin)`;
  }
});

btnLogout.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "../pages/login.html";
});
