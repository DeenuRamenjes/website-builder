"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface StartupHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

export const StartupHeader = ({
    backgroundColor = "rgba(15, 23, 42, 0.8)",
    logoText = "LaunchKit",
    navItems = ["Features", "Pricing", "Docs", "Blog"],
    ctaText = "Get Started",
}: StartupHeaderProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <header
            ref={ref}
            className="py-4 px-8 backdrop-blur-md border-b border-white/10"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl">🚀</span>
                    <span className="text-white font-bold text-lg">{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">Sign In</a>
                    <button className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
                        {ctaText}
                    </button>
                </div>
            </div>
        </header>
    );
};

const StartupHeaderSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as StartupHeaderProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Logo Text</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: StartupHeaderProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">CTA Button Text</label>
                <input
                    type="text"
                    value={props.ctaText || ""}
                    onChange={(e) => setProp((props: StartupHeaderProps) => { props.ctaText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="text"
                    value={props.backgroundColor || ""}
                    onChange={(e) => setProp((props: StartupHeaderProps) => { props.backgroundColor = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Navigation Items (comma-separated)</label>
                <input
                    type="text"
                    value={(props.navItems || []).join(", ")}
                    onChange={(e) => setProp((props: StartupHeaderProps) => {
                        props.navItems = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                    })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

StartupHeader.craft = {
    displayName: "Startup Header",
    props: {
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        logoText: "LaunchKit",
        navItems: ["Features", "Pricing", "Docs", "Blog"],
        ctaText: "Get Started",
    },
    related: {
        settings: StartupHeaderSettings,
    },
};
