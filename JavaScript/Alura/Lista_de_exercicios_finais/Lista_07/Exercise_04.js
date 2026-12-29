// Em um painel com três modos de estudo ( Foco , Curto e Longo ), apenas o botão clicado pode ficar
// destacado com a classe active , enquanto o atributo data-contexto do elemento <html> é
// atualizado.
// Use querySelectorAll(".tab-btn") e forEach() para vincular o clique de cada botão: ao clicar,
// remova active de todos os botões, adicione active ao botão clicado e atualize data-contexto .

const html = document.documentElement;
const btns = document.querySelectorAll(".tab-btn");

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");
        
        const modo = btn.dataset.modo;
        html.setAttribute("data-contexto", modo);
    });
});