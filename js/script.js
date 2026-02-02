let carrinho = [];

function adicionarCarrinho(botao) {
  const card = botao.closest(".card-produto");
  const nome = card.querySelector("h3").innerText;
  const img = card.querySelector("img").src;

  carrinho.push({ nome, img });
  alert("Produto adicionado ao carrinho!");
}

function abrirCarrinho() {
  document.getElementById("modalCarrinho").style.display = "flex";
  atualizarCarrinho();
}

function fecharCarrinho() {
  document.getElementById("modalCarrinho").style.display = "none";
}

function atualizarCarrinho() {
  const lista = document.getElementById("listaCarrinho");
  lista.innerHTML = "";

  carrinho.forEach((item, index) => {
    lista.innerHTML += `
      <div class="item-carrinho">
        <img src="${item.img}" alt="${item.nome}">
        <span>${item.nome}</span>
        <button onclick="removerItem(${index})">X</button>
      </div>
    `;
  });
}

function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function finalizarWhats() {
  let texto = "Olá! Quero comprar:%0A";
  carrinho.forEach(item => {
    texto += "- " + item.nome + "%0A";
  });

  window.open(
    "https://api.whatsapp.com/send?phone=5575999221520&text=" + texto,
    "_blank"
  );
}
