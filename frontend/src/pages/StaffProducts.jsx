import { useEffect, useState } from "react";
import {
    createProduct,
    deleteProduct,
    getImageUrl,
    getProducts,
    updateProduct,
} from "../api/products";

const EMPTY_PRODUCT = {
    name: "",
    description: "",
    category: "Electronics",
    price: "",
    stock: "",
};

const CATEGORIES = [
    "Smartphones",
    "Laptops",
    "Accessories",
    "Electronics",
    "Other",
];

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

    return error.message || "Something went wrong. Please try again.";
}

function StaffProducts() {
    const [products, setProducts] = useState([]);
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(EMPTY_PRODUCT);
    const [image, setImage] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let active = true;
        getProducts({ page, search })
            .then((data) => {
                if (active) {
                    setProducts(data.results || data);
                    setCount(data.count ?? data.length);
                    setError("");
                }
            })
            .catch((requestError) => {
                if (active) {
                    setError(getErrorMessage(requestError));
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [page, refreshKey, search]);

    const startNewProduct = () => {
        setEditingId(null);
        setForm(EMPTY_PRODUCT);
        setImage(null);
        setNotice("");
        setError("");
    };

    const startEditing = (product) => {
        setEditingId(product.id);
        setForm({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price,
            stock: product.stock,
        });
        setImage(null);
        setNotice("");
        setError("");
    };

    const handleFieldChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        setNotice("");

        const productData = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            productData.append(key, value);
        });
        if (image) {
            productData.append("image", image);
        }

        try {
            if (editingId) {
                await updateProduct(editingId, productData);
                setNotice("Product updated.");
            } else {
                await createProduct(productData);
                setNotice("Product created.");
                setPage(1);
            }

            setEditingId(null);
            setForm(EMPTY_PRODUCT);
            setImage(null);
            setRefreshKey((value) => value + 1);
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (product) => {
        if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            return;
        }

        setError("");
        setNotice("");
        try {
            await deleteProduct(product.id);
            setNotice(`"${product.name}" was deleted.`);
            if (products.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                setRefreshKey((value) => value + 1);
            }
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        }
    };

    const handleSearch = (event) => {
        event.preventDefault();
        setPage(1);
        setSearch(searchInput.trim());
    };

    const pageCount = Math.ceil(count / 12);

    return (
        <section className="mx-auto max-w-7xl px-6 py-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                        Staff tools
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-gray-900">
                        Product management
                    </h1>
                    <p className="mt-2 text-gray-600">
                        Add products, update catalog details, and manage stock.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={startNewProduct}
                    className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                >
                    Add product
                </button>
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

            <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h2 className="mb-5 text-xl font-semibold text-gray-900">
                    {editingId ? "Edit product" : "Add a product"}
                </h2>
                <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
                    <label className="text-sm font-medium text-gray-700">
                        Product name
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleFieldChange}
                            maxLength={255}
                            required
                            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                        />
                    </label>
                    <label className="text-sm font-medium text-gray-700">
                        Category
                        <select
                            name="category"
                            value={form.category}
                            onChange={handleFieldChange}
                            required
                            className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3"
                        >
                            {CATEGORIES.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="text-sm font-medium text-gray-700">
                        Price
                        <input
                            name="price"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={form.price}
                            onChange={handleFieldChange}
                            required
                            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                        />
                    </label>
                    <label className="text-sm font-medium text-gray-700">
                        Stock quantity
                        <input
                            name="stock"
                            type="number"
                            min="0"
                            step="1"
                            value={form.stock}
                            onChange={handleFieldChange}
                            required
                            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                        />
                    </label>
                    <label className="text-sm font-medium text-gray-700 md:col-span-2">
                        Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleFieldChange}
                            required
                            rows={4}
                            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3"
                        />
                    </label>
                    <label className="text-sm font-medium text-gray-700 md:col-span-2">
                        Product image (JPEG, PNG, or WebP; maximum 5 MB)
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(event) => setImage(event.target.files?.[0] || null)}
                            className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-3"
                        />
                        {editingId && (
                            <span className="mt-1 block text-xs font-normal text-gray-500">
                                Leave empty to keep the current image.
                            </span>
                        )}
                    </label>
                    <div className="flex flex-wrap gap-3 md:col-span-2">
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
                        >
                            {saving ? "Saving..." : editingId ? "Save changes" : "Create product"}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                onClick={startNewProduct}
                                className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                Cancel edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">Catalog</h2>
                        <p className="mt-1 text-sm text-gray-500">{count} products</p>
                    </div>
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <label className="sr-only" htmlFor="product-search">
                            Search products
                        </label>
                        <input
                            id="product-search"
                            value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                            placeholder="Search products"
                            className="rounded-xl border border-gray-300 px-4 py-2"
                        />
                        <button
                            type="submit"
                            className="rounded-xl border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {loading ? (
                    <p className="p-8 text-center text-gray-600">Loading products...</p>
                ) : products.length === 0 ? (
                    <p className="p-8 text-center text-gray-600">No products found.</p>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <article
                                key={product.id}
                                className="flex flex-wrap items-center gap-4 p-5"
                            >
                                {product.image ? (
                                    <img
                                        src={getImageUrl(product.image)}
                                        alt=""
                                        className="h-16 w-16 rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-500">
                                        No image
                                    </div>
                                )}
                                <div className="min-w-48 flex-1">
                                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                                    <p className="text-sm text-gray-500">
                                        {product.category} · KSh {product.price} · {product.stock} in stock
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => startEditing(product)}
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(product)}
                                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4">
                    <span className="text-sm text-gray-500">
                        Page {page} of {Math.max(pageCount, 1)}
                    </span>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            disabled={page <= 1 || loading}
                            onClick={() => setPage((current) => current - 1)}
                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
                        >
                            Previous
                        </button>
                        <button
                            type="button"
                            disabled={page >= pageCount || loading}
                            onClick={() => setPage((current) => current + 1)}
                            className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default StaffProducts;
