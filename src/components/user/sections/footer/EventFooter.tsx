"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface EventFooterProps {
    backgroundColor?: string;
    logoText?: string;
    copyrightText?: string;
    socials?: { label: string; url: string }[];
}

export const EventFooter = ({
    backgroundColor = "rgba(124, 58, 237, 0.95)",
    logoText = "TechConf 2024",
    copyrightText = "© 2024 Tech Conference. All rights reserved.",
    socials = [
        { label: "Twitter", url: "#" },
        { label: "YouTube", url: "#" },
        { label: "LinkedIn", url: "#" },
    ],
}: EventFooterProps) => {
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
            className="py-12 px-8 backdrop-blur-md border-t border-white/10"
            style={{ backgroundColor }}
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

const EventFooterSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as EventFooterProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-xs font-medium mb-1.5 text-zinc-500 dark:text-zinc-400">Event Name</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: EventFooterProps) => { props.logoText = e.target.value; })}
                    className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white"
                />
            </div>
            <div>
                <label className="settings-label">Copyright Text</label>
                <input
                    type="text"
                    value={props.copyrightText || ""}
                    onChange={(e) => setProp((props: EventFooterProps) => { props.copyrightText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Socials (JSON)</label>
                <textarea
                    value={JSON.stringify(props.socials, null, 2)}
                    onChange={(e) => {
                        try {
                            const parsed = JSON.parse(e.target.value);
                            setProp((props: EventFooterProps) => { props.socials = parsed; });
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
                    onChange={(e) => setProp((props: EventFooterProps) => { props.backgroundColor = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
        </div>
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
        settings: EventFooterSettings,
    },
};
