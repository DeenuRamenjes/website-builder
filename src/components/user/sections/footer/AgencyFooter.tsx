"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface SocialLink {
    label: string;
    url: string;
}

interface AgencyFooterProps {
    backgroundColor?: string;
    logoText?: string;
    logoColor?: string;
    logoDotColor?: string;
    ctaHeadline?: string;
    ctaHeadlineColor?: string;
    email?: string;
    emailGradientFrom?: string;
    emailGradientTo?: string;
    tagline?: string;
    taglineColor?: string;
    copyrightText?: string;
    copyrightColor?: string;
    socials?: SocialLink[];
    socialColor?: string;
}

interface FullAgencyFooterProps extends AgencyFooterProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    logoText: { type: 'text', label: 'Logo Text', group: PROP_GROUPS.CONTENT },
    logoColor: { type: 'color', label: 'Logo Color', group: PROP_GROUPS.TYPOGRAPHY },
    logoDotColor: { type: 'color', label: 'Logo Dot Color', group: PROP_GROUPS.COLORS },
    ctaHeadline: { type: 'text', label: 'CTA Headline', group: PROP_GROUPS.CONTENT },
    ctaHeadlineColor: { type: 'color', label: 'CTA Headline Color', group: PROP_GROUPS.TYPOGRAPHY },
    email: { type: 'text', label: 'Email Address', group: PROP_GROUPS.CONTENT },
    emailGradientFrom: { type: 'color', label: 'Email Gradient From', group: PROP_GROUPS.COLORS },
    emailGradientTo: { type: 'color', label: 'Email Gradient To', group: PROP_GROUPS.COLORS },
    tagline: { type: 'textarea', label: 'Tagline', group: PROP_GROUPS.CONTENT },
    taglineColor: { type: 'color', label: 'Tagline Color', group: PROP_GROUPS.TYPOGRAPHY },
    copyrightText: { type: 'text', label: 'Copyright Text', group: PROP_GROUPS.CONTENT },
    copyrightColor: { type: 'color', label: 'Copyright Color', group: PROP_GROUPS.TYPOGRAPHY },
    socialColor: { type: 'color', label: 'Social Link Color', group: PROP_GROUPS.TYPOGRAPHY },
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

export const AgencyFooter = ({
    backgroundColor = "#0a0a0a",
    logoText = "STUDIO",
    logoColor = "#ffffff",
    logoDotColor = "#ec4899",
    ctaHeadline = "HAVE A PROJECT IN MIND?",
    ctaHeadlineColor = "#ffffff",
    email = "hello@studioagency.com",
    emailGradientFrom = "#ec4899",
    emailGradientTo = "#8b5cf6",
    tagline = "Crafting digital experiences for a progressive world.",
    taglineColor = "rgba(255,255,255,0.3)",
    copyrightText = "© 2024 STUDIO AGENCY — ALL RIGHTS RESERVED",
    copyrightColor = "rgba(255,255,255,0.2)",
    socials = [
        { label: "INSTAGRAM", url: "#" },
        { label: "DRIBBBLE", url: "#" },
        { label: "BEHANCE", url: "#" },
        { label: "LINKEDIN", url: "#" },
    ],
    socialColor = "rgba(255,255,255,0.4)",
    ...animationProps
}: FullAgencyFooterProps) => {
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
            className={`py-24 px-8 border-t border-white/5 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center text-center mb-24">
                    <h2
                        className="text-4xl md:text-6xl font-bold tracking-tighter mb-8"
                        style={{ color: ctaHeadlineColor }}
                    >
                        {ctaHeadline}
                    </h2>
                    <a
                        href={`mailto:${email}`}
                        className="text-2xl md:text-4xl font-bold hover:opacity-80 transition-opacity"
                        style={{
                            background: `linear-gradient(to right, ${emailGradientFrom}, ${emailGradientTo})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        {email}
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end pt-12 border-t border-white/5">
                    <div>
                        <div className="flex items-center gap-1 mb-4">
                            <span className="font-black text-xl tracking-tight" style={{ color: logoColor }}>{logoText}</span>
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: logoDotColor }}></span>
                        </div>
                        <p className="text-xs uppercase tracking-widest leading-loose" style={{ color: taglineColor }}>
                            {tagline}
                        </p>
                    </div>

                    <div className="flex justify-center flex-wrap gap-8">
                        {socials.map((social, i) => (
                            <a
                                key={i}
                                href={social.url}
                                className="text-[10px] hover:opacity-100 transition-colors font-bold tracking-[0.2em]"
                                style={{ color: socialColor }}
                            >
                                {social.label}
                            </a>
                        ))}
                    </div>

                    <div className="text-right">
                        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: copyrightColor }}>
                            {copyrightText}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

AgencyFooter.craft = {
    displayName: "Agency Footer",
    props: {
        backgroundColor: "#0a0a0a",
        logoText: "STUDIO",
        logoColor: "#ffffff",
        logoDotColor: "#ec4899",
        ctaHeadline: "HAVE A PROJECT IN MIND?",
        ctaHeadlineColor: "#ffffff",
        email: "hello@studioagency.com",
        emailGradientFrom: "#ec4899",
        emailGradientTo: "#8b5cf6",
        tagline: "Crafting digital experiences for a progressive world.",
        taglineColor: "rgba(255,255,255,0.3)",
        copyrightText: "© 2024 STUDIO AGENCY — ALL RIGHTS RESERVED",
        copyrightColor: "rgba(255,255,255,0.2)",
        socials: [
            { label: "INSTAGRAM", url: "#" },
            { label: "DRIBBBLE", url: "#" },
            { label: "BEHANCE", url: "#" },
            { label: "LINKEDIN", url: "#" },
        ],
        socialColor: "rgba(255,255,255,0.4)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
