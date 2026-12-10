import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand column */}
                    <div>
                        <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
                            Mj-<span className="text-indigo-600">Store</span>
                        </Link>
                        <p className="mt-4 text-sm leading-6 text-gray-500">
                            Explore smartphones, laptops, electronics, and accessories through a full-stack e-commerce demonstration featuring product discovery, shopping carts, order management, and simulated checkout.
                        </p>
                        <div className="mt-6 flex items-center gap-3 text-xs text-gray-400">
                            <span className="rounded-md bg-emerald-50 px-2 py-1 font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                                E-commerce Demo
                            </span>
                            <span className="rounded-md bg-indigo-50 px-2 py-1 font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
                                Shoping Assistant
                            </span>
                        </div>
                    </div>

                    {/* Shop categories */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
                            Categories
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
                            <li>
                                <Link
                                    to="/products?category=Smartphones"
                                    className="transition hover:text-indigo-600"
                                >
                                    📱 Smartphones
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/products?category=Laptops"
                                    className="transition hover:text-indigo-600"
                                >
                                    💻 Laptops & Computers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/products?category=Accessories"
                                    className="transition hover:text-indigo-600"
                                >
                                    🎧 Accessories & Audio
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/products?category=Electronics"
                                    className="transition hover:text-indigo-600"
                                >
                                    🖥️ Smart Electronics
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick navigation */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
                            Navigation
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
                            <li>
                                <Link to="/products" className="transition hover:text-indigo-600">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/chat" className="transition hover:text-indigo-600">
                                    AI Shopping Assistant
                                </Link>
                            </li>
                            <li>
                                <Link to="/cart" className="transition hover:text-indigo-600">
                                    Shopping Cart
                                </Link>
                            </li>
                            <li>
                                <Link to="/orders" className="transition hover:text-indigo-600">
                                    My Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Payment security */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
                            Safe & Secure
                        </h3>
                        <p className="mt-4 text-sm text-gray-500">
                            This demonstration uses simulated payment processing. No real payments are accepted.
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                                DEMO PAYMENT
                            </span>
                            <span className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700">
                                TEST CHECKOUT
                            </span>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            Mombasa, Kenya • Online Store Demo
                        </p>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-100 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <p className="text-xs text-gray-500">
                        &copy; {new Date().getFullYear()} Mj-Store. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-400">
                        Built with Django REST Framework &amp; React.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
