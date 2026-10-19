import api from "./axios";

// Get the current user's cart
export const getCart = async () => {
    const response = await api.get("/cart/");
    return response.data;
};

// Add a product to the cart
export const addToCart = async (
    productId,
    quantity = 1
) => {
    const response = await api.post(
        "/cart/items/",
        {
            product: productId,
            quantity: quantity,
        }
    );

    return response.data;
};

// Update cart item quantity
export const updateCartItem = async (
    itemId,
    quantity
) => {
    const response = await api.patch(
        `/cart/items/${itemId}/`,
        {
            quantity: quantity,
        }
    );

    return response.data;
};

// Remove a cart item
export const removeFromCart = async (itemId) => {
    const response = await api.delete(
        `/cart/items/${itemId}/delete/`
    );

    return response.data;
};

// Clear the entire cart
export const clearCart = async () => {
    const response = await api.delete(
        "/cart/"
    );

    return response.data;
};