import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getCart,
    updateCartItem,
    removeFromCart,
    clearCart,
} from "../api/cart";

import { checkout } from "../api/orders";
import { useNavigate } from "react-router-dom";

function Cart() {

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingItem, setUpdatingItem] = useState(null);
    const [checkingOut, setCheckingOut] = useState(false);
    const [clearing, setClearing] = useState(false);

    const navigate = useNavigate();

    const loadCart = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getCart();

            console.log("Cart:", data);

            setCart(data);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "Unable to load cart."
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadCart();
    }, []);

    const handleUpdateQuantity = async (
        itemId,
        quantity
    ) => {

        if (quantity < 1) {
            return;
        }

        try {

            setUpdatingItem(itemId);
            setError("");

            const data = await updateCartItem(
                itemId,
                quantity
            );

            setCart(data);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                "Unable to update quantity."
            );

        } finally {

            setUpdatingItem(null);
        }
    };

    const handleRemove = async (itemId) => {

        try {

            setUpdatingItem(itemId);
            setError("");

            await removeFromCart(itemId);

            await loadCart();

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                "Unable to remove item."
            );

        } finally {

            setUpdatingItem(null);
        }
    };

    const handleCheckout = async () => {

        try {

            setError("");

            const order = await checkout();

            console.log(
                "Order created:",
                order
            );

            navigate(`/orders/${order.id}`);
        
        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Checkout failed."
            );
        }

    };

    const handleClearCart = async () => {

        try {

            setClearing(true);
            setError("");

            await clearCart();

            await loadCart();

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                "Unable to clear cart."
            );

        } finally {

            setClearing(false);
        }
    };

    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <p className="text-gray-500">
                    Loading cart...
                </p>

            </div>
        );
    }

    if (error && !cart) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={loadCart}
                        className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        Try Again
                    </button>

                </div>

            </div>
        );
    }

    if (!cart) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <p className="text-gray-500">
                    Your cart is empty.
                </p>

            </div>
        );
    }

    const items = cart.items || [];

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-6xl px-6 py-10">

                {/* Header */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Shopping Cart
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Review your items before checkout.
                    </p>

                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 rounded-xl bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
                        {error}
                    </div>
                )}

                {/* Empty cart */}
                {items.length === 0 ? (

                    <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

                        <div className="text-6xl">
                            🛒
                        </div>

                        <h2 className="mt-5 text-xl font-semibold text-gray-900">
                            Your cart is empty
                        </h2>

                        <p className="mt-2 text-gray-500">
                            You haven't added any products yet.
                        </p>

                        <Link
                            to="/products"
                            className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="grid gap-8 lg:grid-cols-3">

                        {/* Cart Items */}
                        <div className="space-y-4 lg:col-span-2">

                            {items.map((item) => {

                                const productName =
                                    item.product_name ||
                                    item.product?.name ||
                                    "Product";

                                const price =
                                    Number(
                                        item.unit_price ||
                                        item.product?.price ||
                                        0
                                    );

                                const subtotal =
                                    price * item.quantity;

                                return (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl bg-white p-5 shadow-sm"
                                    >

                                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                            {/* Product */}
                                          <div className="flex items-center gap-5">

                                            {/* Product Image */}
                                            <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">

                                                {item.image ? (

                                                    <img
                                                        src={
                                                            item.image.startsWith("http")
                                                                ? item.image
                                                                : `http://127.0.0.1:8000${item.image}`
                                                        }
                                                        alt={productName}
                                                        className="h-full w-full object-cover"
                                                    />
                                            ) : (    

                                                <div className="flex h-full w-full items-center justify-center">
                                                    <span className="text-3xl">
                                                        🛍️
                                                    </span>
                                                </div>
                                             )}
                                             </div>

                                               <div>

                                                    <h2 className="font-semibold text-gray-900">
                                                        {productName}
                                                    </h2>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        KSh{" "}
                                                        {price.toFixed(2)}
                                                    </p>

                                                </div>

                                            </div>

                                            {/* Quantity + subtotal */}
                                            <div className="flex items-center justify-between gap-6 sm:justify-end">

                                                {/* Quantity */}
                                                <div className="flex items-center rounded-xl border border-gray-200">

                                                    <button
                                                        onClick={() =>
                                                            handleUpdateQuantity(
                                                                item.id,
                                                                item.quantity - 1
                                                            )
                                                        }
                                                        disabled={
                                                            item.quantity <= 1 ||
                                                            updatingItem === item.id
                                                        }
                                                        className="px-3 py-2 text-lg text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        −
                                                    </button>

                                                    <span className="min-w-10 text-center text-sm font-semibold text-gray-900">
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            handleUpdateQuantity(
                                                                item.id,
                                                                item.quantity + 1
                                                            )
                                                        }
                                                        disabled={
                                                            updatingItem === item.id
                                                        }
                                                        className="px-3 py-2 text-lg text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        +
                                                    </button>

                                                </div>

                                                {/* Subtotal */}
                                                <div className="min-w-28 text-right">

                                                    <p className="text-sm text-gray-500">
                                                        Subtotal
                                                    </p>

                                                    <p className="font-bold text-gray-900">
                                                        KSh{" "}
                                                        {subtotal.toFixed(2)}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                        {/* Remove */}
                                        <div className="mt-4 border-t border-gray-100 pt-4">

                                            <button
                                                onClick={() =>
                                                    handleRemove(item.id)
                                                }
                                                disabled={
                                                    updatingItem === item.id
                                                }
                                                className="text-sm font-medium text-red-500 transition hover:text-red-700 disabled:opacity-50"
                                            >
                                                {updatingItem === item.id
                                                    ? "Removing..."
                                                    : "Remove item"}
                                            </button>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">

                            <div className="sticky top-24 rounded-2xl bg-white p-6 shadow-sm">

                                <h2 className="text-lg font-semibold text-gray-900">
                                    Order Summary
                                </h2>

                                <div className="mt-6 flex justify-between text-sm">

                                    <span className="text-gray-500">
                                        Items
                                    </span>

                                    <span className="font-medium text-gray-900">
                                        {items.length}
                                    </span>

                                </div>

                                <div className="mt-4 border-t border-gray-200 pt-5">

                                    <div className="flex items-center justify-between">

                                        <span className="font-semibold text-gray-900">
                                            Total
                                        </span>

                                        <span className="text-2xl font-bold text-indigo-600">
                                            KSh{" "}
                                            {Number(
                                                cart.total || 0
                                            ).toFixed(2)}
                                        </span>

                                    </div>

                                </div>

                                {/* Checkout */}
                                <button
                                    onClick={handleCheckout}
                                    disabled={checkingOut}
                                    className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {checkingOut
                                        ? "Processing..."
                                        : "Proceed to Checkout"
                                    }
                                </button>

                                {/* Clear cart */}
                                <button
                                    onClick={handleClearCart}
                                    disabled={clearing}
                                    className="mt-3 w-full rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    {clearing
                                        ? "Clearing..."
                                        : "Clear Cart"
                                    }
                                </button>

                                <Link
                                    to="/products"
                                    className="mt-5 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                >
                                    ← Continue Shopping
                                </Link>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Cart;