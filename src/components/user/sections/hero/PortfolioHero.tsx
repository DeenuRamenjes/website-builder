"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Emoji } from "../../Emoji";

interface PortfolioHeroProps {
    backgroundColor?: string;
    avatarGradientFrom?: string;
    avatarGradientTo?: string;
}

interface FullPortfolioHeroProps extends PortfolioHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    avatarGradientFrom: { type: 'color', label: 'Avatar Gradient From', group: PROP_GROUPS.COLORS },
    avatarGradientTo: { type: 'color', label: 'Avatar Gradient To', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const PortfolioHero = ({
    backgroundColor = "var(--section-bg)",
    avatarGradientFrom = "#7c3aed",
    avatarGradientTo = "#ec4899",
    ...animationProps
}: FullPortfolioHeroProps) => {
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
            className={`min-h-[80vh] flex items-center py-20 px-8 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <Element
                        is={Container}
                        id="portfolio-hero-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={20}
                        canvas
                    >
                        <Element is={Text} id="portfolio-intro" text="Hello, I'm" color="#7c3aed" fontSize={16} fontWeight="bold" />
                        <Element is={Heading} id="portfolio-name" text="John Doe" level={1} color="var(--section-text)" />
                        <Element is={Text} id="portfolio-title" text="Creative Developer & Designer" color="#7c3aed" fontSize={24} fontWeight="600" />
                        <Element is={Text} id="portfolio-description" text="I craft beautiful digital experiences that combine stunning visuals with seamless functionality. Let's build something amazing together." color="var(--section-text-muted)" fontSize={18} />
                        <Element is={Container} id="portfolio-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                            <Element is={Button} id="portfolio-btn-work" text="View My Work" size="lg" variant="solid" />
                            <Element is={Button} id="portfolio-btn-contact" text="Contact Me" size="lg" variant="outline" />
                        </Element>
                    </Element>
                    <div className="flex justify-center">
                        <div
                            className="w-80 h-80 rounded-full flex items-center justify-center text-9xl"
                            style={{ background: `linear-gradient(135deg, ${avatarGradientFrom} 0%, ${avatarGradientTo} 100%)` }}
                        >
                            <Element is={Emoji} id="portfolio-avatar" emoji="👨‍💻" size={144} backgroundColor="transparent" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

PortfolioHero.craft = {
    displayName: "Portfolio Hero",
    props: {
        backgroundColor: "var(--section-bg)",
        avatarGradientFrom: "#7c3aed",
        avatarGradientTo: "#ec4899",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
