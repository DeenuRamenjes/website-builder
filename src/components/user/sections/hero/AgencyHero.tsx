"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface AgencyHeroProps {
    backgroundColor?: string;
    gradientFrom?: string;
    gradientTo?: string;
    decorColor1?: string;
    decorColor2?: string;
}

interface FullAgencyHeroProps extends AgencyHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    gradientFrom: { type: 'color', label: 'Text Gradient From', group: PROP_GROUPS.COLORS },
    gradientTo: { type: 'color', label: 'Text Gradient To', group: PROP_GROUPS.COLORS },
    decorColor1: { type: 'color', label: 'Decoration Color 1', group: PROP_GROUPS.COLORS },
    decorColor2: { type: 'color', label: 'Decoration Color 2', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const AgencyHero = ({
    backgroundColor = "#0a0a0a",
    gradientFrom = "#ec4899",
    gradientTo = "#8b5cf6",
    decorColor1 = "rgba(236, 72, 153, 0.2)",
    decorColor2 = "rgba(139, 92, 246, 0.2)",
    ...animationProps
}: FullAgencyHeroProps) => {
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
            className={`min-h-screen flex items-center py-20 px-8 relative overflow-hidden ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: decorColor1 }} />
            <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full blur-3xl" style={{ backgroundColor: decorColor2 }} />

            <div className="max-w-5xl mx-auto text-center relative z-10">
                <Element
                    is={Container}
                    id="agency-hero-content"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={24}
                    canvas
                >
                    <Element is={Text} id="agency-tagline" text="CREATIVE DIGITAL AGENCY" color="#ec4899" fontSize={14} fontWeight="bold" textAlign="center" />
                    <Element is={Container} id="agency-headline-wrapper" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={0} canvas>
                        <Element is={Text} id="agency-headline-1" text="We Create" color="#ffffff" fontSize={64} fontWeight="bold" textAlign="center" />
                        <h2
                            className="text-5xl md:text-7xl font-bold"
                            style={{
                                background: `linear-gradient(to right, ${gradientFrom}, ${gradientTo})`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            Digital Experiences
                        </h2>
                        <Element is={Text} id="agency-headline-3" text="That Matter" color="#ffffff" fontSize={64} fontWeight="bold" textAlign="center" />
                    </Element>
                    <Element is={Text} id="agency-description" text="Award-winning agency crafting bold brands, stunning websites, and unforgettable digital campaigns for ambitious businesses." color="rgba(255,255,255,0.6)" fontSize={20} textAlign="center" />
                    <Element is={Container} id="agency-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Button} id="agency-btn-work" text="View Our Work" size="lg" variant="solid" />
                        <Element is={Button} id="agency-btn-project" text="Start a Project" size="lg" variant="outline" />
                    </Element>
                </Element>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
                </div>
            </div>
        </section>
    );
};

AgencyHero.craft = {
    displayName: "Agency Hero",
    props: {
        backgroundColor: "#0a0a0a",
        gradientFrom: "#ec4899",
        gradientTo: "#8b5cf6",
        decorColor1: "rgba(236, 72, 153, 0.2)",
        decorColor2: "rgba(139, 92, 246, 0.2)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
