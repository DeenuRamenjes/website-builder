"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface PortfolioHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

export const PortfolioHeader = ({
    backgroundColor = "transparent",
    logoText = "JD",
    navItems = ["Work", "About", "Skills", "Contact"],
    ctaText = "Hire Me",
}: PortfolioHeaderProps) => {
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
            className="py-4 px-8"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold">
                        {logoText}
                    </div>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className="text-sm font-medium transition-colors" style={{ color: "var(--section-text-muted)" }}>
                            {item}
                        </a>
                    ))}
                </nav>
                <button className="px-5 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white text-sm font-medium rounded-full hover:opacity-90 transition-opacity">
                    {ctaText}
                </button>
            </div>
        </header>
    );
};

const PortfolioHeaderSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as PortfolioHeaderProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Logo Text</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: PortfolioHeaderProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">CTA Button Text</label>
                <input
                    type="text"
                    value={props.ctaText || ""}
                    onChange={(e) => setProp((props: PortfolioHeaderProps) => { props.ctaText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="text"
                    value={props.backgroundColor || ""}
                    onChange={(e) => setProp((props: PortfolioHeaderProps) => { props.backgroundColor = e.target.value; })}
                    className="settings-input w-full"
                    placeholder="transparent, #000, etc."
                />
            </div>
            <div>
                <label className="settings-label">Navigation Items (comma-separated)</label>
                <input
                    type="text"
                    value={(props.navItems || []).join(", ")}
                    onChange={(e) => setProp((props: PortfolioHeaderProps) => {
                        props.navItems = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                    })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

PortfolioHeader.craft = {
    displayName: "Portfolio Header",
    props: {
        backgroundColor: "transparent",
        logoText: "JD",
        navItems: ["Work", "About", "Skills", "Contact"],
        ctaText: "Hire Me",
    },
    related: {
        settings: PortfolioHeaderSettings,
    },
};
