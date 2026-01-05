"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Icon } from "../../Icon";
import { Badge } from "../../Badge";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface PricingSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const PricingSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: PricingSectionProps) => {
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
                    id="pricing-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="pricing-title" text="Simple, Transparent Pricing" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="pricing-subtitle" text="Choose the plan that's right for your business" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="pricing-spacer" height={48} />

                <Element
                    is={Container}
                    id="pricing-cards"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Basic Plan */}
                    <Element
                        is={Container}
                        id="pricing-basic"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Text} id="basic-tier" text="Basic" color={accentColor} fontSize={14} fontWeight="600" />
                        <Element is={Container} id="basic-price-row" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="baseline" gap={4} canvas>
                            <Element is={Text} id="basic-price" text="$19" fontSize={32} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="basic-period" text="/mo" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="basic-desc" text="Perfect for starters" fontSize={14} color="var(--section-text-muted)" />
                        <Element is={Spacer} id="basic-spacer" height={16} />
                        <Element is={Container} id="basic-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="basic-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="basic-f1-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="basic-f1-text" text="Up to 5 Projects" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="basic-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="basic-f2-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="basic-f2-text" text="Basic Analytics" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="basic-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="basic-f3-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="basic-f3-text" text="Email Support" fontSize={14} color="var(--section-text)" />
                            </Element>
                        </Element>
                        <Element is={Spacer} id="basic-btn-spacer" height={24} />
                        <Element is={Button} id="basic-btn" text="Get Started" variant="outline" fullWidth={true} />
                    </Element>

                    {/* Pro Plan (Popular) */}
                    <Element
                        is={Container}
                        id="pricing-pro"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        border={`2px solid ${accentColor}`}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Container} id="pro-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                            <Element is={Text} id="pro-tier" text="Pro" color={accentColor} fontSize={14} fontWeight="600" />
                            <Element is={Badge} id="pro-badge" text="Most Popular" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        </Element>
                        <Element is={Container} id="pro-price-row" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="baseline" gap={4} canvas>
                            <Element is={Text} id="pro-price" text="$49" fontSize={32} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="pro-period" text="/mo" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="pro-desc" text="For growing businesses" fontSize={14} color="var(--section-text-muted)" />
                        <Element is={Spacer} id="pro-spacer" height={16} />
                        <Element is={Container} id="pro-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="pro-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="pro-f1-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="pro-f1-text" text="Unlimited Projects" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="pro-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="pro-f2-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="pro-f2-text" text="Advanced Analytics" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="pro-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="pro-f3-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="pro-f3-text" text="Priority Support" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="pro-f4" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="pro-f4-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="pro-f4-text" text="Custom Domains" fontSize={14} color="var(--section-text)" />
                            </Element>
                        </Element>
                        <Element is={Spacer} id="pro-btn-spacer" height={24} />
                        <Element is={Button} id="pro-btn" text="Go Pro" variant="solid" fullWidth={true} />
                    </Element>

                    {/* Enterprise Plan */}
                    <Element
                        is={Container}
                        id="pricing-enterprise"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Text} id="enterprise-tier" text="Enterprise" color={accentColor} fontSize={14} fontWeight="600" />
                        <Element is={Container} id="enterprise-price-row" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="baseline" gap={4} canvas>
                            <Element is={Text} id="enterprise-price" text="$99" fontSize={32} fontWeight="bold" color="var(--section-text)" />
                            <Element is={Text} id="enterprise-period" text="/mo" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="enterprise-desc" text="For large organizations" fontSize={14} color="var(--section-text-muted)" />
                        <Element is={Spacer} id="enterprise-spacer" height={16} />
                        <Element is={Container} id="enterprise-features" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                            <Element is={Container} id="enterprise-f1" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="enterprise-f1-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="enterprise-f1-text" text="Everything in Pro" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="enterprise-f2" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="enterprise-f2-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="enterprise-f2-text" text="24/7 Priority Support" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="enterprise-f3" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="enterprise-f3-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="enterprise-f3-text" text="Custom SLAs" fontSize={14} color="var(--section-text)" />
                            </Element>
                            <Element is={Container} id="enterprise-f4" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                                <Element is={Icon} id="enterprise-f4-icon" name="Check" size={16} color={accentColor} />
                                <Element is={Text} id="enterprise-f4-text" text="Dedicated Account Manager" fontSize={14} color="var(--section-text)" />
                            </Element>
                        </Element>
                        <Element is={Spacer} id="enterprise-btn-spacer" height={24} />
                        <Element is={Button} id="enterprise-btn" text="Contact Sales" variant="outline" fullWidth={true} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

PricingSection.craft = {
    displayName: "Pricing Section",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
