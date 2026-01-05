"use client";

import React, { useState } from "react";
import { useEditor } from "@craftjs/core";
import Link from "next/link";
import {
    Save,
    Globe,
    Undo2,
    Redo2,
    Monitor,
    Tablet,
    Smartphone,
    Sparkles,
    Sun,
    Moon,
    Maximize,
} from "lucide-react";
import { useTheme } from "../ThemeProvider";
import { api } from "@/lib/api";

interface TopbarProps {
    siteId: string;
    activePageId: string;
    onViewportChange: (width: string) => void;
    currentViewport: string;
    onPreview?: () => void;
    isPageLoading?: boolean;
}

export const Topbar = ({ siteId, activePageId, onViewportChange, currentViewport, onPreview, isPageLoading }: TopbarProps) => {
    const { actions, query, canUndo, canRedo } = useEditor(
        (state, query) => ({
            enabled: state.options.enabled,
            canUndo: query.history.canUndo(),
            canRedo: query.history.canRedo(),
        })
    );

    const { theme, toggleTheme } = useTheme();
    const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
    const [publishStatus, setPublishStatus] = useState<"idle" | "publishing" | "published">("idle");
    const isDark = theme === "dark";

    const handleSave = async () => {
        console.log('handleSave called, activePageId:', activePageId);
        if (!activePageId || isPageLoading) {
            console.log('No activePageId or page is loading, aborting save');
            return;
        }
        setSaveStatus("saving");
        const json = query.serialize();
        console.log('Serialized JSON length:', json.length);

        try {
            console.log('Calling api.updatePage...');
            const result = await api.updatePage(activePageId, { data: json });
            console.log('Save successful, result:', result);
            setSaveStatus("saved");
            setTimeout(() => setSaveStatus("idle"), 2000);
        } catch (error) {
            console.error("Failed to save page", error);
            setSaveStatus("idle");
        }
    };

    const handlePublish = async () => {
        if (!siteId) return;
        setPublishStatus("publishing");

        // First, save the current page
        if (activePageId) {
            const json = query.serialize();
            try {
                await api.updatePage(activePageId, { data: json });
            } catch (error) {
                console.error("Failed to save before publish", error);
            }
        }

        // Then publish the website
        try {
            // For now, we'll just mark it as published locally
            // In the future, this could call a publish API endpoint
            setPublishStatus("published");
            setTimeout(() => setPublishStatus("idle"), 3000);
        } catch (error) {
            console.error("Failed to publish", error);
            setPublishStatus("idle");
        }
    };

    const viewports = [
        { id: "100%", icon: Monitor, label: "Desktop" },
        { id: "768px", icon: Tablet, label: "Tablet" },
        { id: "375px", icon: Smartphone, label: "Mobile" },
    ];

    return (
        <div className={`h-16 backdrop-blur-xl border-b px-4 flex items-center justify-between ${isDark
            ? "bg-zinc-900/90 border-zinc-800"
            : "bg-white/90 border-zinc-200"
            }`}>
            {/* Logo */}
            <div className="flex items-center gap-3">
                <Link href="/" className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
                    <Sparkles className="w-5 h-5 text-white" />
                </Link>
                <div>
                    <h1 className={`text-sm font-bold leading-tight ${isDark ? "text-white" : "text-zinc-900"}`}>Website Builder</h1>
                    <p className={`text-[10px] font-medium tracking-wide uppercase ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>Site ID: {siteId.substring(0, 10)}</p>
                </div>

                {/* Undo/Redo */}
                <div className="flex items-center gap-1 mr-2">
                    <button
                        onClick={() => actions.history.undo()}
                        disabled={!canUndo}
                        className={`p-2.5 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 ${isDark
                            ? "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
                            }`}
                        title="Undo"
                    >
                        <Undo2 size={18} />
                    </button>
                    <button
                        onClick={() => actions.history.redo()}
                        disabled={!canRedo}
                        className={`p-2.5 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 ${isDark
                            ? "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
                            }`}
                        title="Redo"
                    >
                        <Redo2 size={18} />
                    </button>

                    <button
                        onClick={toggleTheme}
                        className={`p-2.5 rounded-lg transition-all duration-200 ${isDark
                            ? "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
                            }`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>
            </div>

            {/* Viewport Switcher */}
            <div className={`flex items-center gap-1 rounded-xl p-1 ${isDark ? "bg-zinc-800/50" : "bg-zinc-100"}`}>
                {viewports.map(({ id, icon: Icon, label }) => (
                    <button
                        key={id}
                        onClick={() => onViewportChange(id)}
                        className={`p-2.5 rounded-lg transition-all duration-200 ${currentViewport === id
                            ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                            : isDark
                                ? "text-zinc-400 hover:text-white hover:bg-zinc-700/50"
                                : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
                            }`}
                        title={label}
                    >
                        <Icon size={18} />
                    </button>
                ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
                {/* Preview Button */}
                {onPreview && (
                    <button
                        onClick={onPreview}
                        className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 text-white rounded-lg font-medium text-sm hover:bg-violet-500 transition-all duration-200 shadow-lg shadow-violet-500/25"
                        title="Full screen preview"
                    >
                        <Maximize size={16} />
                        Preview
                    </button>
                )}

                {/* Publish */}
                <button
                    onClick={handlePublish}
                    disabled={publishStatus === "publishing"}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${publishStatus === "published"
                        ? "bg-emerald-600 text-white"
                        : isDark
                            ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                            : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300"
                        }`}
                    title="Publish website"
                >
                    <Globe size={16} className={publishStatus === "publishing" ? "animate-spin" : ""} />
                    {publishStatus === "published" ? "Published!" : publishStatus === "publishing" ? "Publishing..." : "Publish"}
                </button>

                {/* Save */}
                <button
                    onClick={handleSave}
                    disabled={saveStatus === "saving"}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${saveStatus === "saved"
                        ? "bg-emerald-600 text-white"
                        : "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-violet-500/25"
                        }`}
                >
                    <Save size={16} className={saveStatus === "saving" ? "animate-spin" : ""} />
                    {saveStatus === "saved" ? "Saved!" : saveStatus === "saving" ? "Saving..." : "Save"}
                </button>
            </div>
        </div>
    );
};
