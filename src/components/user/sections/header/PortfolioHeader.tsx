"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface PortfolioHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

interface FullPortfolioHeaderProps extends PortfolioHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    ctaText: { type: 'text', label: 'CTA Button Text', group: PROP_GROUPS.CONTENT },
    navItems: {
        type: 'text',
        label: 'Navigation Items (comma-separated)',
        group: PROP_GROUPS.ITEMS,
    },
    ...commonPropMeta.animationProps,
};

export const PortfolioHeader = ({
    backgroundColor = "transparent",
    logoText = "JD",
    navItems = ["Work", "About", "Skills", "Contact"],
    ctaText = "Hire Me",
    ...animationProps
}: FullPortfolioHeaderProps) => {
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
            className={`py-4 px-8 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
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



PortfolioHeader.craft = {
    displayName: "Portfolio Header",
    props: {
        backgroundColor: "transparent",
        logoText: "JD",
        navItems: ["Work", "About", "Skills", "Contact"],
        ctaText: "Hire Me",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
