import { useEffect, useState } from "react";

import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getProducts();

                console.log("Products:", data);

                setProducts(data.results || data);
            } catch (error) {
                console.error(error);

                setError("Unable to load products.");
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    // Search products
    const handleSearch = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const data = await getProducts(search);

            console.log("Search results:", data);

            setProducts(data.results || data);
        } catch (error) {
            console.error(error);

            setError("Unable to search products.");
        } finally {
            setLoading(false);
        }
    };

    // Clear search
    const handleClearSearch = async () => {
        setSearch("");

        try {
            setLoading(true);
            setError("");

            const data = await getProducts();

            setProducts(data.results || data);
        } catch (error) {
            console.error(error);

            setError("Unable to load products.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-500">
                    Loading products...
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
                        onClick={() => window.location.reload()}
                        className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-7xl px-6 py-10">

                {/* Header */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Products
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Browse our latest products.
                    </p>

                </div>

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="mb-10 flex max-w-xl gap-3"
                >

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    <button
                        type="submit"
                        className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        Search
                    </button>

                </form>

                {/* Search information */}
                {search && (
                    <div className="mb-6 flex items-center justify-between">

                        <p className="text-sm text-gray-500">
                            Search results for:
                            <span className="ml-1 font-semibold text-gray-900">
                                "{search}"
                            </span>
                        </p>

                        <button
                            onClick={handleClearSearch}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                        >
                            Clear search
                        </button>

                    </div>
                )}

                {/* Products */}
                {products.length === 0 ? (

                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">

                        <p className="text-gray-500">
                            No products found.
                        </p>

                    </div>

                ) : (

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Products;