import { useEffect, useRef, useState, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { askShoppingAssistant } from "../api/chat";

const starterSuggestions = [
    "Show me laptops",
    "What is the cheapest phone?",
    "Do you have earbuds in stock?",
];

function Chat() {
    const [searchParams] = useSearchParams();
    const initialQuery = searchParams.get("q");
    const hasSentInitialQuery = useRef(false);

    const [messages, setMessages] = useState([
        {
            id: "welcome",
            role: "assistant",
            text: "Hi! I'm your Mj-Store shopping assistant. Ask me about products, prices, or what's currently in stock.",
            products: [],
        },
    ]);
    const [question, setQuestion] = useState("");
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, sending]);

    const sendQuestion = useCallback(async (text) => {
        const trimmedQuestion = text.trim();
        if (!trimmedQuestion) return;

        setQuestion("");
        setSending(true);
        setMessages((current) => [
            ...current,
            {
                id: `${Date.now()}-question`,
                role: "user",
                text: trimmedQuestion,
                products: [],
            },
        ]);

        try {
            const result = await askShoppingAssistant(trimmedQuestion);
            setMessages((current) => [
                ...current,
                {
                    id: `${Date.now()}-answer`,
                    role: "assistant",
                    text: result.response,
                    products: result.products,
                },
            ]);
        } catch (error) {
            const serverMessage = error.response?.data?.question?.[0];
            setMessages((current) => [
                ...current,
                {
                    id: `${Date.now()}-error`,
                    role: "assistant",
                    text:
                        serverMessage ||
                        "I had trouble checking the catalog just now. Please try again in a moment.",
                    products: [],
                },
            ]);
        } finally {
            setSending(false);
        }
    }, []);

    useEffect(() => {
        if (initialQuery && !hasSentInitialQuery.current) {
            hasSentInitialQuery.current = true;
            sendQuestion(initialQuery);
        }
    }, [initialQuery, sendQuestion]);

    const handleSubmit = (event) => {
        event.preventDefault();
        sendQuestion(question);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6">
                <div>
                    <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
                        AI Assistant
                    </span>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                        Ask Mj-Store
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Ask about available items, price comparisons, or stock counts.
                    </p>
                </div>

                <div className="rounded-3xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex h-[520px] flex-col justify-between p-6">
                        <div className="space-y-4 overflow-y-auto pr-2">
                            {messages.map((message) => {
                                const isUser = message.role === "user";
                                return (
                                    <div
                                        key={message.id}
                                        className={`flex flex-col ${
                                            isUser ? "items-end" : "items-start"
                                        }`}
                                    >
                                        <div
                                            className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-6 ${
                                                isUser
                                                    ? "bg-indigo-600 text-white"
                                                    : "bg-gray-100 text-gray-800"
                                            }`}
                                        >
                                            {message.text}
                                        </div>

                                        {message.products?.length > 0 && (
                                            <div className="mt-3 grid w-full max-w-xl gap-3 sm:grid-cols-2">
                                                {message.products.map((product) => (
                                                    <div
                                                        key={product.id}
                                                        className="rounded-2xl border border-gray-200 bg-white p-3 shadow-xs"
                                                    >
                                                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">
                                                            {product.name}
                                                        </p>
                                                        <p className="mt-1 text-xs text-indigo-600 font-bold">
                                                            KSh {Number(product.price).toLocaleString()}
                                                        </p>
                                                        <p className="mt-1 text-xs text-gray-500">
                                                            {product.stock > 0
                                                                ? `${product.stock} in stock`
                                                                : "Out of stock"}
                                                        </p>
                                                        <Link
                                                            to={`/products/${product.id}`}
                                                            className="mt-3 block rounded-lg bg-indigo-50 px-2.5 py-1.5 text-center text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                                        >
                                                            View Product
                                                        </Link>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {sending && (
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <span className="h-2 w-2 animate-ping rounded-full bg-indigo-600"></span>
                                    Mj-Store Assistant is thinking...
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <div className="mb-3 flex flex-wrap gap-2">
                                {starterSuggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        disabled={sending}
                                        onClick={() => sendQuestion(suggestion)}
                                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>

                            <form onSubmit={handleSubmit} className="flex gap-3">
                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    placeholder="Type your question (e.g. cheapest laptop, phone in stock)..."
                                    disabled={sending}
                                    className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100"
                                />
                                <button
                                    type="submit"
                                    disabled={sending || !question.trim()}
                                    className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Chat;
