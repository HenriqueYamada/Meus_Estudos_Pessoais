const URL_BASE = "http://localhost:3000/itens";

const api = {
    async buscarItens() {
        try {
            const response = await fetch(URL_BASE);
            if (!response.ok) throw new Error("Erro ao buscar itens.");
            return await response.json();
        } catch (error) {
            alert("Erro ao carregar itens.");
            throw error;
        }
    },

    async buscarPorId(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`);
            if (!response.ok) throw new Error("Erro ao buscar item.");
            return await response.json();
        } catch (error) {
            alert("Erro ao localizar o registro.");
            throw error;
        }
    },

    async salvarItem(item) {
        try {
            const response = await fetch(URL_BASE, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item)
            });
            if (!response.ok) throw new Error("Erro ao salvar item.");
            return await response.json();
        } catch (error) {
            alert("Erro ao cadastrar item.");
            throw error;
        }
    },

    async editarItem(item) {
        try {
            const response = await fetch(`${URL_BASE}/${item.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item)
            });
            if (!response.ok) throw new Error("Erro ao editar item.");
            return await response.json();
        } catch (error) {
            alert("Erro ao atualizar item.");
            throw error;
        }
    }
};

export default api;