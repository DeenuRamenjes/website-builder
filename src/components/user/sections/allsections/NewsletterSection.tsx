"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Input } from "../../Input";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface NewsletterSectionProps {
    gradientFrom?: string;
    gradientTo?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
}

interface FullNewsletterSectionProps extends NewsletterSectionProps, UseAnimationProps { }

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
        max: 1200,
        step: 10,
    },
    ...commonPropMeta.animationProps,
};

export const NewsletterSection = ({
    gradientFrom = "#1a1a2e",
    gradientTo = "#0f0f1a",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 672,
    ...animationProps
}: FullNewsletterSectionProps) => {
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
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 672,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
