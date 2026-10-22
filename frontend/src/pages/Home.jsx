import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProducts, getCategories } from "../api/products";
import ProductCard from "../components/ProductCard";
import heroImage from "../assets/Smartphone.jpg";

const FALLBACK_CATEGORIES = [
    {
        id: "Smartphones",
        name: "Smartphones",
        icon: "📱",
        description: "Flagships and budget-friendly devices.",
        bg: "bg-indigo-50 text-indigo-700",
    },
    {
        id: "Laptops",
        name: "Laptops",
        icon: "💻",
        description: "High-performance machines for work & play.",
        bg: "bg-purple-50 text-purple-700",
    },
    {
        id: "Accessories",
        name: "Accessories",
        icon: "🎧",
        description: "Mice, keyboards, stands, and earbuds.",
        bg: "bg-pink-50 text-pink-700",
    },
    {
        id: "Electronics",
        name: "Electronics",
        icon: "🖥️",
        description: "Smart wearables, monitors, and gear.",
        bg: "bg-blue-50 text-blue-700",
    },
];

const PROMO_QUESTIONS = [
    "What is your cheapest smartphone?",
    "Show me laptops under KSh 35,000",
    "Do you have earbuds in stock?",
    "What accessories do you have?",
];

function Home() {
    const navigate = useNavigate();
    const { accessToken } = useAuth();

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    // Fetch featured products and categories from backend
    const loadHomeData = async () => {
        setLoading(true);
        setError("");

        try {
            const [productsData, categoriesData] = await Promise.allSettled([
                getProducts(),
                getCategories(),
            ]);

            if (productsData.status === "fulfilled") {
                const results = productsData.value?.results || productsData.value || [];
                setProducts(results);
            } else {
                console.error("Failed to load products:", productsData.reason);
                setError("Unable to load latest products. Please check connection.");
            }

            if (categoriesData.status === "fulfilled" && Array.isArray(categoriesData.value)) {
                // Merge category counts from backend with visual metadata
                const merged = FALLBACK_CATEGORIES.map((fallback) => {
                    const match = categoriesData.value.find(
                        (c) => c.id.toLowerCase() === fallback.id.toLowerCase()
                    );
                    return {
                        ...fallback,
                        count: match ? match.count : 0,
                    };
                });
                setCategories(merged);
            }
        } catch (err) {
            console.error("Error loading home data:", err);
            setError("Unable to connect to the backend server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadHomeData();
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate("/products");
        }
    };

    // First 4 products for special offers
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ================= HERO SECTION ================= */}
            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-700 text-white">
                {/* Decorative background glow */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"></div>

                <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-28">
                    <div className="grid items-center gap-12 lg:grid-cols-12">
                        {/* Hero Text & Search */}
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur ring-1 ring-white/20">
                                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                Welcome to Mj-Store • Mombasa's Tech Hub
                            </span>

                            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                                Everything you need,{" "}
                                <span className="block bg-gradient-to-r from-indigo-200 to-white bg-clip-text text-transparent">
                                    all in one place.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-7 text-indigo-100 sm:text-lg">
                                Discover verified smartphones, high-performance laptops, and audio gear with rapid delivery and secure M-Pesa checkout.
                            </p>

                            {/* Connected Hero Search Bar */}
                            <form
                                onSubmit={handleSearchSubmit}
                                className="mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row"
                            >
                                <div className="relative flex-1">
                                    <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
                                        🔍
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Search laptops, phones, accessories..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full rounded-2xl border border-white/20 bg-white/95 py-3.5 pl-11 pr-4 text-sm text-gray-900 shadow-md outline-none transition placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-indigo-300"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="rounded-2xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-400"
                                >
                                    Search Store
                                </button>
                            </form>

                            {/* Hero Action Buttons */}
                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <Link
                                    to="/products"
                                    className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition hover:bg-gray-100"
                                >
                                    Browse Catalog
                                </Link>

                                <Link
                                    to="/chat"
                                    className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                                >
                                    <span>🤖</span> Ask AI Assistant
                                </Link>

                                {accessToken ? (
                                    <Link
                                        to="/orders"
                                        className="text-sm font-medium text-indigo-200 hover:text-white underline underline-offset-4 ml-2"
                                    >
                                        My Orders →
                                    </Link>
                                ) : (
                                    <Link
                                        to="/register"
                                        className="text-sm font-medium text-indigo-200 hover:text-white underline underline-offset-4 ml-2"
                                    >
                                        Create Free Account →
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Hero Right Visual Column */}
                        <div className="lg:col-span-5">
                            <div className="relative mx-auto max-w-md lg:max-w-none">
                                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
                                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">⚡</span>
                                            <span className="text-sm font-bold text-white">
                                                Featured Highlights
                                            </span>
                                        </div>
                                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                                            Live In Stock
                                        </span>
                                    </div>

                                    {/* Hero Asset or Visual Showcase */}
                                    <div className="my-6 flex items-center justify-center">
                                        <img
                                            src={heroImage}
                                            alt="Mj-Store Showcase"
                                            className="max-h-56 w-auto object-contain drop-shadow-xl"
                                        />
                                    </div>

                                    {/* Live Stats Bar */}
                                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
                                        <div className="rounded-xl bg-white/5 p-2.5">
                                            <p className="text-lg font-bold text-white">
                                                {products.length > 0 ? `${products.length}+` : "10+"}
                                            </p>
                                            <p className="text-xs text-indigo-200">Products</p>
                                        </div>
                                        <div className="rounded-xl bg-white/5 p-2.5">
                                            <p className="text-lg font-bold text-white">4</p>
                                            <p className="text-xs text-indigo-200">Categories</p>
                                        </div>
                                        <div className="rounded-xl bg-white/5 p-2.5">
                                            <p className="text-lg font-bold text-emerald-300">M-PESA</p>
                                            <p className="text-xs text-indigo-200">Checkout</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CATEGORIES SECTION ================= */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                            Explore Catalog
                        </p>
                        <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Shop by Category
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Select a department to filter products instantly.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                    >
                        View All Categories →
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/products?category=${encodeURIComponent(cat.id)}`}
                            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                        >
                            <div>
                                <div
                                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-xs transition group-hover:scale-110 ${cat.bg}`}
                                >
                                    {cat.icon}
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 transition group-hover:text-indigo-600">
                                    {cat.name}
                                </h3>

                                <p className="mt-1.5 text-xs text-gray-500">
                                    {cat.description}
                                </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-3 text-xs">
                                <span className="font-semibold text-indigo-600">
                                    {typeof cat.count === "number"
                                        ? `${cat.count} ${cat.count === 1 ? "Product" : "Products"}`
                                        : "Browse now"}
                                </span>
                                <span className="text-gray-400 group-hover:translate-x-1 transition">
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ================= SPECIAL OFFERS / FEATURED PRODUCTS ================= */}
            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600 ring-1 ring-inset ring-red-200">
                            Don't miss out
                        </span>
                        <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                            Today's Special Offers
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Direct deals fetched live from our inventory. Add to your cart in one click.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                        View All Offers →
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className="h-96 animate-pulse rounded-2xl border border-gray-200 bg-white p-5"
                            >
                                <div className="h-48 rounded-xl bg-gray-200 mb-4"></div>
                                <div className="h-5 w-3/4 rounded bg-gray-200 mb-2"></div>
                                <div className="h-4 w-1/2 rounded bg-gray-200 mb-6"></div>
                                <div className="h-10 rounded-xl bg-gray-200"></div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-red-100 bg-red-50/50 p-8 text-center">
                        <p className="text-sm font-medium text-red-700">{error}</p>
                        <button
                            onClick={loadHomeData}
                            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                        >
                            Retry Loading Products
                        </button>
                    </div>
                ) : featuredProducts.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                        <span className="text-4xl">🛍️</span>
                        <h3 className="mt-3 text-base font-semibold text-gray-900">
                            No products available yet
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                            Check back soon as we update our inventory.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredProducts.map((product, index) => {
                            const badgeText =
                                index === 0
                                    ? "HOT DEAL"
                                    : index === 1
                                    ? "POPULAR"
                                    : index % 2 === 0
                                    ? "SPECIAL OFFER"
                                    : "FEATURED";
                            return (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    badge={badgeText}
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            {/* ================= AI SHOPPING ASSISTANT BANNER ================= */}
            <section className="mx-auto max-w-7xl px-6 py-12">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 p-8 text-white shadow-xl sm:p-12">
                    <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl"></div>

                    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-inset ring-indigo-500/30">
                                🤖 Powered by Mj-Store AI
                            </span>
                            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                                Looking for advice or a specific budget?
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-gray-300">
                                Our built-in shopping assistant can instantly find laptops under your budget, tell you current stock counts, and recommend products.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {PROMO_QUESTIONS.map((question) => (
                                    <Link
                                        key={question}
                                        to={`/chat?q=${encodeURIComponent(question)}`}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-indigo-200 transition hover:border-indigo-400 hover:bg-white/10 hover:text-white"
                                    >
                                        💬 "{question}"
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                            <Link
                                to="/chat"
                                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-500"
                            >
                                <span>💬</span> Open AI Shopping Assistant
                            </Link>
                            <span className="text-xs text-gray-400">
                                Live response based directly on catalog database
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= VALUE PROPOSITION / TRUST ================= */}
            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Shop with Complete Confidence
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        We prioritize reliability, transparency, and top-tier customer satisfaction.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs transition hover:shadow-md">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                            🛡️
                        </div>
                        <h3 className="text-base font-bold text-gray-900">
                            100% Genuine Tech
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Every laptop, smartphone, and accessory is inspected for authenticity and backed by our replacement warranty.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs transition hover:shadow-md">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl">
                            🟢
                        </div>
                        <h3 className="text-base font-bold text-gray-900">
                            Instant M-Pesa Checkout
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Seamless checkout with instant STK push payment verification for hassle-free order fulfillment.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs transition hover:shadow-md">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                            🚚
                        </div>
                        <h3 className="text-base font-bold text-gray-900">
                            Fast Tracked Shipping
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Same-day dispatch within Mombasa and reliable nationwide courier delivery with live status tracking.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= FINAL CTA ================= */}
            <section className="mx-auto max-w-7xl px-6 pb-20">
                <div className="rounded-3xl bg-indigo-700 px-8 py-14 text-center text-white shadow-xl">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        Ready to find your next favorite device?
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-indigo-100">
                        Browse our full collection of laptops, phones, and peripherals, or sign in to track your current orders.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/products"
                            className="rounded-xl bg-white px-7 py-3 text-sm font-bold text-indigo-700 shadow-md transition hover:bg-gray-100"
                        >
                            Explore All Products
                        </Link>
                        {!accessToken && (
                            <Link
                                to="/register"
                                className="rounded-xl border border-white/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                            >
                                Register Account
                            </Link>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
