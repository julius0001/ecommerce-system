import api, { API_ORIGIN } from "./axios";

export const getImageUrl = (image) => {
    if (!image) return null;

    if (image.startsWith("http://") || image.startsWith("https://")) {
        return image;
    }
    return `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
};

export const getProducts = async (params = {}) => {
    let url = "/products/";
    const searchParams = new URLSearchParams();

    if (typeof params === "string") {
        if (params.trim()) {
            searchParams.append("search", params.trim());
        }
    } else if (params && typeof params === "object") {
        if (params.search?.trim()) {
            searchParams.append("search", params.search.trim());
        }
        if (params.category?.trim()) {
            searchParams.append("category", params.category.trim());
        }
        if (params.in_stock) {
            searchParams.append("in_stock", "true");
        }
        if (params.ordering) {
            searchParams.append("ordering", params.ordering);
        }
        if (params.page) {
            searchParams.append("page", params.page);
        }
    }

    const queryString = searchParams.toString();
    if (queryString) {
        url += `?${queryString}`;
    }

    const response = await api.get(url);
    return response.data;
};

export const getCategories = async () => {
    const response = await api.get("/products/categories/");
    return response.data;
};

export const getProduct = async (id) => {
    const response = await api.get(`/products/${id}/`);
    return response.data;
};

export const createProduct = async (product) => {
    const response = await api.post("/products/", product, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
};

export const updateProduct = async (id, product) => {
    const response = await api.patch(`/products/${id}/`, product, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
};

export const deleteProduct = async (id) => {
    await api.delete(`/products/${id}/`);
};
