"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Badge } from "../../Badge";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface ScheduleSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const ScheduleSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: ScheduleSectionProps) => {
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
                    id="schedule-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="schedule-title" text="Event Schedule" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="schedule-subtitle" text="Plan your day with our lineup of amazing sessions" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="schedule-spacer" height={48} />

                <Element
                    is={Container}
                    id="schedule-items"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    gap={16}
                    canvas
                >
                    {/* Schedule Item 1 */}
                    <Element is={Container} id="schedule-1" backgroundColor={cardBgColor} padding={16} borderRadius={12} flexDirection="row" gap={24} alignItems="center" canvas>
                        <Element is={Container} id="schedule-1-time" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={2} canvas>
                            <Element is={Text} id="schedule-1-time-text" text="09:00" fontSize={18} fontWeight="bold" color={accentColor} />
                            <Element is={Text} id="schedule-1-duration" text="1h" fontSize={12} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Container} id="schedule-1-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="schedule-1-title" text="Registration & Coffee" fontSize={16} fontWeight="bold" color="var(--section-text)" />
                        </Element>
                    </Element>

                    {/* Schedule Item 2 */}
                    <Element is={Container} id="schedule-2" backgroundColor={cardBgColor} padding={16} borderRadius={12} flexDirection="row" gap={24} alignItems="center" canvas>
                        <Element is={Container} id="schedule-2-time" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={2} canvas>
                            <Element is={Text} id="schedule-2-time-text" text="10:00" fontSize={18} fontWeight="bold" color={accentColor} />
                            <Element is={Text} id="schedule-2-duration" text="1h" fontSize={12} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Container} id="schedule-2-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="schedule-2-title" text="Opening Keynote" fontSize={16} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="schedule-2-speaker" text="John Smith, CEO" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>

                    {/* Schedule Item 3 */}
                    <Element is={Container} id="schedule-3" backgroundColor={cardBgColor} padding={16} borderRadius={12} flexDirection="row" gap={24} alignItems="center" canvas>
                        <Element is={Container} id="schedule-3-time" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={2} canvas>
                            <Element is={Text} id="schedule-3-time-text" text="11:00" fontSize={18} fontWeight="bold" color={accentColor} />
                            <Element is={Text} id="schedule-3-duration" text="45min" fontSize={12} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Container} id="schedule-3-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="schedule-3-title" text="The Future of AI" fontSize={16} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="schedule-3-speaker" text="Sarah Johnson" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>

                    {/* Schedule Item 4 */}
                    <Element is={Container} id="schedule-4" backgroundColor={cardBgColor} padding={16} borderRadius={12} flexDirection="row" gap={24} alignItems="center" canvas>
                        <Element is={Container} id="schedule-4-time" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={2} canvas>
                            <Element is={Text} id="schedule-4-time-text" text="12:00" fontSize={18} fontWeight="bold" color={accentColor} />
                            <Element is={Text} id="schedule-4-duration" text="1.5h" fontSize={12} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Container} id="schedule-4-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="schedule-4-title" text="Lunch Break & Networking" fontSize={16} fontWeight="bold" color="var(--section-text)" />
                        </Element>
                    </Element>

                    {/* Schedule Item 5 */}
                    <Element is={Container} id="schedule-5" backgroundColor={cardBgColor} padding={16} borderRadius={12} flexDirection="row" gap={24} alignItems="center" canvas>
                        <Element is={Container} id="schedule-5-time" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={2} canvas>
                            <Element is={Text} id="schedule-5-time-text" text="13:30" fontSize={18} fontWeight="bold" color={accentColor} />
                            <Element is={Text} id="schedule-5-duration" text="2h" fontSize={12} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Container} id="schedule-5-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Badge} id="schedule-5-badge" text="Workshop" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Text} id="schedule-5-title" text="Building Scalable Apps" fontSize={16} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="schedule-5-speaker" text="Mike Chen" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

ScheduleSection.craft = {
    displayName: "Schedule",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
