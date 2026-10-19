import api from "./axios";

// Create an order from the user's cart
export const checkout = async () => {
    const response = await api.post(
        "/orders/checkout/"
    );
    return response.data;
};

// Get the user's order history
export const getOrders = async () => {
    const response = await api.get(
        "/orders/"
    );
    return response.data;
};

// Simulate payment for an order
export const payOrder = async (orderId) => {
    const response = await api.post(
        `/orders/${orderId}/pay/`
    );

    return response.data;
};