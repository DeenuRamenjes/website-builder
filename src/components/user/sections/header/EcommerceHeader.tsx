"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface EcommerceHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    cartCount?: number;
}

interface FullEcommerceHeaderProps extends EcommerceHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    cartCount: { type: 'number', label: 'Cart Count', group: PROP_GROUPS.CONTENT },
    navItems: {
        type: 'text',
        label: 'Navigation Items (comma-separated)',
        group: PROP_GROUPS.ITEMS,
    },
    ...commonPropMeta.animationProps,
};

export const EcommerceHeader = ({
    backgroundColor = "rgba(26, 26, 46, 0.95)",
    logoText = "ShopLux",
    navItems = ["New", "Women", "Men", "Sale"],
    cartCount = 3,
    ...animationProps
}: FullEcommerceHeaderProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <header
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`py-4 px-8 backdrop-blur-md border-b border-white/10 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl">✨</span>
                    <span className="text-white font-bold text-xl">{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className={`text-sm font-medium transition-colors ${i === 3 ? 'text-pink-400' : 'text-white/70 hover:text-white'}`}>
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <button className="text-white/70 hover:text-white transition-colors">
                        🔍
                    </button>
                    <button className="text-white/70 hover:text-white transition-colors">
                        ❤️
                    </button>
                    <button className="relative text-white/70 hover:text-white transition-colors">
                        🛒
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 w-5 h-5 bg-violet-500 text-white text-xs rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

const EcommerceHeaderSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as EcommerceHeaderProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Logo Text</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: EcommerceHeaderProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Cart Count</label>
                <input
                    type="number"
                    min="0"
                    value={props.cartCount || 0}
                    onChange={(e) => setProp((props: EcommerceHeaderProps) => { props.cartCount = parseInt(e.target.value) || 0; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Navigation Items (comma-separated)</label>
                <input
                    type="text"
                    value={(props.navItems || []).join(", ")}
                    onChange={(e) => setProp((props: EcommerceHeaderProps) => {
                        props.navItems = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                    })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

EcommerceHeader.craft = {
    displayName: "E-commerce Header",
    props: {
        backgroundColor: "rgba(26, 26, 46, 0.95)",
        logoText: "ShopLux",
        navItems: ["New", "Women", "Men", "Sale"],
        cartCount: 3,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
