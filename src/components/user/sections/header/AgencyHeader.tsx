"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface NavItem {
    label: string;
    url: string;
}

interface AgencyHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    logoColor?: string;
    logoDotColor?: string;
    navItems?: NavItem[];
    navColor?: string;
    navHoverColor?: string;
    ctaText?: string;
    ctaBorderColor?: string;
    ctaTextColor?: string;
}

interface FullAgencyHeaderProps extends AgencyHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Color', group: PROP_GROUPS.TYPOGRAPHY },
    logoDotColor: { type: 'color', label: 'Logo Dot Color', group: PROP_GROUPS.COLORS },
    navColor: { type: 'color', label: 'Nav Link Color', group: PROP_GROUPS.TYPOGRAPHY },
    ctaText: { type: 'text', label: 'CTA Button Text', group: PROP_GROUPS.CONTENT },
    ctaBorderColor: { type: 'color', label: 'CTA Border Color', group: PROP_GROUPS.COLORS },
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

export const AgencyHeader = ({
    backgroundColor = "transparent",
    logoText = "STUDIO",
    logoColor = "#ffffff",
    logoDotColor = "#ec4899",
    navItems = [
        { label: "Work", url: "#" },
        { label: "Services", url: "#" },
        { label: "About", url: "#" },
        { label: "Careers", url: "#" },
    ],
    navColor = "rgba(255,255,255,0.7)",
    ctaText = "Let's Talk",
    ctaBorderColor = "rgba(255,255,255,0.3)",
    ctaTextColor = "#ffffff",
    ...animationProps
}: FullAgencyHeaderProps) => {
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
                <div className="flex items-center gap-1">
                    <span className="font-black text-xl tracking-tight" style={{ color: logoColor }}>{logoText}</span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: logoDotColor }}></span>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    {navItems.map((item, i) => (
                        <a
                            key={i}
                            href={item.url}
                            className="text-sm hover:opacity-100 transition-colors uppercase tracking-wider font-medium"
                            style={{ color: navColor }}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
                <button
                    className="px-6 py-2.5 text-sm font-medium rounded-full hover:bg-white hover:text-black transition-all"
                    style={{ border: `1px solid ${ctaBorderColor}`, color: ctaTextColor }}
                >
                    {ctaText}
                </button>
            </div>
        </header>
    );
};

AgencyHeader.craft = {
    displayName: "Agency Header",
    props: {
        backgroundColor: "transparent",
        logoText: "STUDIO",
        logoColor: "#ffffff",
        logoDotColor: "#ec4899",
        navItems: [
            { label: "Work", url: "#" },
            { label: "Services", url: "#" },
            { label: "About", url: "#" },
            { label: "Careers", url: "#" },
        ],
        navColor: "rgba(255,255,255,0.7)",
        ctaText: "Let's Talk",
        ctaBorderColor: "rgba(255,255,255,0.3)",
        ctaTextColor: "#ffffff",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
