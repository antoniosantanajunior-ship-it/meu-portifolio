function verProjeto() {
  alert("Aqui você pode colocar o link do projeto!");
}

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    botaoTopo.style.display = "block";
  } else {
    botaoTopo.style.display = "none";
  }
});

botaoTopo.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document
  .getElementById("formContato")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Mensagem enviada com sucesso!");
  });