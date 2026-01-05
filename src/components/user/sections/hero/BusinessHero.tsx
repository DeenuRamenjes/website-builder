"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Emoji } from "../../Emoji";
import { Stat } from "../../Stat";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface BusinessHeroProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

interface FullBusinessHeroProps extends BusinessHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Stat Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const BusinessHero = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#10b981",
    ...animationProps
}: FullBusinessHeroProps) => {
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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <Element
                        is={Container}
                        id="business-hero-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={24}
                        canvas
                    >
                        <Element is={Heading} id="business-headline" text="Grow Your Business" level={1} color="var(--section-text)" />
                        <Element is={Heading} id="business-subheadline" text="With Confidence" level={2} color={accentColor} />
                        <Element is={Text} id="business-description" text="We provide comprehensive business solutions that help companies of all sizes achieve their goals. From strategy to execution, we're your trusted partner." color="var(--section-text-muted)" fontSize={18} />
                        <Element is={Container} id="business-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                            <Element is={Button} id="business-btn-start" text="Get Started" size="lg" variant="solid" />
                            <Element is={Button} id="business-btn-services" text="Our Services" size="lg" variant="outline" />
                        </Element>
                    </Element>
                    <Element
                        is={Container}
                        id="business-stats-grid"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="row"
                        gap={16}
                        canvas
                    >
                        <Element is={Stat} id="business-stat-1" value="15+" label="Years Experience" valueColor={accentColor} labelColor="var(--section-text-muted)" backgroundColor={cardBgColor} borderRadius={16} />
                        <Element is={Stat} id="business-stat-2" value="500+" label="Clients Served" valueColor={accentColor} labelColor="var(--section-text-muted)" backgroundColor={cardBgColor} borderRadius={16} />
                        <Element is={Stat} id="business-stat-3" value="98%" label="Client Satisfaction" valueColor={accentColor} labelColor="var(--section-text-muted)" backgroundColor={cardBgColor} borderRadius={16} />
                    </Element>
                </div>
            </div>
        </section>
    );
};

BusinessHero.craft = {
    displayName: "Business Hero",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#10b981",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
