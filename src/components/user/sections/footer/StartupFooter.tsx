"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface StartupFooterProps {
    backgroundColor?: string;
    logoText?: string;
    columns?: { title: string; links: { label: string; url: string }[] }[];
    bottomText?: string;
}

export const StartupFooter = ({
    backgroundColor = "#0f172a",
    logoText = "LaunchKit",
    columns = [
        {
            title: "Product",
            links: [
                { label: "Features", url: "#" },
                { label: "Pricing", url: "#" },
                { label: "Security", url: "#" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About", url: "#" },
                { label: "Careers", url: "#" },
                { label: "Blog", url: "#" },
            ],
        },
        {
            title: "Resources",
            links: [
                { label: "Documentation", url: "#" },
                { label: "Help Center", url: "#" },
                { label: "Community", url: "#" },
            ],
        },
    ],
    bottomText = "© 2024 LaunchKit Inc. Built with love for makers.",
}: StartupFooterProps) => {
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
            className="py-16 px-8 border-t border-white/10"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl">🚀</span>
                            <span className="text-white font-bold text-lg">{logoText}</span>
                        </div>
                        <p className="text-sm text-white/50 max-w-xs">
                            The future of shipping products is here. Automated workflows and seamless collaboration.
                        </p>
                    </div>
                    {columns.map((column, i) => (
                        <div key={i}>
                            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">{column.title}</h4>
                            <ul className="space-y-2">
                                {column.links.map((link, j) => (
                                    <li key={j}>
                                        <a href={link.url} className="text-sm text-white/50 hover:text-white transition-colors">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-white/30">{bottomText}</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const StartupFooterSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as StartupFooterProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Logo Text</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: StartupFooterProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Bottom Text</label>
                <input
                    type="text"
                    value={props.bottomText || ""}
                    onChange={(e) => setProp((props: StartupFooterProps) => { props.bottomText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Columns (JSON)</label>
                <textarea
                    value={JSON.stringify(props.columns, null, 2)}
                    onChange={(e) => {
                        try {
                            const parsed = JSON.parse(e.target.value);
                            setProp((props: StartupFooterProps) => { props.columns = parsed; });
                        } catch (err) { }
                    }}
                    className="settings-input w-full h-48 font-mono text-[11px]"
                />
            </div>
            <div>
                <label className="block text-xs font-medium mb-1.5 text-zinc-500 dark:text-zinc-400">Background Color</label>
                <input
                    type="text"
                    value={props.backgroundColor || "#0f172a"}
                    onChange={(e) => setProp((props: StartupFooterProps) => { props.backgroundColor = e.target.value; })}
                    className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white"
                />
            </div>
        </div>
    );
};

StartupFooter.craft = {
    displayName: "Startup Footer",
    props: {
        backgroundColor: "#0f172a",
        logoText: "LaunchKit",
        columns: [
            {
                title: "Product",
                links: [
                    { label: "Features", url: "#" },
                    { label: "Pricing", url: "#" },
                    { label: "Security", url: "#" },
                ],
            },
            {
                title: "Company",
                links: [
                    { label: "About", url: "#" },
                    { label: "Careers", url: "#" },
                    { label: "Blog", url: "#" },
                ],
            },
            {
                title: "Resources",
                links: [
                    { label: "Documentation", url: "#" },
                    { label: "Help Center", url: "#" },
                    { label: "Community", url: "#" },
                ],
            },
        ],
        bottomText: "© 2024 LaunchKit Inc. Built with love for makers.",
    },
    related: {
        settings: StartupFooterSettings,
    },
};
