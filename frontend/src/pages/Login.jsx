import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const { login } = useAuth();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = await loginUser(
                username,
                password
            );

            console.log(
                "Login response:",
                data
            );

            login(
                data.access,
                data.refresh
            );

            const destination = 
                  location.state?.from || "/";

            navigate(destination, {
                replace: true,
            });

        } catch (error) {

            console.error(
                "Login failed:",
                error.response?.data ||
                error.message
            );

            setError(
                "Invalid username or password."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">

            <div className="w-full max-w-md">

                {/* Brand */}
                <div className="mb-8 text-center">

                    <Link
                        to="/"
                        className="text-2xl font-bold text-gray-900"
                    >
                        Mj-<span className="text-indigo-600">Store</span>
                    </Link>

                    <h1 className="mt-6 text-3xl font-bold text-gray-900">
                        Welcome back
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Sign in to continue shopping.
                    </p>

                </div>

                {/* Login Card */}
                <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">

                    {/* Error */}
                    {error && (
                        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Username */}
                        <div>

                            <label
                                htmlFor="username"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Username
                            </label>

                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) =>
                                    setUsername(e.target.value)
                                }
                                placeholder="Enter your username"
                                required
                                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>

                        {/* Password */}
                        <div>

                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "Logging in..."
                                : "Login"
                            }
                        </button>

                    </form>

                    {/* Register */}
                    <div className="mt-6 border-t border-gray-100 pt-6 text-center">

                        <p className="text-sm text-gray-500">
                            Don't have an account?
                        </p>

                        <Link
                            to="/register"
                            className="mt-1 inline-block text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                        >
                            Create an account
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;