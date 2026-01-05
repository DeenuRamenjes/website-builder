"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Icon } from "../../Icon";
import { Input } from "../../Input";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface ReservationSectionProps {
    gradientFrom?: string;
    gradientTo?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    accentColor?: string;
}

interface FullReservationSectionProps extends ReservationSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    gradientFrom: {
        type: 'color',
        label: 'Gradient Start',
        group: PROP_GROUPS.COLORS,
    },
    gradientTo: {
        type: 'color',
        label: 'Gradient End',
        group: PROP_GROUPS.COLORS,
    },
    paddingTop: {
        type: 'range',
        label: 'Padding Top',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingBottom: {
        type: 'range',
        label: 'Padding Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    containerWidth: {
        type: 'range',
        label: 'Container Width',
        group: PROP_GROUPS.LAYOUT,
        min: 400,
        max: 1400,
        step: 10,
    },
    accentColor: {
        type: 'color',
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
    ...commonPropMeta.animationProps,
};

export const ReservationSection = ({
    gradientFrom = "#1a1a1a",
    gradientTo = "#2d2d2d",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1024,
    accentColor = "#c9a55c",
    ...animationProps
}: FullReservationSectionProps) => {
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
            className={animationClassName}
            style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: '32px',
                paddingRight: '32px',
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element
                    is={Container}
                    id="reservation-wrapper"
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
                        id="reservation-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Text} id="reservation-label" text="RESERVATIONS" color={accentColor} fontSize={14} fontWeight="bold" />
                        <Element is={Heading} id="reservation-title" text="Book Your Table" level={2} color="#ffffff" />
                        <Element is={Text} id="reservation-desc" text="Join us for an unforgettable dining experience. Reserve your table now and let us take care of the rest." fontSize={16} color="rgba(255,255,255,0.7)" />

                        <Element is={Spacer} id="reservation-spacer" height={8} />

                        <Element is={Container} id="reservation-details" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                            <Element is={Container} id="reservation-address" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="reservation-address-icon" name="MapPin" size={20} color={accentColor} />
                                <Element is={Text} id="reservation-address-text" text="123 Gourmet Street, Food City" fontSize={14} color="rgba(255,255,255,0.8)" />
                            </Element>
                            <Element is={Container} id="reservation-phone" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="reservation-phone-icon" name="Phone" size={20} color={accentColor} />
                                <Element is={Text} id="reservation-phone-text" text="+1 (555) 123-4567" fontSize={14} color="rgba(255,255,255,0.8)" />
                            </Element>
                            <Element is={Container} id="reservation-hours" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} alignItems="center" canvas>
                                <Element is={Icon} id="reservation-hours-icon" name="Clock" size={20} color={accentColor} />
                                <Element is={Text} id="reservation-hours-text" text="Mon-Sun: 5PM - 11PM" fontSize={14} color="rgba(255,255,255,0.8)" />
                            </Element>
                        </Element>
                    </Element>

                    {/* Form Side */}
                    <Element
                        is={Container}
                        id="reservation-form"
                        backgroundColor="rgba(255,255,255,0.1)"
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Input} id="reservation-name" placeholder="Your Name" fullWidth={true} />
                        <Element is={Input} id="reservation-email" placeholder="Email Address" fullWidth={true} />
                        <Element is={Container} id="reservation-datetime" backgroundColor="transparent" padding={0} flexDirection="row" gap={12} canvas>
                            <Element is={Input} id="reservation-date" placeholder="Date" fullWidth={true} />
                            <Element is={Input} id="reservation-time" placeholder="Time" fullWidth={true} />
                        </Element>
                        <Element is={Input} id="reservation-guests" placeholder="Number of Guests" fullWidth={true} />
                        <Element is={Button} id="reservation-btn" text="Reserve Now" variant="solid" fullWidth={true} backgroundColor={accentColor} textColor="#000000" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

ReservationSection.craft = {
    displayName: "Reservation",
    props: {
        gradientFrom: "#1a1a1a",
        gradientTo: "#2d2d2d",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1024,
        accentColor: "#c9a55c",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
