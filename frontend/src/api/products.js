import api from "./axios";

export const getProducts = async (search = "") => {

    let url = "/products/";

    if (search.trim()) {
        url += `?search=${encodeURIComponent(search)}`;
    }

    const response = await api.get(url);

    return response.data;
};

export const getProduct = async (id) => {

    const response = await api.get(
        `/products/${id}/`
    );

    return response.data;
};