const URL_BASE = "http://localhost:3000/itens";

const api = {
    async salvarItem(item) {
        try {
            const response = await fetch(URL_BASE, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(item)
            });

            return await response.json();
        } catch (error) {
            console.error("Erro ao salvar item:", error);
            throw error;
        }
    }
};

export default api;