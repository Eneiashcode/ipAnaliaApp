// Importa SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// Configuração do Firebase lendo variáveis de ambiente
const firebaseConfig = {
  apiKey: "AIzaSyBNajrHWEoY3psFDhqPPwppwI5CUOvFbLI",
  authDomain: "ipanaliaapp.firebaseapp.com",
  projectId: "ipanaliaapp",
  storageBucket: "ipanaliaapp.firebasestorage.app",
  messagingSenderId: "612921969696",
  appId: "1:612921969696:web:93d2e165fced6d1b728045"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
