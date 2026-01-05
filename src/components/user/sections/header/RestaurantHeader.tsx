"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface RestaurantHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

interface FullRestaurantHeaderProps extends RestaurantHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Restaurant Name', group: PROP_GROUPS.CONTENT },
    ctaText: { type: 'text', label: 'CTA Button Text', group: PROP_GROUPS.CONTENT },
    navItems: {
        type: 'text',
        label: 'Navigation Items (comma-separated)',
        group: PROP_GROUPS.ITEMS,
    },
    ...commonPropMeta.animationProps,
};

export const RestaurantHeader = ({
    backgroundColor = "transparent",
    logoText = "La Maison",
    navItems = ["Menu", "Reservations", "About", "Gallery"],
    ctaText = "Book a Table",
    ...animationProps
}: FullRestaurantHeaderProps) => {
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
            className={`py-6 px-8 absolute top-0 left-0 right-0 z-50 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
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



RestaurantHeader.craft = {
    displayName: "Restaurant Header",
    props: {
        backgroundColor: "transparent",
        logoText: "La Maison",
        navItems: ["Menu", "Reservations", "About", "Gallery"],
        ctaText: "Book a Table",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
