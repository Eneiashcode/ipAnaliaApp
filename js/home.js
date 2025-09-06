import { auth, db } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const bemvindo = document.getElementById("bemvindo");
const btnLogout = document.getElementById("logoutBtn"); // 👈 confere se no HTML está assim

// Monitorar login/logout
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    // Se não estiver logado, redireciona
    window.location.href = "./pages/login.html";
  } else {
    try {
      // Busca dados do Firestore
      const ref = doc(db, "usuarios", user.uid);
      const snap = await getDoc(ref);

      let nomeExibido = user.email; // fallback caso não tenha nome
      if (snap.exists() && snap.data().nome) {
        nomeExibido = snap.data().nome.split(" ")[0]; // só o primeiro nome
      }

      if (bemvindo) {
        bemvindo.textContent = `Bem-vindo, ${nomeExibido}!`;
      }
    } catch (err) {
      console.error("❌ Erro ao buscar nome:", err);
    }
  }
});

// Botão de sair
if (btnLogout) {
  btnLogout.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
      await signOut(auth);
      console.log("✅ Usuário saiu");
      window.location.href = "./pages/login.html";
    } catch (err) {
      console.error("❌ Erro ao sair:", err);
    }
  });
}
