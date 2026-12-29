// Exercício 90 [CRUD #3] — Camada de API (fetch + async/await + try/catch)
// Endpoint base esperado: http://localhost:3000/despesas

const URL_BASE = "http://localhost:3000/despesas";

const api = {
    async buscarDespesas() {
        try {
            const response = await fetch(URL_BASE);
            if (!response.ok) {
                throw new Error(`Erro ao buscar despesas: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Não foi possível carregar as despesas.");
            throw error;
        }
    },

    async buscarDespesaPorId(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`);
            if (!response.ok) {
                throw new Error(`Erro ao buscar despesa: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Não foi possível localizar a despesa.");
            throw error;
        }
    },

    async salvarDespesa(despesa) {
        try {
            const response = await fetch(URL_BASE, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(despesa)
            });
            if (!response.ok) {
                throw new Error(`Erro ao salvar despesa: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Erro ao cadastrar despesa. Os dados do formulário foram mantidos.");
            throw error;
        }
    },

    async editarDespesa(despesa) {
        try {
            const response = await fetch(`${URL_BASE}/${despesa.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(despesa)
            });
            if (!response.ok) {
                throw new Error(`Erro ao editar despesa: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            alert("Erro ao atualizar despesa. Os dados do formulário foram mantidos.");
            throw error;
        }
    },

    async excluirDespesa(id) {
        try {
            const response = await fetch(`${URL_BASE}/${id}`, {
                method: "DELETE"
            });
            if (!response.ok) {
                throw new Error(`Erro ao excluir despesa: ${response.status}`);
            }
        } catch (error) {
            alert("Erro ao excluir a despesa.");
            throw error;
        }
    }
};

export default api;