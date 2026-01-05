"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Icon } from "../../Icon";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface TicketsSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const TicketsSection = ({
    backgroundColor = "var(--section-bg-alt)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: TicketsSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-5xl mx-auto">
                <Element
                    is={Container}
                    id="tickets-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="tickets-title" text="Get Your Tickets" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="tickets-subtitle" text="Secure your spot at the event of the year" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="tickets-spacer" height={48} />

                <Element
                    is={Container}
                    id="tickets-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Early Bird Ticket */}
                    <Element is={Container} id="ticket-1" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={16} canvas>
                        <Element is={Text} id="ticket-1-name" text="Early Bird" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="ticket-1-price" text="$99" fontSize={36} fontWeight="bold" textAlign="center" color={accentColor} />
                        <Element is={Container} id="ticket-1-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="ticket-1-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-1-f1-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-1-f1-text" text="Full day access" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-1-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-1-f2-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-1-f2-text" text="Lunch included" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-1-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-1-f3-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-1-f3-text" text="Event swag" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                        <Element is={Button} id="ticket-1-btn" text="Get Ticket" variant="outline" fullWidth={true} />
                    </Element>

                    {/* Standard Ticket (Popular) */}
                    <Element is={Container} id="ticket-2" backgroundColor={cardBgColor} padding={24} borderRadius={16} border={`2px solid ${accentColor}`} flexDirection="column" gap={16} canvas>
                        <Element is={Badge} id="ticket-2-badge" text="Most Popular" backgroundColor={accentColor} textColor="#ffffff" />
                        <Element is={Text} id="ticket-2-name" text="Standard" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="ticket-2-price" text="$149" fontSize={36} fontWeight="bold" textAlign="center" color={accentColor} />
                        <Element is={Container} id="ticket-2-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="ticket-2-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-2-f1-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-2-f1-text" text="Full day access" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-2-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-2-f2-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-2-f2-text" text="Lunch included" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-2-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-2-f3-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-2-f3-text" text="Workshop access" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                        <Element is={Button} id="ticket-2-btn" text="Get Ticket" variant="solid" fullWidth={true} />
                    </Element>

                    {/* VIP Ticket */}
                    <Element is={Container} id="ticket-3" backgroundColor={cardBgColor} padding={24} borderRadius={16} flexDirection="column" gap={16} canvas>
                        <Element is={Text} id="ticket-3-name" text="VIP" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="ticket-3-price" text="$299" fontSize={36} fontWeight="bold" textAlign="center" color={accentColor} />
                        <Element is={Container} id="ticket-3-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="ticket-3-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-3-f1-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-3-f1-text" text="All workshops" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-3-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-3-f2-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-3-f2-text" text="Premium lunch" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                            <Element is={Container} id="ticket-3-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="ticket-3-f3-icon" name="Check" size={16} color="#22c55e" />
                                <Element is={Text} id="ticket-3-f3-text" text="Speaker dinner" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                        <Element is={Button} id="ticket-3-btn" text="Get Ticket" variant="outline" fullWidth={true} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

TicketsSection.craft = {
    displayName: "Tickets",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
