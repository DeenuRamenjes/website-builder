"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Badge } from "../../Badge";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface TimelineSectionProps {
    backgroundColor?: string;
    accentColor?: string;
    cardBgColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
};

export const TimelineSection = ({
    backgroundColor = "var(--section-bg)",
    accentColor = "#7c3aed",
    cardBgColor = "var(--section-card-bg)",
}: TimelineSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-4xl mx-auto">
                <Element
                    is={Container}
                    id="timeline-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="timeline-title" text="Experience" level={2} textAlign="center" color="var(--section-text)" />
                </Element>

                <Element is={Spacer} id="timeline-spacer" height={48} />

                <Element
                    is={Container}
                    id="timeline-items"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    gap={32}
                    canvas
                >
                    {/* Timeline Item 1 */}
                    <Element is={Container} id="timeline-item-1" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={8} canvas>
                        <Element is={Badge} id="timeline-year-1" text="2024" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="timeline-title-1" text="Senior Developer" fontSize={20} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="timeline-company-1" text="Tech Corp" fontSize={14} fontWeight="500" color={accentColor} />
                        <Element is={Text} id="timeline-desc-1" text="Leading frontend development team" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Timeline Item 2 */}
                    <Element is={Container} id="timeline-item-2" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={8} canvas>
                        <Element is={Badge} id="timeline-year-2" text="2022" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="timeline-title-2" text="Full Stack Developer" fontSize={20} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="timeline-company-2" text="StartupXYZ" fontSize={14} fontWeight="500" color={accentColor} />
                        <Element is={Text} id="timeline-desc-2" text="Built scalable web applications" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Timeline Item 3 */}
                    <Element is={Container} id="timeline-item-3" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={8} canvas>
                        <Element is={Badge} id="timeline-year-3" text="2020" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="timeline-title-3" text="Junior Developer" fontSize={20} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="timeline-company-3" text="WebAgency" fontSize={14} fontWeight="500" color={accentColor} />
                        <Element is={Text} id="timeline-desc-3" text="Started my development career" fontSize={14} color="var(--section-text-muted)" />
                    </Element>

                    {/* Timeline Item 4 */}
                    <Element is={Container} id="timeline-item-4" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={8} canvas>
                        <Element is={Badge} id="timeline-year-4" text="2019" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="timeline-title-4" text="Computer Science Degree" fontSize={20} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Text} id="timeline-company-4" text="University" fontSize={14} fontWeight="500" color={accentColor} />
                        <Element is={Text} id="timeline-desc-4" text="Graduated with honors" fontSize={14} color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

TimelineSection.craft = {
    displayName: "Timeline",
    props: {
        backgroundColor: "var(--section-bg)",
        accentColor: "#7c3aed",
        cardBgColor: "var(--section-card-bg)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
