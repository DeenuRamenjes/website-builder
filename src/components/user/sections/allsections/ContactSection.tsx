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
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface ContactSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
}

const propMeta: PropMetaMap = {
    backgroundColor: {
        type: 'color',
        label: 'Background Color',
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
        min: 800,
        max: 1600,
        step: 10,
    },
};

export const ContactSection = ({
    backgroundColor = "var(--section-bg-alt)",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1152,
}: ContactSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} style={{
            backgroundColor,
            paddingTop: `${paddingTop}px`,
            paddingBottom: `${paddingBottom}px`,
            paddingLeft: '32px',
            paddingRight: '32px'
        }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Column - Contact Info (Canvas for full customization) */}
                    <Element
                        is={Container}
                        id="contact-info"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={24}
                        minHeight={200}
                        canvas
                    >
                        <Element is={Heading} text="Get in Touch" level={2} color="var(--section-text)" />
                        <Element is={Text} text="Have a question or project in mind? We'd love to hear from you." color="var(--section-text-muted)" fontSize={18} />

                        {/* Contact details - each row is a container with icon + text */}
                        <Element is={Container} id="contact-address" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={16} minHeight={0} canvas>
                            <Element is={Icon} name="MapPin" size={24} color="#7c3aed" />
                            <Element is={Container} id="address-text" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} minHeight={0} canvas>
                                <Element is={Text} text="Our Office" fontWeight="600" fontSize={16} color="var(--section-text)" />
                                <Element is={Text} text="123 Innovation Way, San Francisco, CA 94105" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>

                        <Element is={Container} id="contact-email" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={16} minHeight={0} canvas>
                            <Element is={Icon} name="Mail" size={24} color="#7c3aed" />
                            <Element is={Container} id="email-text" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} minHeight={0} canvas>
                                <Element is={Text} text="Email Us" fontWeight="600" fontSize={16} color="var(--section-text)" />
                                <Element is={Text} text="hello@pagecraft.io" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>

                        <Element is={Container} id="contact-phone" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={16} minHeight={0} canvas>
                            <Element is={Icon} name="Phone" size={24} color="#7c3aed" />
                            <Element is={Container} id="phone-text" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} minHeight={0} canvas>
                                <Element is={Text} text="Call Us" fontWeight="600" fontSize={16} color="var(--section-text)" />
                                <Element is={Text} text="+1 (555) 000-0000" fontSize={14} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                    </Element>

                    {/* Right Column - Contact Form (Canvas for full customization) */}
                    <Element
                        is={Container}
                        id="contact-form"
                        backgroundColor="var(--section-card-bg)"
                        padding={40}
                        borderRadius={24}
                        flexDirection="column"
                        gap={16}
                        minHeight={200}
                        canvas
                    >
                        <Element is={Text} text="Send us a message" fontSize={20} fontWeight="700" color="var(--section-text)" />
                        <Element is={Spacer} height={8} />

                        <Element is={Container} id="form-name" backgroundColor="transparent" padding={0} flexDirection="column" gap={6} minHeight={0} canvas>
                            <Element is={Text} text="Full Name" fontSize={14} fontWeight="500" color="var(--section-text-muted)" />
                            <Element is={Input} placeholder="John Doe" fullWidth={true} />
                        </Element>

                        <Element is={Container} id="form-email" backgroundColor="transparent" padding={0} flexDirection="column" gap={6} minHeight={0} canvas>
                            <Element is={Text} text="Email Address" fontSize={14} fontWeight="500" color="var(--section-text-muted)" />
                            <Element is={Input} placeholder="john@example.com" fullWidth={true} />
                        </Element>

                        <Element is={Container} id="form-message" backgroundColor="transparent" padding={0} flexDirection="column" gap={6} minHeight={0} canvas>
                            <Element is={Text} text="Message" fontSize={14} fontWeight="500" color="var(--section-text-muted)" />
                            <Element is={Input} placeholder="Write your message here..." fullWidth={true} />
                        </Element>

                        <Element is={Spacer} height={8} />
                        <Element is={Button} text="Send Message" variant="solid" fullWidth={true} />
                    </Element>
                </div>
            </div>
        </section>
    );
};

ContactSection.craft = {
    displayName: "Contact Section",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
