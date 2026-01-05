"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface PortfolioFooterProps {
    backgroundColor?: string;
    logoText?: string;
    socialLinks?: { label: string; url: string }[];
    copyrightText?: string;
}

export const PortfolioFooter = ({
    backgroundColor = "transparent",
    logoText = "JD",
    socialLinks = [
        { label: "Twitter", url: "#" },
        { label: "LinkedIn", url: "#" },
        { label: "GitHub", url: "#" },
    ],
    copyrightText = "© 2024 John Doe. All rights reserved.",
}: PortfolioFooterProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <footer
            ref={ref}
            className="py-12 px-8 border-t"
            style={{ backgroundColor, borderColor: "var(--editor-border)" }}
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

const PortfolioFooterSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as PortfolioFooterProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Logo Text</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: PortfolioFooterProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Copyright Text</label>
                <input
                    type="text"
                    value={props.copyrightText || ""}
                    onChange={(e) => setProp((props: PortfolioFooterProps) => { props.copyrightText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Social Links (JSON)</label>
                <textarea
                    value={JSON.stringify(props.socialLinks, null, 2)}
                    onChange={(e) => {
                        try {
                            const parsed = JSON.parse(e.target.value);
                            setProp((props: PortfolioFooterProps) => { props.socialLinks = parsed; });
                        } catch (err) { }
                    }}
                    className="settings-input w-full h-32 font-mono text-[11px]"
                />
            </div>
            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="text"
                    value={props.backgroundColor || ""}
                    onChange={(e) => setProp((props: PortfolioFooterProps) => { props.backgroundColor = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
        </div>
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
        settings: PortfolioFooterSettings,
    },
};
