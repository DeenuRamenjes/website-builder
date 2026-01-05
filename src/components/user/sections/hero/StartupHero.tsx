"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Emoji } from "../../Emoji";

interface StartupHeroProps {
    gradientFrom?: string;
    gradientTo?: string;
    subheadlineGradientFrom?: string;
    subheadlineGradientTo?: string;
}

interface FullStartupHeroProps extends StartupHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    gradientFrom: { type: 'color', label: 'Background Gradient From', group: PROP_GROUPS.COLORS },
    gradientTo: { type: 'color', label: 'Background Gradient To', group: PROP_GROUPS.COLORS },
    subheadlineGradientFrom: { type: 'color', label: 'Subheadline Gradient From', group: PROP_GROUPS.COLORS },
    subheadlineGradientTo: { type: 'color', label: 'Subheadline Gradient To', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const StartupHero = ({
    gradientFrom = "#0f172a",
    gradientTo = "#1e1b4b",
    subheadlineGradientFrom = "#a78bfa",
    subheadlineGradientTo = "#f472b6",
    ...animationProps
}: FullStartupHeroProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`min-h-[90vh] flex items-center py-20 px-8 ${animationClassName}`}
            style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`, ...animationStyles }}
        >
            <div className="max-w-4xl mx-auto text-center">
                <Element
                    is={Container}
                    id="startup-hero-content"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={24}
                    canvas
                >
                    <Element is={Badge} id="startup-badge" text="🚀 Now in Beta" backgroundColor="rgba(255,255,255,0.1)" textColor="#ffffff" />
                    <Element is={Heading} id="startup-headline" text="Build Products" level={1} color="#ffffff" textAlign="center" />
                    <h2
                        className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent"
                        style={{ backgroundImage: `linear-gradient(to right, ${subheadlineGradientFrom}, ${subheadlineGradientTo})` }}
                    >
                        <Element is={Text} id="startup-subheadline" text="10x Faster" fontSize={72} fontWeight="bold" color="inherit" textAlign="center" />
                    </h2>
                    <Element is={Text} id="startup-description" text="The all-in-one platform that helps startups ship faster, iterate quicker, and scale smarter. Join 10,000+ teams already building the future." color="rgba(255,255,255,0.7)" fontSize={20} textAlign="center" />
                    <Element is={Container} id="startup-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Button} id="startup-btn-trial" text="Start Free Trial" size="lg" variant="solid" />
                        <Element is={Button} id="startup-btn-demo" text="Watch Demo" size="lg" variant="outline" />
                    </Element>
                    <Element is={Container} id="startup-users" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={16} canvas>
                        <Element is={Container} id="startup-avatars" backgroundColor="transparent" padding={0} flexDirection="row" gap={-8} canvas>
                            <Element is={Emoji} id="startup-user-1" emoji="😊" size={40} backgroundColor="#27272a" />
                            <Element is={Emoji} id="startup-user-2" emoji="🙂" size={40} backgroundColor="#27272a" />
                            <Element is={Emoji} id="startup-user-3" emoji="😄" size={40} backgroundColor="#27272a" />
                            <Element is={Emoji} id="startup-user-4" emoji="🤗" size={40} backgroundColor="#27272a" />
                        </Element>
                        <Element is={Text} id="startup-users-text" text="Join 10,000+ happy users" color="rgba(255,255,255,0.6)" fontSize={14} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

StartupHero.craft = {
    displayName: "Startup Hero",
    props: {
        gradientFrom: "#0f172a",
        gradientTo: "#1e1b4b",
        subheadlineGradientFrom: "#a78bfa",
        subheadlineGradientTo: "#f472b6",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
