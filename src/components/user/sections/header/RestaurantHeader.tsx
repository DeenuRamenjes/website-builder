"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface RestaurantHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

export const RestaurantHeader = ({
    backgroundColor = "transparent",
    logoText = "La Maison",
    navItems = ["Menu", "Reservations", "About", "Gallery"],
    ctaText = "Book a Table",
}: RestaurantHeaderProps) => {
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
            className="py-6 px-8 absolute top-0 left-0 right-0 z-50"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-2xl">🍷</span>
                    <span className="font-serif text-2xl text-white font-bold italic">{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className="text-sm text-white/70 hover:text-amber-400 transition-colors tracking-wide">
                            {item}
                        </a>
                    ))}
                </nav>
                <button className="px-6 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium rounded transition-colors">
                    {ctaText}
                </button>
            </div>
        </header>
    );
};

const RestaurantHeaderSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as RestaurantHeaderProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Restaurant Name</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: RestaurantHeaderProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">CTA Button Text</label>
                <input
                    type="text"
                    value={props.ctaText || ""}
                    onChange={(e) => setProp((props: RestaurantHeaderProps) => { props.ctaText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Navigation Items (comma-separated)</label>
                <input
                    type="text"
                    value={(props.navItems || []).join(", ")}
                    onChange={(e) => setProp((props: RestaurantHeaderProps) => {
                        props.navItems = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                    })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

RestaurantHeader.craft = {
    displayName: "Restaurant Header",
    props: {
        backgroundColor: "transparent",
        logoText: "La Maison",
        navItems: ["Menu", "Reservations", "About", "Gallery"],
        ctaText: "Book a Table",
    },
    related: {
        settings: RestaurantHeaderSettings,
    },
};
