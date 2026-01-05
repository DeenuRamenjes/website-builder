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
import { Stat } from "../../Stat";

interface EventHeroProps {
    gradientFrom?: string;
    gradientTo?: string;
}

interface FullEventHeroProps extends EventHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    gradientFrom: { type: 'color', label: 'Gradient From', group: PROP_GROUPS.COLORS },
    gradientTo: { type: 'color', label: 'Gradient To', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const EventHero = ({
    gradientFrom = "#7c3aed",
    gradientTo = "#db2777",
    ...animationProps
}: FullEventHeroProps) => {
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
            style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`, ...animationStyles }}
        >
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <Element
                    is={Container}
                    id="event-hero-content"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={24}
                    canvas
                >
                    <Element is={Container} id="event-info-badges" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Badge} id="event-date-badge" text="📅 March 15-17, 2024" backgroundColor="rgba(255,255,255,0.2)" textColor="#ffffff" />
                        <Element is={Badge} id="event-location-badge" text="📍 San Francisco, CA" backgroundColor="rgba(255,255,255,0.2)" textColor="#ffffff" />
                    </Element>
                    <Element is={Heading} id="event-name" text="Tech Conference 2024" level={1} color="#ffffff" textAlign="center" />
                    <Element is={Text} id="event-description" text="Join 5,000+ developers, designers, and innovators for three days of inspiring talks, workshops, and networking at the biggest tech event of the year." color="rgba(255,255,255,0.8)" fontSize={20} textAlign="center" />
                    <Element is={Container} id="event-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Button} id="event-btn-tickets" text="Get Tickets" size="lg" variant="solid" />
                        <Element is={Button} id="event-btn-schedule" text="View Schedule" size="lg" variant="outline" />
                    </Element>

                    {/* Countdown */}
                    <Element is={Container} id="event-countdown" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Stat} id="event-countdown-days" value="42" label="Days" valueColor="#ffffff" labelColor="rgba(255,255,255,0.6)" backgroundColor="rgba(255,255,255,0.2)" borderRadius={12} />
                        <Element is={Stat} id="event-countdown-hours" value="18" label="Hours" valueColor="#ffffff" labelColor="rgba(255,255,255,0.6)" backgroundColor="rgba(255,255,255,0.2)" borderRadius={12} />
                        <Element is={Stat} id="event-countdown-minutes" value="36" label="Minutes" valueColor="#ffffff" labelColor="rgba(255,255,255,0.6)" backgroundColor="rgba(255,255,255,0.2)" borderRadius={12} />
                        <Element is={Stat} id="event-countdown-seconds" value="12" label="Seconds" valueColor="#ffffff" labelColor="rgba(255,255,255,0.6)" backgroundColor="rgba(255,255,255,0.2)" borderRadius={12} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

EventHero.craft = {
    displayName: "Event Hero",
    props: {
        gradientFrom: "#7c3aed",
        gradientTo: "#db2777",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
