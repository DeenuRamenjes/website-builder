"use client";

import React, { useState } from "react";
import { Plus, FileText, Settings, Trash2, Layout, Globe, X } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export interface Page {
    _id: string;
    name: string;
    slug: string;
    data?: string;
    designSettings?: {
        font: string;
    };
}

interface PagesSidebarProps {
    pages: Page[];
    activePageId: string;
    onPageSelect: (id: string) => void;
    onPageAdd: (name: string, slug: string) => void;
    onPageDelete: (id: string) => void;
    onPageUpdate: (id: string, updates: Partial<Page>) => void;
    onClose?: () => void;
}

export const PagesSidebar = ({
    pages,
    activePageId,
    onPageSelect,
    onPageAdd,
    onPageDelete,
    onPageUpdate,
    onClose
}: PagesSidebarProps) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const [showAddModal, setShowAddModal] = useState(false);
    const [newPageName, setNewPageName] = useState("");
    const [newPageSlug, setNewPageSlug] = useState("");
    const [editingPageId, setEditingPageId] = useState<string | null>(null);

    const handleAddPage = () => {
        if (!newPageName || !newPageSlug) return;
        onPageAdd(newPageName, newPageSlug);
        setNewPageName("");
        setNewPageSlug("");
        setShowAddModal(false);
    };

    return (
        <div className={`h-full flex flex-col border-r ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}>
            <div className={`p-4 border-b ${isDark ? "border-zinc-800/50" : "border-zinc-200"} flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                    <Layout size={18} className="text-violet-500" />
                    <h2 className={`font-bold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>Pages</h2>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="p-1.5 hover:bg-violet-600/10 hover:text-violet-500 rounded-lg transition-colors"
                        title="Add Page"
                    >
                        <Plus size={18} />
                    </button>
                    {onClose && (
                        <button
                            onClick={onClose}
                            className={`p-1.5 rounded-lg transition-colors ${isDark ? "hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300" : "hover:bg-zinc-100 text-zinc-400 hover:text-zinc-600"}`}
                            title="Close Sidebar"
                        >
                            <X size={18} />
                        </button>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {pages.map((page) => (
                    <div key={page._id} className="group">
                        <div
                            onClick={() => onPageSelect(page._id)}
                            className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${activePageId === page._id
                                ? "bg-violet-600/10 text-violet-500 border border-violet-500/20"
                                : isDark
                                    ? "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 border border-transparent"
                                }`}
                        >
                            <div className="flex items-center gap-3 overflow-hidden">
                                <FileText size={16} className={activePageId === page._id ? "text-violet-500" : "text-zinc-500"} />
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold truncate leading-tight">{page.name}</p>
                                    <p className="text-[10px] opacity-60 flex items-center gap-1 mt-0.5">
                                        <Globe size={10} />
                                        /{page.slug}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingPageId(page._id);
                                    }}
                                    className={`p-1.5 rounded-lg ${isDark ? "hover:bg-zinc-700/50" : "hover:bg-zinc-200"}`}
                                >
                                    <Settings size={14} />
                                </button>
                                {pages.length > 1 && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onPageDelete(page._id);
                                        }}
                                        className="p-1.5 hover:bg-rose-500/10 hover:text-rose-500 rounded-lg"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Page Modal */}
            {showAddModal && (
                <div className={`fixed inset-0 z-[100] flex items-center justify-center px-4 ${isDark ? "bg-zinc-950/80" : "bg-black/50"} backdrop-blur-sm`}>
                    <div className={`w-full max-w-sm rounded-[24px] p-6 shadow-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}>
                        <h2 className={`text-lg font-bold mb-6 ${isDark ? "text-white" : "text-zinc-900"}`}>Add New Page</h2>
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className={`text-xs font-medium ml-1 ${isDark ? "text-zinc-500" : "text-zinc-600"}`}>Page Name</label>
                                <input
                                    type="text"
                                    value={newPageName}
                                    onChange={(e) => setNewPageName(e.target.value)}
                                    placeholder="e.g. About Us"
                                    className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${isDark ? "bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500" : "bg-zinc-100 border-zinc-300 text-zinc-900 placeholder:text-zinc-400"} border`}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className={`text-xs font-medium ml-1 ${isDark ? "text-zinc-500" : "text-zinc-600"}`}>Page Slug</label>
                                <div className="relative">
                                    <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>/</span>
                                    <input
                                        type="text"
                                        value={newPageSlug}
                                        onChange={(e) => setNewPageSlug(e.target.value)}
                                        placeholder="about"
                                        className={`w-full rounded-xl pl-7 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${isDark ? "bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500" : "bg-zinc-100 border-zinc-300 text-zinc-900 placeholder:text-zinc-400"} border`}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setShowAddModal(false)}
                                    className={`flex-1 py-3 rounded-xl text-sm font-semibold ${isDark ? "bg-zinc-800 hover:bg-zinc-700 text-white" : "bg-zinc-200 hover:bg-zinc-300 text-zinc-900"}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddPage}
                                    disabled={!newPageName || !newPageSlug}
                                    className="flex-1 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 rounded-xl text-sm font-semibold text-white"
                                >
                                    Create Page
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Settings/Slug Modal */}
            {editingPageId && (
                <div className={`fixed inset-0 z-[100] flex items-center justify-center px-4 ${isDark ? "bg-zinc-950/80" : "bg-black/50"} backdrop-blur-sm`}>
                    <div className={`w-full max-w-sm rounded-[24px] p-6 shadow-2xl border ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}>
                        <h2 className={`text-lg font-bold mb-6 ${isDark ? "text-white" : "text-zinc-900"}`}>Page Settings</h2>
                        {pages.find(p => p._id === editingPageId) && (
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className={`text-xs font-medium ml-1 ${isDark ? "text-zinc-500" : "text-zinc-600"}`}>Page Name</label>
                                    <input
                                        type="text"
                                        value={pages.find(p => p._id === editingPageId)?.name}
                                        onChange={(e) => onPageUpdate(editingPageId, { name: e.target.value })}
                                        className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${isDark ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-100 border-zinc-300 text-zinc-900"} border`}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className={`text-xs font-medium ml-1 ${isDark ? "text-zinc-500" : "text-zinc-600"}`}>Page Slug</label>
                                    <div className="relative">
                                        <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>/</span>
                                        <input
                                            type="text"
                                            value={pages.find(p => p._id === editingPageId)?.slug}
                                            onChange={(e) => onPageUpdate(editingPageId, { slug: e.target.value })}
                                            className={`w-full rounded-xl pl-7 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${isDark ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-100 border-zinc-300 text-zinc-900"} border`}
                                        />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button
                                        onClick={() => setEditingPageId(null)}
                                        className="w-full py-3 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-semibold text-white"
                                    >
                                        Done
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
