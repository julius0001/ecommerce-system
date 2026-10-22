import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "../api/cart";
import { getImageUrl } from "../api/products";
import { useAuth } from "../context/AuthContext";

function ProductCard({ product, badge }) {
    const navigate = useNavigate();
    const { accessToken } = useAuth();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleAddToCart = async () => {
        if (!accessToken) {
            navigate("/login");
            return;
        }

        setLoading(true);
        setMessage("");
        setError("");

        try {
            await addToCart(product.id, 1);
            setMessage("Added to cart!");
            setTimeout(() => setMessage(""), 3000);
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.error ||
                err.response?.data?.detail ||
                "Unable to add product."
            );
            setTimeout(() => setError(""), 3500);
        } finally {
            setLoading(false);
        }
    };

    const imageUrl = getImageUrl(product.image);

    return (
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            {/* Offer / Category Badge */}
            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-1.5">
                {badge && (
                    <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
                        {badge}
                    </span>
                )}
                {product.category && (
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200">
                        {product.category}
                    </span>
                )}
            </div>

            <div>
                {/* Product Image */}
                <Link
                    to={`/products/${product.id}`}
                    className="mb-4 flex h-52 items-center justify-center overflow-hidden rounded-xl bg-gray-50 block"
                >
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center text-gray-400">
                            <span className="text-5xl">🛍️</span>
                            <p className="mt-2 text-xs">No image</p>
                        </div>
                    )}
                </Link>

                <Link to={`/products/${product.id}`}>
                    <h2 className="text-lg font-semibold text-gray-900 transition hover:text-indigo-600 line-clamp-1">
                        {product.name}
                    </h2>
                </Link>

                <p className="mt-2 line-clamp-2 text-sm text-gray-500 min-h-[2.5rem]">
                    {product.description}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100">
                <div className="flex items-baseline justify-between">
                    <div>
                        <span className="text-xs text-gray-400 font-medium">Price</span>
                        <div className="text-xl font-bold text-indigo-600">
                            KSh {Number(product.price).toLocaleString()}
                        </div>
                    </div>

                    <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            product.stock > 5
                                ? "bg-green-50 text-green-700 ring-1 ring-inset ring-green-200"
                                : product.stock > 0
                                ? "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200"
                                : "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200"
                        }`}
                    >
                        {product.stock > 5
                            ? "In Stock"
                            : product.stock > 0
                            ? `Only ${product.stock} left`
                            : "Out of Stock"}
                    </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link
                        to={`/products/${product.id}`}
                        className="rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                        Details
                    </Link>

                    {product.stock > 0 ? (
                        <button
                            onClick={handleAddToCart}
                            disabled={loading}
                            className="rounded-xl bg-indigo-600 px-3 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Adding..." : "Add to Cart"}
                        </button>
                    ) : (
                        <button
                            disabled
                            className="cursor-not-allowed rounded-xl bg-gray-100 px-3 py-2.5 text-center text-sm font-semibold text-gray-400"
                        >
                            Out of Stock
                        </button>
                    )}
                </div>

                {message && (
                    <p className="mt-2 text-center text-xs font-semibold text-emerald-600">
                        ✓ {message}
                    </p>
                )}

                {error && (
                    <p className="mt-2 text-center text-xs font-semibold text-red-600">
                        ✕ {error}
                    </p>
                )}
            </div>
        </div>
    );
}

export default ProductCard;
