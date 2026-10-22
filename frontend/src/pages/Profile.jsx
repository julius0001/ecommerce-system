import { useState } from "react";
import { Link } from "react-router-dom";
import { updateProfile as saveProfile } from "../api/auth";
import { useAuth } from "../context/AuthContext";

function getErrorMessage(error) {
    const data = error.response?.data;
    if (data && typeof data === "object") {
        const message = Object.values(data)
            .flat()
            .find((value) => typeof value === "string");
        if (message) {
            return message;
        }
    }

    return error.message || "Unable to save your profile. Please try again.";
}

function ProfileDetails({ user }) {
    const { updateUser } = useAuth();
    const [form, setForm] = useState({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        setNotice("");

        try {
            const updatedProfile = await saveProfile({
                first_name: form.first_name.trim(),
                last_name: form.last_name.trim(),
            });
            updateUser(updatedProfile);
            setNotice("Your profile has been updated.");
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        } finally {
            setSaving(false);
        }
    };

    const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");

    return (
        <section className="mx-auto max-w-4xl px-6 py-12">
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                    Your account
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                    Profile
                </h1>
                <p className="mt-2 text-gray-600">
                    View and update your account details.
                </p>
            </div>

            {notice && (
                <div role="status" className="mb-5 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">
                    {notice}
                </div>
            )}
            {error && (
                <div role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
                <aside className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-700">
                        {(user.first_name?.[0] || user.username?.[0] || "U").toUpperCase()}
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900">
                        {fullName || user.username}
                    </h2>
                    <p className="mt-1 break-all text-sm text-gray-500">{user.email}</p>
                    <span className="mt-4 inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                        {user.is_staff ? "Staff account" : "Customer account"}
                    </span>
                </aside>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
                >
                    <h2 className="mb-5 text-xl font-semibold text-gray-900">
                        Personal details
                    </h2>

                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">
                            Username
                            <input
                                value={user.username}
                                readOnly
                                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
                            />
                        </label>
                        <label className="block text-sm font-medium text-gray-700">
                            Email address
                            <input
                                type="email"
                                value={user.email}
                                readOnly
                                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
                            />
                        </label>
                        <label className="block text-sm font-medium text-gray-700">
                            First name
                            <input
                                name="first_name"
                                value={form.first_name}
                                onChange={handleChange}
                                maxLength={150}
                                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                            />
                        </label>
                        <label className="block text-sm font-medium text-gray-700">
                            Last name
                            <input
                                name="last_name"
                                value={form.last_name}
                                onChange={handleChange}
                                maxLength={150}
                                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                            />
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save changes"}
                    </button>
                </form>
            </div>
        </section>
    );
}

function Profile() {
    const { user, profileLoading } = useAuth();

    if (profileLoading) {
        return (
            <div className="mx-auto max-w-4xl px-6 py-16 text-center text-gray-600">
                Loading your profile...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="mx-auto max-w-4xl px-6 py-16 text-center">
                <p role="alert" className="text-red-700">
                    We could not load your profile. Please sign in again.
                </p>
                <Link to="/login" className="mt-4 inline-block font-semibold text-indigo-600">
                    Go to login
                </Link>
            </div>
        );
    }

    return <ProfileDetails user={user} />;
}

export default Profile;