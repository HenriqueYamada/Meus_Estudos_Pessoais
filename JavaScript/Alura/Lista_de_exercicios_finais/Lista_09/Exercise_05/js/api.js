const URL_BASE = "http://localhost:3000/recados";

const api = {
    async buscarRecados() {
        try {
            const response = await fetch(URL_BASE);
            if (!response.ok) throw new Error("Erro ao buscar recados.");
            return await response.json();
        } catch (error) {
            alert("Erro ao carregar recados.");
            throw error;
        }
    },

    async salvarRecado(recado) {
        try {
            const response = await fetch(URL_BASE, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(recado)
            });
            if (!response.ok) throw new Error("Erro ao salvar recado.");
            return await response.json();
        } catch (error) {
            alert("Erro ao salvar recado.");
            throw error;
        }
    }
};

export default api;