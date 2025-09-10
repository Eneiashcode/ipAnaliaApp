// Função do menu hambúrguer
function toggleMenu() {
  document.getElementById("dropdown").classList.toggle("active");
}
window.toggleMenu = toggleMenu;

// Container do carrossel (só se existir na página)
const carousel = document.querySelector(".carousel");

if (carousel && window._firebase) {
  const { storage, ref, listAll, getDownloadURL } = window._firebase;

  // Referência para a pasta "carrossel" no Storage
  const listRef = ref(storage, "carrossel/");

  // Lista as imagens e adiciona no carrossel
  listAll(listRef)
    .then((res) => {
      if (res.items.length === 0) {
        console.warn("Nenhuma imagem encontrada no Storage /carrossel/");
        return;
      }

      // Array para armazenar as promessas de download
      const promises = res.items.map((itemRef, idx) =>
        getDownloadURL(itemRef).then((url) => {
          const img = document.createElement("img");
          img.src = url;
          if (idx === 0) img.classList.add("active"); // primeira imagem visível
          carousel.appendChild(img);
        })
      );

      // Só inicia o carrossel depois que todas imagens forem carregadas
      Promise.all(promises).then(() => {
        let index = 0;
        const imgs = document.querySelectorAll(".carousel img");

        if (imgs.length > 0) {
          setInterval(() => {
            imgs[index].classList.remove("active");
            index = (index + 1) % imgs.length;
            imgs[index].classList.add("active");
          }, 3000);
        }
      });
    })
    .catch((error) => {
      console.error("Erro ao listar imagens do carrossel:", error);
    });
} else {
  console.warn("⚠️ Carrossel não inicializado (elemento não existe ou Firebase não carregado).");
}
