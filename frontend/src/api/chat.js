import api from "./axios";

export const askShoppingAssistant = async (question) => {
    const response = await api.post("/chat/", { question });
    return response.data;
};
