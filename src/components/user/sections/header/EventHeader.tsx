"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface EventHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    eventDate?: string;
    ctaText?: string;
}

interface FullEventHeaderProps extends EventHeaderProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Event Name', group: PROP_GROUPS.CONTENT },
    eventDate: { type: 'text', label: 'Event Date', group: PROP_GROUPS.CONTENT },
    ctaText: { type: 'text', label: 'CTA Button Text', group: PROP_GROUPS.CONTENT },
    navItems: {
        type: 'text',
        label: 'Navigation Items (comma-separated)',
        group: PROP_GROUPS.ITEMS,
    },
    ...commonPropMeta.animationProps,
};

export const EventHeader = ({
    backgroundColor = "rgba(124, 58, 237, 0.9)",
    logoText = "TechConf 2024",
    navItems = ["Schedule", "Speakers", "Tickets", "Venue"],
    eventDate = "March 15-17, 2024",
    ctaText = "Get Tickets",
    ...animationProps
}: FullEventHeaderProps) => {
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
            className={`py-4 px-8 backdrop-blur-md ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl">🎪</span>
                    <span className="text-white font-bold text-lg">{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className="text-sm text-white/80 hover:text-white transition-colors font-medium">
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <span className="text-white/80 text-sm hidden lg:block">📅 {eventDate}</span>
                    <button className="px-5 py-2 bg-white text-violet-600 text-sm font-bold rounded-lg hover:bg-white/90 transition-colors">
                        {ctaText}
                    </button>
                </div>
            </div>
        </header>
    );
};



EventHeader.craft = {
    displayName: "Event Header",
    props: {
        backgroundColor: "rgba(124, 58, 237, 0.9)",
        logoText: "TechConf 2024",
        navItems: ["Schedule", "Speakers", "Tickets", "Venue"],
        eventDate: "March 15-17, 2024",
        ctaText: "Get Tickets",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
