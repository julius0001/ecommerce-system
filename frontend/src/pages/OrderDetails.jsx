import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";
import { getOrders, payOrder } from "../api/orders";

function OrderDetails() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {

        const loadOrder = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await api.get(
                    `/orders/${id}/`
                );

                setOrder(response.data);

            } catch (error) {

                console.error(error);

                setError(
                    error.response?.data?.detail ||
                    error.response?.data?.error ||
                    "Unable to load order."
                );

            } finally {

                setLoading(false);
            }
        };

        loadOrder();

    }, [id]);


    const handlePayment = async () => {

        try {

            setPaying(true);
            setError("");
            setSuccess("");

            const data = await payOrder(id);

            setOrder(data.order);

            setSuccess(
                "Payment completed successfully."
            );

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Payment failed."
            );

        } finally {

            setPaying(false);
        }
    };


    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-500">
                    Loading order...
                </p>
            </div>
        );
    }


    if (error && !order) {

        return (
            <div className="mx-auto max-w-4xl px-6 py-16">

                <div className="rounded-2xl bg-red-50 p-6 text-center">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <Link
                        to="/orders"
                        className="mt-4 inline-block font-medium text-indigo-600"
                    >
                        ← Back to Orders
                    </Link>

                </div>

            </div>
        );
    }


    if (!order) {
        return null;
    }


    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-4xl px-6 py-10">

                <Link
                    to="/orders"
                    className="text-sm font-medium text-indigo-600"
                >
                    ← Back to Orders
                </Link>


                <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm md:p-8">

                    {/* Header */}

                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">

                        <div>

                            <p className="text-sm text-gray-500">
                                Order
                            </p>

                            <h1 className="text-2xl font-bold text-gray-900">
                                #{order.id}
                            </h1>

                        </div>


                        <div className="flex gap-3">

                            <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600">
                                {order.status}
                            </span>

                            <span
                                className={`rounded-full px-4 py-2 text-sm font-medium ${
                                    order.payment_status === "paid"
                                        ? "bg-green-50 text-green-600"
                                        : "bg-yellow-50 text-yellow-700"
                                }`}
                            >
                                {order.payment_status}
                            </span>

                        </div>

                    </div>


                    {/* Items */}

                    <div className="py-6">

                        <h2 className="text-lg font-semibold text-gray-900">
                            Order Items
                        </h2>

                        <div className="mt-5 divide-y divide-gray-100">

                            {order.items?.map((item) => (

                                <div
                                    key={item.id}
                                    className="flex items-center justify-between py-4"
                                >

                                    <div>

                                        <p className="font-medium text-gray-900">
                                            {item.product_name}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            KSh {item.unit_price} × {item.quantity}
                                        </p>

                                    </div>

                                    <p className="font-semibold text-gray-900">
                                        KSh {item.subtotal}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>


                    {/* Total */}

                    <div className="border-t border-gray-100 pt-6">

                        <div className="flex items-center justify-between">

                            <span className="text-lg font-semibold text-gray-900">
                                Total
                            </span>

                            <span className="text-2xl font-bold text-gray-900">
                                KSh {order.total}
                            </span>

                        </div>

                    </div>


                    {/* Messages */}

                    {error && (
                        <div className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
                            {success}
                        </div>
                    )}


                    {/* Payment */}

                    {order.payment_status !== "paid" && (

                        <button
                            onClick={handlePayment}
                            disabled={paying}
                            className="mt-6 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {paying
                                ? "Processing Payment..."
                                : "Pay Now"
                            }
                        </button>

                    )}


                    {order.payment_status === "paid" && (

                        <div className="mt-6 rounded-xl bg-green-50 px-4 py-4 text-center font-medium text-green-700">
                            ✓ Payment completed
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default OrderDetails;