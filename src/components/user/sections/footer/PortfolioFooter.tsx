"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface PortfolioFooterProps {
    backgroundColor?: string;
    logoText?: string;
    socialLinks?: { label: string; url: string }[];
    copyrightText?: string;
}

interface FullPortfolioFooterProps extends PortfolioFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    copyrightText: { type: 'text', label: 'Copyright Text', group: PROP_GROUPS.CONTENT },
    socialLinks: {
        type: 'array',
        label: 'Social Links',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            label: { type: 'text', label: 'Label', group: PROP_GROUPS.CONTENT },
            url: { type: 'text', label: 'URL', group: PROP_GROUPS.CONTENT },
        },
    },
    ...commonPropMeta.animationProps,
};

export const PortfolioFooter = ({
    backgroundColor = "transparent",
    logoText = "JD",
    socialLinks = [
        { label: "Twitter", url: "#" },
        { label: "LinkedIn", url: "#" },
        { label: "GitHub", url: "#" },
    ],
    copyrightText = "© 2024 John Doe. All rights reserved.",
    ...animationProps
}: FullPortfolioFooterProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <footer
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`py-12 px-8 border-t ${animationClassName}`}
            style={{ backgroundColor, borderColor: "var(--editor-border)", ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                        {logoText}
                    </div>
                    <span className="font-bold text-sm" style={{ color: "var(--section-text)" }}>Portfolio</span>
                </div>
                <div className="flex items-center gap-6">
                    {socialLinks.map((link, i) => (
                        <a key={i} href={link.url} className="text-sm hover:text-violet-500 transition-colors" style={{ color: "var(--section-text-muted)" }}>
                            {link.label}
                        </a>
                    ))}
                </div>
                <div className="text-xs" style={{ color: "var(--section-text-muted)" }}>
                    {copyrightText}
                </div>
            </div>
        </footer>
    );
};



PortfolioFooter.craft = {
    displayName: "Portfolio Footer",
    props: {
        backgroundColor: "transparent",
        logoText: "JD",
        socialLinks: [
            { label: "Twitter", url: "#" },
            { label: "LinkedIn", url: "#" },
            { label: "GitHub", url: "#" },
        ],
        copyrightText: "© 2024 John Doe. All rights reserved.",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
