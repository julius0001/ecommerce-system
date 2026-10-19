import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProducts } from "../api/products";

function Home() {

    const { accessToken } = useAuth();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadProducts = async () => {

            try {

                const data = await getProducts();

                setProducts(
                    data.results || data
                );

            } catch (error) {

                console.error(
                    "Unable to load home products:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        loadProducts();

    }, []);

    // Show only the first 4 products
    const featuredProducts = products.slice(0, 4);

    // Django image URL
    const getImageUrl = (image) => {

        if (!image) {
            return null;
        }

        if (image.startsWith("http")) {
            return image;
        }

        return `http://127.0.0.1:8000${image}`;
    };

    return (

        <div className="min-h-screen bg-gray-50">

            {/* ================= HERO ================= */}

            <section className="bg-indigo-700">

                <div className="mx-auto flex max-w-7xl items-center px-6 py-24 lg:min-h-[550px]">

                    <div className="max-w-3xl text-white">

                        <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                            Welcome to Mj-Store
                        </span>

                        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Everything you need,
                            <span className="block text-indigo-200">
                                all in one place.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
                            Discover quality products, enjoy great
                            offers, and shop conveniently from anywhere.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                to="/products"
                                className="rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition hover:bg-gray-100"
                            >
                                Shop Now
                            </Link>

                            {accessToken ? (

                                <Link
                                    to="/orders"
                                    className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                                >
                                    My Orders
                                </Link>

                            ) : (

                                <Link
                                    to="/register"
                                    className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                                >
                                    Create Account
                                </Link>

                            )}

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= OFFERS ================= */}

            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="mb-10 flex items-end justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                            Don't miss out
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-gray-900">
                            Today's Special Offers
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Get great products at amazing prices.
                        </p>

                    </div>

                    <Link
                        to="/products"
                        className="hidden font-semibold text-indigo-600 hover:text-indigo-700 sm:block"
                    >
                        View All →
                    </Link>

                </div>


                {loading ? (

                    <div className="py-10 text-center text-gray-500">
                        Loading offers...
                    </div>

                ) : featuredProducts.length === 0 ? (

                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <p className="text-gray-500">
                            No products available yet.
                        </p>
                    </div>

                ) : (

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {featuredProducts.map((product, index) => (

                            <div
                                key={product.id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >

                                {/* Image */}

                                <div className="relative h-56 overflow-hidden bg-gray-100">

                                    {product.image ? (

                                        <img
                                            src={getImageUrl(product.image)}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                    ) : (

                                        <div className="flex h-full items-center justify-center">

                                            <span className="text-6xl">
                                                🛍️
                                            </span>

                                        </div>

                                    )}

                                    {/* Offer badge */}

                                    <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow">
                                        {index % 2 === 0
                                            ? "SPECIAL OFFER"
                                            : "HOT DEAL"
                                        }
                                    </span>

                                </div>


                                {/* Product information */}

                                <div className="p-5">

                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {product.name}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                        {product.description}
                                    </p>


                                    <div className="mt-4 flex items-center justify-between">

                                        <span className="text-xl font-bold text-indigo-600">
                                            KSh {product.price}
                                        </span>

                                        <span className="text-xs text-gray-500">
                                            {product.stock} left
                                        </span>

                                    </div>


                                    <Link
                                        to={`/products/${product.id}`}
                                        className="mt-4 block w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                                    >
                                        View Product
                                    </Link>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>

            {/* ================= CATEGORIES ================= */}

        <section className="mx-auto max-w-7xl px-6 py-16">

             <div className="mb-10 text-center">

                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                    Explore our store
                </p>

                 <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    Shop by Category
                 </h2>

                <p className="mt-3 text-gray-500">
                   Find what you're looking for faster.
                </p>

             </div>


             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {/* Smartphones */}

                 <Link
                     to="/products"
                     className="group rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                 >

                     <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-100 text-4xl transition group-hover:scale-110">
                          📱
                     </div>

                     <h3 className="mt-5 text-lg font-semibold text-gray-900">
                         Smartphones
                     </h3>

                     <p className="mt-2 text-sm text-gray-500">
                         Discover the latest smartphones.
                     </p>

                     <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                         Shop Now →
                     </span>

                 </Link>


                   {/* Laptops */}

                 <Link
                     to="/products"
                     className="group rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                 >

                     <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-100 text-4xl transition group-hover:scale-110">
                          💻
                     </div>

                     <h3 className="mt-5 text-lg font-semibold text-gray-900">
                          Laptops
                     </h3>

                     <p className="mt-2 text-sm text-gray-500">
                          Powerful laptops for work and play.
                     </p>

                     <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                           Shop Now →
                     </span>

                 </Link>


                 {/* Accessories */}

                 <Link
                    to="/products"
                    className="group rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                 >

                     <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-pink-100 text-4xl transition group-hover:scale-110">
                         🎧
                     </div>

                     <h3 className="mt-5 text-lg font-semibold text-gray-900">
                        Accessories
                     </h3>

                     <p className="mt-2 text-sm text-gray-500">
                        Complete your setup with accessories.
                     </p>

                     <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                         Shop Now →
                     </span>

                 </Link>


                 {/* Electronics */}

                 <Link
                     to="/products"
                     className="group rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                 >
                      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100 text-4xl transition group-hover:scale-110">
                          🖥️
                      </div>

                      <h3 className="mt-5 text-lg font-semibold text-gray-900">
                       Electronics
                     </h3>

                      <p className="mt-2 text-sm text-gray-500">
                            Explore our electronics collection.
                      </p>

                     <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                        Shop Now →
                     </span>

                 </Link>

        </div>

       </section>


            {/* ================= FEATURES ================= */}

            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="mb-10 text-center">

                    <h2 className="text-3xl font-bold text-gray-900">
                        Shop with confidence
                    </h2>

                    <p className="mt-3 text-gray-500">
                        A simple and convenient shopping experience.
                    </p>

                </div>


                <div className="grid gap-6 md:grid-cols-3">

                    <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                            🛍️
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900">
                            Quality Products
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Browse our collection and find products
                            that fit your needs.
                        </p>

                    </div>


                    <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                            🛒
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900">
                            Easy Shopping
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Add products to your cart and easily
                            manage quantities before checkout.
                        </p>

                    </div>


                    <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">

                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
                            📦
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900">
                            Track Your Orders
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Keep track of your purchases and payment
                            status from your account.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}

            <section className="mx-auto max-w-7xl px-6 pb-20">

                <div className="rounded-3xl bg-gray-900 px-8 py-14 text-center text-white">

                    <h2 className="text-3xl font-bold">
                        Ready to start shopping?
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-gray-400">
                        Explore our products and find something you'll love.
                    </p>

                    <Link
                        to="/products"
                        className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-500"
                    >
                        Explore Products
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Home;