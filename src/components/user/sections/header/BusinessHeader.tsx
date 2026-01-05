"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface NavItem {
    label: string;
    url: string;
}

interface BusinessHeaderProps {
    backgroundColor?: string;
    borderColor?: string;
    logoText?: string;
    logoColor?: string;
    logoInitial?: string;
    logoBgColor?: string;
    navItems?: NavItem[];
    navColor?: string;
    phone?: string;
    phoneColor?: string;
    businessHours?: string;
    ctaText?: string;
    ctaBgColor?: string;
    ctaTextColor?: string;
}

interface FullBusinessHeaderProps extends BusinessHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    borderColor: { type: 'color', label: 'Border Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    logoInitial: { type: 'text', label: 'Logo Initial', group: PROP_GROUPS.CONTENT },
    logoBgColor: { type: 'color', label: 'Logo Background', group: PROP_GROUPS.COLORS },
    navColor: { type: 'color', label: 'Nav Link Color', group: PROP_GROUPS.TYPOGRAPHY },
    phone: { type: 'text', label: 'Phone Number', group: PROP_GROUPS.CONTENT },
    phoneColor: { type: 'color', label: 'Phone Color', group: PROP_GROUPS.TYPOGRAPHY },
    businessHours: { type: 'text', label: 'Business Hours', group: PROP_GROUPS.CONTENT },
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

export const BusinessHeader = ({
    backgroundColor = "var(--section-bg)",
    borderColor = "var(--editor-border)",
    logoText = "Nexus Corp",
    logoColor = "var(--section-text)",
    logoInitial = "N",
    logoBgColor = "#10b981",
    navItems = [
        { label: "About", url: "#" },
        { label: "Services", url: "#" },
        { label: "Team", url: "#" },
        { label: "Contact", url: "#" },
    ],
    navColor = "var(--section-text)",
    phone = "+1 (555) 123-4567",
    phoneColor = "var(--section-text-muted)",
    businessHours = "Mon-Fri: 9AM - 6PM",
    ctaText = "Get a Quote",
    ctaBgColor = "#10b981",
    ctaTextColor = "#ffffff",
    ...animationProps
}: FullBusinessHeaderProps) => {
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
            className={`border-b ${animationClassName}`}
            style={{ backgroundColor, borderColor, ...animationStyles }}
        >
            <div className="py-2 px-8 text-xs border-b" style={{ borderColor }}>
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <span style={{ color: phoneColor }}>📞 {phone}</span>
                    <span style={{ color: phoneColor }}>{businessHours}</span>
                </div>
            </div>
            <div className="py-4 px-8">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: logoBgColor }}
                        >
                            {logoInitial}
                        </div>
                        <span className="font-bold text-lg" style={{ color: logoColor }}>{logoText}</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item, i) => (
                            <a
                                key={i}
                                href={item.url}
                                className="text-sm font-medium transition-colors hover:opacity-80"
                                style={{ color: navColor }}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                    <button
                        className="px-5 py-2.5 text-sm font-medium rounded-lg transition-colors hover:opacity-90"
                        style={{ backgroundColor: ctaBgColor, color: ctaTextColor }}
                    >
                        {ctaText}
                    </button>
                </div>
            </div>
        </header>
    );
};

BusinessHeader.craft = {
    displayName: "Business Header",
    props: {
        backgroundColor: "var(--section-bg)",
        borderColor: "var(--editor-border)",
        logoText: "Nexus Corp",
        logoColor: "var(--section-text)",
        logoInitial: "N",
        logoBgColor: "#10b981",
        navItems: [
            { label: "About", url: "#" },
            { label: "Services", url: "#" },
            { label: "Team", url: "#" },
            { label: "Contact", url: "#" },
        ],
        navColor: "var(--section-text)",
        phone: "+1 (555) 123-4567",
        phoneColor: "var(--section-text-muted)",
        businessHours: "Mon-Fri: 9AM - 6PM",
        ctaText: "Get a Quote",
        ctaBgColor: "#10b981",
        ctaTextColor: "#ffffff",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
