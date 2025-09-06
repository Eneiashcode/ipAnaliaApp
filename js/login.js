import { auth, db } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("loginForm");
const erro = document.getElementById("erro");
const toggleCadastro = document.getElementById("toggleCadastro");
const titulo = document.getElementById("titulo");
const btnSubmit = document.getElementById("btnSubmit");

const campoNome = document.getElementById("nome");
const campoCelular = document.getElementById("celular");

let modoCadastro = false;

// Lista fixa de admins
const ADMINS = ["admin@ipanalia.com.br"];

// Alternar entre login e cadastro
toggleCadastro.addEventListener("click", (e) => {
  e.preventDefault();
  modoCadastro = !modoCadastro;

  if (modoCadastro) {
    titulo.textContent = "Cadastro";
    campoNome.style.display = "block";
    campoCelular.style.display = "block";
    btnSubmit.textContent = "Cadastrar";
    toggleCadastro.textContent = "Já tem conta? Faça login";
  } else {
    titulo.textContent = "Login";
    campoNome.style.display = "none";
    campoCelular.style.display = "none";
    btnSubmit.textContent = "Entrar";
    toggleCadastro.textContent = "Não tem conta? Cadastre-se";
  }
});

// Ação do formulário
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  erro.textContent = "";

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const nome = campoNome.value.trim();
  const celular = campoCelular.value.trim();

  try {
    if (modoCadastro) {
      // Criar usuário no Auth
      const cred = await createUserWithEmailAndPassword(auth, email, senha);

      // Salvar dados no Firestore
      await setDoc(doc(db, "usuarios", cred.user.uid), {
        nome: nome || "",
        email,
        celular: celular || ""
      });

      console.log("✅ Usuário cadastrado:", cred.user.email);

      // Redirecionar
      if (ADMINS.includes(email)) {
        window.location.href = "../pages/admin.html";
      } else {
        window.location.href = "../index.html";
      }

    } else {
      // Login
      const cred = await signInWithEmailAndPassword(auth, email, senha);
      console.log("✅ Login bem-sucedido:", cred.user.email);

      if (ADMINS.includes(cred.user.email)) {
        window.location.href = "../pages/admin.html";
      } else {
        window.location.href = "../index.html";
      }
    }
  } catch (err) {
    console.error("❌ Erro:", err.code, err.message);
    if (err.code === "auth/email-already-in-use") {
      erro.textContent = "Esse email já está em uso.";
    } else if (err.code === "auth/weak-password") {
      erro.textContent = "A senha deve ter pelo menos 6 caracteres.";
    } else if (err.code === "auth/invalid-credential") {
      erro.textContent = "Email ou senha incorretos.";
    } else {
      erro.textContent = "Erro: " + err.message;
    }
  }
});
