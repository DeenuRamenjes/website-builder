"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Spacer } from "../../Spacer";

export const HeroSection = () => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <div ref={ref} className="craft-node">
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
};
