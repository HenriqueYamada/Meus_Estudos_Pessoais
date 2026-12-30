const URL_BASE = "http://localhost:3000/itens"

const api = {
    async buscarItens() {
        try {
            const response = await axios.get(URL_BASE)
            return response.data
        } catch (error) {
            console.error("Não foi possível buscar os itens:", error)
            throw error
        }
    },

    async buscarItemPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/${id}`)
            return response.data
        } catch (error) {
            console.error("Não foi possível encontrar o item: ", error)
            throw error
        }
    },

    async salvarItem(item) {
        try {
            const response = await axios.post(URL_BASE, item)
            return response.data
        } catch (error) {
            console.error("Não foi possível salvar o item: ", error)
            throw error
        }
    },

    async editarItem(item) {
        try {
            const response = await axios.put(`${URL_BASE}/${item.id}`, item)
            return response.data
        } catch (error) {
            console.error("Não foi possível alterar o item: ", error)
            throw error
        }
    },

    async excluirItem(id) {
        try {
            await axios.delete(`${URL_BASE}/${id}`)
        } catch (error) {
            console.error("Não foi possível excluir o item: ", error)
            throw error
        }
    }
}

export default api;