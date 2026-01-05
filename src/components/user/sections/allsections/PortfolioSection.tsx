"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Image } from "../../Image";
import { Badge } from "../../Badge";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface PortfolioSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const PortfolioSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: PortfolioSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-6xl mx-auto">
                <Element
                    is={Container}
                    id="portfolio-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="portfolio-title" text="My Portfolio" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="portfolio-subtitle" text="Check out my latest works and projects" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="portfolio-spacer" height={48} />

                <Element
                    is={Container}
                    id="portfolio-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Portfolio Item 1 */}
                    <Element is={Container} id="portfolio-item-1" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Image} id="portfolio-img-1" src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400" width="100%" height="200px" borderRadius={16} />
                        <Element is={Container} id="portfolio-item-1-content" backgroundColor="transparent" padding={16} flexDirection="column" gap={8} canvas>
                            <Element is={Badge} id="portfolio-cat-1" text="Web Design" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Text} id="portfolio-title-1" text="Project 1" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        </Element>
                    </Element>

                    {/* Portfolio Item 2 */}
                    <Element is={Container} id="portfolio-item-2" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Image} id="portfolio-img-2" src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400" width="100%" height="200px" borderRadius={16} />
                        <Element is={Container} id="portfolio-item-2-content" backgroundColor="transparent" padding={16} flexDirection="column" gap={8} canvas>
                            <Element is={Badge} id="portfolio-cat-2" text="Mobile App" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Text} id="portfolio-title-2" text="Project 2" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        </Element>
                    </Element>

                    {/* Portfolio Item 3 */}
                    <Element is={Container} id="portfolio-item-3" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Image} id="portfolio-img-3" src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400" width="100%" height="200px" borderRadius={16} />
                        <Element is={Container} id="portfolio-item-3-content" backgroundColor="transparent" padding={16} flexDirection="column" gap={8} canvas>
                            <Element is={Badge} id="portfolio-cat-3" text="Branding" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Text} id="portfolio-title-3" text="Project 3" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        </Element>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

PortfolioSection.craft = {
    displayName: "Portfolio",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
