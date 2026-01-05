"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Emoji } from "../../Emoji";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface ServicesSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
};

export const ServicesSection = ({
    backgroundColor = "var(--section-bg-alt)",
    cardBgColor = "var(--section-card-bg)",
}: ServicesSectionProps) => {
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
                    id="services-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="services-title" text="Our Services" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="services-subtitle" text="What we offer to help your business grow" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="services-spacer" height={48} />

                <Element
                    is={Container}
                    id="services-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Service 1 */}
                    <Element is={Container} id="service-1" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-1" emoji="🎨" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-1" text="Web Design" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-1" text="Beautiful, modern designs that capture your brand essence" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Service 2 */}
                    <Element is={Container} id="service-2" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-2" emoji="💻" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-2" text="Development" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-2" text="Clean, efficient code built with the latest technologies" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Service 3 */}
                    <Element is={Container} id="service-3" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-3" emoji="📱" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-3" text="Mobile Apps" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-3" text="Native and cross-platform mobile applications" fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                </Element>

                <Element is={Spacer} id="services-spacer-2" height={24} />

                <Element
                    is={Container}
                    id="services-grid-2"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Service 4 */}
                    <Element is={Container} id="service-4" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-4" emoji="🚀" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-4" text="Marketing" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-4" text="Digital marketing strategies that drive results" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Service 5 */}
                    <Element is={Container} id="service-5" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-5" emoji="🎯" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-5" text="Branding" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-5" text="Complete brand identity and guidelines" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Service 6 */}
                    <Element is={Container} id="service-6" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={12} canvas>
                        <Element is={Emoji} id="service-icon-6" emoji="⚡" size={40} backgroundColor="transparent" />
                        <Element is={Text} id="service-title-6" text="Optimization" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="service-desc-6" text="Performance and SEO optimization services" fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

ServicesSection.craft = {
    displayName: "Services",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        cardBgColor: "var(--section-card-bg)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
