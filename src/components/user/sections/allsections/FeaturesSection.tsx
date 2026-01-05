"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Icon } from "../../Icon";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface FeaturesSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const FeaturesSection = ({
    backgroundColor = "var(--section-bg-alt)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: FeaturesSectionProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <div ref={ref} className="craft-node">
            <Element
                id="features-container"
                is={Container}
                backgroundColor={backgroundColor}
                padding={60}
                minHeight={300}
                flexDirection="column"
                alignItems="center"
                gap={40}
                canvas
            >
                <Element is={Heading} id="features-title" text="Features" level={2} textAlign="center" color="var(--section-text)" />
                <Element id="features-cards" is={Container} flexDirection="row" gap={24} backgroundColor="transparent" padding={0} canvas>
                    <Element id="feature-card-1" is={Container} backgroundColor={cardBgColor} padding={24} borderRadius={12} minHeight={150} flexDirection="column" gap={12} canvas>
                        <Element is={Icon} id="feature-icon-1" name="Zap" size={32} color={accentColor} />
                        <Element is={Heading} id="feature-title-1" text="Easy to Use" level={4} color="var(--section-text)" />
                        <Element is={Text} id="feature-desc-1" text="Drag and drop components to build your page in minutes." fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                    <Element id="feature-card-2" is={Container} backgroundColor={cardBgColor} padding={24} borderRadius={12} minHeight={150} flexDirection="column" gap={12} canvas>
                        <Element is={Icon} id="feature-icon-2" name="Palette" size={32} color={accentColor} />
                        <Element is={Heading} id="feature-title-2" text="Customizable" level={4} color="var(--section-text)" />
                        <Element is={Text} id="feature-desc-2" text="Adjust colors, fonts, and spacing to match your brand." fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                    <Element id="feature-card-3" is={Container} backgroundColor={cardBgColor} padding={24} borderRadius={12} minHeight={150} flexDirection="column" gap={12} canvas>
                        <Element is={Icon} id="feature-icon-3" name="Smartphone" size={32} color={accentColor} />
                        <Element is={Heading} id="feature-title-3" text="Responsive" level={4} color="var(--section-text)" />
                        <Element is={Text} id="feature-desc-3" text="Your website looks great on all devices automatically." fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </Element>
        </div>
    );
};

FeaturesSection.craft = {
    displayName: "Features Section",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
