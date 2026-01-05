"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface StartupHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    ctaText?: string;
}

interface FullStartupHeaderProps extends StartupHeaderProps, UseAnimationProps { }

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

export const StartupHeader = ({
    backgroundColor = "rgba(15, 23, 42, 0.8)",
    logoText = "LaunchKit",
    navItems = ["Features", "Pricing", "Docs", "Blog"],
    ctaText = "Get Started",
    ...animationProps
}: FullStartupHeaderProps) => {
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



StartupHeader.craft = {
    displayName: "Startup Header",
    props: {
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        logoText: "LaunchKit",
        navItems: ["Features", "Pricing", "Docs", "Blog"],
        ctaText: "Get Started",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
