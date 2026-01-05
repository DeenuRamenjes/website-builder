"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface Tag {
    label: string;
    url: string;
}

interface BlogFooterProps {
    backgroundColor?: string;
    borderColor?: string;
    logoEmoji?: string;
    logoText?: string;
    logoColor?: string;
    tagline?: string;
    taglineColor?: string;
    tagsTitle?: string;
    tags?: Tag[];
    tagBgColor?: string;
    tagTextColor?: string;
    authorName?: string;
    authorInitials?: string;
    authorBgColor?: string;
    copyrightColor?: string;
}

interface FullBlogFooterProps extends BlogFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    borderColor: { type: 'color', label: 'Border Color', group: PROP_GROUPS.COLORS },
    logoEmoji: { type: 'text', label: 'Logo Emoji', group: PROP_GROUPS.CONTENT },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Color', group: PROP_GROUPS.TYPOGRAPHY },
    tagline: { type: 'textarea', label: 'Tagline', group: PROP_GROUPS.CONTENT },
    taglineColor: { type: 'color', label: 'Tagline Color', group: PROP_GROUPS.TYPOGRAPHY },
    tagsTitle: { type: 'text', label: 'Tags Section Title', group: PROP_GROUPS.CONTENT },
    tagBgColor: { type: 'color', label: 'Tag Background', group: PROP_GROUPS.COLORS },
    tagTextColor: { type: 'color', label: 'Tag Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    authorName: { type: 'text', label: 'Author Name', group: PROP_GROUPS.CONTENT },
    authorInitials: { type: 'text', label: 'Author Initials', group: PROP_GROUPS.CONTENT },
    authorBgColor: { type: 'color', label: 'Author Badge Color', group: PROP_GROUPS.COLORS },
    copyrightColor: { type: 'color', label: 'Copyright Color', group: PROP_GROUPS.TYPOGRAPHY },
    tags: {
        type: 'array',
        label: 'Tags',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            label: { type: 'text', label: 'Tag Name', group: PROP_GROUPS.CONTENT },
            url: { type: 'text', label: 'URL', group: PROP_GROUPS.CONTENT },
        },
    },
    ...commonPropMeta.animationProps,
};

export const BlogFooter = ({
    backgroundColor = "var(--section-bg)",
    borderColor = "var(--editor-border)",
    logoEmoji = "✍️",
    logoText = "The Daily Read",
    logoColor = "var(--section-text)",
    tagline = "Sharing insights and stories about the digital world. Subscribe to stay updated with my latest thoughts.",
    taglineColor = "var(--section-text-muted)",
    tagsTitle = "Popular Tags",
    tags = [
        { label: "Technology", url: "#" },
        { label: "Design", url: "#" },
        { label: "Development", url: "#" },
        { label: "Productivity", url: "#" },
        { label: "Inspiration", url: "#" },
    ],
    tagBgColor = "var(--section-card-bg)",
    tagTextColor = "var(--section-text-muted)",
    authorName = "Written by John Doe",
    authorInitials = "JD",
    authorBgColor = "#06b6d4",
    copyrightColor = "var(--section-text-muted)",
    ...animationProps
}: FullBlogFooterProps) => {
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
            className={`py-16 px-8 border-t ${animationClassName}`}
            style={{ backgroundColor, borderColor, ...animationStyles }}
        >
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
                    <div className="max-w-xs">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">{logoEmoji}</span>
                            <span className="font-serif font-bold text-xl" style={{ color: logoColor }}>{logoText}</span>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: taglineColor }}>
                            {tagline}
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-4 uppercase tracking-wider" style={{ color: logoColor }}>{tagsTitle}</h4>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag, i) => (
                                <a
                                    key={i}
                                    href={tag.url}
                                    className="px-3 py-1 rounded text-xs hover:bg-cyan-500 hover:text-white transition-colors"
                                    style={{ backgroundColor: tagBgColor, color: tagTextColor }}
                                >
                                    #{tag.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs" style={{ borderColor, color: copyrightColor }}>
                    <div className="flex items-center gap-2">
                        <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] text-white"
                            style={{ backgroundColor: authorBgColor }}
                        >
                            {authorInitials}
                        </div>
                        <span>{authorName}</span>
                    </div>
                    <p>© 2024 {logoText}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

BlogFooter.craft = {
    displayName: "Blog Footer",
    props: {
        backgroundColor: "var(--section-bg)",
        borderColor: "var(--editor-border)",
        logoEmoji: "✍️",
        logoText: "The Daily Read",
        logoColor: "var(--section-text)",
        tagline: "Sharing insights and stories about the digital world.",
        taglineColor: "var(--section-text-muted)",
        tagsTitle: "Popular Tags",
        tags: [
            { label: "Technology", url: "#" },
            { label: "Design", url: "#" },
            { label: "Development", url: "#" },
            { label: "Productivity", url: "#" },
            { label: "Inspiration", url: "#" },
        ],
        tagBgColor: "var(--section-card-bg)",
        tagTextColor: "var(--section-text-muted)",
        authorName: "Written by John Doe",
        authorInitials: "JD",
        authorBgColor: "#06b6d4",
        copyrightColor: "var(--section-text-muted)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
