"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Icon } from "../../Icon";
import { Image } from "../../Image";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface VenueSectionProps {
    backgroundColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const VenueSection = ({
    backgroundColor = "var(--section-bg)",
    accentColor = "#7c3aed",
}: VenueSectionProps) => {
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
                    id="venue-wrapper"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    gap={48}
                    alignItems="center"
                    canvas
                >
                    {/* Content Side */}
                    <Element
                        is={Container}
                        id="venue-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Text} id="venue-label" text="VENUE" color={accentColor} fontSize={14} fontWeight="bold" />
                        <Element is={Heading} id="venue-title" text="Grand Convention Center" level={2} color="var(--section-text)" />
                        <Element is={Text} id="venue-desc" text="Join us at the state-of-the-art Grand Convention Center, featuring modern amenities, ample parking, and easy access from downtown." fontSize={16} color="var(--section-text-muted)" />

                        <Element is={Spacer} id="venue-spacer" height={16} />

                        <Element is={Container} id="venue-details" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="venue-address" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="venue-address-icon" name="MapPin" size={20} color={accentColor} />
                                <Element is={Text} id="venue-address-text" text="123 Convention Blvd, Tech City, TC 12345" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="venue-parking" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="venue-parking-icon" name="Car" size={20} color={accentColor} />
                                <Element is={Text} id="venue-parking-text" text="Free parking available" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="venue-transit" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="venue-transit-icon" name="Train" size={20} color={accentColor} />
                                <Element is={Text} id="venue-transit-text" text="5 min walk from Central Station" fontSize={14} color="var(--section-text)" />
                            </Element>
                        </Element>

                        <Element is={Spacer} id="venue-spacer-2" height={8} />
                        <Element is={Button} id="venue-btn" text="Get Directions" size="lg" />
                    </Element>

                    {/* Image Side */}
                    <Element
                        is={Container}
                        id="venue-image-wrapper"
                        backgroundColor="var(--section-card-bg)"
                        padding={0}
                        borderRadius={16}
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        canvas
                    >
                        <Element is={Image} id="venue-image" src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600" width="400px" height="300px" borderRadius={16} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

VenueSection.craft = {
    displayName: "Venue",
    props: {
        backgroundColor: "var(--section-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
