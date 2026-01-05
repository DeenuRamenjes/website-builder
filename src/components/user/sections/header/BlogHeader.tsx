"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface NavItem {
    label: string;
    url: string;
}

interface BlogHeaderProps {
    backgroundColor?: string;
    borderColor?: string;
    logoEmoji?: string;
    logoText?: string;
    logoColor?: string;
    navItems?: NavItem[];
    navColor?: string;
    ctaText?: string;
    ctaBgColor?: string;
    ctaTextColor?: string;
}

interface FullBlogHeaderProps extends BlogHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    borderColor: { type: 'color', label: 'Border Color', group: PROP_GROUPS.COLORS },
    logoEmoji: { type: 'text', label: 'Logo Emoji', group: PROP_GROUPS.CONTENT },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Color', group: PROP_GROUPS.TYPOGRAPHY },
    navColor: { type: 'color', label: 'Nav Link Color', group: PROP_GROUPS.TYPOGRAPHY },
    ctaText: { type: 'text', label: 'CTA Button Text', group: PROP_GROUPS.CONTENT },
    ctaBgColor: { type: 'color', label: 'CTA Background', group: PROP_GROUPS.COLORS },
    ctaTextColor: { type: 'color', label: 'CTA Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    navItems: {
        type: 'array',
        label: 'Navigation Items',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            label: { type: 'text', label: 'Label', group: PROP_GROUPS.CONTENT },
            url: { type: 'text', label: 'URL', group: PROP_GROUPS.CONTENT },
        },
    },
    ...commonPropMeta.animationProps,
};

export const BlogHeader = ({
    backgroundColor = "var(--section-bg)",
    borderColor = "var(--editor-border)",
    logoEmoji = "✍️",
    logoText = "The Daily Read",
    logoColor = "var(--section-text)",
    navItems = [
        { label: "Home", url: "#" },
        { label: "Categories", url: "#" },
        { label: "About", url: "#" },
        { label: "Newsletter", url: "#" },
    ],
    navColor = "var(--section-text-muted)",
    ctaText = "Subscribe",
    ctaBgColor = "#06b6d4",
    ctaTextColor = "#ffffff",
    ...animationProps
}: FullBlogHeaderProps) => {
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
            className={`py-4 px-8 border-b ${animationClassName}`}
            style={{ backgroundColor, borderColor, ...animationStyles }}
        >
            <div className="max-w-5xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">{logoEmoji}</span>
                    <span className="font-serif font-bold text-xl" style={{ color: logoColor }}>{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a
                            key={i}
                            href={item.url}
                            className="text-sm transition-colors hover:text-cyan-500"
                            style={{ color: navColor }}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <button className="transition-colors" style={{ color: navColor }}>🔍</button>
                    <button
                        className="px-4 py-2 text-sm font-medium rounded-lg transition-colors hover:opacity-90"
                        style={{ backgroundColor: ctaBgColor, color: ctaTextColor }}
                    >
                        {ctaText}
                    </button>
                </div>
            </div>
        </header>
    );
};

BlogHeader.craft = {
    displayName: "Blog Header",
    props: {
        backgroundColor: "var(--section-bg)",
        borderColor: "var(--editor-border)",
        logoEmoji: "✍️",
        logoText: "The Daily Read",
        logoColor: "var(--section-text)",
        navItems: [
            { label: "Home", url: "#" },
            { label: "Categories", url: "#" },
            { label: "About", url: "#" },
            { label: "Newsletter", url: "#" },
        ],
        navColor: "var(--section-text-muted)",
        ctaText: "Subscribe",
        ctaBgColor: "#06b6d4",
        ctaTextColor: "#ffffff",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
