let timeoutErroId = null;

const ui = {
    mostrarErro(mensagem) {
        const banner = document.querySelector("#banner-erro");

        banner.textContent = mensagem;
        banner.classList.remove("hidden");

        if (timeoutErroId) {
            clearTimeout(timeoutErroId);
        }

        timeoutErroId = setTimeout(() => {
            banner.classList.add("hidden");
        }, 4000);
    }
};

export default ui;