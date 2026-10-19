import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { addToCart } from "../api/cart";

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { accessToken } = useAuth();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {

        const loadProduct = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await api.get(
                    `/products/${id}/`
                );

                setProduct(response.data);

            } catch (error) {

                console.error(error);

                setError(
                    error.response?.data?.detail ||
                    "Unable to load product."
                );

            } finally {

                setLoading(false);
            }
        };

        loadProduct();

    }, [id]);


    const handleAddToCart = async () => {

        if (!accessToken) {

            navigate("/login", {
                state: {
                    from: `/products/${product.id}`,
                },
            });

            return;
        }

        try {

            setAdding(true);
            setError("");
            setSuccess("");

            await addToCart(
                product.id,
                quantity
            );

            setSuccess(
                "Product added to cart successfully."
            );

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Unable to add product to cart."
            );

        } finally {

            setAdding(false);
        }
    };


    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-500">
                    Loading product...
                </p>
            </div>
        );
    }


    if (error && !product) {

        return (
            <div className="mx-auto max-w-7xl px-6 py-16">

                <div className="rounded-2xl bg-red-50 p-6 text-center">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <Link
                        to="/products"
                        className="mt-4 inline-block font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        ← Back to Products
                    </Link>

                </div>

            </div>
        );
    }


    if (!product) {
        return null;
    }


    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-7xl px-6 py-10">

                {/* Breadcrumb */}
                <div className="mb-8">

                    <Link
                        to="/products"
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                        ← Back to Products
                    </Link>

                </div>


                {/* Product */}
                <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

                    {/* Product Image */}
                    <div className="flex min-h-[400px] items-center justify-center rounded-2xl bg-gray-100">

                        {product.image ? (

                            <img
                                src={product.image}
                                alt={product.name}
                                className="max-h-[450px] w-full object-contain"
                            />

                        ) : (

                            <div className="text-center">

                                <div className="text-7xl">
                                    🛍️
                                </div>

                                <p className="mt-4 text-sm text-gray-400">
                                    No image available
                                </p>

                            </div>

                        )}

                    </div>


                    {/* Product Information */}
                    <div className="flex flex-col justify-center">

                        <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
                            Product
                        </p>

                        <h1 className="mt-2 text-4xl font-bold text-gray-900">
                            {product.name}
                        </h1>


                        <p className="mt-5 text-3xl font-bold text-gray-900">
                            KSh {product.price}
                        </p>


                        <div className="mt-6">

                            <h2 className="text-sm font-semibold text-gray-900">
                                Description
                            </h2>

                            <p className="mt-2 leading-7 text-gray-500">
                                {product.description ||
                                    "No description available."}
                            </p>

                        </div>


                        {/* Stock */}
                        <div className="mt-6">

                            {product.stock > 0 ? (

                                <p className="text-sm font-medium text-green-600">
                                    {product.stock} items available
                                </p>

                            ) : (

                                <p className="text-sm font-medium text-red-600">
                                    Out of stock
                                </p>

                            )}

                        </div>


                        {/* Quantity */}
                        {product.stock > 0 && (

                            <div className="mt-6">

                                <label className="text-sm font-semibold text-gray-900">
                                    Quantity
                                </label>

                                <div className="mt-2 flex w-fit items-center rounded-xl border border-gray-300">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity(
                                                Math.max(
                                                    1,
                                                    quantity - 1
                                                )
                                            )
                                        }
                                        className="px-4 py-3 text-lg text-gray-600 hover:bg-gray-50"
                                    >
                                        −
                                    </button>

                                    <span className="min-w-12 text-center font-medium">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity(
                                                Math.min(
                                                    product.stock,
                                                    quantity + 1
                                                )
                                            )
                                        }
                                        className="px-4 py-3 text-lg text-gray-600 hover:bg-gray-50"
                                    >
                                        +
                                    </button>

                                </div>

                            </div>
                        )}


                        {/* Messages */}
                        {error && (
                            <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
                                {success}
                            </div>
                        )}


                        {/* Actions */}
                        <div className="mt-8 flex flex-wrap gap-3">

                            {product.stock > 0 && (

                                <button
                                    type="button"
                                    onClick={handleAddToCart}
                                    disabled={adding}
                                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {adding
                                        ? "Adding..."
                                        : accessToken
                                            ?"Add to Cart"
                                             :"Login to Add to Cart"
                                    }
                                </button>
                            )}

                            <Link
                                to="/cart"
                                className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                                View Cart
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;