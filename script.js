const itens = document.querySelectorAll("#menu h1");
const conteudo = document.getElementById("conteudo");

itens.forEach(item => {
    item.addEventListener("click", () => {
        itens.forEach(i => i.classList.remove("ativo"));
        
        item.classList.add("ativo");
        
        conteudo.innerHTML = item.dataset.texto;
    });
});