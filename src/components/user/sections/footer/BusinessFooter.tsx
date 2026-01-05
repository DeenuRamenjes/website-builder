"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface FooterLink {
    label: string;
    url: string;
}

interface BusinessFooterProps {
    backgroundColor?: string;
    borderColor?: string;
    logoText?: string;
    logoColor?: string;
    logoInitial?: string;
    logoBgColor?: string;
    description?: string;
    descriptionColor?: string;
    address?: string;
    phone?: string;
    email?: string;
    contactColor?: string;
    accentColor?: string;
    links?: FooterLink[];
    linkColor?: string;
    copyrightText?: string;
    copyrightColor?: string;
}

interface FullBusinessFooterProps extends BusinessFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    borderColor: { type: 'color', label: 'Border Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    logoInitial: { type: 'text', label: 'Logo Initial', group: PROP_GROUPS.CONTENT },
    logoBgColor: { type: 'color', label: 'Logo Background', group: PROP_GROUPS.COLORS },
    description: { type: 'textarea', label: 'Company Description', group: PROP_GROUPS.CONTENT },
    descriptionColor: { type: 'color', label: 'Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    address: { type: 'text', label: 'Address', group: PROP_GROUPS.CONTENT },
    phone: { type: 'text', label: 'Phone', group: PROP_GROUPS.CONTENT },
    email: { type: 'text', label: 'Email', group: PROP_GROUPS.CONTENT },
    contactColor: { type: 'color', label: 'Contact Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    linkColor: { type: 'color', label: 'Link Color', group: PROP_GROUPS.TYPOGRAPHY },
    copyrightText: { type: 'text', label: 'Copyright Text', group: PROP_GROUPS.CONTENT },
    copyrightColor: { type: 'color', label: 'Copyright Color', group: PROP_GROUPS.TYPOGRAPHY },
    links: {
        type: 'array',
        label: 'Footer Links',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            label: { type: 'text', label: 'Label', group: PROP_GROUPS.CONTENT },
            url: { type: 'text', label: 'URL', group: PROP_GROUPS.CONTENT },
        },
    },
    ...commonPropMeta.animationProps,
};

export const BusinessFooter = ({
    backgroundColor = "var(--section-bg)",
    borderColor = "var(--editor-border)",
    logoText = "Nexus Corp",
    logoColor = "var(--section-text)",
    logoInitial = "N",
    logoBgColor = "#10b981",
    description = "Providing comprehensive business solutions since 2010. Your trusted partner for growth and success.",
    descriptionColor = "var(--section-text-muted)",
    address = "123 Business Ave, Suite 100, San Francisco, CA 94107",
    phone = "+1 (555) 123-4567",
    email = "contact@nexuscorp.com",
    contactColor = "var(--section-text-muted)",
    accentColor = "#10b981",
    links = [
        { label: "Privacy Policy", url: "#" },
        { label: "Terms of Service", url: "#" },
        { label: "Cookie Policy", url: "#" },
        { label: "Sitemap", url: "#" },
    ],
    linkColor = "var(--section-text-muted)",
    copyrightText = "© 2024 Nexus Corp. All rights reserved.",
    copyrightColor = "var(--section-text-muted)",
    ...animationProps
}: FullBusinessFooterProps) => {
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
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                                style={{ backgroundColor: logoBgColor }}
                            >
                                {logoInitial}
                            </div>
                            <span className="font-bold text-lg" style={{ color: logoColor }}>{logoText}</span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6" style={{ color: descriptionColor }}>
                            {description}
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-4" style={{ color: logoColor }}>Contact</h4>
                        <div className="space-y-2 text-sm" style={{ color: contactColor }}>
                            <p>📍 {address}</p>
                            <p>📞 {phone}</p>
                            <p style={{ color: accentColor }}>✉️ {email}</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-4" style={{ color: logoColor }}>Quick Links</h4>
                        <div className="space-y-2">
                            {links.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.url}
                                    className="block text-sm transition-colors hover:opacity-80"
                                    style={{ color: linkColor }}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t text-center text-sm" style={{ borderColor, color: copyrightColor }}>
                    {copyrightText}
                </div>
            </div>
        </footer>
    );
};

BusinessFooter.craft = {
    displayName: "Business Footer",
    props: {
        backgroundColor: "var(--section-bg)",
        borderColor: "var(--editor-border)",
        logoText: "Nexus Corp",
        logoColor: "var(--section-text)",
        logoInitial: "N",
        logoBgColor: "#10b981",
        description: "Providing comprehensive business solutions since 2010.",
        descriptionColor: "var(--section-text-muted)",
        address: "123 Business Ave, Suite 100, San Francisco, CA 94107",
        phone: "+1 (555) 123-4567",
        email: "contact@nexuscorp.com",
        contactColor: "var(--section-text-muted)",
        accentColor: "#10b981",
        links: [
            { label: "Privacy Policy", url: "#" },
            { label: "Terms of Service", url: "#" },
            { label: "Cookie Policy", url: "#" },
            { label: "Sitemap", url: "#" },
        ],
        linkColor: "var(--section-text-muted)",
        copyrightText: "© 2024 Nexus Corp. All rights reserved.",
        copyrightColor: "var(--section-text-muted)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
