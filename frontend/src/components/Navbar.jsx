import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const navigate = useNavigate();
    const { accessToken, user, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/login");
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const navLinkClass = ({ isActive }) =>
        `relative text-sm font-medium transition ${
            isActive
                ? "text-indigo-600"
                : "text-gray-600 hover:text-indigo-600"
        }`;

    return (

        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">

            <div className="mx-auto max-w-7xl px-6">

                {/* ================= MAIN NAVBAR ================= */}

                <div className="flex h-16 items-center justify-between">

                    {/* Logo */}

                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="text-xl font-bold tracking-tight text-gray-900"
                    >
                        Mj-
                        <span className="text-indigo-600">
                            Store
                        </span>
                    </Link>


                    {/* Desktop Navigation */}

                    <div className="hidden items-center gap-7 md:flex">

                        {/* Home */}

                        <NavLink
                            to="/"
                            className={navLinkClass}
                        >
                            Home
                        </NavLink>


                        {/* Products */}

                        <NavLink
                            to="/products"
                            className={navLinkClass}
                        >
                            Products
                        </NavLink>

                        <NavLink
                            to="/chat"
                            className={navLinkClass}
                        >
                            Ask us
                        </NavLink>


                        {accessToken && (
                            <>

                                {user?.is_staff && (
                                    <NavLink
                                        to="/staff/products"
                                        className={navLinkClass}
                                    >
                                        Manage Products
                                    </NavLink>
                                )}

                                {/* Cart */}

                                <NavLink
                                    to="/cart"
                                    className={navLinkClass}
                                >
                                    <span className="flex items-center gap-1.5">
                                        🛒
                                        Cart
                                    </span>
                                </NavLink>


                                {/* Orders */}

                                <NavLink
                                    to="/orders"
                                    className={navLinkClass}
                                >
                                    Orders
                                </NavLink>


                                {/* Account */}

                                <span className="h-5 w-px bg-gray-200" />

                                <NavLink
                                    to="/profile"
                                    className={navLinkClass}
                                >
                                    👤 Account
                                </NavLink>


                                {/* Logout */}

                                <button
                                    onClick={handleLogout}
                                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-700"
                                >
                                    Logout
                                </button>

                            </>
                        )}


                        {!accessToken && (
                            <>

                                {/* Login */}

                                <Link
                                    to="/login"
                                    className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
                                >
                                    Login
                                </Link>


                                {/* Register */}

                                <Link
                                    to="/register"
                                    className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                                >
                                    Register
                                </Link>

                            </>
                        )}

                    </div>


                    {/* Mobile Menu Button */}

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 md:hidden"
                        aria-label="Toggle navigation menu"
                    >

                        {menuOpen ? (

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>

                        ) : (

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>

                        )}

                    </button>

                </div>


                {/* ================= MOBILE NAVIGATION ================= */}

                {menuOpen && (

                    <div className="border-t border-gray-100 py-5 md:hidden">

                        <div className="flex flex-col gap-4">

                            <NavLink
                                to="/"
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                Home
                            </NavLink>


                            <NavLink
                                to="/products"
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                Products
                            </NavLink>

                            <NavLink
                                to="/chat"
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                Ask us
                            </NavLink>


                            {accessToken && (
                                <>

                                    {user?.is_staff && (
                                        <NavLink
                                            to="/staff/products"
                                            onClick={closeMenu}
                                            className={navLinkClass}
                                        >
                                            Manage Products
                                        </NavLink>
                                    )}

                                    <NavLink
                                        to="/cart"
                                        onClick={closeMenu}
                                        className={navLinkClass}
                                    >
                                        🛒 Cart
                                    </NavLink>


                                    <NavLink
                                        to="/orders"
                                        onClick={closeMenu}
                                        className={navLinkClass}
                                    >
                                        Orders
                                    </NavLink>


                                    <div className="border-t border-gray-100 pt-4">

                                        <NavLink
                                            to="/profile"
                                            onClick={closeMenu}
                                            className={`${navLinkClass} mb-3 block`}
                                        >
                                            👤 Account
                                        </NavLink>

                                        <button
                                            onClick={handleLogout}
                                            className="w-full rounded-xl bg-gray-900 px-4 py-2.5 text-left text-sm font-semibold text-white transition hover:bg-gray-700"
                                        >
                                            Logout
                                        </button>

                                    </div>

                                </>
                            )}


                            {!accessToken && (
                                <>

                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="text-sm font-medium text-gray-600 hover:text-indigo-600"
                                    >
                                        Login
                                    </Link>


                                    <Link
                                        to="/register"
                                        onClick={closeMenu}
                                        className="rounded-xl bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                                    >
                                        Register
                                    </Link>

                                </>
                            )}

                        </div>

                    </div>

                )}

            </div>

        </nav>
    );
}

export default Navbar;