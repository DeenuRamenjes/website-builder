"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Image } from "../../Image";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface SpeakersSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const SpeakersSection = ({
    backgroundColor = "var(--section-bg-alt)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: SpeakersSectionProps) => {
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
                    id="speakers-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="speakers-title" text="Featured Speakers" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="speakers-subtitle" text="Learn from industry experts and thought leaders" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="speakers-spacer" height={48} />

                <Element
                    is={Container}
                    id="speakers-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Speaker 1 */}
                    <Element is={Container} id="speaker-1" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" alignItems="center" gap={12} canvas>
                        <Element is={Image} id="speaker-1-img" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" width="96px" height="96px" borderRadius={48} />
                        <Element is={Text} id="speaker-1-name" text="John Smith" fontSize={18} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="speaker-1-role" text="CEO, TechCorp" fontSize={14} fontWeight="500" textAlign="center" color={accentColor} />
                        <Element is={Text} id="speaker-1-topic" text='"Future of Innovation"' fontSize={12} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    {/* Speaker 2 */}
                    <Element is={Container} id="speaker-2" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" alignItems="center" gap={12} canvas>
                        <Element is={Image} id="speaker-2-img" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200" width="96px" height="96px" borderRadius={48} />
                        <Element is={Text} id="speaker-2-name" text="Sarah Johnson" fontSize={18} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="speaker-2-role" text="AI Researcher" fontSize={14} fontWeight="500" textAlign="center" color={accentColor} />
                        <Element is={Text} id="speaker-2-topic" text='"Machine Learning 2024"' fontSize={12} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    {/* Speaker 3 */}
                    <Element is={Container} id="speaker-3" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" alignItems="center" gap={12} canvas>
                        <Element is={Image} id="speaker-3-img" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" width="96px" height="96px" borderRadius={48} />
                        <Element is={Text} id="speaker-3-name" text="Mike Chen" fontSize={18} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="speaker-3-role" text="Staff Engineer" fontSize={14} fontWeight="500" textAlign="center" color={accentColor} />
                        <Element is={Text} id="speaker-3-topic" text='"Scaling Systems"' fontSize={12} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    {/* Speaker 4 */}
                    <Element is={Container} id="speaker-4" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" alignItems="center" gap={12} canvas>
                        <Element is={Image} id="speaker-4-img" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200" width="96px" height="96px" borderRadius={48} />
                        <Element is={Text} id="speaker-4-name" text="Emily Davis" fontSize={18} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="speaker-4-role" text="Product Lead" fontSize={14} fontWeight="500" textAlign="center" color={accentColor} />
                        <Element is={Text} id="speaker-4-topic" text='"User Experience"' fontSize={12} textAlign="center" color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

SpeakersSection.craft = {
    displayName: "Speakers",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
