import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getOrders } from "../api/orders";

function Orders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadOrders = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getOrders();

            console.log("Orders:", data);

            setOrders(data.results || data);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "Unable to load orders."
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <p className="text-gray-500">
                    Loading orders...
                </p>

            </div>
        );
    }

    if (error) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">

                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={loadOrders}
                        className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        Try Again
                    </button>

                </div>

            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-5xl px-6 py-10">

                {/* Header */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        My Orders
                    </h1>

                    <p className="mt-2 text-gray-500">
                        View your previous orders and payment status.
                    </p>

                </div>

                {/* Empty state */}
                {orders.length === 0 ? (

                    <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

                        <div className="text-6xl">
                            📦
                        </div>

                        <h2 className="mt-5 text-xl font-semibold text-gray-900">
                            No orders yet
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Your completed orders will appear here.
                        </p>

                        <Link
                            to="/products"
                            className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                        >
                            Start Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {orders.map((order) => (

                            <div
                                key={order.id}
                                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
                            >

                                {/* Top section */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Order
                                        </p>

                                        <h2 className="text-xl font-bold text-gray-900">
                                            #{order.id}
                                        </h2>

                                    </div>

                                    <div className="flex gap-2">

                                        {/* Order status */}
                                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                                            {order.status}
                                        </span>

                                        {/* Payment status */}
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                                order.payment_status === "paid"
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-yellow-50 text-yellow-700"
                                            }`}
                                        >
                                            {order.payment_status}
                                        </span>

                                    </div>

                                </div>

                                {/* Divider */}
                                <div className="my-5 border-t border-gray-100" />

                                {/* Order information */}
                                <div className="grid gap-5 sm:grid-cols-3">

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Total
                                        </p>

                                        <p className="mt-1 font-bold text-gray-900">
                                            KSh{" "}
                                            {Number(
                                                order.total || 0
                                            ).toFixed(2)}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Items
                                        </p>

                                        <p className="mt-1 font-semibold text-gray-900">
                                            {order.items?.length || 0}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Date
                                        </p>

                                        <p className="mt-1 font-medium text-gray-900">
                                            {order.created_at
                                                ? new Date(
                                                      order.created_at
                                                  ).toLocaleDateString()
                                                : "—"}
                                        </p>

                                    </div>

                                </div>

                                {/* Actions */}
                                <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

                                    <Link
                                        to={`/orders/${order.id}`}
                                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Orders;