import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../api/auth";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [first_name, setFirst_Name] = useState("");
    const [last_name, setLast_Name] = useState("");
    const [password, setPassword] = useState("");
    const [password_confirmation, setPassword_Confirmation] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (password.length < 8){

            setError(
                "Password must be at least 8 characters."
            );

            return;
        }

        if (password !== password_confirmation) {

            setError(
                "Passwords do not match."
            );

            return;
        }

        if (backendError?.username) {

            setError(backendError.username[0]);

        } else if  (backendError?.email) {

            setError(backendError?.email[0]);

        } else if  (backendError?.first_name) {

            setError(backendError?.first_namel[0]);
            
        } else if  (backendError?.last_name) {

            setError(backendError?.last_name[0]);
            
        } else if  (backendError?.password) {

            setError(backendError?.password[0]);
            
        } else if  (backendError?.password_confirmation) {

            setError(backendError?.password_confirmation[0]);
            
        } else if  (backendError?.detail) {

            setError(backendError?.detail);
            
        } else {

            setError("Unable to create account.")
        }

        setLoading(true);

        try {

            const data = await registerUser(
                username,
                email,
                first_name,
                last_name,
                password,
                password_confirmation
            );

            console.log(
                "Registration response:",
                data
            );

            navigate("/login");

        } catch (error) {

            console.error(
                "Registration failed:",
                error.response?.data ||
                error.message
            );

            const backendError =
                error.response?.data;

            if (backendError?.username) {

                setError(
                    backendError.username[0]
                );

            } else if (backendError?.email) {

                setError(
                    backendError.email[0]
                );

            } else if (backendError?.password) {

                setError(
                    backendError.password[0]
                );

            } else if (backendError?.detail) {

                setError(
                    backendError.detail
                );

            } else {

                setError(
                    "Unable to create account."
                );
            }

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
                        Mj-<span className="text-indigo-600">
                            Store
                        </span>
                    </Link>

                    <h1 className="mt-6 text-3xl font-bold text-gray-900">
                        Create your account
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Join us and start shopping.
                    </p>

                </div>

                {/* Card */}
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
                                placeholder="Choose a username"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>

                        {/* First Name */}
                        <div>

                            <label
                                htmlFor="first_name"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                First Name
                            </label>

                            <input
                                id="first_name"
                                type="text"
                                value={first_name}
                                onChange={(e) =>
                                    setFirst_Name(e.target.value)
                                }
                                placeholder="Choose a username"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>

                        {/* Last Name */}
                        <div>

                            <label
                                htmlFor="last_name"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Last Name
                            </label>

                            <input
                                id="last_name"
                                type="text"
                                value={last_name}
                                onChange={(e) =>
                                    setLast_Name(e.target.value)
                                }
                                placeholder="Choose a username"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                        </div>                        

                        {/* Email */}
                        <div>

                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="you@example.com"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
                                placeholder="Create a password"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password_confirmation"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Confirm Password
                            </label>


                            <input
                                id="password_confirmation"
                                type="password"
                                value={password_confirmation}
                                onChange={(e) =>
                                    setPassword_Confirmation(e.target.value)
                                }
                                placeholder="confirm the password"
                                required
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "Creating account..."
                                : "Create Account"
                            }
                        </button>

                    </form>

                    {/* Login */}
                    <div className="mt-6 border-t border-gray-100 pt-6 text-center">

                        <p className="text-sm text-gray-500">
                            Already have an account?
                        </p>

                        <Link
                            to="/login"
                            className="mt-1 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                            Sign in
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;