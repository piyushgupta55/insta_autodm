"use client";

import { useState, useEffect } from "react";

type Automation = {
    id: string;
    keyword: string;
    replyMessage: string;
    isActive: boolean;
};

export default function AutomationsPage() {
    const [automations, setAutomations] = useState<Automation[]>([]);
    const [keyword, setKeyword] = useState("");
    const [replyMessage, setReplyMessage] = useState("");
    const [loading, setLoading] = useState(true);

    // Fetch automations from our generic mock API on load
    useEffect(() => {
        async function fetchAutomations() {
            try {
                const res = await fetch("/api/automations");
                if (res.ok) {
                    const data = await res.json();
                    setAutomations(data);
                }
            } catch (err) {
                console.error("Failed to fetch automations", err);
            } finally {
                setLoading(false);
            }
        }

        fetchAutomations();
    }, []);

    const handleCreateAutomation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyword || !replyMessage) return;

        try {
            const res = await fetch("/api/automations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ keyword, replyMessage }),
            });

            if (res.ok) {
                const newAutomation = await res.json();
                // Optimistically add to UI
                setAutomations([newAutomation, ...automations]);
                setKeyword("");
                setReplyMessage("");
            }
        } catch (err) {
            console.error("Failed to create automation", err);
        }
    };

    const toggleAutomationActive = async (id: string) => {
        const target = automations.find((a) => a.id === id);
        if (!target) return;

        const newStatus = !target.isActive;

        setAutomations((prev) =>
            prev.map((auto) =>
                auto.id === id ? { ...auto, isActive: newStatus } : auto
            )
        );

        try {
            await fetch("/api/automations", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, isActive: newStatus }),
            });
        } catch (err) {
            console.error("Failed to toggle status", err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-3xl space-y-8">
                {/* Header section */}
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">AutoDMs</h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Create keyword triggers to automatically reply to Instagram comments with a Direct Message.
                    </p>
                </div>

                {/* Create Form */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Create New Automation</h2>
                        <form onSubmit={handleCreateAutomation} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="keyword">
                                    Trigger Keyword
                                </label>
                                <input
                                    id="keyword"
                                    type="text"
                                    placeholder="e.g. info, link, dm"
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="replyMessage">
                                    DM Reply Message
                                </label>
                                <textarea
                                    id="replyMessage"
                                    placeholder="The text you want to auto-send into their DMs..."
                                    rows={3}
                                    value={replyMessage}
                                    onChange={(e) => setReplyMessage(e.target.value)}
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
                                    required
                                />
                            </div>

                            <div className="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg text-sm shadow-sm transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                >
                                    Save Automation
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Existing Automations List */}
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Your Automations</h3>

                    {loading ? (
                        <div className="text-center py-10 bg-white rounded-xl shadow-sm border border-gray-200">
                            <span className="text-gray-500">Loading your automations...</span>
                        </div>
                    ) : automations.length === 0 ? (
                        <div className="text-center py-10 bg-white rounded-xl shadow-sm border border-gray-200">
                            <span className="text-gray-500">You don&apos;t have any automations yet. Create one above!</span>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {automations.map((auto) => (
                                <div key={auto.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-start justify-between">
                                    <div className="space-y-1 pr-6 flex-1">
                                        <div className="flex items-center space-x-2">
                                            <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                &quot;{auto.keyword}&quot;
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                                            <span className="font-medium text-gray-500 mr-2">Replies:</span>
                                            {auto.replyMessage}
                                        </p>
                                    </div>

                                    {/* Toggle */}
                                    <div className="flex flex-col items-center justify-center pt-1">
                                        <button
                                            type="button"
                                            onClick={() => toggleAutomationActive(auto.id)}
                                            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${auto.isActive ? "bg-indigo-600" : "bg-gray-200"
                                                }`}
                                            role="switch"
                                            aria-checked={auto.isActive}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${auto.isActive ? "translate-x-5" : "translate-x-0"
                                                    }`}
                                            />
                                        </button>
                                        <span className="text-[10px] uppercase font-bold text-gray-400 mt-1">
                                            {auto.isActive ? "On" : "Off"}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
