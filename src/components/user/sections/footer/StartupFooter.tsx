"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface StartupFooterProps {
    backgroundColor?: string;
    logoText?: string;
    columns?: { title: string; links: { label: string; url: string }[] }[];
    bottomText?: string;
}

interface FullStartupFooterProps extends StartupFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    bottomText: { type: 'text', label: 'Bottom Text', group: PROP_GROUPS.CONTENT },
    columns: {
        type: 'array',
        label: 'Link Columns',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            title: { type: 'text', label: 'Column Title', group: PROP_GROUPS.CONTENT },
            links: {
                type: 'array',
                label: 'Links',
                group: PROP_GROUPS.ITEMS,
                arrayItemSchema: {
                    label: { type: 'text', label: 'Label', group: PROP_GROUPS.CONTENT },
                    url: { type: 'text', label: 'URL', group: PROP_GROUPS.CONTENT },
                },
            },
        },
    },
    ...commonPropMeta.animationProps,
};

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
    ...animationProps
}: FullStartupFooterProps) => {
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
            className={`py-16 px-8 border-t border-white/10 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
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
        settings: createUniversalSettings(propMeta),
    },
};
