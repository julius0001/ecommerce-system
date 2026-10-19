import { useState } from "react";
import { addToCart } from "../api/cart";
import { Link } from "react-router-dom";

function ProductCard({ product }) {

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleAddToCart = async () => {

        setLoading(true);
        setMessage("");
        setError("");

        try {

            await addToCart(product.id, 1);

            setMessage("Added to cart!");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "Unable to add product."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Product Image */}
            <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gray-100">

                {product.image ? (
                    <img
                        src={
                            product.image.startsWith("http")
                                ? product.image
                                : `http://127.0.0.1:8000${product.image}`
                        }
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-5xl">
                            🛍️
                        </span>

                        <p className="mt-2 text-sm text-gray-400">
                            No image available
                        </p>
                    </div>
                )}

            </div>

            <h2 className="text-lg font-semibold text-gray-900">
                {product.name}
            </h2>

            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {product.description}
            </p>

            <div className="mt-4 flex items-center justify-between">

                <span className="text-lg font-bold text-indigo-600">
                    KSh {product.price}
                </span>

                <span className="text-xs text-gray-500">
                    Stock: {product.stock}
                </span>

            </div>

            <Link
                to={`/products/${product.id}`}
                className="mt-4 block rounded-xl bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
                View Product
            </Link>

            {product.stock > 0 ? (

                <button
                    onClick={handleAddToCart}
                    disabled={loading}
                    className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Adding..."
                        : "Add to Cart"
                    }
                </button>

            ) : (

                <button
                    disabled
                    className="mt-5 w-full cursor-not-allowed rounded-xl bg-gray-200 px-4 py-3 text-sm font-semibold text-gray-500"
                >
                    Out of Stock
                </button>

            )}

            {message && (
                <p className="mt-3 text-center text-sm font-medium text-green-600">
                    {message}
                </p>
            )}

            {error && (
                <p className="mt-3 text-center text-sm font-medium text-red-600">
                    {error}
                </p>
            )}

        </div>
    );
}

export default ProductCard;