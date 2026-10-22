import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, getCategories } from "../api/products";
import ProductCard from "../components/ProductCard";

const DEFAULT_CATEGORIES = [
    { id: "all", name: "All Products" },
    { id: "Smartphones", name: "Smartphones" },
    { id: "Laptops", name: "Laptops" },
    { id: "Accessories", name: "Accessories" },
    { id: "Electronics", name: "Electronics" },
];

function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryCategory = searchParams.get("category") || "";
    const querySearch = searchParams.get("search") || "";

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [search, setSearch] = useState(querySearch);
    const [selectedCategory, setSelectedCategory] = useState(queryCategory);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load dynamic categories
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await getCategories();
                if (Array.isArray(data) && data.length > 0) {
                    setCategories([
                        { id: "all", name: "All Products" },
                        ...data,
                    ]);
                }
            } catch (err) {
                console.error("Failed to load categories:", err);
            }
        };
        loadCategories();
    }, []);

    // Sync state with URL params
    useEffect(() => {
        setSelectedCategory(queryCategory);
        setSearch(querySearch);
    }, [queryCategory, querySearch]);

    // Fetch products whenever category or search param changes
    useEffect(() => {
        const fetchFilteredProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const params = {};
                if (querySearch) params.search = querySearch;
                if (queryCategory && queryCategory !== "all") params.category = queryCategory;

                const data = await getProducts(params);
                setProducts(data.results || data);
            } catch (err) {
                console.error(err);
                setError("Unable to load products. Please check connection.");
            } finally {
                setLoading(false);
            }
        };

        fetchFilteredProducts();
    }, [queryCategory, querySearch]);

    // Handle search form submission
    const handleSearch = (e) => {
        e.preventDefault();
        const nextParams = new URLSearchParams(searchParams);
        if (search.trim()) {
            nextParams.set("search", search.trim());
        } else {
            nextParams.delete("search");
        }
        setSearchParams(nextParams);
    };

    // Category selection
    const handleSelectCategory = (categoryId) => {
        const nextParams = new URLSearchParams(searchParams);
        if (categoryId === "all" || !categoryId) {
            nextParams.delete("category");
        } else {
            nextParams.set("category", categoryId);
        }
        setSearchParams(nextParams);
    };

    // Clear all filters
    const handleClearFilters = () => {
        setSearch("");
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        {queryCategory ? `${queryCategory}` : "All Products"}
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Explore our top-tier catalog of tech, gadgets, and everyday essentials.
                    </p>
                </div>

                {/* Search Bar & Category Pills */}
                <div className="mb-8 space-y-4">
                    <form onSubmit={handleSearch} className="flex max-w-xl gap-3">
                        <input
                            type="text"
                            placeholder="Search products by name or description..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                            Search
                        </button>
                    </form>

                    {/* Category Filter Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                        {categories.map((cat) => {
                            const isActive =
                                (!queryCategory && cat.id === "all") ||
                                queryCategory.toLowerCase() === cat.id.toLowerCase();
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => handleSelectCategory(cat.id)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-sm"
                                            : "bg-white text-gray-700 ring-1 ring-inset ring-gray-200 hover:bg-gray-50"
                                    }`}
                                >
                                    {cat.icon ? `${cat.icon} ` : ""}
                                    {cat.name}
                                    {typeof cat.count === "number" ? ` (${cat.count})` : ""}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Active filter summary & Clear button */}
                {(querySearch || queryCategory) && (
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-indigo-50/60 px-4 py-3 ring-1 ring-indigo-100">
                        <div className="flex items-center gap-2 text-sm text-indigo-900">
                            <span className="font-medium">Active filters:</span>
                            {queryCategory && (
                                <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                    Category: {queryCategory}
                                </span>
                            )}
                            {querySearch && (
                                <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                    Search: "{querySearch}"
                                </span>
                            )}
                        </div>

                        <button
                            onClick={handleClearFilters}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2"
                        >
                            Reset all filters
                        </button>
                    </div>
                )}

                {/* Products Grid / Status */}
                {loading ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div
                                key={i}
                                className="h-96 animate-pulse rounded-2xl bg-white p-5 ring-1 ring-gray-100"
                            >
                                <div className="h-48 rounded-xl bg-gray-200 mb-4"></div>
                                <div className="h-5 w-3/4 rounded bg-gray-200 mb-2"></div>
                                <div className="h-4 w-1/2 rounded bg-gray-200 mb-6"></div>
                                <div className="h-10 rounded-xl bg-gray-200"></div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-gray-100">
                        <p className="text-red-600 font-medium">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Retry
                        </button>
                    </div>
                ) : products.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
                        <span className="text-5xl">🔍</span>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">No products found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Try adjusting your search query or selecting a different category.
                        </p>
                        <button
                            onClick={handleClearFilters}
                            className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            View All Products
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Products;
