"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Spacer } from "../../Spacer";

interface HeroSectionProps extends UseAnimationProps { }

export const HeroSection = ({ ...animationProps }: HeroSectionProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <div
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`craft-node ${animationClassName}`}
            style={animationStyles}
        >
            <Element
                id="hero-container"
                is={Container}
                backgroundColor="var(--section-bg)"
                padding={60}
                minHeight={400}
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                gap={20}
                canvas
            >
                <Element is={Heading} id="hero-heading" text="Build Something Amazing" level={1} textAlign="center" color="var(--section-text)" />
                <Element
                    is={Text}
                    id="hero-description"
                    text="Create beautiful websites with our drag-and-drop builder. No coding required."
                    fontSize={18}
                    textAlign="center"
                    color="var(--section-text-muted)"
                />
                <Element is={Spacer} id="hero-spacer" height={20} />
                <Element id="hero-buttons" is={Container} flexDirection="row" gap={16} backgroundColor="transparent" padding={0} canvas>
                    <Element is={Button} id="hero-btn-primary" text="Get Started" size="lg" variant="solid" />
                    <Element is={Button} id="hero-btn-secondary" text="Learn More" size="lg" variant="outline" />
                </Element>
            </Element>
        </div>
    );
};

HeroSection.craft = {
    displayName: "Hero Section",
    related: {
        settings: createUniversalSettings(commonPropMeta.animationProps),
    },
};
