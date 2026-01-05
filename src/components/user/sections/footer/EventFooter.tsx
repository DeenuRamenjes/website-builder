"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface EventFooterProps {
    backgroundColor?: string;
    logoText?: string;
    copyrightText?: string;
    socials?: { label: string; url: string }[];
}

interface FullEventFooterProps extends EventFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Event Name', group: PROP_GROUPS.CONTENT },
    copyrightText: { type: 'text', label: 'Copyright Text', group: PROP_GROUPS.CONTENT },
    socials: {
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

export const EventFooter = ({
    backgroundColor = "rgba(124, 58, 237, 0.95)",
    logoText = "TechConf 2024",
    copyrightText = "© 2024 Tech Conference. All rights reserved.",
    socials = [
        { label: "Twitter", url: "#" },
        { label: "YouTube", url: "#" },
        { label: "LinkedIn", url: "#" },
    ],
    ...animationProps
}: FullEventFooterProps) => {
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
            className={`py-12 px-8 backdrop-blur-md border-t border-white/10 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">🎪</span>
                        <span className="text-white font-bold text-lg">{logoText}</span>
                    </div>
                    <p className="text-white/60 text-xs">Empowering the next generation of innovators.</p>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <p className="text-white/80 font-bold text-sm uppercase tracking-widest">Connect With Us</p>
                    <div className="flex gap-6">
                        {socials.map((social, i) => (
                            <a
                                key={i}
                                href={social.url}
                                className="text-white/60 hover:text-white transition-colors text-sm font-medium"
                            >
                                {social.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-xs text-white/40 mb-2">{copyrightText}</p>
                    <div className="flex gap-4 justify-end">
                        <a href="#" className="text-[10px] text-white/30 hover:text-white transition-colors uppercase font-bold tracking-wider">Privacy</a>
                        <a href="#" className="text-[10px] text-white/30 hover:text-white transition-colors uppercase font-bold tracking-wider">Code of Conduct</a>
                    </div>
                </div>
            </div>

            {/* Sponsor logos placeholder */}
            <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-wrap justify-center items-center gap-12 grayscale opacity-40">
                {["GOOGLE", "MICROSOFT", "AMAZON", "GITHUB"].map((sponsor, i) => (
                    <span key={i} className="text-white font-black text-xs tracking-tighter">{sponsor}</span>
                ))}
            </div>
        </footer>
    );
};



EventFooter.craft = {
    displayName: "Event Footer",
    props: {
        backgroundColor: "rgba(124, 58, 237, 0.95)",
        logoText: "TechConf 2024",
        copyrightText: "© 2024 Tech Conference. All rights reserved.",
        socials: [
            { label: "Twitter", url: "#" },
            { label: "YouTube", url: "#" },
            { label: "LinkedIn", url: "#" },
        ],
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
