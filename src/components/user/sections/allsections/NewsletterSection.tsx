"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Input } from "../../Input";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface NewsletterSectionProps {
    gradientFrom?: string;
    gradientTo?: string;
}

const propMeta: PropMetaMap = {
    gradientFrom: { type: 'color', label: 'Gradient Start', group: PROP_GROUPS.COLORS },
    gradientTo: { type: 'color', label: 'Gradient End', group: PROP_GROUPS.COLORS },
};

export const NewsletterSection = ({
    gradientFrom = "#1a1a2e",
    gradientTo = "#0f0f1a",
}: NewsletterSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section
            ref={ref}
            className="py-20 px-8"
            style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)` }}
        >
            <div className="max-w-2xl mx-auto">
                <Element
                    is={Container}
                    id="newsletter-content"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={16}
                    canvas
                >
                    <Element is={Heading} id="newsletter-title" text="Stay in the Loop" level={2} color="#ffffff" textAlign="center" />
                    <Element is={Text} id="newsletter-subtitle" text="Subscribe to our newsletter for the latest updates, tips, and exclusive offers." color="rgba(255,255,255,0.7)" fontSize={16} textAlign="center" />
                </Element>

                <Element is={Spacer} id="newsletter-spacer" height={32} />

                <Element
                    is={Container}
                    id="newsletter-form"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={12}
                    canvas
                >
                    <Element is={Input} id="newsletter-email" placeholder="Enter your email" fullWidth={false} />
                    <Element is={Button} id="newsletter-btn" text="Subscribe" variant="solid" />
                </Element>

                <Element is={Spacer} id="newsletter-spacer-2" height={16} />

                <Element
                    is={Container}
                    id="newsletter-disclaimer"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    canvas
                >
                    <Element is={Text} id="newsletter-disclaimer-text" text="No spam, unsubscribe anytime." color="rgba(255,255,255,0.4)" fontSize={12} textAlign="center" />
                </Element>
            </div>
        </section>
    );
};

NewsletterSection.craft = {
    displayName: "Newsletter",
    props: {
        gradientFrom: "#1a1a2e",
        gradientTo: "#0f0f1a",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
